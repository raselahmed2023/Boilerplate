const name: string = "Floor rug";
const price: number = 2400;
const inStock: boolean = true;
const areas: string[] = ["Dhaka", "Sylhet"];
const line: [string, number] = ["Floor rug", 2];

// TypeScript works out this type by itself
const total = price * line[1];

console.log(name, inStock, areas, total);

// Try it: change 2400 to "2400" and run again
