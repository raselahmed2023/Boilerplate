// A function. It turns one sales file into a table with the right types.
(file as binary) as table =>
let
    Source = Csv.Document(file, [Delimiter = ",", Encoding = 65001, QuoteStyle = QuoteStyle.Csv]),
    Headers = Table.PromoteHeaders(Source, [PromoteAllScalars = true]),
    // en-GB reads 03/04/2026 as 3 April, whatever language the computer uses.
    Typed = Table.TransformColumnTypes(Headers, {
        {"OrderNo", type text}, {"OrderDate", type date}, {"DeliveryDate", type date},
        {"CustomerID", type text}, {"ProductID", type text}, {"Channel", type text},
        {"Quantity", Int64.Type}, {"UnitPrice", Currency.Type}, {"Discount", Currency.Type}, {"Status", type text}
    }, "en-GB")
in
    Typed
