package parcel

import (
	"errors"
	"testing"
	"time"
)

func TestFee(t *testing.T) {
	tests := []struct {
		name  string
		area  Area
		grams int
		want  int
	}{
		{"light, inside Dhaka", Dhaka, 800, 60},
		{"exactly one kilogram", Dhaka, 1000, 60},
		{"one gram more", Dhaka, 1001, 80},
		{"three and a half kilograms", Outside, 3500, 190},
		{"the heaviest parcel", Suburbs, 30_000, 670},
	}
	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			got, err := Fee(test.area, test.grams)
			if err != nil {
				t.Fatal(err)
			}
			if got != test.want {
				t.Errorf("Fee(%q, %d) = %d, want %d", test.area, test.grams, got, test.want)
			}
		})
	}
}

func TestNewRefusesWrongValues(t *testing.T) {
	tests := []struct {
		field     string
		recipient string
		area      Area
		grams     int
		cash      int
	}{
		{"recipient", "  ", Dhaka, 500, 0},
		{"area", "Mim Akter", "sylhet", 500, 0},
		{"grams", "Mim Akter", Dhaka, 0, 0},
		{"grams", "Mim Akter", Dhaka, 30_001, 0},
		{"cash", "Mim Akter", Dhaka, 500, -1},
	}
	for _, test := range tests {
		_, err := New(test.recipient, test.area, test.grams, test.cash)
		wrong, ok := errors.AsType[FieldError](err)
		if !ok || wrong.Field != test.field {
			t.Errorf("New(%+v) returned the error %v, want one for %q", test, err, test.field)
		}
	}
}

func TestNewStartsAsWaiting(t *testing.T) {
	got, err := New(" Mim Akter ", Dhaka, 500, 680)
	if err != nil {
		t.Fatal(err)
	}
	want := Parcel{Recipient: "Mim Akter", Area: Dhaka, Grams: 500, Cash: 680, Fee: 60, Status: Waiting}
	if got != want {
		t.Errorf("got %+v, want %+v", got, want)
	}
}

func TestMoveTo(t *testing.T) {
	now := time.Date(2026, time.December, 20, 11, 0, 0, 0, time.UTC)
	p := Parcel{Status: Waiting}

	if err := p.MoveTo(Delivered, now); err != (StepError{Waiting, Delivered}) {
		t.Errorf("waiting to delivered: got the error %v", err)
	}
	if p.Status != Waiting {
		t.Errorf("a refused step changed the status to %q", p.Status)
	}

	for _, status := range []Status{OnTheWay, Delivered} {
		if err := p.MoveTo(status, now); err != nil {
			t.Fatal(err)
		}
	}
	if !p.Delivered.Equal(now) {
		t.Errorf("delivered at %v, want %v", p.Delivered, now)
	}
	if err := p.MoveTo(Returned, now); err == nil {
		t.Error("a delivered parcel was returned")
	}
}
