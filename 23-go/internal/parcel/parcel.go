// Package parcel knows what a parcel is and which rules apply to it.
package parcel

import (
	"slices"
	"strings"
	"time"
)

// Area is a part of the country with its own delivery charge.
type Area string

const (
	Dhaka   Area = "dhaka"
	Suburbs Area = "suburbs"
	Outside Area = "outside"
)

// Status says where a parcel is on its way to the customer.
type Status string

const (
	Waiting   Status = "waiting"
	OnTheWay  Status = "on-the-way"
	Delivered Status = "delivered"
	Returned  Status = "returned"
)

// next lists the steps that are allowed after each status.
var next = map[Status][]Status{
	Waiting:  {OnTheWay},
	OnTheWay: {Delivered, Returned},
}

// Parcel is one delivery for a shop. All amounts are whole ৳.
type Parcel struct {
	ID        int       `json:"id"`
	Recipient string    `json:"recipient"`
	Area      Area      `json:"area"`
	Grams     int       `json:"grams"`
	Cash      int       `json:"cash"` // What the courier collects at the door
	Fee       int       `json:"fee"`
	Status    Status    `json:"status"`
	Delivered time.Time `json:"delivered,omitzero"`
}

// New checks the values and returns a parcel that waits for its courier.
func New(recipient string, area Area, grams, cash int) (Parcel, error) {
	fee, err := Fee(area, grams)
	if err != nil {
		return Parcel{}, err
	}
	p := Parcel{Recipient: strings.TrimSpace(recipient), Area: area, Grams: grams, Fee: fee, Status: Waiting}
	if p.Recipient == "" {
		return Parcel{}, FieldError{"recipient", "must not be empty"}
	}
	if err := p.SetCash(cash); err != nil {
		return Parcel{}, err
	}
	return p, nil
}

// SetCash changes the amount that the courier collects. 0 means already paid.
func (p *Parcel) SetCash(cash int) error {
	if cash < 0 {
		return FieldError{"cash", "must not be below 0"}
	}
	p.Cash = cash
	return nil
}

// MoveTo gives the parcel a new status, if that step is allowed.
func (p *Parcel) MoveTo(status Status, now time.Time) error {
	if !slices.Contains(next[p.Status], status) {
		return StepError{From: p.Status, To: status}
	}
	p.Status = status
	if status == Delivered {
		p.Delivered = now
	}
	return nil
}
