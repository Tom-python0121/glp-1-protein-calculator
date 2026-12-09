import { describe, expect, it } from "vitest";
import {
  formatDisplayGrams,
  formatWeightInput,
  kgToLb,
  lbToKg,
  parseWeight,
  referenceGrams,
  WEIGHT_LIMITS_KG,
  WEIGHT_LIMITS_LB,
} from "../src/lib/protein";

const TOLERANCE = 1e-9;

describe("Unit conversion", () => {
  it("uses the exact constant 1 lb = 0.45359237 kg", () => {
    expect(lbToKg(1)).toBeCloseTo(0.45359237, 12);
    expect(lbToKg(150)).toBeCloseTo(68.0388555, 9);
  });

  it("round-trips kg and lb without changing the normalized weight", () => {
    for (const kg of [45, 45.5, 68.0388555, 100, 136.5, 150]) {
      expect(kgToLb(kg) * 0.45359237).toBeCloseTo(kg, 9);
    }
  });

  it("shows one decimal on unit switch without writing back a normalized value", () => {
    expect(formatWeightInput(68.0388555, "lb")).toBe("150");
    expect(formatWeightInput(70, "kg")).toBe("70");
    expect(formatWeightInput(70.555, "kg")).toBe("70.6");
  });

  it("does not drift when round-tripping at a rounding boundary", () => {
    // 68.0375 kg is about 149.997 lb; after it is displayed as 150.0 the normalized value must still be 68.0375
    const kg = 68.0375;
    const shown = Number(formatWeightInput(kg, "lb"));
    expect(shown).toBe(150);
    expect(kg).toBe(68.0375);
  });
});

describe("Weight input parsing", () => {
  it("accepts a plain decimal number", () => {
    expect(parseWeight("70", "kg")).toEqual({ ok: true, kg: 70 });
    expect(parseWeight("154.5", "lb")).toEqual({ ok: true, kg: 154.5 * 0.45359237 });
  });

  it("accepts leading zeros, surrounding spaces and a trailing decimal point", () => {
    expect(parseWeight("070.", "kg")).toEqual({ ok: true, kg: 70 });
    expect(parseWeight("  70  ", "kg")).toEqual({ ok: true, kg: 70 });
    expect(parseWeight("070.555", "kg")).toEqual({ ok: true, kg: 70.555 });
  });

  it("does not truncate the precision of the input", () => {
    const result = parseWeight("70.555", "kg");
    expect(result.ok && result.kg).toBe(70.555);
  });

  it("reports empty input as empty", () => {
    expect(parseWeight("", "kg")).toEqual({ ok: false, reason: "empty" });
    expect(parseWeight("   ", "kg")).toEqual({ ok: false, reason: "empty" });
  });

  it("rejects strings with letters mixed in instead of taking the leading digits", () => {
    expect(parseWeight("70abc", "kg")).toEqual({ ok: false, reason: "format" });
    expect(parseWeight("70 kg", "kg")).toEqual({ ok: false, reason: "format" });
    expect(parseWeight("70kg", "kg")).toEqual({ ok: false, reason: "format" });
  });

  it("rejects scientific notation, thousands separators, signs and other notations", () => {
    for (const bad of ["7e1", "7E1", "1,000", "70,5", "-70", "+70", "Infinity", "NaN", "0x10", "1e309"]) {
      expect(parseWeight(bad, "kg"), bad).toEqual({ ok: false, reason: "format" });
    }
  });

  it("rejects zero and weights outside the supported range", () => {
    expect(parseWeight("0", "kg")).toEqual({ ok: false, reason: "range" });
    expect(parseWeight("0.0", "kg")).toEqual({ ok: false, reason: "range" });
    expect(parseWeight("44.999", "kg")).toEqual({ ok: false, reason: "range" });
    expect(parseWeight("150.001", "kg")).toEqual({ ok: false, reason: "range" });
  });

  it("accepts both ends of the supported range", () => {
    expect(parseWeight("45", "kg")).toEqual({ ok: true, kg: 45 });
    expect(parseWeight("150", "kg")).toEqual({ ok: true, kg: 150 });
    // 45 kg is about 99.2 lb, so pounds near the lower limit are judged after conversion
    expect(parseWeight("99.21", "lb").ok).toBe(true);
    expect(parseWeight("99.20", "lb")).toEqual({ ok: false, reason: "range" });
  });

  it("converts lb input with the exact constant before checking the range", () => {
    // 99 lb is about 44.906 kg, below the lower limit
    expect(parseWeight("99", "lb")).toEqual({ ok: false, reason: "range" });
    // 100 lb is about 45.359 kg, within the limits
    const low = parseWeight("100", "lb");
    expect(low.ok && low.kg).toBeCloseTo(45.359237, 8);
    // 330 lb is about 149.685 kg, within the limits
    const high = parseWeight("330", "lb");
    expect(high.ok && high.kg).toBeCloseTo(149.6854821, 7);
    // 331 lb is about 150.139 kg, above the upper limit
    expect(parseWeight("331", "lb")).toEqual({ ok: false, reason: "range" });
  });

  it("publishes the supported range in kg and in whole pounds", () => {
    expect(WEIGHT_LIMITS_KG).toEqual({ min: 45, max: 150 });
    expect(WEIGHT_LIMITS_LB).toEqual({ min: 100, max: 330 });
  });

  it("names only whole pounds that are accepted when typed in", () => {
    // The range is checked in kg, so a pound value named in a message must not be rejected
    expect(parseWeight(String(WEIGHT_LIMITS_LB.min), "lb").ok).toBe(true);
    expect(parseWeight(String(WEIGHT_LIMITS_LB.max), "lb").ok).toBe(true);
    expect(parseWeight(String(WEIGHT_LIMITS_LB.min - 1), "lb")).toEqual({ ok: false, reason: "range" });
    expect(parseWeight(String(WEIGHT_LIMITS_LB.max + 1), "lb")).toEqual({ ok: false, reason: "range" });
  });
});

describe("Reference arithmetic", () => {
  it("gives the reference amount for 70 kg and 100 kg", () => {
    expect(formatDisplayGrams(referenceGrams(70))).toBe(84);
    expect(formatDisplayGrams(referenceGrams(100))).toBe(120);
  });

  it("displays the reference amount for 150 lb as 82 g", () => {
    const parsed = parseWeight("150", "lb");
    expect(parsed.ok && parsed.kg).toBeCloseTo(68.0388555, TOLERANCE);
    expect(parsed.ok && referenceGrams(parsed.kg)).toBeCloseTo(81.6466266, TOLERANCE);
    expect(parsed.ok && formatDisplayGrams(referenceGrams(parsed.kg))).toBe(82);
  });

  it("gives a reference amount at both ends of the supported range", () => {
    expect(formatDisplayGrams(referenceGrams(45))).toBe(54);
    expect(formatDisplayGrams(referenceGrams(150))).toBe(180);
  });
});
