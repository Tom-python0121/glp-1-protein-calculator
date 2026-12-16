export type FoodGroup = "solid" | "soft" | "drink";

export type Food = {
  id: string;
  group: FoodGroup;
  usdaId: number;
  name: string;
  portion: string;
  proteinPer100g: number;
  portionGrams: number;
  extra?: string;
};

export const FOOD_GROUPS: readonly { key: FoodGroup; title: string }[] = [
  { key: "solid", title: "Small solid portions" },
  { key: "soft", title: "Soft, scoopable foods" },
  { key: "drink", title: "Drink options" },
];

export const FOODS: readonly Food[] = [
  {
    id: "egg",
    group: "solid",
    usdaId: 173424,
    name: "Hard-boiled egg",
    portion: "1 large egg (50 g)",
    proteinPer100g: 12.58,
    portionGrams: 50,
  },
  {
    id: "chicken",
    group: "solid",
    usdaId: 171140,
    name: "Chicken breast, cooked and skinless",
    portion: "a small portion (50 g)",
    proteinPer100g: 32.06,
    portionGrams: 50,
  },
  {
    id: "salmon",
    group: "solid",
    usdaId: 175168,
    name: "Salmon, cooked",
    portion: "a small portion (60 g)",
    proteinPer100g: 22.1,
    portionGrams: 60,
  },
  {
    id: "tuna",
    group: "solid",
    usdaId: 334194,
    name: "Canned light tuna in water",
    portion: "60 g after draining",
    proteinPer100g: 19,
    portionGrams: 60,
  },
  {
    id: "edamame",
    group: "solid",
    usdaId: 168411,
    name: "Prepared edamame",
    portion: "½ cup, shelled (about 77.5 g)",
    proteinPer100g: 11.91,
    portionGrams: 77.5,
  },
  {
    id: "yogurt",
    group: "soft",
    usdaId: 170894,
    name: "Plain nonfat Greek yogurt",
    portion: "½ of a 170 g container (85 g)",
    proteinPer100g: 10.19,
    portionGrams: 85,
    extra: "The full 170 g container has about 17 g of protein.",
  },
  {
    id: "cottage-cheese",
    group: "soft",
    usdaId: 173417,
    name: "Lowfat (1%) cottage cheese",
    portion: "½ cup (113 g)",
    proteinPer100g: 12.39,
    portionGrams: 113,
  },
  {
    id: "tofu",
    group: "soft",
    usdaId: 172448,
    name: "Firm tofu",
    portion: "a small portion (100 g)",
    proteinPer100g: 9.04,
    portionGrams: 100,
  },
  {
    id: "lentils",
    group: "soft",
    usdaId: 172421,
    name: "Lentils, cooked",
    portion: "½ cup (99 g)",
    proteinPer100g: 9.02,
    portionGrams: 99,
  },
  {
    id: "chickpeas",
    group: "soft",
    usdaId: 173799,
    name: "Chickpeas, cooked",
    portion: "½ cup (82 g)",
    proteinPer100g: 8.86,
    portionGrams: 82,
  },
  {
    id: "milk",
    group: "drink",
    usdaId: 171269,
    name: "Nonfat milk",
    portion: "1 cup (245 g)",
    proteinPer100g: 3.37,
    portionGrams: 245,
  },
  {
    id: "soymilk",
    group: "drink",
    usdaId: 172446,
    name: "Soymilk, unfortified",
    portion: "1 cup (243 g)",
    proteinPer100g: 3.27,
    portionGrams: 243,
  },
];

export const FOOD_TITLE = "How much protein is in a small portion?";
export const FOOD_SUB =
  "Food examples only. These aren’t meal targets or a plan to follow, and they don’t add up to a full day of eating.";
export const FOOD_NOTE = "Amounts vary by brand and portion. Check the label on your food.";
export const FOOD_ALLERGY_NOTE =
  "Allergens: the egg contains egg. Greek yogurt, cottage cheese and nonfat milk contain milk. Edamame, tofu and soymilk contain soy. Salmon and canned tuna contain fish. A milk allergy is not the same as lactose intolerance. If you are allergic to milk protein, do not eat the foods that contain milk. If you are lactose intolerant, check how these foods affect you.";
export const FOOD_SOYMILK_NOTE =
  "The soymilk entry covers original and vanilla varieties, so check the label.";
export const FOOD_SOURCE_LABEL = "Food data: ";
export const FOOD_SOURCE = "USDA FoodData Central";
export const FOOD_SOURCE_URL = "https://fdc.nal.usda.gov/";

export const FOOD_PREVIEW_PORTION = "Half a 170 g container";
export const FULL_CONTAINER_GRAMS = 170;

export function portionProtein(food: Food, grams: number = food.portionGrams): number {
  return Math.round((food.proteinPer100g * grams) / 100);
}

export function foodById(id: string): Food {
  return FOODS.find((food) => food.id === id)!;
}
