const LB_TO_KG = 0.45359237;
// Product boundary set by the site owner, not a range stated in the review. Outside it the tool shows no number.
const MIN_WEIGHT_KG = 45;
const MAX_WEIGHT_KG = 150;
const PROTEIN_G_PER_KG = 1.2;

export type Unit = "kg" | "lb";

export type ParseResult =
  | { ok: true; kg: number }
  | { ok: false; reason: "empty" | "format" | "range" };

const DECIMAL_PATTERN = /^\s*(\d+\.?\d*|\.\d+)\s*$/;

export function lbToKg(lb: number): number {
  return lb * LB_TO_KG;
}

export function kgToLb(kg: number): number {
  return kg / LB_TO_KG;
}

export function parseWeight(input: string, unit: Unit): ParseResult {
  if (input.trim() === "") {
    return { ok: false, reason: "empty" };
  }
  if (!DECIMAL_PATTERN.test(input)) {
    return { ok: false, reason: "format" };
  }
  const value = Number(input);
  const kg = unit === "lb" ? lbToKg(value) : value;
  if (!Number.isFinite(kg) || kg < MIN_WEIGHT_KG || kg > MAX_WEIGHT_KG) {
    return { ok: false, reason: "range" };
  }
  return { ok: true, kg };
}

export function referenceGrams(weightKg: number): number {
  return weightKg * PROTEIN_G_PER_KG;
}

export function formatDisplayGrams(grams: number): number {
  return Math.round(grams);
}

export function formatWeightInput(kg: number, unit: Unit): string {
  const value = unit === "lb" ? kgToLb(kg) : kg;
  return String(Number(value.toFixed(1)));
}

export const WEIGHT_LIMITS_KG = { min: MIN_WEIGHT_KG, max: MAX_WEIGHT_KG } as const;

// Whole pounds that fall inside the kg limits, so a weight typed from the message is never rejected
export const WEIGHT_LIMITS_LB = {
  min: Math.ceil(kgToLb(MIN_WEIGHT_KG)),
  max: Math.floor(kgToLb(MAX_WEIGHT_KG)),
} as const;
