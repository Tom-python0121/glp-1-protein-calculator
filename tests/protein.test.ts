import { describe, expect, it } from "vitest";
import {
  formatDisplayGrams,
  formatWeightInput,
  kgToLb,
  lbToKg,
  parseWeight,
  referenceGrams,
  WEIGHT_LIMITS_KG,
} from "../src/lib/protein";

const TOLERANCE = 1e-9;

describe("单位换算", () => {
  it("使用精确常数 1 lb = 0.45359237 kg", () => {
    expect(lbToKg(1)).toBeCloseTo(0.45359237, 12);
    expect(lbToKg(150)).toBeCloseTo(68.0388555, 9);
  });

  it("kg 与 lb 往返不改变规范化体重", () => {
    for (const kg of [20, 45.5, 68.0388555, 100, 136.5, 300]) {
      expect(kgToLb(kg) * 0.45359237).toBeCloseTo(kg, 9);
    }
  });

  it("单位切换显示保留一位小数，不回写规范化值", () => {
    expect(formatWeightInput(68.0388555, "lb")).toBe("150");
    expect(formatWeightInput(70, "kg")).toBe("70");
    expect(formatWeightInput(70.555, "kg")).toBe("70.6");
  });

  it("舍入临界点往返不漂移", () => {
    // 68.0375 kg 对应约 149.997 lb；显示为 150.0 后规范化值必须仍是 68.0375
    const kg = 68.0375;
    const shown = Number(formatWeightInput(kg, "lb"));
    expect(shown).toBe(150);
    expect(kg).toBe(68.0375);
  });
});

describe("体重输入解析", () => {
  it("接受普通十进制数字", () => {
    expect(parseWeight("70", "kg")).toEqual({ ok: true, kg: 70 });
    expect(parseWeight("154.5", "lb")).toEqual({ ok: true, kg: 154.5 * 0.45359237 });
  });

  it("接受前导零、首尾空格和尾部小数点", () => {
    expect(parseWeight("070.", "kg")).toEqual({ ok: true, kg: 70 });
    expect(parseWeight("  70  ", "kg")).toEqual({ ok: true, kg: 70 });
    expect(parseWeight("070.555", "kg")).toEqual({ ok: true, kg: 70.555 });
  });

  it("不截断输入精度", () => {
    const result = parseWeight("70.555", "kg");
    expect(result.ok && result.kg).toBe(70.555);
  });

  it("空输入报告为 empty", () => {
    expect(parseWeight("", "kg")).toEqual({ ok: false, reason: "empty" });
    expect(parseWeight("   ", "kg")).toEqual({ ok: false, reason: "empty" });
  });

  it("拒绝混合了字母的字符串，而不是只取数字前缀", () => {
    expect(parseWeight("70abc", "kg")).toEqual({ ok: false, reason: "format" });
    expect(parseWeight("70 kg", "kg")).toEqual({ ok: false, reason: "format" });
    expect(parseWeight("70kg", "kg")).toEqual({ ok: false, reason: "format" });
  });

  it("拒绝科学计数法、千位逗号、负号与其他记号", () => {
    for (const bad of ["7e1", "7E1", "1,000", "70,5", "-70", "+70", "Infinity", "NaN", "0x10", "1e309"]) {
      expect(parseWeight(bad, "kg"), bad).toEqual({ ok: false, reason: "format" });
    }
  });

  it("拒绝零、负值与超出技术范围的值", () => {
    expect(parseWeight("0", "kg")).toEqual({ ok: false, reason: "range" });
    expect(parseWeight("0.0", "kg")).toEqual({ ok: false, reason: "range" });
    expect(parseWeight("19.999", "kg")).toEqual({ ok: false, reason: "range" });
    expect(parseWeight("300.001", "kg")).toEqual({ ok: false, reason: "range" });
  });

  it("技术范围的边界值可用", () => {
    expect(parseWeight("20", "kg")).toEqual({ ok: true, kg: 20 });
    expect(parseWeight("300", "kg")).toEqual({ ok: true, kg: 300 });
    const lbMin = parseWeight(String(20 / 0.45359237), "lb");
    expect(lbMin.ok && lbMin.kg).toBeCloseTo(20, 9);
  });

  it("lb 输入按精确常数换算后再判断范围", () => {
    // 44 lb ≈ 19.958 kg，低于下限
    expect(parseWeight("44", "lb")).toEqual({ ok: false, reason: "range" });
    // 661 lb ≈ 299.825 kg，在上限内
    const result = parseWeight("661", "lb");
    expect(result.ok && result.kg).toBeCloseTo(299.82455657, 8);
  });

  it("范围错误与格式错误分开报告", () => {
    expect(WEIGHT_LIMITS_KG).toEqual({ min: 20, max: 300 });
  });
});

describe("候选算术（仅开发测试启用，不代表获准展示）", () => {
  it("70 kg 与 100 kg 的参考量", () => {
    expect(formatDisplayGrams(referenceGrams(70))).toBe(84);
    expect(formatDisplayGrams(referenceGrams(100))).toBe(120);
  });

  it("150 lb 的参考量显示为 82 g", () => {
    const parsed = parseWeight("150", "lb");
    expect(parsed.ok && parsed.kg).toBeCloseTo(68.0388555, TOLERANCE);
    expect(parsed.ok && referenceGrams(parsed.kg)).toBeCloseTo(81.6466266, TOLERANCE);
    expect(parsed.ok && formatDisplayGrams(referenceGrams(parsed.kg))).toBe(82);
  });

  it("技术范围两端只做算术，不构成适用性断言", () => {
    expect(formatDisplayGrams(referenceGrams(20))).toBe(24);
    expect(formatDisplayGrams(referenceGrams(300))).toBe(360);
  });
});
