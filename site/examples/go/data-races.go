package main

import (
	"fmt"
	"runtime"
	"sync"
	"sync/atomic"
)

// Desk protects its map with a lock
type Desk struct {
	mu     sync.Mutex
	counts map[string]int
}

func (d *Desk) Add(area string) {
	d.mu.Lock()
	defer d.mu.Unlock()
	d.counts[area]++
}

func together(work func()) {
	var wg sync.WaitGroup
	for range 1000 {
		wg.Go(work)
	}
	wg.Wait()
}

func main() {
	unsafe := 0
	together(func() { // 1,000 goroutines run this
		old := unsafe // Read ...
		runtime.Gosched()
		unsafe = old + 1 // ... and write: another goroutine may have been faster
	})
	fmt.Println("without protection:", unsafe, "of 1000")

	var safe atomic.Int64
	together(func() { safe.Add(1) })
	fmt.Println("with atomic:       ", safe.Load())
	desk := Desk{counts: map[string]int{}}
	together(func() { desk.Add("dhaka") })
	fmt.Println("with a mutex:      ", desk.counts["dhaka"])
}
