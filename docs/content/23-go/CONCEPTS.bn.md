# Go-র ধারণাসমূহ

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

Go ছোট একটি ভাষা, এর নিজস্ব শব্দ (Keyword) মাত্র ২৫টি। ওয়েব সেবা, কমান্ড লাইনের টুল ও Docker-এর মতো প্রোগ্রাম এটি দিয়ে তৈরি হয়। এখানকার ধারণাগুলো একটি ডেলিভারি দোকানের পার্সেল ডেস্ক থেকে নেওয়া। তাতে আছে একটি ওয়েব সেবা, আর এমন একটি প্রতিবেদন যা কয়েকটি শাখার কাছে একসঙ্গে তথ্য চায়।

<!-- contents -->
**প্রাথমিক স্তর:** [Package ও main](#package-ও-main) · [Variable ও Type](#variable-ও-type) · [শর্ত ও লুপ (Control Flow)](#শর্ত-ও-লুপ-control-flow) · [Function](#function) · [Slice](#slice) · [Map](#map) · [Struct](#struct)

**মধ্যম স্তর:** [Pointer](#pointer) · [Method ও Interface](#method-ও-interface) · [Error সামলানো](#error-সামলানো) · [Module ও Package](#module-ও-package) · [JSON](#json) · [পরীক্ষা (Testing)](#পরীক্ষা-testing) · [HTTP Server](#http-server)

**উচ্চতর স্তর:** [Goroutine ও WaitGroup](#goroutine-ও-waitgroup) · [Channel ও select](#channel-ও-select) · [Context](#context) · [Generics](#generics) · [Data Race](#data-race)
<!-- /contents -->

## Package ও main
<!-- id: packages-and-main; level: beginner -->

Go-র কোড থাকে **Package**-এ। একটি Package মানে `.go` ফাইলের একটি ফোল্ডার, আর প্রতিটি ফাইলের শুরুতে লেখা থাকে তার Package-এর নাম। `main` নামের Package আলাদা: এটি থেকে একটি প্রোগ্রাম তৈরি হয়, আর প্রোগ্রাম শুরু হয় `main` Function থেকে।

`import` দিয়ে অন্য Package আনা হয়। এরপর প্রতিটি নামের আগে Package-এর নাম লিখতে হয়, যেমন `fmt.Println`। যে নাম **বড় হাতের অক্ষরে** শুরু, শুধু সেটিই বাইরে থেকে ব্যবহার করা যায়। এমন নামকে বলে **Exported**। `taka` বা `maxGrams`-এর মতো নাম নিজের Package-এর ভেতরেই থাকে।

| কমান্ড | যা করে |
|---|---|
| `go run ./cmd/report` | প্রোগ্রামটি তৈরি করে চালায় |
| `go build ./cmd/report` | প্রোগ্রামের একটি ফাইল বানায়, যা Go ছাড়াই চলে |
| `gofmt -w .` | কোড গুছিয়ে দেয়। তাই সবার Go কোড দেখতে একই রকম |
| `go vet ./...` | সন্দেহজনক কোড খোঁজে। `./...` মানে এই ফোল্ডারের সব Package |

<!-- example -->
### বাস্তব উদাহরণ: প্রতিবেদন যেখান থেকে শুরু হয়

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

প্রথম দলের সবকিছু এসেছে Go-র **নিজস্ব লাইব্রেরি** (Standard Library) থেকে। শেষ লাইনটি এই প্রকল্পেরই একটি Package। তার Function ব্যবহার করতে লেখা হয় `report.Load` ও `report.Write`।

<!-- mistake -->
### সাধারণ ভুল: এমন import রেখে দেওয়া, যা কেউ ব্যবহার করে না

ব্যবহার হয় না এমন import থাকলে, বা Function-এর ভেতরে এমন Variable থাকলে Go প্রোগ্রাম তৈরিই করে না। বার্তাটি হয় `"os" imported and not used`। লাইনটি মুছে দিন। Editor-এ Go Extension থাকলে ফাইল সংরক্ষণের সময় import নিজে থেকেই যোগ হয় ও মুছে যায়।

## Variable ও Type
<!-- id: variables-and-types; level: beginner -->

Function-এর ভেতরে `fee := 60` লিখলে একটি Variable তৈরি হয়, আর তার Type বুঝে নেয় Go নিজেই। `var fee int` লিখলে Type বলে দেওয়া হয়, আর মান শুরু হয় **শূন্য মান** (Zero Value) দিয়ে: সংখ্যার জন্য `0`, লেখার জন্য `""`, `bool`-এর জন্য `false`। Go-র Variable কখনো অনির্ধারিত থাকে না। যে মান কখনো বদলায় না, তার জন্য `const`।

| Type | যা রাখা যায় |
|---|---|
| `int`, `int64` | পূর্ণ সংখ্যা |
| `float64` | দশমিক সংখ্যা |
| `string` | UTF-8-এ রাখা লেখা, যা বদলানো যায় না |
| `bool` | `true` বা `false` |
| `byte`, `rune` | একটি বাইট, আর Unicode-এর একটি চিহ্ন। `কা`-তে এমন চিহ্ন দুটি, `ক` ও `া` |

Go নিজে থেকে দুই ধরনের সংখ্যা মেশায় না। বদলানোর কথা আপনাকেই লিখতে হয়: `float64(grams)`। লেখা থেকে সংখ্যা পেতে লিখুন `strconv.Atoi("42")`। লেখাটি সংখ্যা না হলে যেন জানা যায়, সেজন্য এটি একটি ত্রুটিও ফেরত দেয়।

`type Area string` লিখলে আপনার নিজের নতুন একটি Type তৈরি হয়। তখন এলাকার জায়গায় ভুল করে পার্সেলের অবস্থা দিলে Compiler আটকে দেয়।

<!-- example -->
### বাস্তব উদাহরণ: ডেলিভারির মাশুলের পেছনের সংখ্যাগুলো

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

এখানে টাকার হিসাব পূর্ণ সংখ্যায়, কারণ `float64` সব দশমিক সংখ্যা নিখুঁতভাবে রাখতে পারে না। ওজন শুধু দেখানো হয়, তাই সেখানে দশমিক সংখ্যায় সমস্যা নেই।

<!-- mistake -->
### সাধারণ ভুল: দুটি পূর্ণ সংখ্যা ভাগ করা

১,৫০০ গ্রামের বেলায় `grams / 1000` থেকে `1.5` নয়, পাওয়া যায় `1`, কারণ দুই পাশেই `int`। আগে বদলে নিন: `float64(grams) / 1000`। উল্টো ক্রমে `float64(grams / 1000)` লিখলে দেরি হয়ে যায়, ফল আসে `1`।

## শর্ত ও লুপ (Control Flow)
<!-- id: control-flow; level: beginner -->

Go-তে লুপের শব্দ একটিই, `for`। এটি দিয়েই সব কাজ হয়:

| যেভাবে লেখা হয় | যেভাবে চলে |
|---|---|
| `for i := 0; i < 5; i++` | গুনে গুনে |
| `for left > 0` | শর্ত যতক্ষণ সত্যি |
| `for i, p := range parcels` | প্রতিটি জিনিসের জন্য একবার, সঙ্গে তার অবস্থান |
| `for i := range 5` | ০ থেকে ৪ পর্যন্ত |
| `for` | `break` বা `return` না আসা পর্যন্ত |

`if`-এর শর্তে প্রথম বন্ধনী লাগে না, কিন্তু দ্বিতীয় বন্ধনী সব সময় লাগে। শুরুতে ছোট একটি কাজও লেখা যায়: `if err := save(); err != nil { … }`। তখন Variable-টি থাকে শুধু ওই `if`-এর ভেতরে।

`switch` একটি মানকে কয়েকটি `case`-এর সঙ্গে মেলায়। যেটি মেলে শুধু সেটিই চলে, তাই `break` লিখতে হয় না। কোনো মান না দিলে `switch` কাজ করে পরপর লেখা `if` ও `else if`-এর মতো। আর `continue` লুপের পরের ধাপে চলে যায়।

<!-- example -->
### বাস্তব উদাহরণ: প্রতিটি এলাকার মাশুল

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

২,৬০০ গ্রাম হলে লুপটি চলে দুবার, একবার ১,৬০০ আর একবার ৬০০ গ্রামের জন্য। তাতে মাশুল বাড়ে ৳৪০।

<!-- mistake -->
### সাধারণ ভুল: `range`-এর অবস্থানের কথা ভুলে যাওয়া

`for p := range parcels` লিখলে পার্সেল নয়, পাওয়া যায় ০, ১, ২ এই অবস্থানগুলো। লিখুন `for _, p := range parcels`। অবস্থানটি যে আপনার দরকার নেই, `_` চিহ্নটি তা-ই বোঝায়।

## Function
<!-- id: functions; level: beginner -->

Function-এ প্রতিটি প্যারামিটার ও ফলাফলের Type লিখতে হয়: `func taka(amount int) string`। একটি Function **কয়েকটি মান** ফেরত দিতে পারে। বেশির ভাগ সময় সেগুলো হলো একটি ফলাফল ও একটি ত্রুটি।

- প্যারামিটার হলো কপি। তাই কোনো Function ভুল করে আপনার `int` বদলে ফেলতে পারে না।
- `func sum(prices ...int)` যত ইচ্ছা মান নিতে পারে। একে বলে **Variadic**।
- Function নিজেও একটি মান। সেটি Variable-এ রাখা যায়, অন্য Function-কে দেওয়াও যায়। চারপাশের Variable ব্যবহার করলে তাকে বলে **Closure**।
- `defer` একটি কাজ জমিয়ে রাখে। Function শেষ হওয়ার মুহূর্তে সেটি চলে, যে `return`-ই আসুক। ফাইল বন্ধ করার মতো গোছানোর কাজে এটি লাগে। কয়েকটি থাকলে শেষেরটি আগে চলে।

`os.Exit` প্রোগ্রাম তখনই শেষ করে দেয়, কোনো `defer` আর চলে না। এ কারণে এখানকার প্রোগ্রামগুলো আসল কাজ করে `run`-এ, আর শেষ হয় শুধু `main`-এ।

<!-- example -->
### বাস্তব উদাহরণ: দুটি ফলাফল, আর সব সময় বন্ধ হয় এমন ফাইল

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

`defer`-এর পরে Function থেকে বের হওয়ার পথ দুটি। দুই ক্ষেত্রেই ফাইলটি বন্ধ হয়। `ctx`, `&` ও `%w` কী, তা জানবেন পরের পাঠগুলোতে।

<!-- mistake -->
### সাধারণ ভুল: লম্বা লুপে `defer` লেখা

`defer` অপেক্ষা করে পুরো Function শেষ হওয়ার, লুপের একটি ধাপ শেষ হওয়ার নয়। ৫,০০০ ফাইলের একটি লুপে তাই সব ফাইল খোলা পড়ে থাকবে। লুপের ভেতরের কাজটি আলাদা Function-এ নিন, যেমন এখানে `read`।

## Slice
<!-- id: slices; level: beginner -->

**Slice** হলো এমন তালিকা যা বড় হতে পারে, যেমন `[]string{"rug", "lamp"}`। **Array**-এর আকার নির্দিষ্ট, যেমন `[3]string`। এটি খুব কমই ব্যবহার হয়।

- `len(list)` হলো কতগুলো জিনিস আছে, আর `list[0]` হলো প্রথমটি। যে অবস্থান নেই, তা চাইলে প্রোগ্রাম থেমে যায়।
- `list = append(list, item)` একটি জিনিস যোগ করে।
- `list[1:3]` হলো ১ থেকে ৩-এর আগ পর্যন্ত অংশ।
- `make([]int, 5)` পাঁচটি শূন্যসহ একটি Slice বানায়।

Slice নিজের ভেতরে জিনিসগুলো রাখে না, মেমোরির একটি Array-এর দিকে ইশারা করে। তাই দুটি Slice একই জিনিস ভাগ করতে পারে, আর একটিতে বদলালে অন্যটিতেও তা দেখা যায়। ওই Array-তে মোট কত জায়গা আছে, তা বলে `cap(list)`। জায়গা ফুরালে `append` সবকিছু আরও বড় একটি Array-তে কপি করে। তখন নতুন Slice-এর সঙ্গে পুরোনোটির আর কিছুই ভাগ থাকে না। `slices.Clone` সব সময় সত্যিকারের কপি দেয়।

`slices` Package-এ তৈরি Function আছে: `slices.Contains`, `slices.Sort`, `slices.SortFunc`, `slices.Max`।

<!-- example -->
### বাস্তব উদাহরণ: পার্সেল বেছে নিয়ে সাজানো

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

`byID` দুটি পার্সেল মিলিয়ে দেখে এবং শূন্যের কম, বেশি বা সমান একটি সংখ্যা ফেরত দেয়। এমন ফাঁকা Slice থেকে JSON-এ হয় `[]`, আর Slice-টি `nil` হলে হয় `null`।

<!-- mistake -->
### সাধারণ ভুল: `append`-এর ফলাফল না রাখা

`append` নতুন Slice ফেরত দেয়। পুরোনো Variable নিজে থেকে বড় হয় না, তাই সব সময় লিখুন `list = append(list, item)`। ফলাফল একেবারেই না রাখলে Compiler ত্রুটি দেখায়। কিন্তু ভুল নামে রাখলে সে কিছুই বলতে পারে না।

## Map
<!-- id: maps; level: beginner -->

**Map** একটি Key দিয়ে তার মান খুঁজে দেয়: `stock := map[string]int{"rug": 5}`। সব Key-র Type একই, আবার সব মানের Type-ও একই।

| কোড | যা করে |
|---|---|
| `stock["lamp"] = 12` | মান যোগ করে, অথবা আগেরটি বদলে দেয় |
| `stock["lamp"]` | মান পড়ে। Key না থাকলে শূন্য মান দেয় |
| `count, ok := stock["lamp"]` | Key আছে কি না, তা বলে `ok` |
| `delete(stock, "lamp")` | একটি Key মুছে দেয় |
| `len(stock)` | কতগুলো Key আছে, তা গোনে |

শূন্য মানের কারণে গোনার কাজ ছোট হয়: নতুন Key-র বেলায়ও `totals[area]++` ঠিকঠাক চলে।

`for key, value := range stock` সব জোড়া ঘুরে দেখে, তবে **এলোমেলো ক্রমে**। Go ইচ্ছা করেই এমন করে, যাতে কোনো প্রোগ্রাম ক্রমের ওপর নির্ভর না করে। নির্দিষ্ট ক্রম লাগলে আগে Key-গুলো সাজিয়ে নিন: `slices.Sorted(maps.Keys(stock))`।

কোনো Function-কে Map দিলে তার কপি হয় না। দুই পক্ষই একই Map দেখে।

<!-- example -->
### বাস্তব উদাহরণ: যে প্রতিবেদনের ক্রম সব সময় একই

```go internal/report/report.go
for _, name := range slices.Sorted(maps.Keys(count)) {
	fmt.Fprintf(out, "%-14s%9d%11s\n", name, count[name], taka(fees[name]))
}
```

`count` ও `fees` দুটিই Map, যেখানে এলাকার নাম হলো Key। সাজিয়ে না নিলে `dhaka` একেকবার একেক লাইনে আসতে পারত।

<!-- mistake -->
### সাধারণ ভুল: যে Map এখনো তৈরি হয়নি, তাতে লেখা

`var stock map[string]int` লিখলে পাওয়া যায় শুধু একটি `nil` Map। সেটি থেকে পড়া যায়, কিন্তু প্রথমবার লিখতে গেলেই `assignment to entry in nil map` দেখিয়ে প্রোগ্রাম থেমে যায়। আগে `make(map[string]int)` বা `map[string]int{}` দিয়ে তৈরি করে নিন।

## Struct
<!-- id: structs; level: beginner -->

যে মানগুলো একসঙ্গে থাকা উচিত, সেগুলো এক জায়গায় রাখে **Struct**। প্রতিটি **Field**-এর একটি নাম ও একটি Type থাকে। Go-তে Class নেই। একটি Struct আর তার সঙ্গে কয়েকটি Function মিলে সেই কাজই করে।

- তৈরি করার সময় Field-এর নাম লিখুন: `Parcel{Recipient: "Mim Akter", Grams: 500}`। যেগুলো লেখেননি, সেগুলো শূন্য মান পায়।
- ডট দিয়ে Field পড়া ও বদলানো যায়: `p.Grams = 700`।
- একটি Struct অন্য Variable-এ রাখলে সব Field-এর **কপি** হয়। সব Field মেলানোর মতো হলে `==` দিয়ে পুরো Struct মেলানো যায়।
- Field-এর নাম ছোট হাতের অক্ষরে শুরু হলে অন্য Package সেটি দেখতে পায় না।

একটি Struct-এর ভেতরে Field-এর নাম ছাড়াই আরেকটি Struct রাখা যায়। একে বলে **Embedding**। তখন ভেতরেরটির Field ও Method এমনভাবে ব্যবহার করা যায়, যেন সেগুলো বাইরেরটিরই। Go-তে Inheritance-এর বদলে এটিই ব্যবহার হয়।

<!-- example -->
### বাস্তব উদাহরণ: একটি পার্সেলের সব তথ্য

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

Backtick চিহ্নের ভেতরের লেখাটিকে বলে **Tag**। কোন নামে লিখতে হবে, JSON Package তা এখান থেকেই জানে।

<!-- mistake -->
### সাধারণ ভুল: কপি বদলানো

`for _, p := range parcels { p.Cash = 0 }` লিখলে `p` হয় প্রতিটি পার্সেলের কপি, তাই Slice-এ কিছুই বদলায় না। তার বদলে অবস্থান ব্যবহার করুন: `for i := range parcels { parcels[i].Cash = 0 }`।

## Pointer
<!-- id: pointers; level: intermediate -->

**Pointer** হলো একটি মানের ঠিকানা। `&p` লিখলে পাওয়া যায় `p`-এর ঠিকানা, আর `*pointer` হলো ওই ঠিকানায় থাকা মান। Type লেখা হয় তারকা চিহ্ন দিয়ে, যেমন `*Parcel`। যে Pointer কোনো কিছুর দিকে ইশারা করে না, তার মান `nil`।

Function-কে যা দেওয়া হয়, Go তার কপি করে। Pointer দিলে কপি হয় শুধু ঠিকানাটির, তাই Function আসল মানটি বদলাতে পারে। Struct-এর Field পেতে তারকা চিহ্ন লাগে না: `pointer.Cash` সরাসরি চলে।

Pointer ব্যবহার করুন যখন

- কোনো Function বা Method-কে মানটি বদলাতে হবে,
- প্রোগ্রামের সব অংশকে একই মান ব্যবহার করতে হবে, যেমন তালাসহ একটি Store,
- মানটি না-ও থাকতে পারে, আর "নেই" মানে শূন্য নয়।

অন্য সব ক্ষেত্রে মানটিই দিন। ছোট জিনিসের কপিতে খরচ কম, আর তা নিরাপদ। Slice ও Map এমনিতেই ভাগ করা তথ্যের দিকে ইশারা করে।

`new(5)` নতুন একটি মান তৈরি করে তার Pointer দেয় (Go 1.26 থেকে)। Function-এর ভেতরের Variable-এর Pointer ফেরত দেওয়া সব সময় নিরাপদ। যতক্ষণ কেউ ব্যবহার করছে, Go মানটি রেখে দেয়।

<!-- example -->
### বাস্তব উদাহরণ: "পাঠানো হয়নি" আর ০ এক কথা নয়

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

`{"cash": 0}` মানে গ্রাহক আগেই টাকা দিয়ে দিয়েছেন। `cash` একেবারে না থাকলে Pointer-টি `nil` হয়, আর টাকার পরিমাণ আগের মতোই থাকে। সাধারণ `int` হলে দুই ক্ষেত্রেই `0` পাওয়া যেত।

<!-- mistake -->
### সাধারণ ভুল: `nil` কি না, তা না দেখেই Pointer ব্যবহার করা

কিছু পাঠানো না হলে `*c.Cash` লেখামাত্র `nil pointer dereference` দেখিয়ে প্রোগ্রাম থেমে যায়। আগে `nil` কি না দেখে নিন। আর যে মান সব সময় থাকবেই, তার জন্য Pointer ব্যবহার করবেন না। তাহলে যাচাই করারও কিছু থাকে না।

## Method ও Interface
<!-- id: methods-and-interfaces; level: intermediate -->

**Method** হলো একটি Type-এর নিজের Function। নামের আগের অংশটিকে বলে **Receiver**। `func (p *Parcel) SetCash(cash int) error`-এ Receiver হলো `*Parcel`, অর্থাৎ একটি Pointer, তাই Method-টি পার্সেলটি বদলাতে পারে। তারকা চিহ্ন না থাকলে সে পায় একটি কপি। কোনো Type-এর একটি Method-এ Pointer লাগলে সাধারণত সবগুলোতেই Pointer রাখা হয়।

**Interface** হলো কিছু Method-এর তালিকা। যে Type-এ সেগুলো আছে, সেটিই মিলে যায়, আলাদা করে লিখতে হয় না। `implements`-এর মতো কোনো শব্দ এখানে নেই। তাই অন্য কারও Package-এর Type-এর জন্যও আপনি Interface লিখতে পারেন।

- `error`-এর Method হলো `Error() string`।
- `io.Writer`-এর আছে `Write`। ফাইল, টার্মিনাল ও HTTP-র উত্তর, তিনটিই এর সঙ্গে মেলে।
- `any`-তে কোনো Method নেই, তাই সব মানই মেলে।

**Type Assertion** দিয়ে আসল Type-টি ফিরে পাওয়া যায়: `file, ok := value.(*os.File)`।

Interface ছোট রাখুন। যেখানে ব্যবহার হবে সেখানেই লিখুন, Type-এর পাশে নয়।

<!-- example -->
### বাস্তব উদাহরণ: বদলে নেওয়া যায় এমন প্রেরক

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

বার্তার সারি শুধু `Sender`-কে চেনে। আপাতত `LogSender` বার্তাগুলো Log-এ লেখে, পরীক্ষায় থাকে নকল একটি প্রেরক, আর পরে সেই জায়গায় সত্যিকারের SMS সেবা বসানো যায়।

<!-- mistake -->
### সাধারণ ভুল: যেখানে Pointer দরকার, সেখানে মান দেওয়া

`Send`-এর Receiver যদি `*SMS` হয়, তাহলে `Sender` হিসেবে চলে শুধু `&SMS{}`, `SMS{}` নয়। Compiler তখন বলে `method Send has pointer receiver`। ঠিকানাটি দিন।

## Error সামলানো
<!-- id: error-handling; level: intermediate -->

Go-তে ত্রুটি একটি সাধারণ মান, Function-এর শেষ ফলাফল। `nil` মানে সব ঠিক আছে। সঙ্গে সঙ্গেই যাচাই করতে হয়: `if err != nil { return err }`। `try` ও `catch`-এর চেয়ে এতে লিখতে হয় বেশি, কিন্তু কোথায় কোথায় ব্যর্থ হতে পারে, সব চোখের সামনে থাকে।

- `errors.New("…")` সাধারণ একটি ত্রুটি বানায়, আর `fmt.Errorf` বানায় ভেতরে মানসহ।
- `%w` একটি ত্রুটিকে **মুড়ে নেয়** (Wrap): `fmt.Errorf("open the parcels: %w", err)`। কোথায় ঘটেছে তা যোগ হয়, আর আসল ত্রুটিটি ভেতরে থেকে যায়।
- `errors.Is(err, fs.ErrNotExist)` দেখে, ভেতরে নির্দিষ্ট একটি ত্রুটি আছে কি না।
- `errors.AsType[FieldError](err)` নির্দিষ্ট Type-এর ত্রুটি খুঁজে দেয়, তার Field-সহ (Go 1.26 থেকে)। পুরোনো কোডে দেখবেন `errors.As`।
- `errors.Join` কয়েকটি ত্রুটি মিলিয়ে একটি বানায়।

নিজের Error Type বানাতে লাগে শুধু `Error() string` Method। `panic` পুরো প্রোগ্রাম থামিয়ে দেয়। এটি প্রোগ্রামারের ভুলের জন্য, ফাইল না পাওয়ার জন্য নয়।

<!-- example -->
### বাস্তব উদাহরণ: উত্তর কী হবে, তা ঠিক হয় এক জায়গায়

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

কোন Field-এ ভুল, উত্তরে তা বলা হয়। আর অপ্রত্যাশিত ত্রুটি যায় শুধু Log-এ, কারণ তার লেখায় গোপন তথ্য থাকতে পারে।

<!-- mistake -->
### সাধারণ ভুল: ত্রুটি ফেলে দেওয়া

`data, _ := os.ReadFile(path)` লিখলে ফাইল না থাকলেও জানা যায় না, প্রোগ্রাম ফাঁকা তথ্য নিয়ে এগিয়ে যায়। আসল সমস্যা চোখে পড়ে অনেক পরে, অন্য কোনো জায়গায়। প্রতিটি ত্রুটি যাচাই করুন, অথবা কেন বাদ দেওয়া যায় তা লিখে রাখুন।

## Module ও Package
<!-- id: modules-and-packages; level: intermediate -->

**Module** হলো `go.mod` ফাইলসহ একটি প্রকল্প। ফাইলটিতে থাকে Module-এর নাম, Go-র সংস্করণ, আর অন্য যেসব Module লাগে সেগুলো। প্রতিটি import-এর পথও শুরু হয় এই নাম দিয়ে। তাই সবার জন্য খোলা Module-এর নাম হয় তার ঠিকানা, যেমন `github.com/name/project`।

| কমান্ড | যা করে |
|---|---|
| `go mod init example.com/shop` | নতুন Module শুরু করে |
| `go get golang.org/x/text` | একটি Module যোগ করে বা নতুন সংস্করণ আনে |
| `go mod tidy` | যা নেই তা যোগ করে, আর যা কেউ ব্যবহার করে না তা সরায় |
| `go list -m all` | সব Module দেখায় |

নামানো প্রতিটি Module-এর একটি Checksum থাকে `go.sum`-এ, তাই কেউ চুপিচুপি ভেতরের কোড বদলাতে পারে না। দুটি ফাইলই Git-এ জমা দিন। সংস্করণ লেখা হয় `v1.4.2`-এর মতো করে। ২ নম্বর সংস্করণ থেকে পথের শেষে `/v2` থাকে।

সাধারণত প্রতিটি প্রোগ্রাম থাকে `cmd/`-এর আলাদা ফোল্ডারে, আর বাকি সব `internal/`-এ। `internal/`-এর কোড অন্য Module import করতে পারে না। আর দুটি Package একে অন্যকে import করতে পারে না।

<!-- example -->
### বাস্তব উদাহরণ: অন্য Module ছাড়া একটি Module

```go go.mod
module example.com/parcel-desk

go 1.27
```

```go internal/store/store.go
"example.com/parcel-desk/internal/parcel"
```

import-এর পথ হলো Module-এর নাম আর তার পরে ফোল্ডার। এই প্রকল্পে শুধু Go-র নিজস্ব লাইব্রেরি লাগে, তাই অন্য Module-এর তালিকা নেই, `go.sum`-ও নেই।

<!-- mistake -->
### সাধারণ ভুল: "বাকি সবকিছু"-র জন্য একটি Package

`utils` বা `common` নামের Package বড় হতেই থাকে, শেষে সবাই তার ওপর নির্ভর করে। Package যা দেয়, সেই অনুযায়ী নাম দিন, যেমন `parcel` বা `store`। প্রতিবার ডাকার সময় নামটি চোখে পড়ে। তাই `store.OpenStore`-এর চেয়ে `store.Open` পড়তে ভালো।

## JSON
<!-- id: json; level: intermediate -->

`encoding/json` Package Go-র মানকে JSON বানায়, আবার JSON থেকে মানও বানায়। `json.Marshal(p)` JSON ফেরত দেয়। `json.Unmarshal(data, &p)` আপনার Variable ভরে দেয়, তাই তার ঠিকানা দিতে হয়।

শুধু **বড় হাতের অক্ষরে** শুরু হওয়া Field এতে অংশ নেয়। খুঁটিনাটি ঠিক করে Field-এর পরের Tag:

| Tag | ফল |
|---|---|
| `json:"grams"` | JSON-এ যে নাম থাকবে |
| `json:"note,omitempty"` | ফাঁকা হলে বাদ যায়: `""`, `0`, `false`, `nil` বা ফাঁকা তালিকা |
| `json:"delivered,omitzero"` | শূন্য মান হলে বাদ যায়। `time.Time`-এর বেলায়ও কাজ করে |
| `json:"-"` | JSON-এ কখনোই থাকে না |

`json.NewDecoder` সরাসরি ফাইল বা অনুরোধ থেকে পড়ে, আর `json.NewEncoder` সরাসরি লেখে। অচেনা Field বাদ দেওয়া হয়, যদি না আপনি `DisallowUnknownFields` ডাকেন। কোনো Field না থাকলে তার আগের মানই থেকে যায়।

Go 1.27-এ যোগ হয়েছে `encoding/json/v2`, যার নিয়ম আরও কড়া। যেমন, একই নাম দুবার থাকলে সেটি ত্রুটি দেয়। প্রথম Package-টিও আছে, আর আগের মতোই কাজ করে।

<!-- example -->
### বাস্তব উদাহরণ: সাবধানে একটি অনুরোধ পড়া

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

খুব বড় অনুরোধ থামিয়ে দেয় `MaxBytesReader`। কেউ `"grams"`-এর বদলে `"gram"` লিখলে ওজনহীন পার্সেল তৈরি হয় না, সে একটি ত্রুটি পায়।

<!-- mistake -->
### সাধারণ ভুল: Struct-এর Field ছোট হাতের অক্ষরে শুরু করা

`grams int` লিখলে JSON Package সেই Field দেখতেই পায় না। ফল আসে `{}`, কোনো ত্রুটিও আসে না। লিখুন `Grams int`, সঙ্গে Tag হিসেবে `json:"grams"`। Exported নয় এমন Field-এ Tag থাকলে `go vet` সতর্ক করে।

## পরীক্ষা (Testing)
<!-- id: testing; level: intermediate -->

পরীক্ষার জন্য বাড়তি কোনো Package লাগে না। পরীক্ষাগুলো থাকে কোডের পাশেই, `_test.go` দিয়ে শেষ হওয়া ফাইলে। প্রতিটি পরীক্ষা একটি Function: `TestXxx(t *testing.T)`।

- `t.Errorf` ব্যর্থতা জানিয়ে এগিয়ে যায়। `t.Fatal` পরীক্ষাটি সেখানেই থামায়।
- `t.Run("name", …)` নিজের নামসহ একটি **Subtest** চালায়।
- `t.Helper()` দিয়ে সাহায্যকারী Function চিহ্নিত করা হয়, যাতে ব্যর্থ হলে আসল পরীক্ষার লাইনটি দেখা যায়।
- `t.TempDir()` এমন একটি ফোল্ডার দেয়, যা পরে মুছে যায়।

| কমান্ড | যা করে |
|---|---|
| `go test ./...` | সব পরীক্ষা চালায় |
| `go test -run Fee -v ./...` | নামে `Fee` আছে এমন পরীক্ষা চালায় ও প্রতিটি দেখায় |
| `go test -cover ./...` | পরীক্ষায় কোডের কতটা অংশ চলে, তা দেখায় |

**Table Test** হলো কিছু উদাহরণের একটি তালিকা আর একটি লুপ। নতুন উদাহরণ মানে আরেকটি লাইন। নেটওয়ার্ক ছাড়াই HTTP Handler পরীক্ষা করা যায় `httptest` দিয়ে। `BenchmarkXxx` নামের Function গতি মাপে।

<!-- example -->
### বাস্তব উদাহরণ: ছক দিয়ে মাশুল পরীক্ষা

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

এক কেজির আশপাশের দুটি উদাহরণ ঠিক সীমাটি যাচাই করে, কারণ ভুল সবচেয়ে বেশি হয় সেখানেই।

<!-- mistake -->
### সাধারণ ভুল: মান ছাড়া বার্তা

`t.Error("wrong fee")` থেকে বোঝা যায় কিছু একটা ব্যর্থ হয়েছে, কিন্তু কী, তা জানা যায় না। ইনপুট, ফলাফল আর কী আশা করেছিলেন, তিনটিই লিখুন। তাহলে অনেক সময় প্রোগ্রাম না চালিয়েই ভুলটি ধরা যায়।

## HTTP Server
<!-- id: http-server; level: intermediate -->

`net/http` Package-এ পুরো একটি ওয়েব সার্ভার আছে। **Handler** হলো দুটি প্যারামিটারের একটি Function: উত্তরের জন্য `w http.ResponseWriter`, আর অনুরোধের জন্য `r *http.Request`।

কোন ঠিকানা কোন Handler-এর কাছে যাবে, তা ঠিক করে `ServeMux`। Method লেখা থাকে Pattern-এর ভেতরেই: `"GET /parcels/{id}"`। Handler-এ `r.PathValue("id")` দেয় বন্ধনীর ভেতরের অংশটি, আর `r.URL.Query().Get("area")` পড়ে `?area=…`। পথ মিললেও Method না মিললে Go নিজেই `405` উত্তর দেয়।

উত্তর লেখার ক্রম হলো: আগে Header, তারপর Status, শেষে মূল লেখা। প্রথম বাইট চলে যাওয়ার পরে Status আর বদলানো যায় না।

**Middleware** একটি Handler নিয়ে নতুন একটি ফেরত দেয়, যা বাড়তি কিছু করে, যেমন Log লেখা। Go প্রতিটি সংযোগ সামলায় আলাদা **Goroutine**-এ, অর্থাৎ এমন একটি Function-এ, যা অন্যগুলোর সঙ্গে একই সময়ে চলে। তাই কয়েকটি Handler একসঙ্গে চলতে পারে, আর ভাগ করা তথ্য তাদের সুরক্ষিত রাখতে হয়।

সত্যিকারের ব্যবহারে সময়সীমাসহ একটি `http.Server` বানান। `Shutdown` সেটি বন্ধ করে, তবে চলতে থাকা অনুরোধ শেষ হতে দেয়।

<!-- example -->
### বাস্তব উদাহরণ: সব ঠিকানা এক জায়গায়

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

সময়সীমা না থাকলে মিনিটে এক বাইট পাঠানো কোনো ক্লায়েন্টও ঘণ্টার পর ঘণ্টা একটি সংযোগ ধরে রাখতে পারত।

<!-- mistake -->
### সাধারণ ভুল: ত্রুটির পরেও এগিয়ে যাওয়া

`http.Error(w, "not found", 404)` উত্তর লেখে, কিন্তু Function থেকে বের হয় না। `return` না থাকলে নিচের কোডও চলে, আর ক্লায়েন্ট দুটি লেখাই পায়। Handler-এ ত্রুটির প্রতিটি শাখা শেষ করুন `return` দিয়ে।

## Goroutine ও WaitGroup
<!-- id: goroutines-and-waitgroups; level: advanced -->

**Goroutine** হলো এমন একটি Function, যা প্রোগ্রামের বাকি অংশের সঙ্গে একই সময়ে চলে। শুরু করতে লিখতে হয় `go`: `go sendMail()`। এর মাত্র কয়েক কিলোবাইট মেমোরি লাগে, তাই হাজার হাজার চালালেও সমস্যা নেই। Go এগুলো প্রসেসরের Core-গুলোতে ভাগ করে দেয়।

প্রোগ্রাম তার Goroutine-এর জন্য অপেক্ষা করে না। `main` শেষ হলে সবগুলোই শেষ। এগুলো গুনে রাখে `sync.WaitGroup`:

- `wg.Go(func() { … })` একটি Goroutine শুরু করে ও গোনে (Go 1.25 থেকে)।
- `wg.Wait()` সবগুলো শেষ হওয়া পর্যন্ত অপেক্ষা করে।

পুরোনো কোডে একই কাজে দেখবেন `wg.Add(1)`, `go func()` ও `defer wg.Done()`।

Goroutine কোনো মান ফেরত দিতে পারে না। প্রতিটিকে Slice-এ নিজের একটি জায়গা দিন, অথবা Channel ব্যবহার করুন। প্রতিটি Goroutine কীভাবে শেষ হবে, তা-ও পরিষ্কার থাকা চাই। যেটি চিরকাল অপেক্ষা করে, সেটি একটি **Leak**, তার মেমোরি আর খালি হয় না। একটিতে Panic হলে পুরো প্রোগ্রাম থেমে যায়।

কাজ খুব বেশি হলে নির্দিষ্ট সংখ্যক Goroutine চালিয়ে কাজগুলো তাদের মধ্যে ভাগ করে দিন।

<!-- example -->
### বাস্তব উদাহরণ: সব শাখার কাছে একসঙ্গে জানতে চাওয়া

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

প্রতিটি Goroutine লেখে শুধু নিজের অবস্থানে, অর্থাৎ `i`-তে, তাই কোনো তালা লাগে না। Go 1.22 থেকে লুপের প্রতিটি ধাপের নিজস্ব `i` ও `source` থাকে, তাই এক Goroutine-এর মান অন্যটির সঙ্গে গুলিয়ে যায় না। তিনটি সার্ভারের প্রতিটির এক সেকেন্ড করে লাগলেও প্রতিবেদন তৈরি হয় তিন সেকেন্ডে নয়, প্রায় এক সেকেন্ডে।

<!-- mistake -->
### সাধারণ ভুল: Goroutine চালিয়ে অপেক্ষা না করা

`wg.Wait()` না থাকলে শাখাগুলোর তথ্য পড়া শেষ হওয়ার আগেই `Load` ফিরে আসে। প্রতিবেদন তখন ফাঁকা বা অর্ধেক। `time.Sleep`-ও সমাধান নয়। ধীর দিনে তা কম পড়ে, আর বাকি সব দিন অকারণে সময় নষ্ট করে।

## Channel ও select
<!-- id: channels-and-select; level: advanced -->

**Channel** এক Goroutine থেকে আরেকটির হাতে মান পৌঁছে দেয়। `make(chan Message)` একটি Channel বানায়, `ch <- m` পাঠায়, আর `m := <-ch` গ্রহণ করে। দুই পক্ষ একে অন্যের জন্য অপেক্ষা করে, তাই Goroutine-গুলো তাল মিলিয়ে চলে।

- `make(chan Message, 100)`-এ একটি **Buffer** আছে। ভেতরে ১০০টি মান জমলে তবেই পাঠাতে অপেক্ষা করতে হয়।
- `close(ch)` জানায়, আর কিছু আসবে না। এটি শুধু প্রেরক করে। `for m := range ch` সেই পর্যন্ত মান নিতে থাকে।
- `chan<- int` দিয়ে শুধু পাঠানো যায়, `<-chan int` দিয়ে শুধু নেওয়া যায়। প্যারামিটারে এগুলো ব্যবহার করুন।

`select` কয়েকটি Channel-এর জন্য অপেক্ষা করে, আর যেটি আগে প্রস্তুত হয় সেটি নেয়। কয়েকটি একসঙ্গে প্রস্তুত থাকলে এলোমেলোভাবে একটি বেছে নেয়। `default` থাকলে একটুও অপেক্ষা করে না। `<-time.After(time.Second)`-সহ একটি `case` লিখে সময়সীমা ঠিক করা যায়।

তথ্য হাতবদল করতে বা কাজ শেষের সংকেত দিতে Channel ব্যবহার করুন। অনেক Goroutine-এর ভাগ করা একটি মান সুরক্ষিত রাখতে একটি তালাই সহজ, যার নাম **Mutex**।

<!-- example -->
### বাস্তব উদাহরণ: যে বার্তার জন্য কাউকে অপেক্ষা করতে হয় না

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

Handler বার্তাটি সারিতে রেখে তখনই উত্তর দেয়। আড়ালে একটি Goroutine সেটি পাঠায়। প্রোগ্রাম শেষ হওয়ার সময় `ctx.Done()`-এ সংকেত আসে, তবু শেষ বার্তাগুলো চলে যায়।

<!-- mistake -->
### সাধারণ ভুল: কেউ নেওয়ার নেই, তবু পাঠানো

Buffer নেই, নেওয়ার মতো কেউও নেই, তখন `ch <- m` চিরকাল অপেক্ষা করে। সব Goroutine এভাবে আটকে গেলে Go `all goroutines are asleep - deadlock!` দেখিয়ে প্রোগ্রাম থামায়। সার্ভারে বাকিগুলো চলতে থাকে, তাই শুধু দেখা যায় মেমোরি বাড়ছে। বন্ধ Channel-এ পাঠালে Panic হয়।

## Context
<!-- id: context; level: advanced -->

একটি কাজে যুক্ত সব Function-এর কাছে `context.Context` একটি কথাই পৌঁছে দেয়: "থামো, ফলাফলটি আর লাগবে না।" কারণ হতে পারে সময়সীমা, চলে যাওয়া ক্লায়েন্ট, অথবা `Ctrl+C`।

| Function | Context যখন শেষ হয় |
|---|---|
| `context.Background()` | কখনো না। বাকি সব Context-এর শুরু এখানে |
| `context.WithCancel(ctx)` | আপনি `cancel()` ডাকলে |
| `context.WithTimeout(ctx, 5*time.Second)` | ওই সময় পার হলে, অথবা `cancel()` ডাকলে |
| `signal.NotifyContext(ctx, os.Interrupt)` | কেউ `Ctrl+C` চাপলে |
| `r.Context()` | ক্লায়েন্ট চলে গেলে বা Handler শেষ হলে |

একটি Context থেকে বানানো আরেকটি Context প্রথমটির সঙ্গেই শেষ হয়। শেষ হওয়ার খবর আসে `ctx.Done()` Channel দিয়ে, আর কারণটি বলে `ctx.Err()`। কোনো কিছুই জোর করে থামানো হয় না। Function-কে নিজেই খেয়াল রাখতে হয়, অথবা `ctx` এমন কাউকে দিতে হয় যে খেয়াল রাখে, যেমন HTTP অনুরোধ বা ডেটাবেসের Query।

নিয়ম হলো, `ctx` হবে প্রথম প্যারামিটার, আর এটি Struct-এ জমা রাখা হয় না। `context.WithValue` শুধু অনুরোধ সম্পর্কিত তথ্যের জন্য, যেমন তার ID। সাধারণ প্যারামিটারের জন্য নয়।

<!-- example -->
### বাস্তব উদাহরণ: সব শাখার জন্য একটি সময়সীমা

```go cmd/report/main.go
// Ctrl+C or the time limit cancels ctx, and that stops every request.
ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt)
ctx, cancel := context.WithTimeout(ctx, *limit)
```

```go internal/report/load.go
request, err := http.NewRequestWithContext(ctx, http.MethodGet, source, nil)
```

সীমাটি ঠিক করে `main`, আর `report`-এর গভীরে থাকা অনুরোধটি তা মেনে চলে। মাঝখানের কোনো Function-কে সীমাটি কত, তা জানতে হয় না। `main` নিজেই `cancel()` ও `stop()` ডাকে, কারণ `os.Exit` হলে `defer` আর চলত না।

<!-- mistake -->
### সাধারণ ভুল: `cancel` ভুলে যাওয়া

`WithTimeout` একটি Timer চালু করে, যা সময় শেষ না হওয়া পর্যন্ত মেমোরিতে থাকে। `cancel()` সেটি আগেই শেষ করে। তাই পরের লাইনেই `defer cancel()` লিখুন, সব ঠিকঠাক চললেও। Function-এর কোনো পথে `cancel` ডাকা না হলে `go vet` তা জানায়।

## Generics
<!-- id: generics; level: advanced -->

**Generics** দিয়ে একটি Function অনেক Type নিয়ে কাজ করতে পারে, আর Compiler প্রতিটিই যাচাই করে। **Type Parameter** লেখা হয় তৃতীয় বন্ধনীতে: `func First[T any](list []T) T`। ডাকার সময় Go সাধারণত নিজেই Type বুঝে নেয়: `First(prices)`।

Type-টি কী কী পারতে হবে, তা বলে দেয় **Constraint**:

| Constraint | যা চলে |
|---|---|
| `any` | সব Type, কিন্তু `+`, `<` বা `==` চলে না |
| `comparable` | যেসব Type-এ `==` চলে। Map-এর Key-র জন্য লাগে |
| `cmp.Ordered` | যেসব Type-এ `<` চলে: সংখ্যা ও লেখা |
| `~int \| ~float64` | এই Type-গুলো, আর এগুলো থেকে বানানো আপনার নিজের Type |

Type-এরও প্যারামিটার থাকতে পারে: `type Stack[T any] struct { items []T }`। Go 1.27 থেকে Method-এরও নিজস্ব Type Parameter থাকতে পারে। তবে Interface-এর Method-এ তা চলে না।

`slices` ও `maps` Package দুটি Generic Function-এ ভরা, তাই নিজে লেখার আগে সেখানে খুঁজে দেখুন। শুধু আচরণটুকু দরকার হলে, যেমন "এটি লিখতে পারে", Interface-ই বেশি মানানসই।

<!-- example -->
### বাস্তব উদাহরণ: সব যোগফলের জন্য একটি Function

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

প্রতিবেদনে পার্সেলের সংখ্যা ও মাশুল, দুটির জন্যই এটি ব্যবহার হয়। `fees`-এর Type হয় `map[parcel.Area]int`, আলাদা করে কিছু বদলাতে হয় না।

<!-- mistake -->
### সাধারণ ভুল: মাত্র একটি Type-এর জন্য Generic কোড

যে Function শুধু পার্সেল নিয়েই কাজ করে, তার Type Parameter লাগে না। আগে `Parcel`-এর জন্যই লিখুন। দ্বিতীয় বা তৃতীয় কোনো Type-এর জন্য একই কোড লাগলে তখন জানা যাবে, আসলে কোন অংশটি আলাদা।

## Data Race
<!-- id: data-races; level: advanced -->

দুটি Goroutine একই সময়ে একই Variable ব্যবহার করলে, আর অন্তত একটি সেটি বদলালে **Data Race** হয়। `count++` আসলে তিনটি ধাপ: পড়া, যোগ করা, লেখা। দুটি Goroutine একই পুরোনো সংখ্যা পড়লে একটি পার্সেলের হিসাব হারিয়ে যায়। এমন ভুল প্রায়ই চোখে পড়ে কেবল ব্যস্ত দিনে।

| সুরক্ষা | কখন ব্যবহার করবেন |
|---|---|
| `sync.Mutex` | কোডের একটি অংশে একবারে একটি Goroutine ঢুকতে দিতে |
| `sync.RWMutex` | একসঙ্গে অনেকে পড়বে, কিন্তু লিখবে একজন |
| `atomic.Int64` | একটিমাত্র সংখ্যা, যেমন গোনার কাজে |
| Channel | তথ্য হাতবদল করতে, যাতে মালিক থাকে একটিই Goroutine |

`go test -race` চলন্ত প্রোগ্রামের ওপর নজর রাখে। কোনো Race হলে কোডের দুটি জায়গাই দেখায়। তবে যা সত্যিই ঘটে, শুধু তা-ই ধরা পড়ে, তাই পরীক্ষায় কয়েকটি Goroutine রাখুন। এতে প্রোগ্রাম কয়েক গুণ ধীর হয়, তাই এটি শুধু পরীক্ষার জন্য। Windows ও Linux-এ এর জন্য একটি C Compiler লাগে।

দুটি Goroutine একই সময়ে এক Map-এ লিখলে পুরো প্রোগ্রাম থেমে যেতে পারে: `fatal error: concurrent map writes`।

<!-- example -->
### বাস্তব উদাহরণ: অনেক অনুরোধের ভাগ করা একটি Store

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

প্রতিটি Exported Method আগে তালা দেয়, আর `defer` দিয়ে তালা খোলে। শুধু `save` তা করে না, কারণ যে Method তাকে ডাকে, সে আগেই তালা দিয়ে রেখেছে। দ্বিতীয়বার তালা দিতে গেলে চিরকাল অপেক্ষা করতে হতো। `Get` একটি কপি ফেরত দেয়, তাই তালা ছাড়া কেউ কোনো পার্সেল বদলাতে পারে না।

<!-- mistake -->
### সাধারণ ভুল: দেখা আর বদলানোর মাঝখানে তালা খুলে দেওয়া

`Get` ডেকে অবস্থাটি দেখলেন, তারপর নতুন মান রাখলেন। এর মাঝখানে অন্য একটি অনুরোধ পার্সেলটি বদলে ফেলতে পারে। তাতে Data Race হয় না, তবু ফলাফল ভুল। দুটি কাজই এক তালার ভেতরে করুন। এ কারণেই `Update` একটি Function নেয়, আর তালা ধরে রেখেই সেটি চালায়।
