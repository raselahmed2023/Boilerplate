// One row for each product in an order. A new file in the folder comes in with the next refresh.
let
    Files = Folder.Files(DataFolder & "\sales"),
    OnlyCsv = Table.SelectRows(Files, each Text.Lower([Extension]) = ".csv"),
    Combined = Table.Combine(List.Transform(OnlyCsv[Content], ReadSales)),
    NoDuplicates = Table.Distinct(Combined),
    Sold = Table.SelectRows(NoDuplicates, each [Status] <> "Cancelled"),
    NoGaps = Table.TransformColumns(Sold, {{"Discount", each _ ?? 0, Currency.Type}}),
    WithAmount = Table.AddColumn(NoGaps, "Amount", each [Quantity] * [UnitPrice] - [Discount], Currency.Type),
    Result = Table.RemoveColumns(WithAmount, {"Status"})
in
    Result
