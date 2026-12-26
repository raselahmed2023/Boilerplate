package main

import (
	"fmt"
	"strconv"
)

type Area string // A new type, based on string

const vatPercent = 15

func main() {
	fee := 60          // Go finds the type: int
	var weight float64 // No value yet, so it is 0
	var note string    // ""
	var paid bool      // false
	area := Area("dhaka")
	fmt.Printf("%d %v %q %v %v\n", fee, weight, note, paid, area)
	fmt.Printf("%T %T %T\n", fee, weight, area)

	// Whole numbers stay whole
	grams := 1500
	fmt.Println(grams/1000, float64(grams)/1000, "remainder", grams%1000)
	fmt.Println("VAT:", fee*vatPercent/100)

	// Text and numbers
	number, err := strconv.Atoi("42")
	fmt.Println(number+1, err)
	_, err = strconv.Atoi("4 parcels")
	fmt.Println(err)

	// One Bangla letter needs three bytes
	city := "ঢাকা"
	fmt.Println(len(city), "bytes,", len([]rune(city)), "characters")
	for position, letter := range city {
		fmt.Printf("%d:%c ", position, letter)
	}
	fmt.Println()
}
