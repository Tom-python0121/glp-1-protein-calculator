import { describe, expect, it } from "vitest";
import {
  deriveState,
  emptyAnswers,
  isComplete,
  QUESTIONS,
  referralsFor,
  SCREENING_QUESTION_COUNT,
  unansweredIndexes,
  type Answer,
} from "../src/lib/screening";

const ALL_NO: Answer[] = ["no", "no", "no", "no", "no"];

function answersWith(index: number, value: Answer): Answer[] {
  const answers = [...ALL_NO];
  answers[index] = value;
  return answers;
}

const base = {
  rawWeight: "70",
  unit: "kg" as const,
  answers: ALL_NO,
  submitted: true,
};

describe("Screening questions", () => {
  it("has five questions numbered 1 to 5", () => {
    expect(SCREENING_QUESTION_COUNT).toBe(5);
    expect(QUESTIONS.map((q) => q.id)).toEqual([1, 2, 3, 4, 5]);
  });

  it("starts with every answer empty (no defaults)", () => {
    expect(emptyAnswers()).toEqual([null, null, null, null, null]);
    expect(isComplete(emptyAnswers())).toBe(false);
  });
});

describe("Completeness", () => {
  it("lists the missing answers when some are unanswered", () => {
    const answers: (Answer | null)[] = ["no", null, "no", null, null];
    expect(isComplete(answers)).toBe(false);
    expect(unansweredIndexes(answers)).toEqual([1, 3, 4]);
  });

  it("treats every question as answered once all are answered, including Not sure", () => {
    expect(isComplete(["unsure", "no", "no", "no", "no"])).toBe(true);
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

  it("returns A then B without duplicates when both groups trigger", () => {
    expect(referralsFor(["yes", "no", "unsure", "no", "yes"])).toEqual(["A", "B"]);
    expect(referralsFor(["no", "no", "no", "no", "unsure"])).toEqual(["B"]);
    expect(referralsFor(["unsure", "unsure", "unsure", "unsure", "unsure"])).toEqual(["A", "B"]);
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

  it("is invalid/range with no result when an out-of-range weight is submitted", () => {
    expect(deriveState({ ...base, rawWeight: "19" })).toEqual({ kind: "invalid", reason: "range" });
  });

  it("produces no result and names the unanswered questions when screening is incomplete", () => {
    const answers: (Answer | null)[] = ["no", null, "no", "no", null];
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

  it("is prototype-result carrying the normalized weight when input is valid and every answer is No", () => {
    expect(deriveState(base)).toEqual({ kind: "prototype-result", weightKg: 70 });
  });

  it("stores the normalized weight in kg for a prototype-result from lb input", () => {
    const state = deriveState({ ...base, rawWeight: "150", unit: "lb" });
    expect(state.kind).toBe("prototype-result");
    expect(state.kind === "prototype-result" && state.weightKg).toBeCloseTo(68.0388555, 9);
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

  it("still shows the referral before submit when the weight is empty or invalid", () => {
    expect(deriveState({ ...base, rawWeight: "", answers: answersWith(0, "yes"), submitted: false }).kind).toBe(
      "excluded"
    );
    expect(deriveState({ ...base, rawWeight: "70abc", answers: answersWith(0, "yes"), submitted: false }).kind).toBe(
      "excluded"
    );
  });

  it("removes the referral once an exclusion is changed back to No, and does not re-show the old result", () => {
    expect(deriveState({ ...base, answers: ALL_NO, submitted: false })).toEqual({ kind: "initial" });
  });

  it("keeps the state and normalized weight identical when only the unit is switched", () => {
    const kgState = deriveState(base);
    const lbRaw = String(70 / 0.45359237);
    expect(deriveState({ ...base, rawWeight: lbRaw, unit: "lb" })).toEqual(kgState);
  });

  it("still reports a format error immediately before submit when there is no exclusion", () => {
    expect(deriveState({ ...base, rawWeight: "70abc", submitted: false })).toEqual({
      kind: "invalid",
      reason: "format",
    });
  });
});
