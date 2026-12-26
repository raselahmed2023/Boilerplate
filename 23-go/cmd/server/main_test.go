package main

import (
	"context"
	"net"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"
)

// freeAddress asks the system for a port that nobody uses.
func freeAddress(t *testing.T) string {
	t.Helper()
	listener, err := net.Listen("tcp", "localhost:0")
	if err != nil {
		t.Fatal(err)
	}
	defer listener.Close()
	return listener.Addr().String()
}

func TestTheServerOpensWorksAndCloses(t *testing.T) {
	address, file := freeAddress(t), filepath.Join(t.TempDir(), "parcels.json")
	ctx, cancel := context.WithCancel(t.Context())
	defer cancel()
	stopped := make(chan error, 1)
	go func() { stopped <- run(ctx, address, file) }()

	post := func() (*http.Response, error) {
		body := strings.NewReader(`{"recipient": "Mim Akter", "area": "suburbs", "grams": 400, "cash": 680}`)
		return http.Post("http://"+address+"/parcels", "application/json", body)
	}
	answer, err := post()
	for try := 0; err != nil && try < 100; try++ {
		time.Sleep(20 * time.Millisecond) // The server needs a moment to start
		answer, err = post()
	}
	if err != nil {
		t.Fatal(err)
	}
	answer.Body.Close()
	if answer.StatusCode != http.StatusCreated {
		t.Errorf("got %s", answer.Status)
	}

	cancel()
	select {
	case err := <-stopped:
		if err != nil {
			t.Errorf("the server closed with the error %v", err)
		}
	case <-time.After(5 * time.Second):
		t.Fatal("the server doesn't close")
	}
	if saved, err := os.ReadFile(file); err != nil || !strings.Contains(string(saved), "Mim Akter") {
		t.Errorf("saved %q and the error %v", saved, err)
	}
}

func TestAUsedAddressIsReported(t *testing.T) {
	listener, err := net.Listen("tcp", "localhost:0")
	if err != nil {
		t.Fatal(err)
	}
	defer listener.Close()
	if err := run(t.Context(), listener.Addr().String(), filepath.Join(t.TempDir(), "parcels.json")); err == nil {
		t.Error("the server started on an address that is in use")
	}
}
