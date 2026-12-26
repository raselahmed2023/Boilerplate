// Package notify sends messages to customers in the background, so that no
// request has to wait for them.
package notify

import (
	"context"
	"log/slog"
	"time"
)

// Message is a short text for one customer.
type Message struct {
	To   string
	Text string
}

// Sender delivers one message, for example by SMS.
type Sender interface {
	Send(ctx context.Context, m Message) error
}

const sendLimit = 5 * time.Second

// Queue keeps messages until Run has sent them.
type Queue struct {
	messages chan Message
	sender   Sender
	log      *slog.Logger
}

// NewQueue returns a queue with room for size messages.
func NewQueue(size int, sender Sender, log *slog.Logger) *Queue {
	return &Queue{messages: make(chan Message, size), sender: sender, log: log}
}

// Add never waits. If the queue is full, the message is dropped.
func (q *Queue) Add(m Message) {
	select {
	case q.messages <- m:
	default:
		q.log.Warn("the queue is full, a message is lost", "to", m.To)
	}
}

// Run sends one message after another until ctx is cancelled. Then it sends
// what is still in the queue and returns.
func (q *Queue) Run(ctx context.Context) {
	for {
		select {
		case m := <-q.messages:
			q.send(ctx, m)
		case <-ctx.Done():
			for len(q.messages) > 0 {
				q.send(ctx, <-q.messages)
			}
			return
		}
	}
}

// send gives each message its own time limit. WithoutCancel lets the last
// messages leave even though ctx is already cancelled.
func (q *Queue) send(ctx context.Context, m Message) {
	ctx, cancel := context.WithTimeout(context.WithoutCancel(ctx), sendLimit)
	defer cancel()

	if err := q.sender.Send(ctx, m); err != nil {
		q.log.Error("a message was not sent", "to", m.To, "error", err)
	}
}

// LogSender only writes the messages into the log. Replace it with a type that
// calls your SMS provider.
type LogSender struct {
	Log *slog.Logger
}

func (s LogSender) Send(_ context.Context, m Message) error {
	s.Log.Info("message", "to", m.To, "text", m.Text)
	return nil
}
