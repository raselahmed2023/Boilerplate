package main

import (
	"context"
	"errors"
	"fmt"
	"time"
)

// ask waits for a branch, but not longer than ctx allows
func ask(ctx context.Context, branch string, needs time.Duration) (string, error) {
	select {
	case <-time.After(needs):
		return branch + ": 12 parcels", nil
	case <-ctx.Done():
		return "", fmt.Errorf("%s: %w", branch, ctx.Err())
	}
}

func main() {
	ctx, cancel := context.WithTimeout(context.Background(), 100*time.Millisecond)
	defer cancel()

	fmt.Println(ask(ctx, "Mirpur", 20*time.Millisecond))
	_, err := ask(ctx, "Khulna", 5*time.Second) // Doesn't take five seconds
	fmt.Println(err, "| time limit:", errors.Is(err, context.DeadlineExceeded))

	// One cancel stops everything that was made from this context
	parent, stopAll := context.WithCancel(context.Background())
	child, stopChild := context.WithTimeout(parent, time.Hour)
	defer stopChild()
	fmt.Println("before:", parent.Err(), child.Err())
	stopAll()
	fmt.Println("after: ", parent.Err(), "/", child.Err())

	// A goroutine that ends when nobody needs it any more
	ctx, stop := context.WithTimeout(context.Background(), 55*time.Millisecond)
	defer stop()
	for tour := 1; ctx.Err() == nil; tour++ {
		fmt.Println("Tour", tour)
		_, _ = ask(ctx, "Uttara", 20*time.Millisecond)
	}
	fmt.Println("The day is over:", ctx.Err())
}
