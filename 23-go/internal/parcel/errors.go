package parcel

import (
	"errors"
	"fmt"
)

// ErrNotFound means that no parcel has this number.
var ErrNotFound = errors.New("there is no parcel with this number")

// FieldError names the value that is wrong, so that a form can mark it.
type FieldError struct {
	Field   string
	Problem string
}

func (e FieldError) Error() string {
	return e.Field + " " + e.Problem
}

// StepError means that a parcel can't go from one status to the other.
type StepError struct {
	From, To Status
}

func (e StepError) Error() string {
	return fmt.Sprintf("a parcel can't go from %q to %q", e.From, e.To)
}
