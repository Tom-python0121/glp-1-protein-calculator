import { parseWeight, WEIGHT_LIMITS_KG, WEIGHT_LIMITS_LB } from "./protein";
import type { Unit } from "./protein";

export const SCREENING_QUESTION_COUNT = 6;

export type Answer = "yes" | "no" | "unsure";

export type ScreeningAnswers = ReadonlyArray<Answer | null>;

export type Referral = "A" | "B" | "C";

export const QUESTIONS: ReadonlyArray<{ id: number; text: string; help?: string }> = [
  { id: 1, text: "Are you under 19 years old?" },
  { id: 2, text: "Are you pregnant or breastfeeding?" },
  { id: 3, text: "Do you have a known kidney condition?" },
  {
    id: 4,
    text: "Has a clinician advised you to limit protein or fluids?",
  },
  {
    id: 5,
    text:
      "Are you following a very-low-calorie diet or severely restricting your food intake?",
    help:
      "There is no specific calorie number to check against. If you are unsure, choose Not sure and speak with a qualified professional.",
  },
  {
    id: 6,
    text: "Do you have an eating disorder, or a history of one?",
    help:
      "If you are unsure, choose Not sure. The referral this produces is a suggestion to speak with a specialist, not a diagnosis.",
  },
];

export const REFERRAL_TEXT: Record<Referral, string> = {
  A: "This tool is not designed for your situation based on the answers provided. Please discuss protein and fluid needs with your doctor or a registered dietitian.",
  B: "The review behind this reference discusses people who are not undergoing extreme calorie restriction. If you are severely restricting food intake, or are unsure, please discuss your needs with your doctor or a registered dietitian.",
  C: "This tool is not designed for your situation based on the answers provided. A 2025 joint advisory from the American College of Lifestyle Medicine, the American Society for Nutrition, the Obesity Medicine Association, and The Obesity Society says that people who screen positive for an eating disorder, or have a history of one, should be referred to an obesity medicine specialist and an eating disorders specialist before starting GLP-1 medication. Please speak with your doctor about this.",
};

export function emptyAnswers(): (Answer | null)[] {
  return Array.from({ length: SCREENING_QUESTION_COUNT }, () => null);
}

export function isComplete(answers: ScreeningAnswers): boolean {
  return answers.length === SCREENING_QUESTION_COUNT && answers.every((a) => a !== null);
}

export function unansweredIndexes(answers: ScreeningAnswers): number[] {
  return answers
    .map((a, i) => (a === null ? i : -1))
    .filter((i) => i >= 0);
}

export function isExcluded(answer: Answer | null): boolean {
  return answer === "yes" || answer === "unsure";
}

export function referralsFor(answers: ScreeningAnswers): Referral[] {
  const referrals: Referral[] = [];
  if (answers.slice(0, 4).some(isExcluded)) referrals.push("A");
  if (isExcluded(answers[4] ?? null)) referrals.push("B");
  if (isExcluded(answers[5] ?? null)) referrals.push("C");
  return referrals;
}

export function excludedIndexes(answers: ScreeningAnswers): number[] {
  return answers
    .map((a, i) => (isExcluded(a) ? i : -1))
    .filter((i) => i >= 0);
}

export type CalculatorState =
  | { kind: "initial" }
  | { kind: "invalid"; reason: "empty" | "format" | "range" }
  | { kind: "incomplete"; missing: number[] }
  | { kind: "excluded"; referrals: Referral[] }
  | { kind: "reference-result"; weightKg: number };

export type CalculatorInput = {
  rawWeight: string;
  unit: Unit;
  answers: ScreeningAnswers;
  submitted: boolean;
};

const INVALID_MESSAGES: Record<"empty" | "format" | "range", string> = {
  empty: "Enter your current weight to continue.",
  format: "Enter a number without units, like 154.5.",
  range: `This tool gives a reference only for weights from ${WEIGHT_LIMITS_KG.min} to ${WEIGHT_LIMITS_KG.max} kg (about ${WEIGHT_LIMITS_LB.min} to ${WEIGHT_LIMITS_LB.max} lb). Please ask a doctor or registered dietitian about protein intake for your weight.`,
};

export function invalidMessage(reason: "empty" | "format" | "range"): string {
  return INVALID_MESSAGES[reason];
}

// Exclusions do not wait for submit: any Yes or Not sure shows the referral immediately
export function shouldShowReferral(answers: ScreeningAnswers): boolean {
  return referralsFor(answers).length > 0;
}

export function deriveState(input: CalculatorInput): CalculatorState {
  if (!input.submitted) {
    if (shouldShowReferral(input.answers)) {
      return { kind: "excluded", referrals: referralsFor(input.answers) };
    }
    const parsed = parseWeight(input.rawWeight, input.unit);
    if (!parsed.ok && parsed.reason !== "empty") {
      return { kind: "invalid", reason: parsed.reason };
    }
    return { kind: "initial" };
  }

  const parsed = parseWeight(input.rawWeight, input.unit);
  if (!parsed.ok) return { kind: "invalid", reason: parsed.reason };
  if (!isComplete(input.answers)) return { kind: "incomplete", missing: unansweredIndexes(input.answers) };
  const referrals = referralsFor(input.answers);
  if (referrals.length > 0) return { kind: "excluded", referrals };
  return { kind: "reference-result", weightKg: parsed.kg };
}
