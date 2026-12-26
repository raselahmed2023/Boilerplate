// One row for each customer, with the area and the division in the same table.
let
    Source = Csv.Document(File.Contents(DataFolder & "\customers.csv"), [Delimiter = ",", Encoding = 65001]),
    Headers = Table.PromoteHeaders(Source, [PromoteAllScalars = true]),
    Typed = Table.TransformColumnTypes(Headers, {
        {"CustomerID", type text}, {"Customer", type text}, {"AreaID", type text}, {"JoinedOn", type date}
    }, "en-GB"),
    CleanNames = Table.TransformColumns(Typed, {{"Customer", CleanText, type text}}),
    OneRowEach = Table.Distinct(CleanNames, {"CustomerID"}),
    WithArea = Table.NestedJoin(OneRowEach, {"AreaID"}, Areas, {"AreaID"}, "AreaRow", JoinKind.LeftOuter),
    Expanded = Table.ExpandTableColumn(WithArea, "AreaRow", {"Area", "Division", "ManagerEmail"}),
    Result = Table.RemoveColumns(Expanded, {"AreaID"})
in
    Result
