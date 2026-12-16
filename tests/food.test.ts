import { describe, expect, it } from "vitest";
import { FOOD_GROUPS, FOODS, FULL_CONTAINER_GRAMS, foodById, portionProtein } from "../src/lib/food";

describe("Food examples", () => {
  it("lists twelve foods, each with a group, a USDA record and a portion in grams", () => {
    expect(FOODS).toHaveLength(12);
    expect(new Set(FOODS.map((food) => food.id)).size).toBe(12);
    expect(new Set(FOODS.map((food) => food.usdaId)).size).toBe(12);
    const groups = FOOD_GROUPS.map((group) => group.key);
    for (const food of FOODS) {
      expect(food.group, food.id).toBeOneOf(groups);
      expect(food.portion, food.id).toMatch(/\d+(\.\d+)? g\b/);
      expect(food.portionGrams, food.id).toBeGreaterThan(0);
      expect(food.proteinPer100g, food.id).toBeGreaterThan(0);
    }
  });

  it("gives every group at least one food", () => {
    for (const group of FOOD_GROUPS) {
      expect(FOODS.some((food) => food.group === group.key), group.key).toBe(true);
    }
  });

  it("rounds each shown amount from the unrounded sum", () => {
    // 12.58 x 0.5 is 6.29, 32.06 x 0.5 is 16.03 and 10.19 x 0.85 is 8.6615
    expect(FOODS.map((food) => portionProtein(food))).toEqual([6, 16, 13, 11, 9, 9, 14, 9, 9, 7, 8, 8]);
  });

  it("states the full container from its own sum instead of doubling the half", () => {
    const yogurt = foodById("yogurt");
    expect(portionProtein(yogurt)).toBe(9);
    expect(portionProtein(yogurt, FULL_CONTAINER_GRAMS)).toBe(17);
    expect(portionProtein(yogurt) * 2).not.toBe(portionProtein(yogurt, FULL_CONTAINER_GRAMS));
  });

  it("adds the note about the full container to the yogurt row only", () => {
    expect(FOODS.filter((food) => food.extra).map((food) => food.id)).toEqual(["yogurt"]);
  });

  it("works out an amount for another portion size", () => {
    expect(portionProtein(foodById("egg"), 100)).toBe(13);
  });

  it("finds a food by its id", () => {
    expect(foodById("chicken").name).toBe("Chicken breast, cooked and skinless");
  });
});
