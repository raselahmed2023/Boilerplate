package main

import "fmt"

type Parcel struct {
	Recipient string
	Cash      int
}

func payCopy(p Parcel) { p.Cash = 0 } // Changes only its own copy

func pay(p *Parcel) { p.Cash = 0 } // Changes the original

// discount is optional: nil means that nobody said anything about it
func price(fee int, discount *int) int {
	if discount == nil {
		return fee
	}
	return fee - *discount
}

func main() {
	fee := 60
	address := &fee // The address of fee
	*address = 80   // Changes the value at that address
	fmt.Println(fee, *address)

	p := Parcel{Recipient: "Mim Akter", Cash: 680}
	payCopy(p)
	fmt.Println("after payCopy:", p.Cash)
	pay(&p)
	fmt.Println("after pay:    ", p.Cash)

	// Two pointers to the same parcel
	a, b := &p, &p
	a.Recipient = "Rafi Islam"
	fmt.Println(b.Recipient, a == b)

	fmt.Println(price(90, nil), price(90, new(15)), price(90, new(0)))

	var missing *Parcel
	fmt.Println(missing == nil)
	// fmt.Println(missing.Cash) // Remove the first two slashes and read the error
}
