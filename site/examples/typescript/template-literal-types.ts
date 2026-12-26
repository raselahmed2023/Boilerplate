type Product = "panjabi" | "kurti";
type Size = "S" | "M" | "L";
// Six texts: "panjabi-S", "panjabi-M", and so on
type StockCode = `${Product}-${Size}`;

const stock: Record<StockCode, number> = {
  "panjabi-S": 4, "panjabi-M": 12, "panjabi-L": 0,
  "kurti-S": 7, "kurti-M": 3, "kurti-L": 9,
};

function countOf(product: Product, size: Size): number {
  return stock[`${product}-${size}`];
}
console.log(countOf("panjabi", "M"));

// @ts-expect-error There is no size XL
console.log(stock["kurti-XL"]);

// A pattern is possible too, and infer can take it apart
type InvoiceNumber = `INV-${number}`;
const invoice: InvoiceNumber = "INV-2041";
type SizeOf<Code> = Code extends `${string}-${infer S}` ? S : never;
const size: SizeOf<"kurti-L"> = "L";
console.log(invoice, size);

// Capitalize changes the first letter, also in the type
type EventName = `on${Capitalize<"open" | "close">}`;
const names: EventName[] = ["onOpen", "onClose"];
console.log(names);
