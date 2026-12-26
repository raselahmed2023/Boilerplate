package main

import (
	"fmt"
	mathrand "math/rand/v2" // Version 2 is part of the path. The new name avoids a mix-up
	"path"
	"runtime"
	"strings"
)

// The go.mod of a project, as text
const goMod = `module example.com/parcel-desk

go 1.27

require golang.org/x/text v0.30.0
`

func main() {
	fmt.Println("Built with", runtime.Version())
	var module string
	for line := range strings.Lines(goMod) {
		words := strings.Fields(line)
		if len(words) == 0 {
			continue
		}
		switch words[0] {
		case "module":
			module = words[1]
			fmt.Println("Name of the module:", module)
		case "go":
			fmt.Println("Go version:", words[1])
		case "require":
			fmt.Println("Needs:", words[1], "in version", words[2])
		}
	}

	// An import path is the module plus the folder
	for _, folder := range []string{"internal/parcel", "cmd/report"} {
		importPath := path.Join(module, folder)
		private := strings.Contains(importPath, "/internal/")
		fmt.Printf("%-40s private: %v\n", importPath, private)
	}
	fmt.Println("A number from math/rand/v2 below 10:", mathrand.IntN(10))
}
