package main

import "fmt"

type Address struct {
	Area string
	Road string
}

type Parcel struct {
	ID        int
	Recipient string
	Cash      int
	Address   // Embedded: its fields can be used directly
}

func main() {
	p := Parcel{
		ID:        1001,
		Recipient: "Nusrat Jahan",
		Address:   Address{Area: "dhaka", Road: "Road 7"},
	}
	fmt.Println(p.Recipient, p.Area, p.Cash) // Cash was left out, so it is 0
	fmt.Printf("%v\n%+v\n", p, p)

	// Assigning makes a copy
	other := p
	other.ID = 1002
	fmt.Println(p.ID, other.ID, "equal:", p == other)
	other.ID = 1001
	fmt.Println("equal:", p == other)

	// range gives you copies too
	parcels := []Parcel{{ID: 1, Cash: 500}, {ID: 2, Cash: 700}}
	for _, parcel := range parcels {
		parcel.Cash = 0
	}
	fmt.Println("still there:", parcels[0].Cash, parcels[1].Cash)
	for i := range parcels {
		parcels[i].Cash = 0
	}
	fmt.Println("now paid:   ", parcels[0].Cash, parcels[1].Cash)
}
