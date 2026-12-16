// Compares the food list with USDA FoodData Central. Needs USDA_API_KEY in the environment.
// Usage: node scripts/check-food-data.mjs
import { readFileSync } from "node:fs";

const endpoint = "https://api.nal.usda.gov/fdc/v1/foods";
const tolerance = 0.005;
const key = process.env.USDA_API_KEY;

if (!key) {
  console.log("USDA_API_KEY is not set. Nothing was checked.");
  process.exit(2);
}

const source = readFileSync(new URL("../src/lib/food.ts", import.meta.url), "utf8");
const entry = source.match(/export const FOODS:[\s\S]*?^\];/m);
const item =
  /id: "([^"]+)",\s*group: "([^"]+)",\s*usdaId: (\d+),\s*name: "([^"]+)",\s*portion: "([^"]+)",\s*proteinPer100g: ([\d.]+),\s*portionGrams: ([\d.]+),/g;
const foods = [...(entry ? source.matchAll(item) : [])].map((match) => ({
  id: match[1],
  usdaId: Number(match[3]),
  proteinPer100g: Number(match[6]),
}));

if (foods.length === 0) {
  console.log("Could not read any food entries from src/lib/food.ts. Nothing was checked.");
  process.exit(2);
}

const response = await fetch(endpoint, {
  method: "POST",
  body: JSON.stringify({ fdcIds: foods.map((food) => food.usdaId) }),
  headers: { "Content-Type": "application/json", "X-Api-Key": key },
});

if (!response.ok) {
  console.log(`The USDA request failed with status ${response.status}. Nothing was checked.`);
  process.exit(2);
}

const records = await response.json();
let mismatches = 0;

for (const food of foods) {
  const record = records.find((candidate) => candidate.fdcId === food.usdaId);
  const protein = record?.foodNutrients?.find((nutrient) => nutrient.nutrient?.id === 1003)?.amount;

  if (protein === undefined) {
    console.log(`MISSING ${food.id} (${food.usdaId}): no record or no protein value`);
    mismatches += 1;
  } else if (Math.abs(protein - food.proteinPer100g) > tolerance) {
    console.log(`MISMATCH ${food.id} (${food.usdaId}): site ${food.proteinPer100g}, USDA ${protein}`);
    mismatches += 1;
  } else {
    console.log(`OK ${food.id} (${food.usdaId}): ${protein} g per 100 g`);
  }
}

console.log(`\n${foods.length - mismatches} of ${foods.length} entries match USDA FoodData Central.`);

if (mismatches > 0) {
  console.log("Update src/lib/food.ts before publishing the food list.");
  process.exit(1);
}
