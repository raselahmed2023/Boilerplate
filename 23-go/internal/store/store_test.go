package store

import (
	"errors"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"testing"

	"example.com/parcel-desk/internal/parcel"
)

func everything(parcel.Parcel) bool { return true }

func open(t *testing.T, path string) *Store {
	t.Helper()
	s, err := Open(path)
	if err != nil {
		t.Fatal(err)
	}
	return s
}

func add(t *testing.T, s *Store, recipient string) parcel.Parcel {
	t.Helper()
	p, err := s.Add(parcel.Parcel{Recipient: recipient, Status: parcel.Waiting})
	if err != nil {
		t.Fatal(err)
	}
	return p
}

func TestParcelsAreStillThereAfterARestart(t *testing.T) {
	path := filepath.Join(t.TempDir(), "parcels.json")
	add(t, open(t, path), "Nusrat Jahan")

	again := open(t, path)
	p, err := again.Get(1001)
	if err != nil || p.Recipient != "Nusrat Jahan" {
		t.Fatalf("got %+v and the error %v", p, err)
	}
	if next := add(t, again, "Rafi Islam"); next.ID != 1002 {
		t.Errorf("the next number is %d, want 1002", next.ID)
	}
}

func TestListIsSortedAndNeverNil(t *testing.T) {
	s := open(t, filepath.Join(t.TempDir(), "parcels.json"))
	if list := s.List(everything); list == nil || len(list) != 0 {
		t.Errorf("an empty store lists %#v", list)
	}
	for range 20 {
		add(t, s, "Mim Akter")
	}
	for i, p := range s.List(everything) {
		if p.ID != 1001+i {
			t.Fatalf("place %d has the number %d", i, p.ID)
		}
	}
}

func TestAFailedChangeLeavesTheParcelAlone(t *testing.T) {
	s := open(t, filepath.Join(t.TempDir(), "parcels.json"))
	p := add(t, s, "Mim Akter")
	refused := errors.New("refused")

	_, err := s.Update(p.ID, func(p *parcel.Parcel) error {
		p.Recipient = "somebody else"
		return refused
	})
	if !errors.Is(err, refused) {
		t.Errorf("got the error %v", err)
	}
	if now, _ := s.Get(p.ID); now != p {
		t.Errorf("the parcel is now %+v", now)
	}
	if _, err := s.Update(7, nil); !errors.Is(err, parcel.ErrNotFound) {
		t.Errorf("an unknown number gives the error %v", err)
	}
}

func TestNothingIsKeptIfSavingFails(t *testing.T) {
	s := open(t, filepath.Join(t.TempDir(), "no-such-folder", "parcels.json"))
	if _, err := s.Add(parcel.Parcel{}); err == nil {
		t.Fatal("saving into a missing folder worked")
	}
	if list := s.List(everything); len(list) != 0 {
		t.Errorf("the store still has %+v", list)
	}
}

func TestABrokenFileIsReported(t *testing.T) {
	path := filepath.Join(t.TempDir(), "parcels.json")
	if err := os.WriteFile(path, []byte("[{"), 0o600); err != nil {
		t.Fatal(err)
	}
	if _, err := Open(path); err == nil || !strings.Contains(err.Error(), "parcels.json") {
		t.Errorf("got the error %v, want one that names the file", err)
	}
}

// Run this with go test -race, so that Go also reports unprotected access.
func TestManyShopsAddAtTheSameTime(t *testing.T) {
	s := open(t, filepath.Join(t.TempDir(), "parcels.json"))
	const shops = 50

	var wg sync.WaitGroup
	for range shops {
		wg.Go(func() {
			if _, err := s.Add(parcel.Parcel{Recipient: "Arif Hossain"}); err != nil {
				t.Error(err)
			}
			s.List(everything)
		})
	}
	wg.Wait()

	list := s.List(everything)
	if len(list) != shops || list[shops-1].ID != 1000+shops {
		t.Errorf("%d parcels were kept, want %d with different numbers", len(list), shops)
	}
}
