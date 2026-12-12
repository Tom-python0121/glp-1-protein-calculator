export type Food = {
  id: string;
  name: string;
  portion: string;
  proteinPer100g: number;
  portionGrams: number;
  extra?: string;
};

export const FOODS: readonly Food[] = [
  {
    id: "yogurt",
    name: "Plain nonfat Greek yogurt",
    portion: "½ of a 170 g container (85 g)",
    proteinPer100g: 10.19,
    portionGrams: 85,
    extra: "The full 170 g container has about 17 g of protein.",
  },
  {
    id: "egg",
    name: "Hard-boiled egg",
    portion: "1 large egg (50 g)",
    proteinPer100g: 12.58,
    portionGrams: 50,
  },
  {
    id: "edamame",
    name: "Prepared edamame",
    portion: "½ cup, shelled (about 77.5 g)",
    proteinPer100g: 11.91,
    portionGrams: 77.5,
  },
];

export const FOOD_TITLE = "How much protein is in a small portion?";
export const FOOD_SUB = "Food examples only. These aren’t meal targets or a plan to follow.";
export const FOOD_NOTE = "Amounts vary by brand and portion. Check the label on your food.";
export const FOOD_SOURCE_LABEL = "Food data: ";
export const FOOD_SOURCE = "USDA FoodData Central";
export const FOOD_SOURCE_URL = "https://fdc.nal.usda.gov/";

export const FOOD_PREVIEW_PORTION = "Half a 170 g container";
export const FULL_CONTAINER_GRAMS = 170;

export function portionProtein(food: Food, grams: number = food.portionGrams): number {
  return Math.round((food.proteinPer100g * grams) / 100);
}
