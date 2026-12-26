package main

import (
	"fmt"
	"slices"
)

func main() {
	tour := []string{"Mirpur", "Uttara", "Banani"}
	tour = append(tour, "Gulshan")
	fmt.Println(tour, len(tour), "first:", tour[0], "last:", tour[len(tour)-1])
	fmt.Println(tour[1:3], tour[:2], tour[2:]) // The end is not included

	// The capacity grows in steps when there is no more room
	var fees []int
	for i := range 6 {
		fees = append(fees, 60+i*10)
		fmt.Printf("len %d cap %d | ", len(fees), cap(fees))
	}
	fmt.Println()

	// A part shares its items with the whole slice
	part := fees[:2]
	part[0] = 999
	fmt.Println("shared:", fees)

	own := slices.Clone(fees)
	own[0] = 60
	fmt.Println("copy:  ", own, "original:", fees[0])

	slices.Sort(own)
	fmt.Println(slices.Max(own), slices.Contains(own, 80), slices.Index(own, 80))
	own = slices.Delete(own, 0, 2) // Without the items 0 and 1
	fmt.Println(own)

	var nothing []int // nil, but it works like an empty slice
	fmt.Println(nothing == nil, len(nothing), append(nothing, 1))
}
