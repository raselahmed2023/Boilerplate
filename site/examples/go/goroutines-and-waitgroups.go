package main

import (
	"fmt"
	"sync"
	"time"
)

// ask stands for a request to a branch. It takes some time.
func ask(branch string, wait time.Duration) string {
	time.Sleep(wait)
	return branch + " answered"
}

func main() {
	branches := []string{"Mirpur", "Uttara", "Khulna", "Sylhet"}

	started := time.Now()
	for _, branch := range branches {
		ask(branch, 100*time.Millisecond)
	}
	fmt.Println("One after another:", time.Since(started).Round(100*time.Millisecond))

	started = time.Now()
	answers := make([]string, len(branches)) // One place for each goroutine
	var wg sync.WaitGroup
	for i, branch := range branches {
		wg.Go(func() {
			answers[i] = ask(branch, 100*time.Millisecond)
		})
	}
	wg.Wait() // Remove this line and see what is in answers
	fmt.Println("All at once:      ", time.Since(started).Round(100*time.Millisecond))
	fmt.Printf("%q\n", answers)

	// Nobody can say in which order goroutines run. The Go Playground saves its
	// answers, so change the word below to see if another run differs
	for i := range 5 {
		wg.Go(func() { fmt.Print("courier ", i, "  ") })
	}
	wg.Wait()
	fmt.Println()
}
