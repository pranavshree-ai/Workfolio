import { describe, expect, it } from "vitest";
import {
  cosineSimilarity,
  educationalTokenize,
  fitLinearRegression,
  runGradientDescent,
  softmax,
} from "../playgrounds-math";

describe("playgrounds-math edge cases", () => {
  it("returns 0 safely for zero-vector cosine similarity", () => {
    expect(cosineSimilarity([0, 0], [1, 2])).toBe(0);
    expect(cosineSimilarity([0, 0], [0, 0])).toBe(0);
  });

  it("handles empty inputs gracefully", () => {
    expect(educationalTokenize("")).toEqual([]);
    expect(educationalTokenize("   ")).toEqual([]);
    expect(fitLinearRegression([])).toEqual({ slope: 0, intercept: 0, mse: 0 });
    expect(softmax([])).toEqual([]);
  });

  it("clamps extreme temperature in softmax without NaN", () => {
    const out = softmax([1, 2, 3], 0);
    expect(out.every(Number.isFinite)).toBe(true);
    expect(out.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 5);
  });

  it("stops diverging gradient descent safely", () => {
    const trace = runGradientDescent({ startX: 10, learningRate: 5, steps: 50 });
    expect(trace.length).toBeLessThan(51);
  });
});
