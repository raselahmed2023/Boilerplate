// Package api answers HTTP requests about parcels with JSON.
package api

import (
	"fmt"
	"log/slog"
	"net/http"
	"strconv"
	"time"

	"example.com/parcel-desk/internal/notify"
	"example.com/parcel-desk/internal/parcel"
)

// Store is what the API needs from a storage. Every type with these methods
// fits, also a small fake one in a test.
type Store interface {
	List(keep func(parcel.Parcel) bool) []parcel.Parcel
	Get(id int) (parcel.Parcel, error)
	Add(p parcel.Parcel) (parcel.Parcel, error)
	Update(id int, change func(*parcel.Parcel) error) (parcel.Parcel, error)
}

type api struct {
	store  Store
	notify func(notify.Message)
	log    *slog.Logger
}

// New returns the handler for all addresses of the service.
func New(store Store, notify func(notify.Message), log *slog.Logger) http.Handler {
	a := &api{store: store, notify: notify, log: log}

	mux := http.NewServeMux()
	mux.HandleFunc("GET /parcels", a.list)
	mux.HandleFunc("POST /parcels", a.create)
	mux.HandleFunc("GET /parcels/{id}", a.show)
	mux.HandleFunc("PATCH /parcels/{id}", a.update)
	return a.logRequests(mux)
}

func (a *api) list(w http.ResponseWriter, r *http.Request) {
	query := r.URL.Query()
	area, status := query.Get("area"), query.Get("status")
	parcels := a.store.List(func(p parcel.Parcel) bool {
		return (area == "" || area == string(p.Area)) && (status == "" || status == string(p.Status))
	})
	writeJSON(w, http.StatusOK, parcels)
}

// newParcel lists what a shop may send. It can't choose the number or the fee.
type newParcel struct {
	Recipient string      `json:"recipient"`
	Area      parcel.Area `json:"area"`
	Grams     int         `json:"grams"`
	Cash      int         `json:"cash"`
}

func (a *api) create(w http.ResponseWriter, r *http.Request) {
	var input newParcel
	if err := readJSON(w, r, &input); err != nil {
		a.fail(w, err)
		return
	}
	p, err := parcel.New(input.Recipient, input.Area, input.Grams, input.Cash)
	if err != nil {
		a.fail(w, err)
		return
	}
	p, err = a.store.Add(p)
	if err != nil {
		a.fail(w, err)
		return
	}
	w.Header().Set("Location", fmt.Sprintf("/parcels/%d", p.ID))
	writeJSON(w, http.StatusCreated, p)
}

func (a *api) show(w http.ResponseWriter, r *http.Request) {
	id, err := parcelID(r)
	if err != nil {
		a.fail(w, err)
		return
	}
	p, err := a.store.Get(id)
	if err != nil {
		a.fail(w, err)
		return
	}
	writeJSON(w, http.StatusOK, p)
}

// changes lists what may change. A field that is not in the JSON stays nil.
type changes struct {
	Status *parcel.Status `json:"status"`
	Cash   *int           `json:"cash"`
}

func (c changes) apply(p *parcel.Parcel) error {
	if c.Cash != nil {
		if err := p.SetCash(*c.Cash); err != nil {
			return err
		}
	}
	if c.Status != nil {
		return p.MoveTo(*c.Status, time.Now())
	}
	return nil
}

func (a *api) update(w http.ResponseWriter, r *http.Request) {
	id, err := parcelID(r)
	if err != nil {
		a.fail(w, err)
		return
	}
	var input changes
	if err := readJSON(w, r, &input); err != nil {
		a.fail(w, err)
		return
	}
	p, err := a.store.Update(id, input.apply)
	if err != nil {
		a.fail(w, err)
		return
	}
	if input.Status != nil {
		a.notify(notify.Message{To: p.Recipient, Text: fmt.Sprintf("Parcel %d is now %s.", p.ID, p.Status)})
	}
	writeJSON(w, http.StatusOK, p)
}

// parcelID reads the number from the address. No parcel has a number like "abc".
func parcelID(r *http.Request) (int, error) {
	id, err := strconv.Atoi(r.PathValue("id"))
	if err != nil {
		return 0, parcel.ErrNotFound
	}
	return id, nil
}

// logRequests is a middleware: it does its work around every request.
func (a *api) logRequests(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		started := time.Now()
		next.ServeHTTP(w, r)
		a.log.Info("request", "method", r.Method, "path", r.URL.Path, "took", time.Since(started))
	})
}
