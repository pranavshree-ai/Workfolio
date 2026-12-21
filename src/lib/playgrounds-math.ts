/**
 * Pure mathematical functions for the interactive visual learning playgrounds.
 * All simulations are simplified educational implementations for intuition building.
 */

export function dotProduct(a: number[], b: number[]): number {
  const len = Math.min(a.length, b.length);
  let sum = 0;
  for (let i = 0; i < len; i++) {
    sum += (a[i] ?? 0) * (b[i] ?? 0);
  }
  return sum;
}

export function vectorNorm(a: number[]): number {
  return Math.sqrt(dotProduct(a, a));
}

export function cosineSimilarity(a: number[], b: number[]): number {
  const denom = vectorNorm(a) * vectorNorm(b);
  if (denom === 0) return 0;
  return dotProduct(a, b) / denom;
}

export function euclideanDistance(a: number[], b: number[]): number {
  const len = Math.min(a.length, b.length);
  let sum = 0;
  for (let i = 0; i < len; i++) {
    const diff = (a[i] ?? 0) - (b[i] ?? 0);
    sum += diff * diff;
  }
  return Math.sqrt(sum);
}

/** Gradient descent on f(x) = (x - target)^2 */
export function runGradientDescent(input: {
  startX: number;
  learningRate: number;
  steps: number;
  target?: number;
}): Array<{ step: number; x: number; loss: number; grad: number }> {
  const target = input.target ?? 0;
  const trace: Array<{ step: number; x: number; loss: number; grad: number }> = [];
  let x = input.startX;
  for (let s = 0; s <= input.steps; s++) {
    const diff = x - target;
    const loss = diff * diff;
    const grad = 2 * diff;
    trace.push({ step: s, x, loss, grad });
    x = x - input.learningRate * grad;
    if (!Number.isFinite(x) || Math.abs(x) > 1e6) break;
  }
  return trace;
}

/** Ordinary least squares linear regression: y = m*x + b */
export function fitLinearRegression(points: Array<{ x: number; y: number }>): {
  slope: number;
  intercept: number;
  mse: number;
} {
  if (points.length === 0) return { slope: 0, intercept: 0, mse: 0 };
  const n = points.length;
  let sumX = 0;
  let sumY = 0;
  for (const p of points) {
    sumX += p.x;
    sumY += p.y;
  }
  const meanX = sumX / n;
  const meanY = sumY / n;

  let num = 0;
  let den = 0;
  for (const p of points) {
    const dx = p.x - meanX;
    num += dx * (p.y - meanY);
    den += dx * dx;
  }
  const slope = den === 0 ? 0 : num / den;
  const intercept = meanY - slope * meanX;

  let errSum = 0;
  for (const p of points) {
    const pred = slope * p.x + intercept;
    errSum += (p.y - pred) * (p.y - pred);
  }
  return { slope, intercept, mse: errSum / n };
}

/** One K-means assignment + update step */
export function kMeansStep(
  points: Array<{ x: number; y: number }>,
  centroids: Array<{ x: number; y: number }>
): {
  assignments: number[];
  centroids: Array<{ x: number; y: number }>;
  inertia: number;
} {
  const assignments: number[] = [];
  let inertia = 0;

  for (const p of points) {
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let c = 0; c < centroids.length; c++) {
      const cent = centroids[c]!;
      const dx = p.x - cent.x;
      const dy = p.y - cent.y;
      const d2 = dx * dx + dy * dy;
      if (d2 < bestDist) {
        bestDist = d2;
        bestIdx = c;
      }
    }
    assignments.push(bestIdx);
    inertia += bestDist;
  }

  const nextCentroids = centroids.map((old, c) => {
    const members = points.filter((_, idx) => assignments[idx] === c);
    if (members.length === 0) return old;
    const sumX = members.reduce((acc, m) => acc + m.x, 0);
    const sumY = members.reduce((acc, m) => acc + m.y, 0);
    return { x: sumX / members.length, y: sumY / members.length };
  });

  return { assignments, centroids: nextCentroids, inertia };
}

export function relu(x: number): number {
  return Math.max(0, x);
}

export function sigmoid(x: number): number {
  return 1 / (1 + Math.exp(-Math.max(-50, Math.min(50, x))));
}

/** Tiny 2-input -> 2-hidden -> 1-output educational forward pass */
export function neuralForwardPass(input: {
  x1: number;
  x2: number;
  w1: number;
  w2: number;
  activation: "relu" | "sigmoid";
}): { h1: number; h2: number; output: number } {
  const act = input.activation === "relu" ? relu : sigmoid;
  const h1 = act(input.x1 * input.w1 + input.x2 * 0.4 + 0.1);
  const h2 = act(input.x1 * -0.5 + input.x2 * input.w2 - 0.1);
  const rawOut = h1 * 0.8 + h2 * 0.6;
  return { h1, h2, output: sigmoid(rawOut) };
}

/** Softmax over a numeric vector */
export function softmax(logits: number[], temperature = 1): number[] {
  if (logits.length === 0) return [];
  const t = Math.max(0.05, temperature);
  const scaled = logits.map((v) => v / t);
  const maxVal = Math.max(...scaled);
  const exps = scaled.map((v) => Math.exp(v - maxVal));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => (sum === 0 ? 0 : e / sum));
}

/** Simplified Gaussian PDF */
export function gaussianPdf(x: number, mean: number, std: number): number {
  const s = Math.max(0.05, std);
  const coeff = 1 / (s * Math.sqrt(2 * Math.PI));
  const exp = -0.5 * ((x - mean) / s) ** 2;
  return coeff * Math.exp(exp);
}

/** Educational subword-like tokenizer visualization (NOT a production BPE tokenizer) */
export function educationalTokenize(text: string): string[] {
  if (!text.trim()) return [];
  const rawParts = text.match(/[A-Za-z]+|[0-9]+|[^\sA-Za-z0-9]/g) || [];
  const tokens: string[] = [];
  for (const part of rawParts) {
    if (/^[A-Za-z]{8,}$/.test(part)) {
      tokens.push(part.slice(0, 4), part.slice(4));
    } else {
      tokens.push(part);
    }
  }
  return tokens;
}

/** Toy scaled dot-product attention weights between query and keys */
export function computeAttentionWeights(
  query: number[],
  keys: number[][],
  temperature = 1
): number[] {
  const dk = Math.max(1, query.length);
  const scores = keys.map((k) => dotProduct(query, k) / Math.sqrt(dk));
  return softmax(scores, temperature);
}

/** Reciprocal Rank Fusion helper for the RAG pipeline playground */
export function rrfFuse(
  denseOrder: string[],
  lexicalOrder: string[],
  k = 60
): Array<{ id: string; score: number }> {
  const map = new Map<string, number>();
  denseOrder.forEach((id, i) => {
    map.set(id, (map.get(id) ?? 0) + 1 / (k + i + 1));
  });
  lexicalOrder.forEach((id, i) => {
    map.set(id, (map.get(id) ?? 0) + 1 / (k + i + 1));
  });
  return Array.from(map.entries())
    .map(([id, score]) => ({ id, score }))
    .sort((a, b) => b.score - a.score);
}
