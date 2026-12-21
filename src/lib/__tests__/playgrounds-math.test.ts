import { describe, expect, it } from "vitest";
import {
  cosineSimilarity,
  dotProduct,
  educationalTokenize,
  euclideanDistance,
  fitLinearRegression,
  gaussianPdf,
  kMeansStep,
  neuralForwardPass,
  rrfFuse,
  runGradientDescent,
  softmax,
} from "../playgrounds-math";

describe("playgrounds-math", () => {
  it("computes dot product, cosine similarity, and euclidean distance", () => {
    expect(dotProduct([1, 2], [3, 4])).toBe(11);
    expect(cosineSimilarity([1, 0], [1, 0])).toBeCloseTo(1, 5);
    expect(cosineSimilarity([1, 0], [0, 1])).toBeCloseTo(0, 5);
    expect(cosineSimilarity([1, 0], [-1, 0])).toBeCloseTo(-1, 5);
    expect(euclideanDistance([0, 0], [3, 4])).toBeCloseTo(5, 5);
  });

  it("decreases loss during stable gradient descent", () => {
    const trace = runGradientDescent({ startX: 4, learningRate: 0.1, steps: 15 });
    expect(trace.length).toBe(16);
    expect(trace[trace.length - 1]!.loss).toBeLessThan(trace[0]!.loss);
  });

  it("fits exact linear regression on collinear points", () => {
    const fit = fitLinearRegression([
      { x: 0, y: 1 },
      { x: 1, y: 3 },
      { x: 2, y: 5 },
    ]);
    expect(fit.slope).toBeCloseTo(2, 5);
    expect(fit.intercept).toBeCloseTo(1, 5);
    expect(fit.mse).toBeCloseTo(0, 5);
  });

  it("updates k-means centroids toward cluster centers", () => {
    const res = kMeansStep(
      [
        { x: 0, y: 0 },
        { x: 2, y: 0 },
        { x: 10, y: 10 },
      ],
      [
        { x: 0, y: 1 },
        { x: 9, y: 9 },
      ]
    );
    expect(res.assignments).toEqual([0, 0, 1]);
    expect(res.centroids[0]!.x).toBeCloseTo(1, 5);
  });

  it("produces normalized softmax probabilities and valid gaussian peak", () => {
    const probs = softmax([1, 2, 3]);
    expect(probs.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 5);
    expect(probs[2]!).toBeGreaterThan(probs[0]!);
    expect(gaussianPdf(0, 0, 1)).toBeCloseTo(0.3989, 3);
  });

  it("runs neural forward pass, tokenizer, and RRF fusion", () => {
    const nn = neuralForwardPass({ x1: 1, x2: 0.5, w1: 0.8, w2: 0.6, activation: "relu" });
    expect(nn.output).toBeGreaterThan(0);
    expect(nn.output).toBeLessThan(1);
    expect(educationalTokenize("Transformer models!").length).toBeGreaterThan(2);
    const fused = rrfFuse(["a", "b"], ["b", "c"]);
    expect(fused[0]!.id).toBe("b");
  });
});
