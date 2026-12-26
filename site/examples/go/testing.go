package main

import (
	"flag"
	"testing"
)

func Fee(grams int) int {
	fee := 60
	for left := grams - 1000; left > 0; left -= 1000 {
		fee += 20
	}
	return fee
}

// In a project, this function is in a file such as fee_test.go
func TestFee(t *testing.T) {
	tests := []struct {
		name        string
		grams, want int
	}{
		{"light", 800, 60},
		{"exactly one kilogram", 1000, 60},
		{"one gram more", 1001, 80}, // Write 60 here to see a test fail
		{"heavy", 5000, 140},
	}
	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			if got := Fee(test.grams); got != test.want {
				t.Errorf("Fee(%d) = %d, want %d", test.grams, got, test.want)
			}
		})
	}
}

// You don't write this part yourself. "go test -v" does it for you.
func main() {
	testing.Init()
	flag.Set("test.v", "true")
	everything := func(_, _ string) (bool, error) { return true, nil }
	testing.Main(everything, []testing.InternalTest{{Name: "TestFee", F: TestFee}}, nil, nil)
}
