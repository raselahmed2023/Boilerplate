package notify

import (
	"bytes"
	"context"
	"log/slog"
	"strings"
	"sync"
	"testing"
	"testing/synctest"
	"time"
)

// fakeSender remembers the messages instead of sending them.
type fakeSender struct {
	sent []string
}

func (f *fakeSender) Send(_ context.Context, m Message) error {
	f.sent = append(f.sent, m.Text)
	return nil
}

// silentSender is a provider that never answers.
type silentSender struct{}

func (silentSender) Send(ctx context.Context, _ Message) error {
	<-ctx.Done()
	return ctx.Err()
}

func TestTheLastMessagesAreSentBeforeRunReturns(t *testing.T) {
	sender := &fakeSender{}
	queue := NewQueue(5, sender, slog.New(slog.DiscardHandler))
	ctx, cancel := context.WithCancel(context.Background())

	for _, text := range []string{"one", "two", "three"} {
		queue.Add(Message{Text: text})
	}
	cancel()
	queue.Run(ctx)

	if got := strings.Join(sender.sent, " "); got != "one two three" {
		t.Errorf("sent %q", got)
	}
}

func TestAddDoesNotWaitForAFullQueue(t *testing.T) {
	var log bytes.Buffer
	queue := NewQueue(1, &fakeSender{}, slog.New(slog.NewTextHandler(&log, nil)))

	queue.Add(Message{To: "Rafi Islam"})
	queue.Add(Message{To: "Mim Akter"}) // Nobody empties the queue

	if !strings.Contains(log.String(), "Mim Akter") {
		t.Errorf("the lost message is not in the log: %q", log.String())
	}
}

// synctest uses a clock that jumps ahead, so this test needs no real seconds.
func TestASilentProviderIsGivenUp(t *testing.T) {
	synctest.Test(t, func(t *testing.T) {
		queue := NewQueue(1, silentSender{}, slog.New(slog.DiscardHandler))
		ctx, cancel := context.WithCancel(t.Context())
		started := time.Now()

		var wg sync.WaitGroup
		wg.Go(func() { queue.Run(ctx) })
		queue.Add(Message{Text: "hello"})
		synctest.Wait()
		cancel()
		wg.Wait()

		if took := time.Since(started); took != sendLimit {
			t.Errorf("the queue waited %v, want %v", took, sendLimit)
		}
	})
}
