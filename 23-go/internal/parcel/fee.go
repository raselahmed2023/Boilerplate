package parcel

import "fmt"

const (
	maxGrams      = 30_000
	includedGrams = 1000 // The first kilogram costs nothing extra
	extraKiloFee  = 20
)

// Fee returns the delivery charge in ৳ for an area and a weight.
func Fee(area Area, grams int) (int, error) {
	if grams < 1 || grams > maxGrams {
		return 0, FieldError{"grams", fmt.Sprintf("must be between 1 and %d", maxGrams)}
	}

	var fee int
	switch area {
	case Dhaka:
		fee = 60
	case Suburbs:
		fee = 90
	case Outside:
		fee = 130
	default:
		return 0, FieldError{"area", "must be dhaka, suburbs or outside"}
	}

	// Every kilogram after the first one costs extra, also if it isn't full.
	for left := grams - includedGrams; left > 0; left -= 1000 {
		fee += extraKiloFee
	}
	return fee, nil
}
