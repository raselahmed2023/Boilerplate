// Command server is the parcel desk: an HTTP service with JSON.
package main

import (
	"context"
	"flag"
	"log/slog"
	"net/http"
	"os"
	"os/signal"
	"sync"
	"syscall"
	"time"

	"example.com/parcel-desk/internal/api"
	"example.com/parcel-desk/internal/notify"
	"example.com/parcel-desk/internal/store"
)

func main() {
	address := flag.String("address", "localhost:8080", "where the server listens")
	file := flag.String("file", "parcels.json", "where the parcels are kept")
	flag.Parse()

	// Ctrl+C cancels ctx, and that closes the server in good order.
	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	err := run(ctx, *address, *file)
	stop()

	if err != nil {
		slog.Error("the server stopped", "error", err)
		os.Exit(1)
	}
}

func run(ctx context.Context, address, file string) error {
	log := slog.Default()
	parcels, err := store.Open(file)
	if err != nil {
		return err
	}

	// Deferred calls run in reverse order: first stop the queue, then wait
	// until it has sent its last messages.
	queue := notify.NewQueue(100, notify.LogSender{Log: log}, log)
	queueContext, stopQueue := context.WithCancel(context.Background())
	var background sync.WaitGroup
	background.Go(func() { queue.Run(queueContext) })
	defer background.Wait()
	defer stopQueue()

	server := &http.Server{
		Addr:              address,
		Handler:           api.New(parcels, queue.Add, log),
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       10 * time.Second,
		WriteTimeout:      10 * time.Second,
		IdleTimeout:       time.Minute,
	}
	return serve(ctx, server, log)
}

// serve runs the server until it fails or ctx is cancelled.
func serve(ctx context.Context, server *http.Server, log *slog.Logger) error {
	failed := make(chan error, 1)
	go func() { failed <- server.ListenAndServe() }()
	log.Info("the parcel desk opens", "address", "http://"+server.Addr+"/parcels")

	select {
	case err := <-failed:
		return err
	case <-ctx.Done():
		log.Info("the parcel desk closes")
	}

	// Requests that have already started get ten seconds to finish.
	limit, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()
	return server.Shutdown(limit)
}
