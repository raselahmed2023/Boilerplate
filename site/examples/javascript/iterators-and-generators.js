// An endless list. Each number is made only when somebody asks.
function* orderNumbers(start) {
  while (true) yield `KB-${start++}`;
}

const numbers = orderNumbers(1001);
console.log(numbers.next().value);
console.log(numbers.next().value);

// A pretend server with three pages of orders
const pages = [[850, 1200], [5400, 300], [990]];
async function loadPage(page) {
  console.log(`Loading page ${page}`);
  return { orders: pages[page - 1], nextPage: page < pages.length ? page + 1 : null };
}

async function* allOrders() {
  let page = 1;
  while (page) {
    const { orders, nextPage } = await loadPage(page);
    yield* orders;
    page = nextPage;
  }
}

// Page 3 is never loaded
for await (const total of allOrders()) {
  if (total >= 5000) {
    console.log(`First large order: ৳${total}`);
    break;
  }
}
