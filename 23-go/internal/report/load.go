// Package report collects the parcels of all branches and adds them up.
package report

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"os"
	"strings"
	"sync"

	"example.com/parcel-desk/internal/parcel"
)

// Branch is one office and its parcels.
type Branch struct {
	Source  string
	Parcels []parcel.Parcel
}

// Load reads all sources at the same time and keeps their order. A total
// without one branch would be wrong, so after a failure it returns no branches,
// only the errors of all sources that failed.
func Load(ctx context.Context, sources []string) ([]Branch, error) {
	branches := make([]Branch, len(sources))
	problems := make([]error, len(sources))

	var wg sync.WaitGroup
	for i, source := range sources {
		wg.Go(func() {
			branches[i], problems[i] = read(ctx, source)
		})
	}
	wg.Wait()

	if err := errors.Join(problems...); err != nil {
		return nil, err
	}
	return branches, nil
}

func read(ctx context.Context, source string) (Branch, error) {
	body, err := open(ctx, source)
	if err != nil {
		return Branch{}, err
	}
	defer body.Close()

	branch := Branch{Source: source}
	if err := json.NewDecoder(body).Decode(&branch.Parcels); err != nil {
		return Branch{}, fmt.Errorf("read %s: %w", source, err)
	}
	return branch, nil
}

// open returns a file or the answer of a server. The caller closes it.
func open(ctx context.Context, source string) (io.ReadCloser, error) {
	if !strings.HasPrefix(source, "http://") && !strings.HasPrefix(source, "https://") {
		return os.Open(source)
	}
	request, err := http.NewRequestWithContext(ctx, http.MethodGet, source, nil)
	if err != nil {
		return nil, err
	}
	response, err := http.DefaultClient.Do(request)
	if err != nil {
		return nil, err
	}
	if response.StatusCode != http.StatusOK {
		response.Body.Close()
		return nil, fmt.Errorf("%s answered %s", source, response.Status)
	}
	return response.Body, nil
}
