package main

import (
	"errors"
	"fmt"
)

// Two results: a value and an error
func share(cash, couriers int) (int, error) {
	if couriers == 0 {
		return 0, errors.New("there is no courier")
	}
	return cash / couriers, nil
}

func sum(prices ...int) int { // Any number of values
	total := 0
	for _, price := range prices {
		total += price
	}
	return total
}

// counter returns a function that remembers its own number
func counter(start int) func() int {
	return func() int {
		start++
		return start
	}
}

func main() {
	fmt.Println(share(900, 3))
	fmt.Println(share(900, 0))

	fmt.Println(sum(), sum(60, 90), sum([]int{60, 90, 130}...))

	mirpur, khulna := counter(1000), counter(5000)
	fmt.Println(mirpur(), mirpur(), khulna(), mirpur())

	defer fmt.Println("1. deferred first, so it runs last")
	defer fmt.Println("2. deferred second")
	fmt.Println("The last line of main")
}
