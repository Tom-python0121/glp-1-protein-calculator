import { describe, expect, it } from "vitest";
import { FOODS, FULL_CONTAINER_GRAMS, portionProtein } from "../src/lib/food";

describe("Food examples", () => {
  it("lists three foods, each with a portion in grams and protein per 100 g", () => {
    expect(FOODS).toHaveLength(3);
    expect(new Set(FOODS.map((food) => food.id)).size).toBe(3);
    for (const food of FOODS) {
      expect(food.portion, food.id).toMatch(/\d+(\.\d+)? g\)/);
      expect(food.portionGrams, food.id).toBeGreaterThan(0);
      expect(food.proteinPer100g, food.id).toBeGreaterThan(0);
    }
  });

  it("rounds each shown amount from the unrounded sum", () => {
    // 12.58 x 0.5 is 6.29, 10.19 x 0.85 is 8.6615 and 11.91 x 0.775 is 9.23025
    expect(FOODS.map((food) => portionProtein(food))).toEqual([9, 6, 9]);
  });

  it("states the full container from its own sum instead of doubling the half", () => {
    const [yogurt] = FOODS;
    expect(portionProtein(yogurt)).toBe(9);
    expect(portionProtein(yogurt, FULL_CONTAINER_GRAMS)).toBe(17);
    expect(portionProtein(yogurt) * 2).not.toBe(portionProtein(yogurt, FULL_CONTAINER_GRAMS));
  });

  it("adds the note about the full container to the yogurt row only", () => {
    expect(FOODS.filter((food) => food.extra).map((food) => food.id)).toEqual(["yogurt"]);
  });

  it("works out an amount for another portion size", () => {
    expect(portionProtein(FOODS[1], 100)).toBe(13);
  });
});
