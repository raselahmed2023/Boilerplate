# Go concepts

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

Go is a small language with only 25 keywords. It is used for web services, command-line tools and programs such as Docker. These concepts come from a parcel desk for a delivery shop, with a web service and a report that asks several branches at the same time.

<!-- contents -->
**Beginner:** [Packages and main](#packages-and-main) · [Variables and Types](#variables-and-types) · [Control Flow](#control-flow) · [Functions](#functions) · [Slices](#slices) · [Maps](#maps) · [Structs](#structs)

**Intermediate:** [Pointers](#pointers) · [Methods and Interfaces](#methods-and-interfaces) · [Error Handling](#error-handling) · [Modules and Packages](#modules-and-packages) · [JSON](#json) · [Testing](#testing) · [HTTP Server](#http-server)

**Advanced:** [Goroutines and WaitGroups](#goroutines-and-waitgroups) · [Channels and select](#channels-and-select) · [Context](#context) · [Generics](#generics) · [Data Races](#data-races)
<!-- /contents -->

## Packages and main
<!-- id: packages-and-main; level: beginner -->

Go code lives in **packages**. A package is a folder of `.go` files, and each file starts with the name of its package. The package `main` is special: it becomes a program, and the program starts in the function `main`.

`import` brings in other packages. You then write the package before each name, such as `fmt.Println`. Only names with a **capital letter** can be used from outside. They are **exported**. A name like `taka` or `maxGrams` stays inside its package.

| Command | What it does |
|---|---|
| `go run ./cmd/report` | Builds the program and starts it |
| `go build ./cmd/report` | Makes a program file that runs without Go |
| `gofmt -w .` | Formats the code. All Go code looks the same |
| `go vet ./...` | Finds suspicious code. `./...` means every package in this folder |

<!-- example -->
### Real-world example: where the report starts

```go cmd/report/main.go
// Command report adds up the parcels of all branches.
package main

import (
	"context"
	"flag"
	"fmt"
	"io"
	"os"
	"os/signal"
	"time"

	"example.com/parcel-desk/internal/report"
)
```

The first group comes from Go's own **standard library**. The last line is a package of this project. Its functions are used as `report.Load` and `report.Write`.

<!-- mistake -->
### Common mistake: leaving an import that nobody uses

Go refuses to build a program with an unused import or an unused variable inside a function. The message is `"os" imported and not used`. Delete the line. An editor with the Go extension adds and removes imports when you save.

## Variables and Types
<!-- id: variables-and-types; level: beginner -->

Inside a function, `fee := 60` creates a variable, and Go finds the type itself. `var fee int` names the type and starts with the **zero value**: `0` for numbers, `""` for text, `false` for `bool`. A Go variable is never undefined. `const` is for values that never change.

| Type | What it holds |
|---|---|
| `int`, `int64` | Whole numbers |
| `float64` | Numbers with a decimal point |
| `string` | Text in UTF-8 that can't be changed |
| `bool` | `true` or `false` |
| `byte`, `rune` | One byte, and one Unicode character. `কা` has two of them, `ক` and `া` |

Go never mixes number types by itself. You write the conversion: `float64(grams)`. To read a number from text, use `strconv.Atoi("42")`. It also returns an error, in case the text is not a number.

`type Area string` makes a new type of your own. The compiler then stops you from using a status where an area belongs.

<!-- example -->
### Real-world example: the numbers behind the delivery charge

```go internal/parcel/fee.go
const (
	maxGrams      = 30_000
	includedGrams = 1000 // The first kilogram costs nothing extra
	extraKiloFee  = 20
)
```

```go internal/report/report.go
kilos := float64(grams) / 1000
```

Money is a whole number of ৳ here, because `float64` can't store every decimal exactly. The weight is only shown, so a decimal number is fine.

<!-- mistake -->
### Common mistake: dividing two whole numbers

`grams / 1000` with 1500 grams gives `1`, not `1.5`, because both sides are `int`. Convert first: `float64(grams) / 1000`. The other order, `float64(grams / 1000)`, is too late. It gives `1`.

## Control Flow
<!-- id: control-flow; level: beginner -->

Go has only one loop word, `for`, and it covers every case:

| Form | Runs |
|---|---|
| `for i := 0; i < 5; i++` | With a counter |
| `for left > 0` | While the condition is true |
| `for i, p := range parcels` | Once for each item, with its position |
| `for i := range 5` | From 0 to 4 |
| `for` | Until `break` or `return` |

`if` needs no round brackets, but always curly ones. It can start with a short statement: `if err := save(); err != nil { … }`. The variable then exists only inside the `if`.

`switch` compares one value with several cases. Only the matching case runs, so you don't write `break`. A `switch` without a value works like a chain of `if` and `else if`. `continue` goes on with the next round of a loop.

<!-- example -->
### Real-world example: the charge for each area

```go internal/parcel/fee.go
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
```

With 2,600 grams, the loop runs for 1,600 and for 600. That is ৳40 more.

<!-- mistake -->
### Common mistake: forgetting the position in `range`

`for p := range parcels` gives you the positions 0, 1, 2 and not the parcels. Write `for _, p := range parcels`. The underscore says that you don't need the position.

## Functions
<!-- id: functions; level: beginner -->

A function names the type of each parameter and of the result: `func taka(amount int) string`. It can return **several values**. Most often these are a result and an error.

- Parameters are copies. A function can't change your `int` by accident.
- `func sum(prices ...int)` takes any number of values. This is called **variadic**.
- A function is a value too. You can keep it in a variable or pass it to another function. If it uses variables from around it, it is called a **closure**.
- `defer` runs a call at the moment the function ends, whichever `return` is reached. It is meant for tidying up, such as closing a file. Several deferred calls run in reverse order.

`os.Exit` ends the program at once and skips every `defer`. This is why the programs here do their work in `run` and exit only in `main`.

<!-- example -->
### Real-world example: two results and a file that is always closed

```go internal/report/load.go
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
```

There are two ways out after `defer`, and the file is closed on both. Later lessons explain `ctx`, `&` and `%w`.

<!-- mistake -->
### Common mistake: using `defer` in a long loop

`defer` waits for the end of the function, not for the end of the round. A loop over 5,000 files would keep all of them open. Move the body of the loop into its own function, as `read` does here.

## Slices
<!-- id: slices; level: beginner -->

A **slice** is a list that can grow, such as `[]string{"rug", "lamp"}`. An **array**, such as `[3]string`, has a fixed size and is used rarely.

- `len(list)` is the number of items. `list[0]` is the first one. A position that doesn't exist stops the program.
- `list = append(list, item)` adds an item.
- `list[1:3]` is the part from position 1 up to, but not including, 3.
- `make([]int, 5)` creates a slice with five zeros.

A slice doesn't hold the items itself. It points to an array in memory. So two slices can share the same items, and a change in one shows up in the other. `cap(list)` is the room in that array. When it is full, `append` copies everything into a larger one, and the new slice shares nothing with the old one. `slices.Clone` always makes a real copy.

The package `slices` has ready-made functions: `slices.Contains`, `slices.Sort`, `slices.SortFunc`, `slices.Max`.

<!-- example -->
### Real-world example: choosing parcels and sorting them

```go internal/store/store.go
list := []parcel.Parcel{}
for _, p := range s.parcels {
	if keep(p) {
		list = append(list, p)
	}
}
slices.SortFunc(list, byID)
return list
```

`byID` compares two parcels and returns a number below, above or equal to zero. An empty slice like this one becomes `[]` in JSON, and a slice that is `nil` becomes `null`.

<!-- mistake -->
### Common mistake: ignoring the result of `append`

`append` returns the new slice. The old variable doesn't grow by itself, so always write `list = append(list, item)`. The compiler reports a call whose result isn't used, but it can't warn you if you store the result under a wrong name.

## Maps
<!-- id: maps; level: beginner -->

A **map** finds a value by its key: `stock := map[string]int{"rug": 5}`. All keys have one type and all values have one type.

| Code | What it does |
|---|---|
| `stock["lamp"] = 12` | Adds or replaces a value |
| `stock["lamp"]` | Reads a value. A missing key gives the zero value |
| `count, ok := stock["lamp"]` | `ok` tells you if the key exists |
| `delete(stock, "lamp")` | Removes a key |
| `len(stock)` | Counts the keys |

The zero value makes counting short: `totals[area]++` also works for a new key.

`for key, value := range stock` visits all pairs, but in a **random order**. Go does this on purpose, so that no program relies on it. For a fixed order, sort the keys first: `slices.Sorted(maps.Keys(stock))`.

A map is not a copy when you pass it to a function. Both sides see the same map.

<!-- example -->
### Real-world example: a report that is always in the same order

```go internal/report/report.go
for _, name := range slices.Sorted(maps.Keys(count)) {
	fmt.Fprintf(out, "%-14s%9d%11s\n", name, count[name], taka(fees[name]))
}
```

`count` and `fees` are maps with the areas as keys. Without sorting, `dhaka` could be in another line every time.

<!-- mistake -->
### Common mistake: writing to a map that doesn't exist yet

`var stock map[string]int` is only a `nil` map. Reading from it works, but the first write stops the program with `assignment to entry in nil map`. Create it with `make(map[string]int)` or with `map[string]int{}`.

## Structs
<!-- id: structs; level: beginner -->

A **struct** groups values that belong together. Each **field** has a name and a type. Go has no classes. A struct with a few functions does the same job.

- Create one with the field names: `Parcel{Recipient: "Mim Akter", Grams: 500}`. Fields that you leave out get their zero value.
- Read and change fields with a dot: `p.Grams = 700`.
- Assigning a struct **copies** all its fields. `==` compares them all, if every field can be compared.
- A field with a small first letter is invisible to other packages.

A struct can contain another one without a field name. This is called **embedding**. The outer struct then has the fields and methods of the inner one, as if they were its own. Go uses this instead of inheritance.

<!-- example -->
### Real-world example: everything that belongs to one parcel

```go internal/parcel/parcel.go
type Parcel struct {
	ID        int       `json:"id"`
	Recipient string    `json:"recipient"`
	Area      Area      `json:"area"`
	Grams     int       `json:"grams"`
	Cash      int       `json:"cash"` // What the courier collects at the door
	Fee       int       `json:"fee"`
	Status    Status    `json:"status"`
	Delivered time.Time `json:"delivered,omitzero"`
}
```

The text between the backticks is a **tag**. Here it tells the JSON package which name to use.

<!-- mistake -->
### Common mistake: changing a copy

In `for _, p := range parcels { p.Cash = 0 }`, `p` is a copy of each parcel, so the slice stays the same. Use the position instead: `for i := range parcels { parcels[i].Cash = 0 }`.

## Pointers
<!-- id: pointers; level: intermediate -->

A **pointer** is the address of a value. `&p` gives the address of `p`, and `*pointer` is the value at that address. The type is written with a star, such as `*Parcel`. A pointer to nothing is `nil`.

Go copies every argument. With a pointer, only the address is copied, so a function can change the original. For the fields of a struct you don't need the star: `pointer.Cash` works directly.

Use a pointer when

- a function or method has to change the value,
- all parts of the program must share one value, such as a store with a lock,
- a value may be missing, and that is different from zero.

Otherwise pass the value. Small copies are cheap and safe. Slices and maps already refer to shared data.

`new(5)` gives a pointer to a fresh value (since Go 1.26). It is always safe to return a pointer to a local variable. Go keeps the value as long as somebody uses it.

<!-- example -->
### Real-world example: "not sent" is not the same as 0

```go internal/api/api.go
type changes struct {
	Status *parcel.Status `json:"status"`
	Cash   *int           `json:"cash"`
}

func (c changes) apply(p *parcel.Parcel) error {
	if c.Cash != nil {
		if err := p.SetCash(*c.Cash); err != nil {
			return err
		}
	}
```

`{"cash": 0}` means that the customer has already paid. If `cash` is missing, the pointer is `nil` and the amount stays as it is. A plain `int` would be `0` in both cases.

<!-- mistake -->
### Common mistake: using a pointer without checking for `nil`

`*c.Cash` stops the program with `nil pointer dereference` if nothing was sent. Check for `nil` first. If a value can never be missing, don't use a pointer for it, and there is nothing to check.

## Methods and Interfaces
<!-- id: methods-and-interfaces; level: intermediate -->

A **method** is a function that belongs to a type. The part before its name is the **receiver**. In `func (p *Parcel) SetCash(cash int) error`, the receiver `*Parcel` is a pointer, so the method can change the parcel. A receiver without a star gets a copy. If one method of a type needs a pointer, normally all of them get one.

An **interface** is a list of methods. Every type that has them fits, without saying so. There is no word like `implements`. So you can write an interface for a type from somebody else's package.

- `error` has the method `Error() string`.
- `io.Writer` has `Write`. A file, the terminal and an HTTP answer all fit.
- `any` has no methods, so every value fits.

A **type assertion** gets the real type back: `file, ok := value.(*os.File)`.

Keep interfaces small, and write them where they are used and not next to the type.

<!-- example -->
### Real-world example: a sender that you can replace

```go internal/notify/notify.go
// Sender delivers one message, for example by SMS.
type Sender interface {
	Send(ctx context.Context, m Message) error
}
```

```go internal/notify/notify.go
func (s LogSender) Send(_ context.Context, m Message) error {
	s.Log.Info("message", "to", m.To, "text", m.Text)
	return nil
}
```

The queue only knows `Sender`. For now `LogSender` writes to the log, the tests use a fake sender, and later a real SMS provider can take its place.

<!-- mistake -->
### Common mistake: a value where a pointer is needed

If `Send` has the receiver `*SMS`, then only `&SMS{}` is a `Sender`, and `SMS{}` is not. The compiler says `method Send has pointer receiver`. Pass the address.

## Error Handling
<!-- id: error-handling; level: intermediate -->

In Go an error is an ordinary value, the last result of a function. `nil` means that all went well. You check it at once: `if err != nil { return err }`. This is more to write than `try` and `catch`, but every place that can fail is visible.

- `errors.New("…")` makes a simple error, and `fmt.Errorf` one with values in it.
- `%w` **wraps** an error: `fmt.Errorf("open the parcels: %w", err)`. You add where it happened, and the original stays inside.
- `errors.Is(err, fs.ErrNotExist)` asks if a certain error is inside.
- `errors.AsType[FieldError](err)` finds an error of a certain type and gives you its fields (since Go 1.26). Older code uses `errors.As`.
- `errors.Join` makes one error out of several.

Your own error type only needs the method `Error() string`. `panic` stops the program. It is for mistakes of the programmer, not for a missing file.

<!-- example -->
### Real-world example: one place that decides on the answer

```go internal/api/json.go
func (a *api) fail(w http.ResponseWriter, err error) {
	if wrong, ok := errors.AsType[parcel.FieldError](err); ok {
		writeJSON(w, http.StatusUnprocessableEntity, problem{Error: wrong.Error(), Field: wrong.Field})
		return
	}
```

```go internal/api/json.go
default:
	// The client learns nothing about our files. The details go to the log.
	a.log.Error("a request failed", "error", err)
	writeJSON(w, http.StatusInternalServerError, problem{Error: "something went wrong on our side"})
```

A wrong field is named in the answer. An unexpected error goes to the log only, because its text can contain private details.

<!-- mistake -->
### Common mistake: throwing an error away

`data, _ := os.ReadFile(path)` hides a missing file, and the program goes on with empty data. The real problem then appears much later in another place. Check every error, or write down why you may ignore it.

## Modules and Packages
<!-- id: modules-and-packages; level: intermediate -->

A **module** is a project with a file `go.mod`. It holds the name of the module, the Go version and the other modules it needs. The name is also the start of every import path, so a public module is named after its address, such as `github.com/name/project`.

| Command | What it does |
|---|---|
| `go mod init example.com/shop` | Starts a module |
| `go get golang.org/x/text` | Adds a module, or updates it |
| `go mod tidy` | Adds what is missing and removes what nobody uses |
| `go list -m all` | Shows all modules |

`go.sum` keeps a checksum of each downloaded module, so nobody can swap its content unnoticed. Commit both files. Versions look like `v1.4.2`. From version 2 on, the path ends in `/v2`.

A usual layout is `cmd/` with one folder for each program, and `internal/` for the rest. Code in `internal/` can't be imported by other modules. Two packages may not import each other.

<!-- example -->
### Real-world example: a module without other modules

```go go.mod
module example.com/parcel-desk

go 1.27
```

```go internal/store/store.go
"example.com/parcel-desk/internal/parcel"
```

The import path is the name of the module plus the folder. This project needs only the standard library, so there is no list of other modules and no `go.sum`.

<!-- mistake -->
### Common mistake: one package for "everything else"

A package called `utils` or `common` grows until every other package needs it. Name a package after what it offers, such as `parcel` or `store`. The name is part of each call, so `store.Open` reads better than `store.OpenStore`.

## JSON
<!-- id: json; level: intermediate -->

The package `encoding/json` turns Go values into JSON and back. `json.Marshal(p)` returns the JSON, and `json.Unmarshal(data, &p)` fills your variable, so it needs its address.

Only **exported** fields take part. A tag after the field sets the details:

| Tag | Effect |
|---|---|
| `json:"grams"` | The name in the JSON |
| `json:"note,omitempty"` | Left out if it is empty: `""`, `0`, `false`, `nil` or an empty list |
| `json:"delivered,omitzero"` | Left out if it has its zero value. Also works for `time.Time` |
| `json:"-"` | Never part of the JSON |

`json.NewDecoder` reads directly from a file or a request, and `json.NewEncoder` writes directly. Unknown fields are ignored unless you call `DisallowUnknownFields`. A missing field keeps its old value.

Go 1.27 adds `encoding/json/v2` with stricter rules. For example, it refuses a name that appears twice. The first package stays and works as before.

<!-- example -->
### Real-world example: reading a request carefully

```go internal/api/json.go
func readJSON(w http.ResponseWriter, r *http.Request, into any) error {
	decoder := json.NewDecoder(http.MaxBytesReader(w, r.Body, maxBody))
	decoder.DisallowUnknownFields()
	if err := decoder.Decode(into); err != nil {
		return fmt.Errorf("%w: %w", errBadJSON, err)
	}
	return nil
}
```

`MaxBytesReader` stops a request that is too large. Somebody who writes `"gram"` instead of `"grams"` gets an error and not a parcel without weight.

<!-- mistake -->
### Common mistake: a small first letter in the struct

With `grams int`, the JSON package can't see the field. You get `{}` and no error. Write `Grams int` with the tag `json:"grams"`. `go vet` warns about a tag on a field that isn't exported.

## Testing
<!-- id: testing; level: intermediate -->

Tests need no extra package. They are in files that end with `_test.go`, next to the code. A test is a function `TestXxx(t *testing.T)`.

- `t.Errorf` reports a failure and goes on. `t.Fatal` stops this test.
- `t.Run("name", …)` starts a **subtest** with its own name.
- `t.Helper()` marks a helper function, so that a failure shows the line of the test.
- `t.TempDir()` gives a folder that is deleted afterwards.

| Command | What it does |
|---|---|
| `go test ./...` | Runs all tests |
| `go test -run Fee -v ./...` | Runs the tests with `Fee` in the name and shows each one |
| `go test -cover ./...` | Shows how much of the code the tests use |

A **table test** is a list of cases and one loop. A new case is one more line. `httptest` checks an HTTP handler without a network. Functions named `BenchmarkXxx` measure the speed.

<!-- example -->
### Real-world example: the charge as a table

```go internal/parcel/parcel_test.go
	{"exactly one kilogram", Dhaka, 1000, 60},
	{"one gram more", Dhaka, 1001, 80},
	{"three and a half kilograms", Outside, 3500, 190},
	{"the heaviest parcel", Suburbs, 30_000, 670},
}
for _, test := range tests {
	t.Run(test.name, func(t *testing.T) {
		got, err := Fee(test.area, test.grams)
		if err != nil {
			t.Fatal(err)
		}
		if got != test.want {
			t.Errorf("Fee(%q, %d) = %d, want %d", test.area, test.grams, got, test.want)
		}
	})
}
```

The two cases around one kilogram check the exact limit, where mistakes are most likely.

<!-- mistake -->
### Common mistake: a message without values

`t.Error("wrong fee")` tells you that something failed, but not what. Write the input, the result and what you wanted. Then you can often find the mistake without starting the program.

## HTTP Server
<!-- id: http-server; level: intermediate -->

The package `net/http` contains a complete web server. A **handler** is a function with two parameters: `w http.ResponseWriter` for the answer and `r *http.Request` for the request.

A `ServeMux` connects patterns to handlers. The method belongs to the pattern: `"GET /parcels/{id}"`. In the handler, `r.PathValue("id")` returns the part in brackets, and `r.URL.Query().Get("area")` reads `?area=…`. If the path fits but the method doesn't, Go answers `405` by itself.

Write an answer in this order: headers, status, content. After the first byte, the status can't change any more.

A **middleware** takes a handler and returns a new one that does something more, such as logging. Go serves each connection in its own **goroutine**, a function that runs at the same time as others. So handlers can work at the same time and must protect shared data.

For real use, create an `http.Server` with time limits. `Shutdown` closes it and lets running requests finish.

<!-- example -->
### Real-world example: all addresses in one place

```go internal/api/api.go
mux := http.NewServeMux()
mux.HandleFunc("GET /parcels", a.list)
mux.HandleFunc("POST /parcels", a.create)
mux.HandleFunc("GET /parcels/{id}", a.show)
mux.HandleFunc("PATCH /parcels/{id}", a.update)
return a.logRequests(mux)
```

```go cmd/server/main.go
server := &http.Server{
	Addr:              address,
	Handler:           api.New(parcels, queue.Add, log),
	ReadHeaderTimeout: 5 * time.Second,
	ReadTimeout:       10 * time.Second,
	WriteTimeout:      10 * time.Second,
	IdleTimeout:       time.Minute,
}
```

Without the time limits, a client that sends one byte a minute could keep a connection open for hours.

<!-- mistake -->
### Common mistake: going on after an error

`http.Error(w, "not found", 404)` writes an answer, but it doesn't leave the function. Without `return`, the code below runs too, and the client gets both texts. Every error branch of a handler ends with `return`.

## Goroutines and WaitGroups
<!-- id: goroutines-and-waitgroups; level: advanced -->

A **goroutine** is a function that runs at the same time as the rest of the program. You start it with the word `go`: `go sendMail()`. It needs only a few kilobytes, so thousands are no problem. Go spreads them over the processor's cores.

A program doesn't wait for its goroutines. When `main` ends, they are all gone. A `sync.WaitGroup` counts them:

- `wg.Go(func() { … })` starts a goroutine and counts it (since Go 1.25).
- `wg.Wait()` waits until all of them have ended.

Older code writes `wg.Add(1)`, `go func()` and `defer wg.Done()` for the same thing.

A goroutine can't return a value. Give each one its own place in a slice, or use a channel. It must also be clear how each goroutine ends. One that waits forever is a **leak** and keeps its memory. A panic in any goroutine stops the whole program.

If there may be very many tasks, start a fixed number of goroutines that share the work.

<!-- example -->
### Real-world example: asking all branches at once

```go internal/report/load.go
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
```

Each goroutine writes only to its own position `i`, so no lock is needed. Since Go 1.22, every round of the loop has its own `i` and `source`, so the goroutines can't mix them up. If three servers need one second each, the report is ready after about one second and not after three.

<!-- mistake -->
### Common mistake: starting goroutines and not waiting

Without `wg.Wait()`, `Load` returns while the branches are still being read, and the report is empty or half full. `time.Sleep` is no solution either. It is too short on a slow day and too long on all others.

## Channels and select
<!-- id: channels-and-select; level: advanced -->

A **channel** hands values from one goroutine to another. `make(chan Message)` creates one, `ch <- m` sends and `m := <-ch` receives. Both sides wait for each other, so a channel also keeps goroutines in step.

- `make(chan Message, 100)` has a **buffer**. Sending waits only when 100 values are in it.
- `close(ch)` says that nothing more will come. Only the sender does this. `for m := range ch` receives until then.
- `chan<- int` can only send and `<-chan int` can only receive. Use them for parameters.

`select` waits for several channels and takes the first one that is ready. If several are ready, it chooses one at random. With `default` it doesn't wait at all. A case with `<-time.After(time.Second)` sets a time limit.

Use a channel to hand over data or to signal an end. To protect a value that many goroutines share, a lock, called a **mutex**, is easier.

<!-- example -->
### Real-world example: messages that nobody has to wait for

```go internal/notify/notify.go
select {
case q.messages <- m:
default:
	q.log.Warn("the queue is full, a message is lost", "to", m.To)
}
```

```go internal/notify/notify.go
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
```

The handler puts a message into the queue and answers at once. A goroutine in the background sends it. When the program ends, `ctx.Done()` is ready, and the last messages still go out.

<!-- mistake -->
### Common mistake: sending when nobody receives

Without a buffer and without a receiver, `ch <- m` waits forever. If all goroutines wait, Go stops the program with `all goroutines are asleep - deadlock!`. In a server the others go on, so you only see that the memory grows. Sending to a closed channel causes a panic.

## Context
<!-- id: context; level: advanced -->

A `context.Context` carries one message through all functions that work on a task: "stop, the result isn't needed any more". The reason can be a time limit, a client that left, or `Ctrl+C`.

| Function | When the context ends |
|---|---|
| `context.Background()` | Never. The start of every other context |
| `context.WithCancel(ctx)` | When you call `cancel()` |
| `context.WithTimeout(ctx, 5*time.Second)` | After that time, or with `cancel()` |
| `signal.NotifyContext(ctx, os.Interrupt)` | When somebody presses `Ctrl+C` |
| `r.Context()` | When the client is gone or the handler has returned |

A context made from another one ends together with it. Your code sees the end through the channel `ctx.Done()`, and `ctx.Err()` gives the reason. Nothing stops by force: a function has to look, or pass `ctx` on to one that does, such as an HTTP request or a database query.

By custom `ctx` is the first parameter, and you don't store it in a struct. `context.WithValue` is for data about the request, such as its ID, and not for ordinary parameters.

<!-- example -->
### Real-world example: one time limit for all branches

```go cmd/report/main.go
// Ctrl+C or the time limit cancels ctx, and that stops every request.
ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt)
ctx, cancel := context.WithTimeout(ctx, *limit)
```

```go internal/report/load.go
request, err := http.NewRequestWithContext(ctx, http.MethodGet, source, nil)
```

`main` sets the limit, and the request deep inside `report` obeys it. No function between them has to know how long the limit is. `main` calls `cancel()` and `stop()` itself, because `os.Exit` would skip a `defer`.

<!-- mistake -->
### Common mistake: forgetting `cancel`

`WithTimeout` starts a timer that stays in memory until the time is over. `cancel()` ends it earlier. Write `defer cancel()` on the next line, also if all goes well. `go vet` reports a way through the function on which `cancel` is never called.

## Generics
<!-- id: generics; level: advanced -->

**Generics** let one function work with many types, and the compiler still checks each one. The **type parameters** are in square brackets: `func First[T any](list []T) T`. When you call it, Go usually finds the types itself: `First(prices)`.

A **constraint** says what a type must be able to do:

| Constraint | Allows |
|---|---|
| `any` | Every type, but no `+`, `<` or `==` |
| `comparable` | Types with `==`. Needed for the keys of a map |
| `cmp.Ordered` | Types with `<`: numbers and text |
| `~int \| ~float64` | These types and your own types made from them |

Types can have parameters as well: `type Stack[T any] struct { items []T }`. Since Go 1.27, a method can have its own type parameters too. The methods of an interface can't.

The packages `slices` and `maps` are full of generic functions, so look there before you write your own. If only the behaviour matters, such as "it can write", an interface is the better tool.

<!-- example -->
### Real-world example: one function for every total

```go internal/report/sum.go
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
```

```go internal/report/report.go
fees := SumBy(all, area, func(p parcel.Parcel) int { return p.Fee })
```

The report uses it for the number of parcels and for the charges. `fees` has the type `map[parcel.Area]int`, without a conversion.

<!-- mistake -->
### Common mistake: generic code for a single type

A function that is only ever used with parcels needs no type parameter. Write it for `Parcel` first. When the same code appears for a second or third type, you know which parts really differ.

## Data Races
<!-- id: data-races; level: advanced -->

A **data race** happens when two goroutines use the same variable at the same time and at least one of them writes. `count++` is three steps: read, add, write. If two goroutines read the same old number, one parcel is lost. Such mistakes often show up only on a busy day.

| Protection | Use it for |
|---|---|
| `sync.Mutex` | Letting one goroutine at a time into a piece of code |
| `sync.RWMutex` | Many readers at once, but only one writer |
| `atomic.Int64` | A single number, such as a counter |
| A channel | Handing the data over, so that only one goroutine owns it |

`go test -race` watches the running program and reports each race with both places in the code. It finds only what really happens during the run, so let your tests work with several goroutines. It makes the program several times slower and is meant for testing. On Windows and Linux it needs a C compiler.

Two goroutines that write to one map at the same time can stop the whole program: `fatal error: concurrent map writes`.

<!-- example -->
### Real-world example: a store that many requests share

```go internal/store/store.go
type Store struct {
	path string

	mu      sync.RWMutex // Protects everything below
	parcels map[int]parcel.Parcel
	lastID  int
}
```

```go internal/store/store.go
func (s *Store) Get(id int) (parcel.Parcel, error) {
	s.mu.RLock()
	defer s.mu.RUnlock()

	p, ok := s.parcels[id]
```

Every exported method locks first and unlocks with `defer`. Only `save` doesn't, because its caller already holds the lock. Locking a second time would wait forever. `Get` returns a copy, so nobody can change a parcel without the lock.

<!-- mistake -->
### Common mistake: unlocking between the check and the change

If you call `Get`, test the status and then save, another request can change the parcel in between. There is no data race, but the result is still wrong. Do both under one lock. For this reason `Update` takes a function and runs it while it holds the lock.
