import { describe, expect, it } from "vitest";
import { referenceGrams } from "../src/lib/protein";
import {
  FEEDINGS,
  FOOD_EXAMPLE,
  FOOD_EXAMPLE_WEIGHT_KG,
  evenSplit,
  foodExampleTotal,
  shownFeedingExample,
} from "../src/lib/split";

describe("Even split example", () => {
  it("divides the daily reference into four equal feedings", () => {
    expect(evenSplit(54)).toBe(14);
    expect(evenSplit(72)).toBe(18);
    expect(evenSplit(84)).toBe(21);
    expect(evenSplit(101)).toBe(25);
    expect(evenSplit(120)).toBe(30);
    expect(evenSplit(180)).toBe(45);
  });

  it("names the four feedings", () => {
    expect(FEEDINGS).toEqual(["Morning", "Midday", "Afternoon", "Evening"]);
  });

  it("never changes a row to make the rows add up to the daily reference", () => {
    for (let weightKg = 45; weightKg <= 150; weightKg += 1) {
      const reference = referenceGrams(weightKg);
      expect(evenSplit(reference), `${weightKg} kg`).toBe(Math.round(reference / 4));
    }
  });
});

describe("Food example", () => {
  it("is written for a 70 kg adult", () => {
    expect(FOOD_EXAMPLE_WEIGHT_KG).toBe(70);
    expect(referenceGrams(FOOD_EXAMPLE_WEIGHT_KG)).toBe(84);
  });

  it("shows about 24, 23, 8 and 27 g across the four feedings", () => {
    // 10.19 x 1.7 is 17.323 and 12.58 x 0.5 is 6.29, so the morning is 23.613.
    // 9.04 x 1.5 and 11.91 x 0.775 add up to 22.79025 and 32.06 x 0.85 is 27.251.
    expect(FOOD_EXAMPLE.map((row) => shownFeedingExample(row))).toEqual([24, 23, 8, 27]);
  });

  it("adds up to about 82 g", () => {
    // 23.613 + 22.79025 + 7.9461 + 27.251 is 81.60035
    expect(Math.round(foodExampleTotal())).toBe(82);
  });

  it("uses only foods from the food list", () => {
    for (const row of FOOD_EXAMPLE) {
      for (const { food } of row.foods) {
        expect(food.id, row.feeding).toBeTruthy();
      }
    }
  });

  it("has one row for each feeding", () => {
    expect(FOOD_EXAMPLE.map((row) => row.feeding)).toEqual([...FEEDINGS]);
  });
});
