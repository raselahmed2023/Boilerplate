package main

import "fmt"

func main() {
	weights := []int{800, 2600, 0, 5200}

	for i, grams := range weights {
		if grams == 0 {
			fmt.Println("Parcel", i, "has no weight, skipped")
			continue
		}
		// Only one word for all loops: this one runs while the condition is true
		fee := 60
		for left := grams - 1000; left > 0; left -= 1000 {
			fee += 20
		}
		fmt.Printf("Parcel %d: %d g costs ৳%d\n", i, grams, fee)
	}

	for hour := range 3 { // 0, 1, 2
		fmt.Print("Tour ", hour+1, "  ")
	}
	fmt.Println()

	for _, status := range []string{"waiting", "returned", "lost"} {
		switch status {
		case "waiting", "on-the-way":
			fmt.Println(status, "-> still our job")
		case "delivered", "returned":
			fmt.Println(status, "-> done")
		default:
			fmt.Println(status, "-> unknown")
		}
	}

	if half := len(weights) / 2; half > 1 { // half exists only in this if
		fmt.Println("Two couriers,", half, "parcels each")
	}
}
