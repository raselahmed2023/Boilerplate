// Works out what delivery costs. It's small on purpose, so that you can practise on it.

const CHARGES = { "inside-dhaka": 60, "outside-dhaka": 120 };

export function deliveryCharge(area, total) {
  const charge = CHARGES[area];
  if (charge === undefined) {
    throw new Error(`Unknown delivery area: ${area}`);
  }
  return total >= 3000 ? 0 : charge;
}
