type Area = { label: string; charge: number; days?: number };

// Checked against Area, but TypeScript still remembers the exact names
const AREAS = {
  dhaka: { label: "Inside Dhaka", charge: 60 },
  outside: { label: "Outside Dhaka", charge: 120, days: 3 },
} satisfies Record<string, Area>;

type AreaName = keyof typeof AREAS; // "dhaka" | "outside"

function chargeFor(area: AreaName): number {
  return AREAS[area].charge;
}
console.log(chargeFor("outside"), AREAS.dhaka.label);

// @ts-expect-error AREAS has no such name
console.log(AREAS.dhkaa);

// With an annotation, TypeScript forgets the names
const loose: Record<string, Area> = AREAS;
console.log(loose.dhkaa?.charge);

// "as" doesn't notice that the charge is missing
const wrong = { label: "Sylhet" } as Area;
console.log(wrong.charge);

// @ts-expect-error satisfies notices it
const checked = { label: "Sylhet" } satisfies Area;
console.log(checked);
