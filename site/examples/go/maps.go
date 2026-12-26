package main

import (
	"fmt"
	"maps"
	"slices"
)

func main() {
	fees := map[string]int{"dhaka": 60, "suburbs": 90}
	fees["outside"] = 130
	fmt.Println(len(fees), fees["dhaka"], fees)

	// A missing key gives 0. The second value tells you if it exists.
	fmt.Println(fees["moon"])
	if fee, ok := fees["moon"]; ok {
		fmt.Println("The fee is", fee)
	} else {
		fmt.Println("We don't deliver there")
	}

	// Counting: a new key starts with 0
	count := map[string]int{}
	for _, area := range []string{"dhaka", "outside", "dhaka", "suburbs", "dhaka"} {
		count[area]++
	}

	// The order of range is random, so sort the keys
	for _, area := range slices.Sorted(maps.Keys(count)) {
		fmt.Printf("%-8s parcels: %d, fees: ৳%d\n", area, count[area], count[area]*fees[area])
	}

	delete(count, "outside")
	delete(count, "moon") // No error, although it isn't there
	fmt.Println(count)

	// A key can also be a struct, and a value can be a slice
	type place struct{ Row, Shelf int }
	store := map[place][]string{{1, 4}: {"P-1001"}}
	store[place{1, 4}] = append(store[place{1, 4}], "P-1002")
	fmt.Println(store)
}
