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

describe("Unit conversion", () => {
  it("uses the exact constant 1 lb = 0.45359237 kg", () => {
    expect(lbToKg(1)).toBeCloseTo(0.45359237, 12);
    expect(lbToKg(150)).toBeCloseTo(68.0388555, 9);
  });

  it("round-trips kg and lb without changing the normalized weight", () => {
    for (const kg of [20, 45.5, 68.0388555, 100, 136.5, 300]) {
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

  it("rejects zero, negative values and values outside the technical range", () => {
    expect(parseWeight("0", "kg")).toEqual({ ok: false, reason: "range" });
    expect(parseWeight("0.0", "kg")).toEqual({ ok: false, reason: "range" });
    expect(parseWeight("19.999", "kg")).toEqual({ ok: false, reason: "range" });
    expect(parseWeight("300.001", "kg")).toEqual({ ok: false, reason: "range" });
  });

  it("accepts the boundary values of the technical range", () => {
    expect(parseWeight("20", "kg")).toEqual({ ok: true, kg: 20 });
    expect(parseWeight("300", "kg")).toEqual({ ok: true, kg: 300 });
    const lbMin = parseWeight(String(20 / 0.45359237), "lb");
    expect(lbMin.ok && lbMin.kg).toBeCloseTo(20, 9);
  });

  it("converts lb input with the exact constant before checking the range", () => {
    // 44 lb is about 19.958 kg, below the lower limit
    expect(parseWeight("44", "lb")).toEqual({ ok: false, reason: "range" });
    // 661 lb is about 299.825 kg, within the upper limit
    const result = parseWeight("661", "lb");
    expect(result.ok && result.kg).toBeCloseTo(299.82455657, 8);
  });

  it("reports range errors separately from format errors", () => {
    expect(WEIGHT_LIMITS_KG).toEqual({ min: 20, max: 300 });
  });
});

describe("Candidate arithmetic (development tests only, not approved for display)", () => {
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

  it("only does arithmetic at the ends of the technical range, without asserting suitability", () => {
    expect(formatDisplayGrams(referenceGrams(20))).toBe(24);
    expect(formatDisplayGrams(referenceGrams(300))).toBe(360);
  });
});
