// Only a helper for Customers: turn off "Enable load" for this query.
let
    Source = Csv.Document(File.Contents(DataFolder & "\areas.csv"), [Delimiter = ",", Encoding = 65001]),
    Headers = Table.PromoteHeaders(Source, [PromoteAllScalars = true]),
    Typed = Table.TransformColumnTypes(Headers, {
        {"AreaID", type text}, {"Area", type text}, {"Division", type text}, {"ManagerEmail", type text}
    })
in
    Typed
