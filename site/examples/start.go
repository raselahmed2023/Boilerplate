package main

import "fmt"

func main() {
	prices := []int{450, 1200, 85}
	total := 0
	for _, price := range prices {
		total += price
	}
	fmt.Printf("%d items cost ৳%d\n", len(prices), total)
}
