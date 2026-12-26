package main

import (
	"encoding/json"
	"fmt"
	"strings"
	"time"
)

type Parcel struct {
	ID        int       `json:"id"`
	Recipient string    `json:"recipient"`
	Note      string    `json:"note,omitempty"`
	Delivered time.Time `json:"delivered,omitzero"`
	secret    string    // A small letter: never part of the JSON
}

func main() {
	p := Parcel{ID: 1001, Recipient: "Nusrat Jahan", secret: "only for us"}
	text, err := json.Marshal(p)
	fmt.Println(string(text), err)

	p.Note = "Call first"
	p.Delivered = time.Date(2026, time.December, 20, 11, 20, 0, 0, time.UTC)
	text, _ = json.MarshalIndent(p, "", "  ")
	fmt.Println(string(text))

	// The other way round: a missing field stays as it is
	var read Parcel
	err = json.Unmarshal([]byte(`{"id": 7, "recipient": "রাফি", "color": "red"}`), &read)
	fmt.Println(read.ID, read.Recipient, read.Delivered.IsZero(), err)

	// Stricter: unknown fields and wrong types are errors
	for _, input := range []string{`{"color": "red"}`, `{"id": "seven"}`, `{"id": 7`} {
		decoder := json.NewDecoder(strings.NewReader(input))
		decoder.DisallowUnknownFields()
		fmt.Println(decoder.Decode(&read))
	}

	var list []Parcel
	none, _ := json.Marshal(list)
	empty, _ := json.Marshal([]Parcel{})
	fmt.Println(string(none), string(empty))
}
