// Invented authors, books and reviews. Prices are in whole taka.
export const authors = [
  { id: "farhana-kabir", name: "Farhana Kabir", city: "Barishal" },
  { id: "imtiaz-karim", name: "Imtiaz Karim", city: "Dhaka" },
  { id: "mitali-das", name: "Mitali Das", city: null },
];

export const books = [
  { id: "ferry", format: "print", title: "The Ferry to Barishal", genre: "NOVEL", price: 450, authorId: "farhana-kabir", pages: 312, stock: 3, buyingPrice: 290 },
  { id: "ferry-audio", format: "audio", title: "The Ferry to Barishal (audio)", genre: "NOVEL", price: 300, authorId: "farhana-kabir", minutes: 540, narrator: "Shaila Noor" },
  { id: "letters", format: "print", title: "Letters from Sylhet", genre: "NOVEL", price: 380, authorId: "farhana-kabir", pages: 224, stock: 12, buyingPrice: 240 },
  { id: "clock", format: "print", title: "The Clock at Kamalapur", genre: "CHILDREN", price: 220, authorId: "imtiaz-karim", pages: 48, stock: 0, buyingPrice: 130 },
  { id: "numbers", format: "print", title: "Numbers for Shopkeepers", genre: "BUSINESS", price: 520, authorId: "imtiaz-karim", pages: 180, stock: 7, buyingPrice: 350 },
  { id: "kitchen", format: "print", title: "A Kitchen in Old Dhaka", genre: "COOKING", price: 750, authorId: "mitali-das", pages: 260, stock: 5, buyingPrice: 480 },
  { id: "river", format: "audio", title: "River Songs for Children", genre: "CHILDREN", price: 180, authorId: "mitali-das", minutes: 95, narrator: "Mitali Das" },
];

export const reviews = [
  { id: "review-1", bookId: "ferry", personId: "nusrat", stars: 5, text: "I missed my stop on the bus.", createdAt: new Date("2026-11-03T10:15:00+06:00") },
  { id: "review-2", bookId: "ferry", personId: "tanvir", stars: 4, text: "A slow start and a wonderful end.", createdAt: new Date("2026-11-20T21:40:00+06:00") },
  { id: "review-3", bookId: "kitchen", personId: "tanvir", stars: 5, text: "The biryani worked the first time.", createdAt: new Date("2026-12-01T19:05:00+06:00") },
  { id: "review-4", bookId: "numbers", personId: "nusrat", stars: 3, text: "Useful, but a little dry.", createdAt: new Date("2026-12-09T08:30:00+06:00") },
];
