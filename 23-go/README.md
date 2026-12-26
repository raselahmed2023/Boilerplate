# Go

[English](README.md) | [বাংলা](README.bn.md)

A parcel desk for a delivery shop. A small web service takes parcels, works out the delivery charge and follows each parcel to the customer's door. A second program asks all branches for their parcels at the same time and prints a report. Both use only Go's standard library.

**A side route of the [learning path](../LEARNING-PATH.md#side-routes).** Know one other language first, such as [JavaScript](../03-javascript/README.md) or [Python](../05-python/README.md).

## How to run

Install [Go](https://go.dev/dl/) 1.27 or newer. Then print the report of the three sample branches:

```bash
cd 23-go
go run ./cmd/report
```

```text
Branch          Parcels  Delivered     Weight      Cash
mirpur                6          3     6.5 kg     ৳1930
uttara                4          2     7.4 kg     ৳1800
khulna                5          3     7.2 kg     ৳4610
all                  15          8    21.1 kg     ৳8340

Area            Parcels       Fees
dhaka                 6       ৳400
outside               6       ৳980
suburbs               3       ৳290
```

"Cash" is the money that the couriers collected at the door. Now start the web service:

```bash
go run ./cmd/server
```

Open `http://localhost:8080/parcels` in your browser. You will see `[]`, because there are no parcels yet. Open a second terminal in the same folder, hand in a parcel and send it on its way. On Windows, write `curl.exe` instead of `curl`.

```bash
curl -d "@requests/new-parcel.json" http://localhost:8080/parcels
curl -X PATCH -d "@requests/on-the-way.json" http://localhost:8080/parcels/1001
```

The parcels are kept in `parcels.json`, which Git ignores. Press `Ctrl+C` to stop the service.

You can also try every lesson [in your browser](https://boilerplate-tutorials.vercel.app/go), without installing anything.

## Addresses

| Request | What it does |
|---|---|
| `GET /parcels?area=dhaka&status=waiting` | Lists the parcels. Both filters are optional |
| `POST /parcels` | Takes a new parcel and works out the charge |
| `GET /parcels/{id}` | Shows one parcel |
| `PATCH /parcels/{id}` | Changes `status` or `cash`, or both |

A parcel goes from `waiting` to `on-the-way`, and then to `delivered` or `returned`. The areas are `dhaka` (৳60), `suburbs` (৳90) and `outside` (৳130). Each kilogram after the first one costs ৳20 more.

An error names the wrong field, if there is one:

```json
{ "error": "grams must be between 1 and 30000", "field": "grams" }
```

The service has no login, so it only listens on your own computer. Add a login before you open it to others.

## Run the tests

```bash
go test ./...
go vet ./...
go test -race ./...
```

The last command also looks for data races. On Windows and Linux it needs a C compiler, such as `gcc`. If you have none, skip it.

## Read the code in this order

Follow what happens to a new parcel, `POST /parcels`:

1. [`cmd/server/main.go`](cmd/server/main.go): puts the parts together and starts the server.
2. [`internal/api/api.go`](internal/api/api.go): `New()` connects each address to a function, and `create()` handles the new parcel.
3. [`internal/api/json.go`](internal/api/json.go): reads and writes JSON, and gives every error its status.
4. [`internal/parcel/parcel.go`](internal/parcel/parcel.go): what a parcel is, and the steps it may take.
5. [`internal/store/store.go`](internal/store/store.go): keeps the parcels, also when many requests arrive at once.
6. [`internal/notify/notify.go`](internal/notify/notify.go): sends messages in the background.
7. [`internal/report/load.go`](internal/report/load.go): last, the report that asks all branches at the same time.

## Files

| File | What it contains |
|---|---|
| `go.mod` | The name of the module and its Go version |
| `cmd/server/` | The web service |
| `cmd/report/` | The report for the command line |
| `internal/parcel/` | Parcels, charges, steps and errors |
| `internal/store/` | Keeping the parcels in memory and in a file |
| `internal/api/` | Requests and answers |
| `internal/notify/` | A queue of messages to customers |
| `internal/report/` | Loading the branches and adding them up |
| `data/` | Sample parcels of three branches |
| `requests/` | JSON to send with `curl` |
| `CONCEPTS.md` | Every Go concept used here, explained |

The tests are next to the code, in files that end with `_test.go`.

## Try it

1. Change `grams` in `requests/new-parcel.json` to `0` and send it again. The answer names the wrong field.
2. Send `requests/on-the-way.json` for the same parcel twice. The second time you get a `409`, because that step isn't allowed.
3. While the service is running, add it to the report: `go run ./cmd/report data/khulna.json http://localhost:8080/parcels`.
4. Stop the service and run the same report. It names the branch that didn't answer, and prints no wrong total.
5. In `internal/parcel/fee.go`, change the charge for `Dhaka` and run `go test ./...`. The tests show what you have to update.

## Use it in your project

1. Copy this folder. Change the module name in `go.mod` and in the imports.
2. Change the areas and charges in `internal/parcel/`.
3. To use a database, write a type with the four methods of `Store` in `internal/api/api.go`, and use it in `cmd/server/main.go` instead of `store.Open`. The rest can stay as it is.
4. To send real messages, write a type with the method `Send` from `internal/notify/notify.go`, and use it in `cmd/server/main.go` instead of `LogSender`.

---

**Next:** [Rust](../17-rust/README.md), another language for fast programs, or go back to the [learning path](../LEARNING-PATH.md).
