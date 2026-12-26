package main

import (
	"cmp"
	"fmt"
)

// Largest works with every type that has <
func Largest[T cmp.Ordered](first T, rest ...T) T {
	for _, value := range rest {
		first = max(first, value)
	}
	return first
}

// Map turns each item into something else, often of another type
func Map[In, Out any](items []In, change func(In) Out) []Out {
	var result []Out
	for _, item := range items {
		result = append(result, change(item))
	}
	return result
}

// Stack keeps items of one type. The last one comes off first.
type Stack[T any] struct{ items []T }

func (s *Stack[T]) Push(item T) { s.items = append(s.items, item) }
func (s *Stack[T]) Pop() (item T, ok bool) {
	if len(s.items) == 0 {
		return item, false // The zero value of T
	}
	last := len(s.items) - 1
	item, s.items = s.items[last], s.items[:last]
	return item, true
}

func main() {
	fmt.Println(Largest(60, 130, 90), Largest("lamp", "rug", "bag"), Largest(1.5, 0.4))
	fmt.Println(Map([]string{"rug", "lamp"}, func(s string) int { return len(s) }))
	var van Stack[int]
	van.Push(1001)
	fmt.Println(van.Pop())
	fmt.Println(van.Pop())
}
