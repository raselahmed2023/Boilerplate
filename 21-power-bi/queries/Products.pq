// One row for each product.
let
    Source = Csv.Document(File.Contents(DataFolder & "\products.csv"), [Delimiter = ",", Encoding = 65001]),
    Headers = Table.PromoteHeaders(Source, [PromoteAllScalars = true]),
    Typed = Table.TransformColumnTypes(Headers, {
        {"ProductID", type text}, {"Product", type text}, {"ProductBn", type text}, {"Category", type text},
        {"CostPrice", Currency.Type}, {"ListPrice", Currency.Type}
    }, "en-GB"),
    Trimmed = Table.TransformColumns(Typed, {{"Category", Text.Trim, type text}}),
    Capitalized = Table.TransformColumns(Trimmed, {{"Category", Text.Proper, type text}})
in
    Capitalized
