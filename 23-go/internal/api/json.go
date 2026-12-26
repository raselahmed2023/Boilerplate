package api

import (
	"encoding/json"
	"errors"
	"fmt"
	"net/http"

	"example.com/parcel-desk/internal/parcel"
)

const maxBody = 64 << 10 // 64 KiB

var errBadJSON = errors.New("the JSON can't be used")

// readJSON fills into, which must be a pointer, with the body of the request.
func readJSON(w http.ResponseWriter, r *http.Request, into any) error {
	decoder := json.NewDecoder(http.MaxBytesReader(w, r.Body, maxBody))
	decoder.DisallowUnknownFields()
	if err := decoder.Decode(into); err != nil {
		return fmt.Errorf("%w: %w", errBadJSON, err)
	}
	return nil
}

func writeJSON(w http.ResponseWriter, status int, value any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	// An error here means that the client is gone. Nobody is left to tell.
	_ = json.NewEncoder(w).Encode(value)
}

type problem struct {
	Error string `json:"error"`
	Field string `json:"field,omitempty"`
}

// fail is the only place that decides which status an error gets.
func (a *api) fail(w http.ResponseWriter, err error) {
	if wrong, ok := errors.AsType[parcel.FieldError](err); ok {
		writeJSON(w, http.StatusUnprocessableEntity, problem{Error: wrong.Error(), Field: wrong.Field})
		return
	}
	if step, ok := errors.AsType[parcel.StepError](err); ok {
		writeJSON(w, http.StatusConflict, problem{Error: step.Error()})
		return
	}
	switch {
	case errors.Is(err, parcel.ErrNotFound):
		writeJSON(w, http.StatusNotFound, problem{Error: err.Error()})
	case errors.Is(err, errBadJSON):
		writeJSON(w, http.StatusBadRequest, problem{Error: err.Error()})
	default:
		// The client learns nothing about our files. The details go to the log.
		a.log.Error("a request failed", "error", err)
		writeJSON(w, http.StatusInternalServerError, problem{Error: "something went wrong on our side"})
	}
}
