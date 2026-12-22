// "en-IN" groups digits the way Bangladesh does: 1,25,000.
export const formatPrice = (amount) => `৳${amount.toLocaleString("en-IN")}`;
