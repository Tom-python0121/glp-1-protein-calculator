import { foodById, type Food } from "./food";

export const FEEDINGS = ["Morning", "Midday", "Afternoon", "Evening"] as const;

export function evenSplit(referenceGrams: number): number {
  return Math.round(referenceGrams / FEEDINGS.length);
}

export type FoodExampleRow = {
  feeding: (typeof FEEDINGS)[number];
  text: string;
  foods: readonly { food: Food; grams: number }[];
};

export const FOOD_EXAMPLE_WEIGHT_KG = 70;

const EXAMPLE_ROWS: readonly [string, readonly [string, number][]][] = [
  ["170 g Greek yogurt + 1 egg", [["yogurt", 170], ["egg", 50]]],
  ["150 g firm tofu + ½ cup edamame", [["tofu", 150], ["edamame", 77.5]]],
  ["1 cup soymilk", [["soymilk", 243]]],
  ["85 g chicken", [["chicken", 85]]],
];

export const FOOD_EXAMPLE: readonly FoodExampleRow[] = FEEDINGS.map((feeding, index) => {
  const [text, foods] = EXAMPLE_ROWS[index];
  return {
    feeding,
    text,
    foods: foods.map(([id, grams]) => ({ food: foodById(id), grams })),
  };
});

export function foodExampleProtein(row: FoodExampleRow): number {
  return row.foods.reduce((sum, { food, grams }) => sum + (food.proteinPer100g * grams) / 100, 0);
}

export function foodExampleTotal(): number {
  return FOOD_EXAMPLE.reduce((sum, row) => sum + foodExampleProtein(row), 0);
}

export function shownFeedingExample(row: FoodExampleRow): number {
  return Math.round(foodExampleProtein(row));
}
