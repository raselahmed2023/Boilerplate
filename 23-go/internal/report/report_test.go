package report

import (
	"context"
	"errors"
	"maps"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"example.com/parcel-desk/internal/parcel"
)

func file(t *testing.T, name, text string) string {
	t.Helper()
	path := filepath.Join(t.TempDir(), name)
	if err := os.WriteFile(path, []byte(text), 0o600); err != nil {
		t.Fatal(err)
	}
	return path
}

func server(t *testing.T, handler http.HandlerFunc) string {
	t.Helper()
	s := httptest.NewServer(handler)
	t.Cleanup(s.Close)
	return s.URL + "/parcels"
}

func TestLoadKeepsTheOrderOfTheSources(t *testing.T) {
	slow := server(t, func(w http.ResponseWriter, _ *http.Request) {
		time.Sleep(50 * time.Millisecond)
		w.Write([]byte(`[{"id": 1}]`))
	})
	quick := file(t, "khulna.json", `[{"id": 2}, {"id": 3}]`)

	branches, err := Load(t.Context(), []string{slow, quick})
	if err != nil {
		t.Fatal(err)
	}
	if len(branches[0].Parcels) != 1 || len(branches[1].Parcels) != 2 {
		t.Errorf("got %+v", branches)
	}
}

func TestLoadNamesEveryProblem(t *testing.T) {
	closed := server(t, http.NotFound)
	broken := file(t, "broken.json", "[")

	_, err := Load(t.Context(), []string{closed, broken, "missing.json"})
	if !errors.Is(err, os.ErrNotExist) {
		t.Errorf("the missing file is not in %v", err)
	}
	for _, part := range []string{"404 Not Found", "broken.json", "missing.json"} {
		if !strings.Contains(err.Error(), part) {
			t.Errorf("%q is not in %q", part, err)
		}
	}
}

func TestLoadStopsWhenTheTimeIsOver(t *testing.T) {
	silent := server(t, func(_ http.ResponseWriter, r *http.Request) { <-r.Context().Done() })
	ctx, cancel := context.WithTimeout(t.Context(), 50*time.Millisecond)
	defer cancel()

	if _, err := Load(ctx, []string{silent}); !errors.Is(err, context.DeadlineExceeded) {
		t.Errorf("got the error %v", err)
	}
}

func TestSumBy(t *testing.T) {
	type taka int
	words := []string{"rug", "lamp", "rice", "tea"}
	length := func(s string) int { return len(s) }

	got := SumBy(words, length, func(string) taka { return 10 })
	if want := map[int]taka{3: 20, 4: 20}; !maps.Equal(got, want) {
		t.Errorf("got %v, want %v", got, want)
	}
}

func TestWrite(t *testing.T) {
	var out strings.Builder
	Write(&out, []Branch{
		{"http://localhost:8080/parcels", []parcel.Parcel{{Area: parcel.Dhaka, Grams: 1500, Cash: 1250, Fee: 80, Status: parcel.Delivered}}},
		{`data\khulna.json`, []parcel.Parcel{{Area: parcel.Outside, Grams: 900, Cash: 500, Fee: 130, Status: parcel.Waiting}}},
	})
	want := `Branch          Parcels  Delivered     Weight      Cash
localhost:8080        1          1     1.5 kg     ৳1250
khulna                1          0     0.9 kg        ৳0
all                   2          1     2.4 kg     ৳1250

Area            Parcels       Fees
dhaka                 1        ৳80
outside               1       ৳130
`
	if out.String() != want {
		t.Errorf("got\n%s\nwant\n%s", out.String(), want)
	}
}
