// infer gives a name to the part inside the Promise
type Unwrap<T> = T extends Promise<infer Value> ? Value : T;

async function loadOrder(id: number) {
  return { id, customer: "Nusrat", total: 1770 };
}

// Nobody wrote the type of an order. It comes from the function.
type Order = Unwrap<ReturnType<typeof loadOrder>>;

function describe(order: Order): string {
  return `Order ${order.id} for ${order.customer}: ৳${order.total}`;
}
console.log(describe(await loadOrder(42)));

// A conditional type looks at each member of a union on its own
type Texts<T> = T extends string ? T : never;
const area: Texts<"dhaka" | 1000 | "sylhet"> = "sylhet";
console.log(area);

// Square brackets compare the whole union at once
type IsText<T> = [T] extends [string] ? "text" : "something else";
const answer: IsText<string | number> = "something else";
console.log(answer);

// Try it: remove the square brackets and hover over IsText<string | number>
