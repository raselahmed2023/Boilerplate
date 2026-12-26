// A pretend server: short words take longer
function ask(query, signal) {
  return new Promise((resolve, reject) => {
    setTimeout(() => resolve(`Results for "${query}"`), 500 / query.length);
    signal.addEventListener("abort", () => reject(signal.reason));
  });
}

let current;
async function search(query) {
  current?.abort();
  current = new AbortController();
  try {
    console.log(await ask(query, current.signal));
  } catch (error) {
    if (error.name === "AbortError") console.log(`"${query}" was cancelled`);
    else throw error;
  }
}
await Promise.all([search("ba"), search("bag")]);

// Six pictures, but never more than two at a time
const waiting = ["bag", "rug", "lamp", "vase", "tray", "bowl"];
let open = 0;
async function worker() {
  while (waiting.length > 0) {
    const name = waiting.shift();
    open += 1;
    console.log(`Loading ${name} (${open} open)`);
    await new Promise((resolve) => setTimeout(resolve, 100));
    open -= 1;
  }
}
await Promise.all([worker(), worker()]);
