package main

import (
	"fmt"
	"sync"
	"time"
)

func main() {
	// Two couriers share the parcels of one channel
	parcels := make(chan int)
	done := make(chan string, 6) // Has room, so nobody waits to send
	var wg sync.WaitGroup
	for _, name := range []string{"Arif", "Sadia"} {
		wg.Go(func() {
			for id := range parcels { // Ends when the channel is closed and empty
				time.Sleep(10 * time.Millisecond)
				done <- fmt.Sprint(name, " delivered ", id)
			}
		})
	}
	for id := 1001; id <= 1006; id++ {
		parcels <- id // Waits until a courier takes it
	}
	close(parcels)
	wg.Wait()
	close(done)
	for line := range done {
		fmt.Println(line)
	}

	// select takes the first channel that is ready
	answer := make(chan string)
	time.AfterFunc(50*time.Millisecond, func() { answer <- "the customer is at home" })
	for _, limit := range []time.Duration{20 * time.Millisecond, time.Second} {
		select {
		case text := <-answer:
			fmt.Println("Answer:", text)
		case <-time.After(limit):
			fmt.Println("No answer after", limit)
		}
	}
}
