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

describe("筛查题目", () => {
  it("共五项，编号 1 到 5", () => {
    expect(SCREENING_QUESTION_COUNT).toBe(5);
    expect(QUESTIONS.map((q) => q.id)).toEqual([1, 2, 3, 4, 5]);
  });

  it("初始答案全部为空（无默认值）", () => {
    expect(emptyAnswers()).toEqual([null, null, null, null, null]);
    expect(isComplete(emptyAnswers())).toBe(false);
  });
});

describe("完成度", () => {
  it("部分未答时列出缺失项", () => {
    const answers: (Answer | null)[] = ["no", null, "no", null, null];
    expect(isComplete(answers)).toBe(false);
    expect(unansweredIndexes(answers)).toEqual([1, 3, 4]);
  });

  it("全部回答后视为完成，包含 Not sure", () => {
    expect(isComplete(["unsure", "no", "no", "no", "no"])).toBe(true);
  });
});

describe("转介分组", () => {
  it("全 No 不触发任何转介", () => {
    expect(referralsFor(ALL_NO)).toEqual([]);
  });

  it("第 1–4 项任一 Yes 或 Not sure 触发 A", () => {
    for (let i = 0; i < 4; i++) {
      expect(referralsFor(answersWith(i, "yes"))).toEqual(["A"]);
      expect(referralsFor(answersWith(i, "unsure"))).toEqual(["A"]);
    }
  });

  it("第 5 项 Yes 或 Not sure 触发 B", () => {
    expect(referralsFor(answersWith(4, "yes"))).toEqual(["B"]);
    expect(referralsFor(answersWith(4, "unsure"))).toEqual(["B"]);
  });

  it("两组同时触发时为 A 后接 B，不重复", () => {
    expect(referralsFor(["yes", "no", "unsure", "no", "yes"])).toEqual(["A", "B"]);
    expect(referralsFor(["no", "no", "no", "no", "unsure"])).toEqual(["B"]);
    expect(referralsFor(["unsure", "unsure", "unsure", "unsure", "unsure"])).toEqual(["A", "B"]);
  });
});

describe("状态推导", () => {
  it("未提交且无输入时为 initial", () => {
    expect(deriveState({ ...base, rawWeight: "", submitted: false })).toEqual({ kind: "initial" });
  });

  it("未提交但格式错误时立即提示 invalid", () => {
    expect(deriveState({ ...base, rawWeight: "70abc", submitted: false })).toEqual({
      kind: "invalid",
      reason: "format",
    });
  });

  it("提交时空输入为 invalid/empty", () => {
    expect(deriveState({ ...base, rawWeight: "  " })).toEqual({
      kind: "invalid",
      reason: "empty",
    });
  });

  it("提交时超范围为 invalid/range，不产生结果", () => {
    expect(deriveState({ ...base, rawWeight: "19" })).toEqual({ kind: "invalid", reason: "range" });
  });

  it("筛查未全部回答时不产生结果，并指出未答项", () => {
    const answers: (Answer | null)[] = ["no", null, "no", "no", null];
    expect(deriveState({ ...base, answers })).toEqual({
      kind: "incomplete",
      missing: [1, 4],
    });
  });

  it("存在排除项时为 excluded，不产生结果数值", () => {
    const state = deriveState({ ...base, answers: answersWith(2, "unsure") });
    expect(state).toEqual({ kind: "excluded", referrals: ["A"] });
    expect(state.kind === "excluded" && "weightKg" in state).toBe(false);
  });

  it("输入有效且全 No 时为 prototype-result，携带规范化体重", () => {
    expect(deriveState(base)).toEqual({ kind: "prototype-result", weightKg: 70 });
  });

  it("lb 输入的 prototype-result 以 kg 保存规范化体重", () => {
    const state = deriveState({ ...base, rawWeight: "150", unit: "lb" });
    expect(state.kind).toBe("prototype-result");
    expect(state.kind === "prototype-result" && state.weightKg).toBeCloseTo(68.0388555, 9);
  });

  it("切换单位不改变规范化体重，也不产生新的估算", () => {
    const kgState = deriveState(base);
    const lbRaw = String(70 / 0.45359237);
    const lbState = deriveState({ ...base, rawWeight: lbRaw, unit: "lb" });
    expect(kgState).toEqual(lbState);
  });

  it("返回未回答状态后不再保留通过状态", () => {
    const answers: (Answer | null)[] = [...ALL_NO];
    answers[3] = null;
    expect(deriveState({ ...base, answers }).kind).toBe("incomplete");
  });

  it("提交前出现排除项时直接显示转介，不需要点击", () => {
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

  it("提交前有排除项时，体重为空或无效也不拦下转介", () => {
    expect(deriveState({ ...base, rawWeight: "", answers: answersWith(0, "yes"), submitted: false }).kind).toBe(
      "excluded"
    );
    expect(deriveState({ ...base, rawWeight: "70abc", answers: answersWith(0, "yes"), submitted: false }).kind).toBe(
      "excluded"
    );
  });

  it("排除项改回 No 后转介消失，旧结果不回显，需重新提交", () => {
    expect(deriveState({ ...base, answers: ALL_NO, submitted: false })).toEqual({ kind: "initial" });
  });

  it("只切换单位时状态与规范化体重完全一致", () => {
    const kgState = deriveState(base);
    const lbRaw = String(70 / 0.45359237);
    expect(deriveState({ ...base, rawWeight: lbRaw, unit: "lb" })).toEqual(kgState);
  });

  it("未提交且无排除项时，格式错误仍立即提示", () => {
    expect(deriveState({ ...base, rawWeight: "70abc", submitted: false })).toEqual({
      kind: "invalid",
      reason: "format",
    });
  });
});
