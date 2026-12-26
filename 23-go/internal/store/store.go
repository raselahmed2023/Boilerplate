// Package store keeps the parcels in memory and in one JSON file.
package store

import (
	"cmp"
	"encoding/json"
	"errors"
	"fmt"
	"io/fs"
	"maps"
	"os"
	"slices"
	"sync"

	"example.com/parcel-desk/internal/parcel"
)

const firstID = 1001

// Store can be used by many requests at the same time.
type Store struct {
	path string

	mu      sync.RWMutex // Protects everything below
	parcels map[int]parcel.Parcel
	lastID  int
}

// Open reads the file, or starts empty if there is no file yet.
func Open(path string) (*Store, error) {
	s := &Store{path: path, parcels: make(map[int]parcel.Parcel), lastID: firstID - 1}

	data, err := os.ReadFile(path)
	if errors.Is(err, fs.ErrNotExist) {
		return s, nil
	}
	if err != nil {
		return nil, fmt.Errorf("open the parcels: %w", err)
	}

	var saved []parcel.Parcel
	if err := json.Unmarshal(data, &saved); err != nil {
		return nil, fmt.Errorf("read the parcels in %s: %w", path, err)
	}
	for _, p := range saved {
		s.parcels[p.ID] = p
		s.lastID = max(s.lastID, p.ID)
	}
	return s, nil
}

// List returns the parcels that keep chooses, sorted by number.
func (s *Store) List(keep func(parcel.Parcel) bool) []parcel.Parcel {
	s.mu.RLock()
	defer s.mu.RUnlock()

	list := []parcel.Parcel{}
	for _, p := range s.parcels {
		if keep(p) {
			list = append(list, p)
		}
	}
	slices.SortFunc(list, byID)
	return list
}

// Get returns one parcel, or parcel.ErrNotFound.
func (s *Store) Get(id int) (parcel.Parcel, error) {
	s.mu.RLock()
	defer s.mu.RUnlock()

	p, ok := s.parcels[id]
	if !ok {
		return parcel.Parcel{}, parcel.ErrNotFound
	}
	return p, nil
}

// Add gives the parcel its number and saves it.
func (s *Store) Add(p parcel.Parcel) (parcel.Parcel, error) {
	s.mu.Lock()
	defer s.mu.Unlock()

	p.ID = s.lastID + 1
	s.parcels[p.ID] = p
	if err := s.save(); err != nil {
		delete(s.parcels, p.ID)
		return parcel.Parcel{}, err
	}
	s.lastID = p.ID
	return p, nil
}

// Update lets change work on a copy of one parcel. The copy replaces the
// parcel only if change and saving both succeed.
func (s *Store) Update(id int, change func(*parcel.Parcel) error) (parcel.Parcel, error) {
	s.mu.Lock()
	defer s.mu.Unlock()

	old, ok := s.parcels[id]
	if !ok {
		return parcel.Parcel{}, parcel.ErrNotFound
	}
	changed := old
	if err := change(&changed); err != nil {
		return parcel.Parcel{}, err
	}
	s.parcels[id] = changed
	if err := s.save(); err != nil {
		s.parcels[id] = old
		return parcel.Parcel{}, err
	}
	return changed, nil
}

// save writes a new file and then swaps it with the old one. If the disk is
// full, the old file is still there. The caller holds the lock.
func (s *Store) save() error {
	list := slices.SortedFunc(maps.Values(s.parcels), byID)
	data, err := json.MarshalIndent(list, "", "  ")
	if err != nil {
		return fmt.Errorf("save the parcels: %w", err)
	}
	temporary := s.path + ".tmp"
	if err := os.WriteFile(temporary, data, 0o600); err != nil {
		return fmt.Errorf("save the parcels: %w", err)
	}
	if err := os.Rename(temporary, s.path); err != nil {
		return fmt.Errorf("save the parcels: %w", err)
	}
	return nil
}

func byID(a, b parcel.Parcel) int {
	return cmp.Compare(a.ID, b.ID)
}
