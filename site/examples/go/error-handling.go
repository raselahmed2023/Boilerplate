package main

import (
	"errors"
	"fmt"
)

var ErrNotFound = errors.New("no such parcel")

type FieldError struct{ Field, Problem string }

func (e FieldError) Error() string { return e.Field + " " + e.Problem }

func find(id int) (string, error) {
	if id <= 0 {
		return "", FieldError{"id", "must be above 0"}
	} else if id > 1002 {
		return "", ErrNotFound
	}
	return "Nusrat Jahan", nil
}

func deliver(id int) error {
	name, err := find(id)
	if err != nil {
		return fmt.Errorf("deliver parcel %d: %w", id, err) // %w keeps the original inside
	}
	fmt.Println("Delivered to", name)
	return nil
}

func main() {
	for _, id := range []int{1001, 7000, -1} {
		err := deliver(id)
		fmt.Println("Error:", err)
		if errors.Is(err, ErrNotFound) {
			fmt.Println("  -> check the number and try again")
		}
		if wrong, ok := errors.AsType[FieldError](err); ok {
			fmt.Println("  -> mark the field", wrong.Field)
		}
	}
	fmt.Println(errors.Join(deliver(5000), deliver(6000)))
}
