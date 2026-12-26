const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const loadProducts = () => wait(300).then(() => ["Tote bag", "Rug"]);
const loadReviews = () => wait(500).then(() => ["Very strong"]);
const loadOffers = () => Promise.reject(new Error("No connection"));

// Both at the same time, so this takes 500 ms and not 800
const [products, reviews] = await Promise.all([loadProducts(), loadReviews()]);
console.log(products, reviews);

// allSettled goes on when one of them fails
const results = await Promise.allSettled([loadProducts(), loadOffers()]);
console.log(results.map((result) => result.status));

loadOffers().catch((error) => console.log("Failed:", error.message));
