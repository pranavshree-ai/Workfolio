"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";
import { cn } from "@/lib/utils";

interface SpatialCard {
  id: string;
  href: string;
  label: string;
  sublabel: string;
  depth: number; // positive = foreground, negative = soft-focus background
  blurred?: boolean;
  positionClass: string;
  sizeClass: string;
  variant: "image" | "paper" | "note";
  image?: string;
  bgColor?: string;
  title?: string;
  mobileShow?: boolean;
}

const SPATIAL_CARDS: SpatialCard[] = [
  // Top-left crisp project card
  {
    id: "grgpt-fg",
    href: "/articles/building-multilingual-rag-government-documents",
    label: "GRGPT · RAG",
    sublabel: "Article",
    depth: 1.15,
    positionClass: "left-[5%] top-[8%] lg:left-[8%] lg:top-[7%]",
    sizeClass: "w-[148px] h-[168px] sm:w-[170px] sm:h-[190px]",
    variant: "image",
    image: "/images/project-grgpt.png",
    mobileShow: true,
  },
  // Top-center-left crisp card
  {
    id: "author-fg",
    href: "/about",
    label: "Pranav Jadhav",
    sublabel: "Pune, IN",
    depth: 0.9,
    positionClass: "left-[32%] top-[5%] lg:left-[34%] lg:top-[5%]",
    sizeClass: "w-[148px] h-[108px] sm:w-[164px] sm:h-[118px]",
    variant: "image",
    image: "/images/pranav-about.png",
    mobileShow: false,
  },
  // Top-center-right crisp card
  {
    id: "llmeval-top",
    href: "/research/evaluating-llm-pipelines-dual-judge",
    label: "LLM-Eval",
    sublabel: "Report",
    depth: 0.8,
    positionClass: "right-[28%] top-[5%] lg:right-[31%] lg:top-[4%]",
    sizeClass: "w-[152px] h-[108px] sm:w-[172px] sm:h-[120px]",
    variant: "image",
    image: "/images/project-llmeval.png",
    mobileShow: true,
  },
  // Top-right crisp card
  {
    id: "research-paper-tr",
    href: "/research/multilingual-rag-gov-documents",
    label: "Working Paper",
    sublabel: "v1.0 · PDF",
    depth: 1.2,
    positionClass: "right-[4%] top-[14%] lg:right-[7%] lg:top-[13%]",
    sizeClass: "w-[165px] h-[126px] sm:w-[192px] sm:h-[144px]",
    variant: "paper",
    bgColor: "#FDFCF9",
    title: "Multilingual RAG for Gov Documents",
    mobileShow: false,
  },
  // Background soft-focus card behind right side of headline
  {
    id: "bg-vision-right",
    href: "/experiments/gradcam-saliency-resnet18",
    label: "Grad-CAM",
    sublabel: "Experiment",
    depth: -0.9,
    blurred: true,
    positionClass: "right-[14%] bottom-[26%] lg:right-[19%] lg:bottom-[26%]",
    sizeClass: "w-[170px] h-[124px]",
    variant: "image",
    image: "/images/project-vision.svg",
  },
  // Background soft-focus card behind left/bottom of headline
  {
    id: "bg-rag-left",
    href: "/articles/preventing-hallucinations-in-rag",
    label: "Hybrid RAG",
    sublabel: "Article",
    depth: -0.85,
    blurred: true,
    positionClass: "left-[21%] bottom-[8%] lg:left-[24%] lg:bottom-[9%]",
    sizeClass: "w-[158px] h-[196px]",
    variant: "image",
    image: "/images/project-rag-qa.svg",
  },
  // Background soft-focus center-top wash behind headline
  {
    id: "bg-distil-center",
    href: "/articles/quantized-nlp-classifiers-latency-budget",
    label: "INT8 ONNX",
    sublabel: "Article",
    depth: -0.6,
    blurred: true,
    positionClass: "left-[37%] top-[24%] lg:left-[39%] lg:top-[22%]",
    sizeClass: "w-[164px] h-[142px]",
    variant: "image",
    image: "/images/project-distilbert.svg",
  },
  // Middle-left foreground vertical card
  {
    id: "distil-left",
    href: "/articles/quantized-nlp-classifiers-latency-budget",
    label: "42ms p50",
    sublabel: "DistilBERT",
    depth: 1.35,
    positionClass: "left-[2%] top-[38%] lg:left-[4%] lg:top-[38%]",
    sizeClass: "w-[144px] h-[190px] sm:w-[164px] sm:h-[214px]",
    variant: "image",
    image: "/images/project-distilbert.svg",
    mobileShow: false,
  },
  // Inner-left overlapping card (echoing the exact Ramp overlap!)
  {
    id: "note-overlap-left",
    href: "/notes/reciprocal-rank-fusion-cheat-sheet",
    label: "Evergreen Note",
    sublabel: "RRF Formula",
    depth: 1.5,
    positionClass: "left-[12%] top-[47%] lg:left-[15%] lg:top-[44%]",
    sizeClass: "w-[162px] h-[126px] sm:w-[186px] sm:h-[138px]",
    variant: "note",
    bgColor: "#F4DD86",
    title: "RRF(d) = Σ 1/(k + rank)",
    mobileShow: false,
  },
  // Inner-right overlapping card (echoing the exact Ramp overlap on headline!)
  {
    id: "agentic-overlap-right",
    href: "/articles/execution-first-ai-coding-workflows",
    label: "SwiftCode",
    sublabel: "Workflows",
    depth: 1.45,
    positionClass: "right-[14%] top-[48%] lg:right-[21%] lg:top-[46%]",
    sizeClass: "w-[154px] h-[108px] sm:w-[178px] sm:h-[120px]",
    variant: "image",
    image: "/images/project-agentic.svg",
    mobileShow: false,
  },
  // Far-right middle crisp card
  {
    id: "rag-qa-right",
    href: "/articles/preventing-hallucinations-in-rag",
    label: "Hybrid Search",
    sublabel: "FAISS + BM25",
    depth: 1.1,
    positionClass: "right-[2%] top-[51%] lg:right-[4%] lg:top-[50%]",
    sizeClass: "w-[144px] h-[106px] sm:w-[168px] sm:h-[118px]",
    variant: "image",
    image: "/images/project-rag-qa.svg",
    mobileShow: true,
  },
  // Bottom-center crisp card
  {
    id: "case-study-bottom",
    href: "/case-studies/grgpt-multilingual-rag-architecture",
    label: "Case Study",
    sublabel: "1,037,086 Vectors",
    depth: 1.25,
    positionClass: "left-[29%] bottom-[8%] lg:left-[31%] lg:bottom-[10%]",
    sizeClass: "w-[166px] h-[108px] sm:w-[190px] sm:h-[120px]",
    variant: "image",
    image: "/images/project-grgpt.png",
    mobileShow: true,
  },
  // Bottom-right crisp card
  {
    id: "note-bottom-right",
    href: "/notes/marathi-pdf-extraction-gotchas",
    label: "Budding Note",
    sublabel: "Marathi OCR",
    depth: 1.3,
    positionClass: "right-[10%] bottom-[6%] lg:right-[14%] lg:bottom-[7%]",
    sizeClass: "w-[154px] h-[108px] sm:w-[176px] sm:h-[120px]",
    variant: "note",
    bgColor: "#D8C7ED",
    title: "Devanagari PDF Gotchas",
    mobileShow: false,
  },
];

function FloatingMediaCard({
  card,
  smoothX,
  smoothY,
  reducedMotion,
  isActive,
  onHover,
  onLeave,
}: {
  card: SpatialCard;
  smoothX: ReturnType<typeof useSpring>;
  smoothY: ReturnType<typeof useSpring>;
  reducedMotion: boolean;
  isActive: boolean;
  onHover: () => void;
  onLeave: () => void;
}) {
  const x = useTransform(smoothX, (v) => (reducedMotion ? 0 : v * card.depth * 24));
  const y = useTransform(smoothY, (v) => (reducedMotion ? 0 : v * card.depth * 18));

  return (
    <motion.div
      style={{ x, y }}
      initial={reducedMotion ? false : { opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "absolute hidden md:block",
        card.positionClass,
        card.sizeClass,
        card.blurred && !isActive ? "z-10" : isActive ? "z-50" : "z-30"
      )}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <Link
        href={card.href}
        className={cn(
          "group relative block h-full w-full overflow-hidden rounded-[22px] border transition-all duration-500 ease-out",
          card.blurred && !isActive
            ? "border-[#E2DED5]/60 opacity-70 blur-[6px] scale-95 shadow-none"
            : isActive
            ? "border-[#9B482C]/45 opacity-100 blur-0 scale-[1.06] shadow-[0_26px_54px_-18px_rgba(36,36,32,0.34)]"
            : "border-[#242420]/10 opacity-100 shadow-[0_18px_36px_-18px_rgba(36,36,32,0.28)]"
        )}
        style={{
          backgroundColor: card.bgColor || "#FDFCF9",
        }}
      >
        {card.variant === "image" && card.image && (
          <Image
            src={card.image}
            alt={card.label}
            fill
            sizes="200px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}

        {card.variant === "paper" && (
          <div className="flex h-full flex-col justify-between p-4">
            <div className="flex items-center justify-between border-b border-[#E2DED5] pb-2 font-mono text-[9px] uppercase tracking-wider text-[#9B482C]">
              <span>{card.label}</span>
              <span>{card.sublabel}</span>
            </div>
            <p className="font-editorial text-lg leading-tight text-[#242420]">
              {card.title}
            </p>
            <div className="space-y-1">
              <div className="h-1 w-full rounded bg-[#E2DED5]" />
              <div className="h-1 w-3/4 rounded bg-[#E2DED5]" />
            </div>
          </div>
        )}

        {card.variant === "note" && (
          <div className="flex h-full flex-col justify-between p-4">
            <span className="font-mono text-[9px] uppercase tracking-wider text-[#242420]/65">
              {card.label}
            </span>
            <p className="font-editorial text-xl leading-snug text-[#242420]">
              {card.title}
            </p>
            <span className="font-mono text-[10px] text-[#242420]/70">
              {card.sublabel}
            </span>
          </div>
        )}

        {/* Hover label pill */}
        <span
          className={cn(
            "pointer-events-none absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between rounded-lg bg-[#242420]/88 px-2.5 py-1 text-[10px] font-medium text-[#FDFCF9] backdrop-blur-sm transition-all duration-200",
            isActive ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
          )}
        >
          <span className="truncate">{card.label}</span>
          <ArrowUpRight className="h-3 w-3 shrink-0 text-[#F4DD86]" />
        </span>
      </Link>
    </motion.div>
  );
}

export function SpatialHero({
  publishedCount,
}: {
  publishedCount: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion() ?? false;
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 20, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 20, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setHoveredId(null);
  };

  const mobileCards = SPATIAL_CARDS.filter((c) => c.mobileShow && c.image);

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Hero showcase"
      className="relative flex min-h-[560px] flex-col items-center justify-center overflow-hidden border-b border-[#E2DED5] bg-[#FDFCF9] px-4 py-16 md:min-h-[700px] lg:min-h-[760px]"
    >
      {/* Floating 3D media cards (desktop & tablet) */}
      <div className="pointer-events-auto absolute inset-0 mx-auto max-w-[1220px]">
        {SPATIAL_CARDS.map((card) => (
          <FloatingMediaCard
            key={card.id}
            card={card}
            smoothX={smoothX}
            smoothY={smoothY}
            reducedMotion={reducedMotion}
            isActive={hoveredId === card.id}
            onHover={() => setHoveredId(card.id)}
            onLeave={() =>
              setHoveredId((curr) => (curr === card.id ? null : curr))
            }
          />
        ))}
      </div>

      {/* Centered Ramp-style hero headline */}
      <div className="pointer-events-none relative z-20 mx-auto max-w-3xl text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9B482C] sm:text-[11px]">
          {SITE_CONFIG.name} · {publishedCount} Entries
        </p>

        <h1 className="mt-3 text-[clamp(3.3rem,8.4vw,6.8rem)] font-medium leading-[0.94] tracking-[-0.045em] text-[#171714]">
          Ideas worth
          <br />
          <span className="font-editorial font-normal italic tracking-[-0.02em]">
            documenting.
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-[360px] text-[13.5px] leading-relaxed text-[#4E4E47] sm:text-[14.5px]">
          Research papers, engineering notes, experiments and things
          I&apos;ve learned while building with technology.
        </p>

        <p className="mt-3 font-handwritten text-2xl text-[#9B482C]">
          Always a work in progress.
        </p>
      </div>

      {/* Mobile curated preview strip */}
      <div className="relative z-20 mt-10 grid w-full max-w-md grid-cols-2 gap-3 md:hidden">
        {mobileCards.slice(0, 4).map((card) => (
          <Link
            key={card.id}
            href={card.href}
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E2DED5] bg-[#F7F5EF] shadow-[0_12px_24px_-14px_rgba(36,36,32,0.22)]"
          >
            {card.image && (
              <Image
                src={card.image}
                alt={card.label}
                fill
                sizes="(max-width: 768px) 50vw, 200px"
                className="object-cover"
              />
            )}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1f1e1a]/80 to-transparent p-2.5">
              <p className="text-[11px] font-medium text-[#FDFCF9]">
                {card.label}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
