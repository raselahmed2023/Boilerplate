// Command report adds up the parcels of all branches.
package main

import (
	"context"
	"flag"
	"fmt"
	"io"
	"os"
	"os/signal"
	"time"

	"example.com/parcel-desk/internal/report"
)

func main() {
	limit := flag.Duration("limit", 5*time.Second, "how long to wait for all branches")
	flag.Parse()

	// Ctrl+C or the time limit cancels ctx, and that stops every request.
	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt)
	ctx, cancel := context.WithTimeout(ctx, *limit)
	err := run(ctx, os.Stdout, flag.Args())
	cancel()
	stop()

	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
}

func run(ctx context.Context, out io.Writer, sources []string) error {
	if len(sources) == 0 {
		sources = []string{"data/mirpur.json", "data/uttara.json", "data/khulna.json"}
	}

	branches, err := report.Load(ctx, sources)
	if err != nil {
		return fmt.Errorf("the report can't be made:\n%w", err)
	}
	report.Write(out, branches)
	return nil
}
