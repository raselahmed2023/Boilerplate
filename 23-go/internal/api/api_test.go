package api

import (
	"encoding/json"
	"errors"
	"log/slog"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"strings"
	"testing"

	"example.com/parcel-desk/internal/notify"
	"example.com/parcel-desk/internal/parcel"
	"example.com/parcel-desk/internal/store"
)

const rug = `{"recipient": "Nusrat Jahan", "area": "dhaka", "grams": 1500, "cash": 1250}`

var quiet = slog.New(slog.DiscardHandler)

// newDesk returns the service with an empty store and the messages it sent.
func newDesk(t *testing.T) (http.Handler, *[]notify.Message) {
	t.Helper()
	parcels, err := store.Open(filepath.Join(t.TempDir(), "parcels.json"))
	if err != nil {
		t.Fatal(err)
	}
	var sent []notify.Message
	return New(parcels, func(m notify.Message) { sent = append(sent, m) }, quiet), &sent
}

func send(desk http.Handler, method, address, body string) *httptest.ResponseRecorder {
	answer := httptest.NewRecorder()
	desk.ServeHTTP(answer, httptest.NewRequest(method, address, strings.NewReader(body)))
	return answer
}

func decode[T any](t *testing.T, answer *httptest.ResponseRecorder) T {
	t.Helper()
	var value T
	if err := json.Unmarshal(answer.Body.Bytes(), &value); err != nil {
		t.Fatalf("%v in %s", err, answer.Body)
	}
	return value
}

func TestCreateAndShow(t *testing.T) {
	desk, _ := newDesk(t)

	created := send(desk, "POST", "/parcels", rug)
	if created.Code != http.StatusCreated {
		t.Fatalf("got %d: %s", created.Code, created.Body)
	}
	address := created.Header().Get("Location")
	got := decode[parcel.Parcel](t, send(desk, "GET", address, ""))
	want := parcel.Parcel{ID: 1001, Recipient: "Nusrat Jahan", Area: parcel.Dhaka, Grams: 1500, Cash: 1250, Fee: 80, Status: parcel.Waiting}
	if got != want {
		t.Errorf("%s shows %+v, want %+v", address, got, want)
	}
}

func TestAnswersToWrongRequests(t *testing.T) {
	tests := []struct {
		name, method, address, body string
		status                      int
		text                        string
	}{
		{"unknown number", "GET", "/parcels/7", "", 404, "no parcel"},
		{"not a number", "GET", "/parcels/abc", "", 404, "no parcel"},
		{"wrong method", "DELETE", "/parcels/1001", "", 405, ""},
		{"broken JSON", "POST", "/parcels", `{"recipient": `, 400, "JSON"},
		{"unknown field", "POST", "/parcels", `{"gram": 5}`, 400, "gram"},
		{"too large", "POST", "/parcels", `"` + strings.Repeat("a", maxBody) + `"`, 400, "too large"},
		{"wrong value", "POST", "/parcels", `{"recipient": "Rafi", "area": "moon", "grams": 5}`, 422, `"field":"area"`},
		{"negative cash", "PATCH", "/parcels/1001", `{"cash": -5}`, 422, `"field":"cash"`},
		{"skipped step", "PATCH", "/parcels/1001", `{"status": "delivered"}`, 409, "waiting"},
	}
	desk, _ := newDesk(t)
	send(desk, "POST", "/parcels", rug)
	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			answer := send(desk, test.method, test.address, test.body)
			if answer.Code != test.status || !strings.Contains(answer.Body.String(), test.text) {
				t.Errorf("got %d: %s", answer.Code, answer.Body)
			}
		})
	}
}

func TestUpdateChangesOnlyWhatWasSent(t *testing.T) {
	desk, sent := newDesk(t)
	send(desk, "POST", "/parcels", rug)

	moved := decode[parcel.Parcel](t, send(desk, "PATCH", "/parcels/1001", `{"status": "on-the-way"}`))
	if moved.Status != parcel.OnTheWay || moved.Cash != 1250 {
		t.Errorf("after the status: %+v", moved)
	}
	paid := decode[parcel.Parcel](t, send(desk, "PATCH", "/parcels/1001", `{"cash": 0}`))
	if paid.Status != parcel.OnTheWay || paid.Cash != 0 {
		t.Errorf("after the payment: %+v", paid)
	}

	want := notify.Message{To: "Nusrat Jahan", Text: "Parcel 1001 is now on-the-way."}
	if len(*sent) != 1 || (*sent)[0] != want {
		t.Errorf("sent %+v, want only %+v", *sent, want)
	}
}

func TestListWithFilters(t *testing.T) {
	desk, _ := newDesk(t)
	if body := send(desk, "GET", "/parcels", "").Body.String(); body != "[]\n" {
		t.Errorf("an empty desk answers %q, want []", body)
	}
	send(desk, "POST", "/parcels", rug)
	send(desk, "POST", "/parcels", strings.Replace(rug, "dhaka", "outside", 1))
	send(desk, "PATCH", "/parcels/1002", `{"status": "on-the-way"}`)

	for address, want := range map[string]int{
		"/parcels":                             2,
		"/parcels?area=dhaka":                  1,
		"/parcels?status=on-the-way":           1,
		"/parcels?area=dhaka&status=delivered": 0,
	} {
		if got := decode[[]parcel.Parcel](t, send(desk, "GET", address, "")); len(got) != want {
			t.Errorf("%s lists %d parcels, want %d", address, len(got), want)
		}
	}
}

// brokenStore has the methods of a Store because one is embedded. Only Get is
// replaced, and it always fails.
type brokenStore struct {
	Store
}

func (brokenStore) Get(int) (parcel.Parcel, error) {
	return parcel.Parcel{}, errors.New("open C:/secret/parcels.json: disk failure")
}

func TestInternalProblemsStayPrivate(t *testing.T) {
	answer := send(New(brokenStore{}, nil, quiet), "GET", "/parcels/1001", "")
	if answer.Code != http.StatusInternalServerError || strings.Contains(answer.Body.String(), "secret") {
		t.Errorf("got %d: %s", answer.Code, answer.Body)
	}
}
