"use client";

import { useState, useMemo } from "react";
import { RotateCcw } from "lucide-react";
import type { PlaygroundSlug } from "@/data/playgrounds";
import {
  computeAttentionWeights,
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
} from "@/lib/playgrounds-math";

const TOKEN_COLORS = ["#F4DD86", "#D8C7ED", "#CDE5D5", "#C8DFEE", "#F2C9AA"];

export function PlaygroundRenderer({ slug }: { slug: PlaygroundSlug }) {
  switch (slug) {
    case "cosine-similarity":
      return <CosineSim />;
    case "gradient-descent":
      return <GradientDescent />;
    case "linear-regression":
      return <LinearRegression />;
    case "vector-embeddings":
      return <VectorEmbeddings />;
    case "k-means-clustering":
      return <KMeansSim />;
    case "neural-network-forward-pass":
      return <NeuralPass />;
    case "tokenisation":
      return <TokeniserSim />;
    case "rag-pipeline":
      return <RagPipelineSim />;
    case "transformer-attention":
      return <AttentionSim />;
    case "probability-distributions":
      return <ProbabilitySim />;
  }
}

function ResetBtn({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2DED5] bg-[#FDFCF9] px-3 py-1.5 text-xs font-medium text-[#242420] hover:border-[#9B482C]"
    >
      <RotateCcw className="h-3.5 w-3.5" />
      Reset
    </button>
  );
}

function CosineSim() {
  const [angleA, setAngleA] = useState(25);
  const [angleB, setAngleB] = useState(65);
  const [magA, setMagA] = useState(80);
  const [magB, setMagB] = useState(70);

  const a = [magA * Math.cos((angleA * Math.PI) / 180), magA * Math.sin((angleA * Math.PI) / 180)];
  const b = [magB * Math.cos((angleB * Math.PI) / 180), magB * Math.sin((angleB * Math.PI) / 180)];
  const cos = cosineSimilarity(a, b);
  const dot = dotProduct(a, b);
  const dist = euclideanDistance(a, b);

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <svg viewBox="-120 -120 240 240" className="w-full rounded-2xl border border-[#E2DED5] bg-[#FDFCF9]">
        <line x1="-110" y1="0" x2="110" y2="0" stroke="#E2DED5" />
        <line x1="0" y1="-110" x2="0" y2="110" stroke="#E2DED5" />
        <line x1="0" y1="0" x2={a[0]} y2={-a[1]!} stroke="#9B482C" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx={a[0]} cy={-a[1]!} r="5" fill="#9B482C" />
        <line x1="0" y1="0" x2={b[0]} y2={-b[1]!} stroke="#242420" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx={b[0]} cy={-b[1]!} r="5" fill="#242420" />
      </svg>

      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
          <div className="rounded-xl bg-[#D8C7ED]/60 p-3">
            <p className="text-[10px] uppercase">Cosine</p>
            <p className="mt-1 text-lg font-semibold">{cos.toFixed(3)}</p>
          </div>
          <div className="rounded-xl bg-[#F7F5EF] p-3 border border-[#E2DED5]">
            <p className="text-[10px] uppercase">Dot</p>
            <p className="mt-1 text-lg font-semibold">{dot.toFixed(0)}</p>
          </div>
          <div className="rounded-xl bg-[#F7F5EF] p-3 border border-[#E2DED5]">
            <p className="text-[10px] uppercase">L2 Dist</p>
            <p className="mt-1 text-lg font-semibold">{dist.toFixed(1)}</p>
          </div>
        </div>
        <label className="block text-xs">Vector A angle: {angleA}°
          <input type="range" min={-180} max={180} value={angleA} onChange={(e) => setAngleA(Number(e.target.value))} className="mt-1 w-full accent-[#9B482C]" />
        </label>
        <label className="block text-xs">Vector B angle: {angleB}°
          <input type="range" min={-180} max={180} value={angleB} onChange={(e) => setAngleB(Number(e.target.value))} className="mt-1 w-full accent-[#242420]" />
        </label>
        <label className="block text-xs">Vector A length: {magA}
          <input type="range" min={20} max={100} value={magA} onChange={(e) => setMagA(Number(e.target.value))} className="mt-1 w-full accent-[#9B482C]" />
        </label>
        <label className="block text-xs">Vector B length: {magB}
          <input type="range" min={20} max={100} value={magB} onChange={(e) => setMagB(Number(e.target.value))} className="mt-1 w-full accent-[#242420]" />
        </label>
        <ResetBtn onClick={() => { setAngleA(25); setAngleB(65); setMagA(80); setMagB(70); }} />
      </div>
    </div>
  );
}

function GradientDescent() {
  const [lr, setLr] = useState(0.15);
  const [startX, setStartX] = useState(4.2);
  const trace = useMemo(() => runGradientDescent({ startX, learningRate: lr, steps: 14 }), [startX, lr]);
  const curvePts = Array.from({ length: 61 }, (_, i) => {
    const x = -5 + (i / 60) * 10;
    const sx = 20 + ((x + 5) / 10) * 260;
    const sy = 175 - (x * x / 25) * 145;
    return `${sx},${sy}`;
  }).join(" ");

  const last = trace[trace.length - 1]!;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <svg viewBox="0 0 300 195" className="w-full rounded-2xl border border-[#E2DED5] bg-[#FDFCF9]">
        <polyline fill="none" stroke="#242420" strokeWidth="2" points={curvePts} />
        {trace.map((pt, i) => {
          const cx = 20 + ((Math.max(-5, Math.min(5, pt.x)) + 5) / 10) * 260;
          const cy = 175 - (Math.min(25, pt.loss) / 25) * 145;
          return <circle key={pt.step} cx={cx} cy={cy} r={i === trace.length - 1 ? 5.5 : 3} fill={i === trace.length - 1 ? "#9B482C" : "#C8DFEE"} stroke="#242420" strokeWidth="1" />;
        })}
      </svg>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3 font-mono text-xs">
          <div className="rounded-xl bg-[#C8DFEE]/60 p-3">Final x: <strong>{last.x.toFixed(3)}</strong></div>
          <div className="rounded-xl bg-[#F7F5EF] border border-[#E2DED5] p-3">Final loss: <strong>{last.loss.toFixed(4)}</strong></div>
        </div>
        <label className="block text-xs">Learning rate (η): {lr.toFixed(2)}
          <input type="range" min={0.02} max={1.02} step={0.02} value={lr} onChange={(e) => setLr(Number(e.target.value))} className="mt-1 w-full accent-[#9B482C]" />
        </label>
        <label className="block text-xs">Start x: {startX.toFixed(1)}
          <input type="range" min={-4.8} max={4.8} step={0.2} value={startX} onChange={(e) => setStartX(Number(e.target.value))} className="mt-1 w-full accent-[#242420]" />
        </label>
        <ResetBtn onClick={() => { setLr(0.15); setStartX(4.2); }} />
      </div>
    </div>
  );
}

function LinearRegression() {
  const [outlierY, setOutlierY] = useState(5.2);
  const points = useMemo(() => [
    { x: 1, y: 1.5 },
    { x: 2, y: 2.3 },
    { x: 3, y: 3.1 },
    { x: 4, y: 4.0 },
    { x: 5, y: outlierY },
  ], [outlierY]);
  const fit = useMemo(() => fitLinearRegression(points), [points]);

  const toX = (x: number) => 20 + (x / 6) * 260;
  const toY = (y: number) => 175 - (Math.max(0, Math.min(10, y)) / 10) * 150;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <svg viewBox="0 0 300 195" className="w-full rounded-2xl border border-[#E2DED5] bg-[#FDFCF9]">
        <line x1={toX(0)} y1={toY(fit.intercept)} x2={toX(6)} y2={toY(fit.slope * 6 + fit.intercept)} stroke="#9B482C" strokeWidth="2.5" />
        {points.map((p, idx) => (
          <circle key={p.x} cx={toX(p.x)} cy={toY(p.y)} r={idx === 4 ? 6.5 : 4.5} fill={idx === 4 ? "#9B482C" : "#242420"} />
        ))}
      </svg>
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-2 font-mono text-xs text-center">
          <div className="rounded-xl bg-[#CDE5D5]/65 p-3"><p className="text-[10px]">Slope</p><strong>{fit.slope.toFixed(2)}</strong></div>
          <div className="rounded-xl bg-[#F7F5EF] border border-[#E2DED5] p-3"><p className="text-[10px]">Intercept</p><strong>{fit.intercept.toFixed(2)}</strong></div>
          <div className="rounded-xl bg-[#F7F5EF] border border-[#E2DED5] p-3"><p className="text-[10px]">MSE</p><strong>{fit.mse.toFixed(2)}</strong></div>
        </div>
        <label className="block text-xs">Move last point (x=5) y-value: {outlierY.toFixed(1)}
          <input type="range" min={0.5} max={9.5} step={0.1} value={outlierY} onChange={(e) => setOutlierY(Number(e.target.value))} className="mt-1 w-full accent-[#9B482C]" />
        </label>
        <ResetBtn onClick={() => setOutlierY(5.2)} />
      </div>
    </div>
  );
}

const EMBED_WORDS = [
  { label: "GR PDF", x: 0.2, y: 0.78, cluster: "Gov Docs" },
  { label: "Tender", x: 0.28, y: 0.68, cluster: "Gov Docs" },
  { label: "Circular", x: 0.16, y: 0.62, cluster: "Gov Docs" },
  { label: "Qdrant", x: 0.75, y: 0.72, cluster: "Vector DB" },
  { label: "FAISS", x: 0.82, y: 0.6, cluster: "Vector DB" },
  { label: "ONNX", x: 0.68, y: 0.25, cluster: "Inference" },
  { label: "INT8", x: 0.78, y: 0.18, cluster: "Inference" },
];

function VectorEmbeddings() {
  const [qx, setQx] = useState(0.32);
  const [qy, setQy] = useState(0.7);
  const ranked = [...EMBED_WORDS]
    .map((w) => ({ ...w, d: euclideanDistance([qx, qy], [w.x, w.y]) }))
    .sort((a, b) => a.d - b.d);

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <svg viewBox="0 0 280 200" className="w-full rounded-2xl border border-[#E2DED5] bg-[#FDFCF9]">
        {EMBED_WORDS.map((w) => (
          <g key={w.label}>
            <circle cx={w.x * 260 + 10} cy={(1 - w.y) * 180 + 10} r="5" fill="#242420" />
            <text x={w.x * 260 + 18} y={(1 - w.y) * 180 + 14} fontSize="10" fill="#242420">{w.label}</text>
          </g>
        ))}
        <circle cx={qx * 260 + 10} cy={(1 - qy) * 180 + 10} r="7" fill="#9B482C" />
        <text x={qx * 260 + 20} y={(1 - qy) * 180 + 14} fontSize="10" fontWeight="bold" fill="#9B482C">Query</text>
      </svg>
      <div className="space-y-3">
        <label className="block text-xs">Query X: {qx.toFixed(2)}
          <input type="range" min={0.05} max={0.95} step={0.02} value={qx} onChange={(e) => setQx(Number(e.target.value))} className="mt-1 w-full accent-[#9B482C]" />
        </label>
        <label className="block text-xs">Query Y: {qy.toFixed(2)}
          <input type="range" min={0.05} max={0.95} step={0.02} value={qy} onChange={(e) => setQy(Number(e.target.value))} className="mt-1 w-full accent-[#9B482C]" />
        </label>
        <div className="rounded-xl border border-[#E2DED5] bg-[#F7F5EF] p-3 text-xs">
          <p className="font-mono text-[10px] uppercase text-[#696960]">Nearest neighbors</p>
          <ul className="mt-2 space-y-1">
            {ranked.slice(0, 3).map((r) => (
              <li key={r.label} className="flex justify-between"><span>{r.label} ({r.cluster})</span><span className="font-mono">d={r.d.toFixed(2)}</span></li>
            ))}
          </ul>
        </div>
        <ResetBtn onClick={() => { setQx(0.32); setQy(0.7); }} />
      </div>
    </div>
  );
}

const KM_POINTS = [
  { x: 15, y: 25 }, { x: 22, y: 30 }, { x: 18, y: 40 },
  { x: 75, y: 22 }, { x: 82, y: 30 }, { x: 78, y: 38 },
  { x: 48, y: 76 }, { x: 56, y: 82 }, { x: 45, y: 85 },
];
const KM_INIT = [{ x: 35, y: 50 }, { x: 65, y: 50 }, { x: 50, y: 20 }];
const KM_COLORS = ["#9B482C", "#242420", "#4A7C59"];

function KMeansSim() {
  const [centroids, setCentroids] = useState(KM_INIT);
  const [iter, setIter] = useState(0);
  const step = useMemo(() => kMeansStep(KM_POINTS, centroids), [centroids]);

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <svg viewBox="0 0 100 100" className="w-full rounded-2xl border border-[#E2DED5] bg-[#FDFCF9]">
        {KM_POINTS.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="3" fill={KM_COLORS[step.assignments[i] ?? 0]} />
        ))}
        {centroids.map((c, i) => (
          <rect key={i} x={c.x - 3} y={c.y - 3} width="6" height="6" fill="none" stroke={KM_COLORS[i]} strokeWidth="1.5" />
        ))}
      </svg>
      <div className="space-y-4">
        <p className="font-mono text-xs">Iteration: <strong>{iter}</strong> · Inertia: <strong>{step.inertia.toFixed(1)}</strong></p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => { setCentroids(step.centroids); setIter((n) => n + 1); }}
            className="rounded-xl bg-[#242420] px-4 py-2 text-xs font-medium text-[#FDFCF9] hover:bg-[#9B482C]"
          >
            Run 1 K-Means step
          </button>
          <ResetBtn onClick={() => { setCentroids(KM_INIT); setIter(0); }} />
        </div>
      </div>
    </div>
  );
}

function NeuralPass() {
  const [x1, setX1] = useState(0.8);
  const [x2, setX2] = useState(-0.3);
  const [w1, setW1] = useState(0.7);
  const [w2, setW2] = useState(0.6);
  const [activation, setActivation] = useState<"relu" | "sigmoid">("relu");
  const out = neuralForwardPass({ x1, x2, w1, w2, activation });

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E2DED5] bg-[#FDFCF9] p-6 font-mono text-xs">
        <div className="grid grid-cols-3 items-center gap-6 text-center">
          <div className="space-y-3">
            <div className="rounded-full border border-[#E2DED5] bg-[#F7F5EF] px-3 py-2">x₁={x1.toFixed(1)}</div>
            <div className="rounded-full border border-[#E2DED5] bg-[#F7F5EF] px-3 py-2">x₂={x2.toFixed(1)}</div>
          </div>
          <div className="space-y-3">
            <div className="rounded-full bg-[#F2C9AA]/70 px-3 py-2">h₁={out.h1.toFixed(2)}</div>
            <div className="rounded-full bg-[#F2C9AA]/70 px-3 py-2">h₂={out.h2.toFixed(2)}</div>
          </div>
          <div className="rounded-full bg-[#242420] px-4 py-3 text-[#FDFCF9]">
            ŷ={out.output.toFixed(3)}
          </div>
        </div>
      </div>
      <div className="space-y-3">
        <div className="flex gap-2">
          {(["relu", "sigmoid"] as const).map((fn) => (
            <button key={fn} type="button" onClick={() => setActivation(fn)} className={`rounded-lg px-3 py-1 text-xs font-medium uppercase ${activation === fn ? "bg-[#242420] text-[#FDFCF9]" : "bg-[#F7F5EF] text-[#696960]"}`}>{fn}</button>
          ))}
        </div>
        <label className="block text-xs">x₁: {x1.toFixed(1)}<input type="range" min={-2} max={2} step={0.1} value={x1} onChange={(e) => setX1(Number(e.target.value))} className="mt-1 w-full accent-[#9B482C]" /></label>
        <label className="block text-xs">x₂: {x2.toFixed(1)}<input type="range" min={-2} max={2} step={0.1} value={x2} onChange={(e) => setX2(Number(e.target.value))} className="mt-1 w-full accent-[#9B482C]" /></label>
        <label className="block text-xs">w₁: {w1.toFixed(1)}<input type="range" min={-2} max={2} step={0.1} value={w1} onChange={(e) => setW1(Number(e.target.value))} className="mt-1 w-full accent-[#242420]" /></label>
        <label className="block text-xs">w₂: {w2.toFixed(1)}<input type="range" min={-2} max={2} step={0.1} value={w2} onChange={(e) => setW2(Number(e.target.value))} className="mt-1 w-full accent-[#242420]" /></label>
        <ResetBtn onClick={() => { setX1(0.8); setX2(-0.3); setW1(0.7); setW2(0.6); setActivation("relu"); }} />
      </div>
    </div>
  );
}

function TokeniserSim() {
  const [text, setText] = useState("Retrieval-Augmented Generation indexes 1,037,086 chunks in Qdrant!");
  const tokens = useMemo(() => educationalTokenize(text), [text]);

  return (
    <div className="space-y-4">
      <textarea
        rows={3}
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full rounded-xl border border-[#E2DED5] bg-[#FDFCF9] p-3 text-sm text-[#242420]"
      />
      <p className="font-mono text-xs text-[#696960]">
        Approximate educational tokens: <strong>{tokens.length}</strong> (characters: {text.length})
      </p>
      <div className="flex flex-wrap gap-1.5 rounded-2xl border border-[#E2DED5] bg-[#FDFCF9] p-4">
        {tokens.map((t, i) => (
          <span key={`${t}-${i}`} className="rounded-md px-2 py-1 font-mono text-xs text-[#242420]" style={{ backgroundColor: TOKEN_COLORS[i % TOKEN_COLORS.length] }}>
            {t}
          </span>
        ))}
      </div>
      <ResetBtn onClick={() => setText("Retrieval-Augmented Generation indexes 1,037,086 chunks in Qdrant!")} />
    </div>
  );
}

function RagPipelineSim() {
  const [k, setK] = useState(60);
  const dense = ["GR-2024-09", "Policy-Overview", "Tender-441", "FAQ-General"];
  const lexical = ["Tender-441", "GR-2024-09", "Resolution-Index", "Policy-Overview"];
  const fused = useMemo(() => rrfFuse(dense, lexical, k), [k]);

  return (
    <div className="space-y-4">
      <label className="block text-xs">RRF smoothing constant k: <strong>{k}</strong>
        <input type="range" min={1} max={120} value={k} onChange={(e) => setK(Number(e.target.value))} className="mt-1 w-full accent-[#9B482C]" />
      </label>
      <div className="grid gap-4 sm:grid-cols-3 text-xs">
        <div className="rounded-xl border border-[#E2DED5] bg-[#FDFCF9] p-4">
          <p className="font-mono text-[10px] uppercase text-[#696960]">Dense (Vector)</p>
          <ol className="mt-2 list-decimal pl-4 space-y-1">{dense.map((d) => <li key={d}>{d}</li>)}</ol>
        </div>
        <div className="rounded-xl border border-[#E2DED5] bg-[#FDFCF9] p-4">
          <p className="font-mono text-[10px] uppercase text-[#696960]">Lexical (BM25)</p>
          <ol className="mt-2 list-decimal pl-4 space-y-1">{lexical.map((d) => <li key={d}>{d}</li>)}</ol>
        </div>
        <div className="rounded-xl border border-[#242420]/15 bg-[#F4DD86]/45 p-4">
          <p className="font-mono text-[10px] uppercase text-[#9B482C]">Fused Ranking</p>
          <ol className="mt-2 list-decimal pl-4 space-y-1">
            {fused.map((r) => <li key={r.id}>{r.id} <span className="font-mono text-[10px] text-[#696960]">({r.score.toFixed(4)})</span></li>)}
          </ol>
        </div>
      </div>
      <ResetBtn onClick={() => setK(60)} />
    </div>
  );
}

function AttentionSim() {
  const [temp, setTemp] = useState(1.0);
  const words = ["Model", "retrieves", "policy", "chunks"];
  const weights = useMemo(
    () => computeAttentionWeights([1, 0.8], [[0.2, 0.1], [0.9, 0.7], [1.0, 0.9], [0.6, 0.5]], temp),
    [temp]
  );

  return (
    <div className="space-y-4">
      <label className="block text-xs">Softmax temperature T: <strong>{temp.toFixed(2)}</strong>
        <input type="range" min={0.15} max={2.5} step={0.05} value={temp} onChange={(e) => setTemp(Number(e.target.value))} className="mt-1 w-full accent-[#9B482C]" />
      </label>
      <div className="space-y-2.5 rounded-2xl border border-[#E2DED5] bg-[#FDFCF9] p-5">
        {words.map((w, i) => (
          <div key={w} className="grid grid-cols-[90px_1fr_52px] items-center gap-3 text-xs">
            <span className="font-medium">{w}</span>
            <div className="h-5 rounded bg-[#F0EBE1] overflow-hidden">
              <div className="h-full bg-[#D8C7ED] transition-all" style={{ width: `${(weights[i] ?? 0) * 100}%` }} />
            </div>
            <span className="font-mono text-right">{((weights[i] ?? 0) * 100).toFixed(1)}%</span>
          </div>
        ))}
      </div>
      <ResetBtn onClick={() => setTemp(1.0)} />
    </div>
  );
}

function ProbabilitySim() {
  const [mean, setMean] = useState(0);
  const [std, setStd] = useState(1);
  const pts = Array.from({ length: 81 }, (_, i) => {
    const x = -5 + (i / 80) * 10;
    const y = gaussianPdf(x, mean, std);
    const sx = 15 + ((x + 5) / 10) * 270;
    const sy = 165 - Math.min(1, y / 1.0) * 145;
    return `${sx},${sy}`;
  }).join(" ");

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <svg viewBox="0 0 300 185" className="w-full rounded-2xl border border-[#E2DED5] bg-[#FDFCF9]">
        <line x1="15" y1="165" x2="285" y2="165" stroke="#E2DED5" />
        <polyline fill="none" stroke="#9B482C" strokeWidth="2.5" points={pts} />
      </svg>
      <div className="space-y-4">
        <p className="font-mono text-xs">Peak density: <strong>{gaussianPdf(mean, mean, std).toFixed(3)}</strong></p>
        <label className="block text-xs">Mean (μ): {mean.toFixed(1)}
          <input type="range" min={-2.5} max={2.5} step={0.1} value={mean} onChange={(e) => setMean(Number(e.target.value))} className="mt-1 w-full accent-[#9B482C]" />
        </label>
        <label className="block text-xs">Std dev (σ): {std.toFixed(1)}
          <input type="range" min={0.4} max={2.5} step={0.1} value={std} onChange={(e) => setStd(Number(e.target.value))} className="mt-1 w-full accent-[#242420]" />
        </label>
        <ResetBtn onClick={() => { setMean(0); setStd(1); }} />
      </div>
    </div>
  );
}
