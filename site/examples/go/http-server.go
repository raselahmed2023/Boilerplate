package main

import (
	"fmt"
	"net/http"
	"net/http/httptest"
)

// A real server needs a sync.Mutex here, because handlers run at the same time
var parcels = map[string]string{"1001": "waiting", "1002": "delivered"}

func show(w http.ResponseWriter, r *http.Request) {
	status, ok := parcels[r.PathValue("id")]
	if !ok {
		http.Error(w, "no such parcel", http.StatusNotFound)
		return // Without this line, the code below would run too
	}
	fmt.Fprintln(w, "status:", status)
}

func create(w http.ResponseWriter, r *http.Request) {
	id := r.URL.Query().Get("id")
	parcels[id] = "waiting"
	w.Header().Set("Location", "/parcels/"+id)
	w.WriteHeader(http.StatusCreated)
	fmt.Fprintln(w, "taken")
}

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /parcels/{id}", show)
	mux.HandleFunc("POST /parcels", create)

	// A real program calls http.ListenAndServe("localhost:8080", mux).
	// Here httptest plays the browser, so no network is needed.
	for _, request := range [][2]string{
		{"GET", "/parcels/1001"}, {"GET", "/parcels/9"}, {"POST", "/parcels?id=9"},
		{"GET", "/parcels/9"}, {"DELETE", "/parcels/9"}, {"GET", "/orders"},
	} {
		answer := httptest.NewRecorder()
		mux.ServeHTTP(answer, httptest.NewRequest(request[0], request[1], nil))
		fmt.Printf("%-6s %-15s %d %s", request[0], request[1], answer.Code, answer.Body)
	}
}
