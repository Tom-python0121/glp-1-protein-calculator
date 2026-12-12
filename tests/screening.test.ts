import { describe, expect, it } from "vitest";
import {
  deriveState,
  emptyAnswers,
  excludedIndexes,
  invalidMessage,
  isComplete,
  QUESTIONS,
  REFERRAL_TEXT,
  referralsFor,
  SCREENING_QUESTION_COUNT,
  unansweredIndexes,
  type Answer,
} from "../src/lib/screening";
import { formatDisplayGrams, referenceGrams } from "../src/lib/protein";

const ALL_NO: Answer[] = ["no", "no", "no", "no", "no", "no"];

function answersWith(index: number, value: Answer): Answer[] {
  const answers = [...ALL_NO];
  answers[index] = value;
  return answers;
}

function displayedGramsFor(rawWeight: string, unit: "kg" | "lb"): unknown {
  const state = deriveState({ ...base, rawWeight, unit });
  return state.kind === "reference-result" ? formatDisplayGrams(referenceGrams(state.weightKg)) : state;
}

const base = {
  rawWeight: "70",
  unit: "kg" as const,
  answers: ALL_NO,
  submitted: true,
};

describe("Screening questions", () => {
  it("has six questions numbered 1 to 6", () => {
    expect(SCREENING_QUESTION_COUNT).toBe(6);
    expect(QUESTIONS.map((q) => q.id)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it("asks about eating disorders, current or past, as the last question", () => {
    expect(QUESTIONS[5].text).toBe("Do you have an eating disorder, or a history of one?");
    expect(QUESTIONS[5].help).toBeTruthy();
  });

  it("starts with every answer empty (no defaults)", () => {
    expect(emptyAnswers()).toEqual([null, null, null, null, null, null]);
    expect(isComplete(emptyAnswers())).toBe(false);
  });
});

describe("Completeness", () => {
  it("lists the missing answers when some are unanswered", () => {
    const answers: (Answer | null)[] = ["no", null, "no", null, null, "no"];
    expect(isComplete(answers)).toBe(false);
    expect(unansweredIndexes(answers)).toEqual([1, 3, 4]);
  });

  it("does not pass while the eating disorder question is unanswered", () => {
    const answers: (Answer | null)[] = ["no", "no", "no", "no", "no", null];
    expect(isComplete(answers)).toBe(false);
    expect(unansweredIndexes(answers)).toEqual([5]);
  });

  it("treats every question as answered once all are answered, including Not sure", () => {
    expect(isComplete(["unsure", "no", "no", "no", "no", "no"])).toBe(true);
  });
});

describe("Referral groups", () => {
  it("triggers no referral when every answer is No", () => {
    expect(referralsFor(ALL_NO)).toEqual([]);
  });

  it("triggers A when any of questions 1-4 is Yes or Not sure", () => {
    for (let i = 0; i < 4; i++) {
      expect(referralsFor(answersWith(i, "yes"))).toEqual(["A"]);
      expect(referralsFor(answersWith(i, "unsure"))).toEqual(["A"]);
    }
  });

  it("triggers B when question 5 is Yes or Not sure", () => {
    expect(referralsFor(answersWith(4, "yes"))).toEqual(["B"]);
    expect(referralsFor(answersWith(4, "unsure"))).toEqual(["B"]);
  });

  it("triggers C when the eating disorder question is Yes or Not sure", () => {
    expect(referralsFor(answersWith(5, "yes"))).toEqual(["C"]);
    expect(referralsFor(answersWith(5, "unsure"))).toEqual(["C"]);
  });

  it("returns each triggered group once, in order A, B, C", () => {
    expect(referralsFor(["yes", "no", "unsure", "no", "yes", "no"])).toEqual(["A", "B"]);
    expect(referralsFor(["no", "no", "no", "no", "unsure", "no"])).toEqual(["B"]);
    expect(referralsFor(["no", "no", "no", "no", "no", "yes"])).toEqual(["C"]);
    expect(referralsFor(["no", "no", "no", "no", "yes", "yes"])).toEqual(["B", "C"]);
    expect(referralsFor(["yes", "no", "no", "no", "no", "unsure"])).toEqual(["A", "C"]);
    expect(referralsFor(["unsure", "unsure", "unsure", "unsure", "unsure", "unsure"])).toEqual([
      "A",
      "B",
      "C",
    ]);
  });

  it("lists every question answered Yes or Not sure, in question order", () => {
    expect(excludedIndexes(ALL_NO)).toEqual([]);
    expect(excludedIndexes(emptyAnswers())).toEqual([]);
    expect(excludedIndexes(["no", "no", null, "no", "unsure", "no"])).toEqual([4]);
    expect(excludedIndexes(["unsure", "no", "yes", null, "no", "yes"])).toEqual([0, 2, 5]);
  });

  it("names the eating disorder referral in its own message", () => {
    expect(REFERRAL_TEXT.C).toMatch(/eating disorder/i);
    expect(REFERRAL_TEXT.C).toMatch(/eating disorders specialist/);
    expect(REFERRAL_TEXT.A).not.toMatch(/eating disorder/i);
    expect(REFERRAL_TEXT.B).not.toMatch(/eating disorder/i);
  });

  it("never states a protein amount in a referral or an error message", () => {
    const texts = [
      ...Object.values(REFERRAL_TEXT),
      invalidMessage("empty"),
      invalidMessage("format"),
      invalidMessage("range"),
    ];
    for (const text of texts) {
      expect(text, text).not.toMatch(/\d\s*g\b/i);
      expect(text, text).not.toMatch(/\d\s*(gram|protein)/i);
    }
  });

  it("gives a range message that asks for professional advice and names accepted pounds", () => {
    const message = invalidMessage("range");
    expect(message).toMatch(/45 to 150 kg/);
    expect(message).toMatch(/100 to 330 lb/);
    expect(message).toMatch(/doctor or registered dietitian/);
    expect(message).not.toMatch(/99 to 331/);
  });
});

describe("State derivation", () => {
  it("is initial when nothing is submitted and no weight is entered", () => {
    expect(deriveState({ ...base, rawWeight: "", submitted: false })).toEqual({ kind: "initial" });
  });

  it("reports invalid immediately on a format error, before submit", () => {
    expect(deriveState({ ...base, rawWeight: "70abc", submitted: false })).toEqual({
      kind: "invalid",
      reason: "format",
    });
  });

  it("is invalid/empty when an empty weight is submitted", () => {
    expect(deriveState({ ...base, rawWeight: "  " })).toEqual({
      kind: "invalid",
      reason: "empty",
    });
  });

  it("is invalid/range with no result when a weight below the range is submitted", () => {
    for (const rawWeight of ["44", "44.9"]) {
      const state = deriveState({ ...base, rawWeight });
      expect(state).toEqual({ kind: "invalid", reason: "range" });
      expect("weightKg" in state).toBe(false);
    }
  });

  it("is invalid/range with no result when a weight above the range is submitted", () => {
    for (const rawWeight of ["151", "200"]) {
      const state = deriveState({ ...base, rawWeight });
      expect(state).toEqual({ kind: "invalid", reason: "range" });
      expect("weightKg" in state).toBe(false);
    }
  });

  it("is invalid/range before submit as well", () => {
    expect(deriveState({ ...base, rawWeight: "44", submitted: false })).toEqual({
      kind: "invalid",
      reason: "range",
    });
  });

  it("produces a result at both ends of the range, 45 kg and 150 kg", () => {
    expect(deriveState({ ...base, rawWeight: "45" })).toEqual({ kind: "reference-result", weightKg: 45 });
    expect(deriveState({ ...base, rawWeight: "150" })).toEqual({ kind: "reference-result", weightKg: 150 });
  });

  it("accepts 100 lb and 330 lb and rejects 99 lb and 331 lb", () => {
    expect(deriveState({ ...base, rawWeight: "100", unit: "lb" })).toMatchObject({ kind: "reference-result" });
    expect(deriveState({ ...base, rawWeight: "330", unit: "lb" })).toMatchObject({ kind: "reference-result" });
    expect(deriveState({ ...base, rawWeight: "99", unit: "lb" })).toEqual({ kind: "invalid", reason: "range" });
    expect(deriveState({ ...base, rawWeight: "331", unit: "lb" })).toEqual({ kind: "invalid", reason: "range" });
  });

  it("produces no result and names the unanswered questions when screening is incomplete", () => {
    const answers: (Answer | null)[] = ["no", null, "no", "no", null, "no"];
    expect(deriveState({ ...base, answers })).toEqual({
      kind: "incomplete",
      missing: [1, 4],
    });
  });

  it("is excluded with no result number when an exclusion is present", () => {
    const state = deriveState({ ...base, answers: answersWith(2, "unsure") });
    expect(state).toEqual({ kind: "excluded", referrals: ["A"] });
    expect(state.kind === "excluded" && "weightKg" in state).toBe(false);
  });

  it("is excluded with no result number when the eating disorder answer is Yes or Not sure", () => {
    for (const value of ["yes", "unsure"] as const) {
      const state = deriveState({ ...base, answers: answersWith(5, value) });
      expect(state).toEqual({ kind: "excluded", referrals: ["C"] });
      expect("weightKg" in state).toBe(false);
    }
  });

  it("is reference-result carrying the normalized weight when input is valid and every answer is No", () => {
    expect(deriveState(base)).toEqual({ kind: "reference-result", weightKg: 70 });
  });

  it("displays 84 g for 70 kg, 120 g for 100 kg and 54 g and 180 g at the ends of the range", () => {
    expect(displayedGramsFor("70", "kg")).toBe(84);
    expect(displayedGramsFor("100", "kg")).toBe(120);
    expect(displayedGramsFor("45", "kg")).toBe(54);
    expect(displayedGramsFor("150", "kg")).toBe(180);
  });

  it("displays 82 g for 150 lb", () => {
    expect(displayedGramsFor("150", "lb")).toBe(82);
  });

  it("displays no number while the eating disorder question is unanswered", () => {
    const answers: (Answer | null)[] = ["no", "no", "no", "no", "no", null];
    const state = deriveState({ ...base, answers });
    expect(state).toEqual({ kind: "incomplete", missing: [5] });
    expect("weightKg" in state).toBe(false);
  });

  it("stores the normalized weight in kg for a reference-result from lb input", () => {
    const state = deriveState({ ...base, rawWeight: "150", unit: "lb" });
    expect(state.kind).toBe("reference-result");
    expect(state.kind === "reference-result" && state.weightKg).toBeCloseTo(68.0388555, 9);
  });

  it("neither changes the normalized weight nor produces a new estimate when the unit is switched", () => {
    const kgState = deriveState(base);
    const lbRaw = String(70 / 0.45359237);
    const lbState = deriveState({ ...base, rawWeight: lbRaw, unit: "lb" });
    expect(kgState).toEqual(lbState);
  });

  it("drops the passing state once an answer is cleared", () => {
    const answers: (Answer | null)[] = [...ALL_NO];
    answers[3] = null;
    expect(deriveState({ ...base, answers }).kind).toBe("incomplete");
  });

  it("shows the referral before submit without requiring a click when an exclusion appears", () => {
    const answers = answersWith(2, "unsure");
    expect(deriveState({ ...base, answers, submitted: false })).toEqual({
      kind: "excluded",
      referrals: ["A"],
    });
    expect(deriveState({ ...base, answers: answersWith(4, "yes"), submitted: false })).toEqual({
      kind: "excluded",
      referrals: ["B"],
    });
  });

  it("shows the eating disorder referral before submit as well", () => {
    for (const value of ["yes", "unsure"] as const) {
      expect(deriveState({ ...base, answers: answersWith(5, value), submitted: false })).toEqual({
        kind: "excluded",
        referrals: ["C"],
      });
    }
  });

  it("still shows the referral before submit when the weight is empty or invalid", () => {
    expect(deriveState({ ...base, rawWeight: "", answers: answersWith(0, "yes"), submitted: false }).kind).toBe(
      "excluded"
    );
    expect(deriveState({ ...base, rawWeight: "70abc", answers: answersWith(0, "yes"), submitted: false }).kind).toBe(
      "excluded"
    );
  });

  it("still shows the referral before submit when the weight is outside the range", () => {
    expect(deriveState({ ...base, rawWeight: "44", answers: answersWith(5, "yes"), submitted: false })).toEqual({
      kind: "excluded",
      referrals: ["C"],
    });
  });

  it("removes the referral once an exclusion is changed back to No, and does not re-show the old result", () => {
    expect(deriveState({ ...base, answers: ALL_NO, submitted: false })).toEqual({ kind: "initial" });
  });

  it("still reports a format error immediately before submit when there is no exclusion", () => {
    expect(deriveState({ ...base, rawWeight: "70abc", submitted: false })).toEqual({
      kind: "invalid",
      reason: "format",
    });
  });
});
