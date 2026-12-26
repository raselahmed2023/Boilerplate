// A function. It turns "  rahim   UDDIN" into "Rahim Uddin".
(value as nullable text) as nullable text =>
let
    Words = if value = null then {} else Text.Split(value, " "),
    NoGaps = List.Select(Words, each _ <> ""),
    Result = if value = null then null else Text.Proper(Text.Combine(NoGaps, " "))
in
    Result
