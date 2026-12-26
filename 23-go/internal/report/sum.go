package report

// Number is every type that can be added up, also your own types such as
// type Taka int.
type Number interface {
	~int | ~int64 | ~float64
}

// SumBy adds up one value of each item, with a separate total for each key.
func SumBy[T any, K comparable, N Number](items []T, key func(T) K, value func(T) N) map[K]N {
	totals := make(map[K]N)
	for _, item := range items {
		totals[key(item)] += value(item)
	}
	return totals
}
