package report

import (
	"fmt"
	"io"
	"maps"
	"path"
	"slices"
	"strings"

	"example.com/parcel-desk/internal/parcel"
)

// Write prints one table by branch and one by area.
func Write(out io.Writer, branches []Branch) {
	var all []parcel.Parcel

	fmt.Fprintf(out, "%-14s%9s%11s%11s%10s\n", "Branch", "Parcels", "Delivered", "Weight", "Cash")
	for _, branch := range branches {
		writeLine(out, branch.name(), branch.Parcels)
		all = append(all, branch.Parcels...)
	}
	writeLine(out, "all", all)

	area := func(p parcel.Parcel) parcel.Area { return p.Area }
	count := SumBy(all, area, func(parcel.Parcel) int { return 1 })
	fees := SumBy(all, area, func(p parcel.Parcel) int { return p.Fee })

	fmt.Fprintf(out, "\n%-14s%9s%11s\n", "Area", "Parcels", "Fees")
	for _, name := range slices.Sorted(maps.Keys(count)) {
		fmt.Fprintf(out, "%-14s%9d%11s\n", name, count[name], taka(fees[name]))
	}
}

func writeLine(out io.Writer, name string, parcels []parcel.Parcel) {
	var delivered, grams, cash int
	for _, p := range parcels {
		grams += p.Grams
		if p.Status == parcel.Delivered {
			delivered++
			cash += p.Cash
		}
	}
	kilos := float64(grams) / 1000
	fmt.Fprintf(out, "%-14s%9d%11d%8.1f kg%10s\n", name, len(parcels), delivered, kilos, taka(cash))
}

// name turns "data/khulna.json" into "khulna". An address keeps its server.
func (b Branch) name() string {
	if _, address, ok := strings.Cut(b.Source, "://"); ok {
		server, _, _ := strings.Cut(address, "/")
		return server
	}
	file := path.Base(strings.ReplaceAll(b.Source, `\`, "/"))
	return strings.TrimSuffix(file, ".json")
}

func taka(amount int) string {
	return fmt.Sprintf("৳%d", amount)
}
