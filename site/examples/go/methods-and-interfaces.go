package main

import "fmt"

// Everything with a method Send fits
type Sender interface {
	Send(to, text string) error
}

type Screen struct{}

func (Screen) Send(to, text string) error {
	fmt.Printf("to %s: %s\n", to, text)
	return nil
}

type SMS struct{ Left int }

// The star is needed because Send changes the number
func (s *SMS) Send(to, text string) error {
	if s.Left == 0 {
		return fmt.Errorf("no SMS left for %s", to)
	}
	s.Left--
	fmt.Println("SMS to", to, "left:", s.Left)
	return nil
}

func tellAll(sender Sender, names ...string) {
	for _, name := range names {
		if err := sender.Send(name, "Your parcel is on the way."); err != nil {
			fmt.Println("Problem:", err)
		}
	}
}

func main() {
	tellAll(Screen{}, "Nusrat")
	tellAll(&SMS{Left: 1}, "Rafi", "Mim")

	for _, value := range []any{Screen{}, 42} {
		_, ok := value.(Sender) // Does the value inside have a method Send?
		fmt.Printf("%T is a sender: %v\n", value, ok)
	}
}
