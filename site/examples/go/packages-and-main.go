package main // This package becomes a program

import (
	"fmt"
	"os"
	"strings"
	"time"
)

// openingHours starts with a small letter, so only this package can use it.
const openingHours = "9 am to 8 pm"

func main() {
	fmt.Println("The parcel desk is open from", openingHours)

	// The name of the package comes first, then a name with a capital letter
	fmt.Println(strings.ToUpper("dhaka"), strings.Repeat("=", 10))
	fmt.Println("One day has", time.Duration(24)*time.Hour)

	sayGoodbye("Mim") // Defined below. The order in the file doesn't matter

	if len(os.Args) > 10 {
		os.Exit(1) // Any number except 0 tells the terminal that something failed
	}
	fmt.Println("The program ends when main ends")
}

func sayGoodbye(name string) {
	fmt.Printf("Goodbye, %s!\n", name)
}
