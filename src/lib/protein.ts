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

export type WorkingLine = {
  entered: string;
  kg: string;
  grams: number;
};

// The reference comes from the unrounded weight, so the kg figure is shown with as few decimals as still give the same displayed grams
export function workingLine(rawWeight: string, unit: Unit, kg: number): WorkingLine {
  const grams = formatDisplayGrams(referenceGrams(kg));
  let shownKg = String(kg);
  // After a unit switch the kg in the box is rounded to one decimal, so start from what it shows
  const first = unit === "lb" ? 0 : (rawWeight.trim().split(".")[1]?.length ?? 0);
  for (let decimals = first; decimals <= 6; decimals += 1) {
    const candidate = kg.toFixed(decimals);
    if (formatDisplayGrams(referenceGrams(Number(candidate))) === grams) {
      shownKg = String(Number(candidate));
      break;
    }
  }
  return { entered: `${Number(rawWeight)} ${unit}`, kg: shownKg, grams };
}

// "=" only when the kg shown times 1.2 is the grams shown; a line that needs rounding shows "≈"
export function workingLineIsExact(line: WorkingLine): boolean {
  return Math.abs(referenceGrams(Number(line.kg)) - line.grams) < 1e-9;
}

export const WEIGHT_LIMITS_KG = { min: MIN_WEIGHT_KG, max: MAX_WEIGHT_KG } as const;

// Whole pounds that fall inside the kg limits, so a weight typed from the message is never rejected
export const WEIGHT_LIMITS_LB = {
  min: Math.ceil(kgToLb(MIN_WEIGHT_KG)),
  max: Math.floor(kgToLb(MAX_WEIGHT_KG)),
} as const;
