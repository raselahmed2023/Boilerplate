package main

import (
	"encoding/json"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"example.com/parcel-desk/internal/parcel"
)

func TestTheReportFromTheReadme(t *testing.T) {
	t.Chdir("../..")
	var out strings.Builder
	if err := run(t.Context(), &out, nil); err != nil {
		t.Fatal(err)
	}
	readme, err := os.ReadFile("README.md")
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(strings.ReplaceAll(string(readme), "\r\n", "\n"), out.String()) {
		t.Errorf("the README shows another report than this one:\n%s", out.String())
	}
}

func TestTheSampleDataFollowsTheRules(t *testing.T) {
	files, err := filepath.Glob("../../data/*.json")
	if err != nil || len(files) != 3 {
		t.Fatalf("found %v and the error %v", files, err)
	}
	for _, file := range files {
		text, err := os.ReadFile(file)
		if err != nil {
			t.Fatal(err)
		}
		var parcels []parcel.Parcel
		if err := json.Unmarshal(text, &parcels); err != nil {
			t.Fatal(err)
		}
		for _, p := range parcels {
			if fee, err := parcel.Fee(p.Area, p.Grams); err != nil || fee != p.Fee {
				t.Errorf("%s, parcel %d: the fee is %d, want %d (%v)", file, p.ID, p.Fee, fee, err)
			}
		}
	}
}
