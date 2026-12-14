"use client";

import { Children, useEffect, useState, type CSSProperties, type ReactNode } from "react";

const STAGGER_MS = 60;

const THRESHOLDS = [0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.35, 0.5, 0.75, 1];

type Phase = "idle" | "armed" | "shown" | "in";
type Preset = "cards" | "services" | "success" | "quotes" | "people";

const PRESETS: Record<Preset, { min: number; cols: number }[]> = {
  cards: [
    { min: 1020, cols: 3 },
    { min: 700, cols: 2 },
    { min: 0, cols: 1 },
  ],
  services: [
    { min: 820, cols: 3 },
    { min: 0, cols: 1 },
  ],
  success: [
    { min: 1000, cols: 4 },
    { min: 700, cols: 2 },
    { min: 0, cols: 1 },
  ],
  quotes: [
    { min: 900, cols: 3 },
    { min: 0, cols: 1 },
  ],
  people: [
    { min: 1020, cols: 4 },
    { min: 700, cols: 2 },
    { min: 0, cols: 1 },
  ],
};

function columnsFor(preset: Preset, width: number) {
  for (const step of PRESETS[preset]) {
    if (width >= step.min) return step.cols;
  }
  return 1;
}

function useColumnCount(preset: Preset) {
  const [columns, setColumns] = useState(1);

  useEffect(() => {
    const apply = () => setColumns(columnsFor(preset, window.innerWidth));
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, [preset]);

  return columns;
}

function belowFold(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight || document.documentElement.clientHeight;
  return rect.top >= vh - 1;
}

function shownEnough(entry: IntersectionObserverEntry) {
  const visible = entry.intersectionRect.height;
  const target = entry.boundingClientRect.height;
  if (target <= 0 || visible <= 0) return false;
  const vh = entry.rootBounds?.height || window.innerHeight;
  if (visible / target >= 0.15) return true;
  return target > vh && visible >= vh * 0.15;
}

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const [node, setNode] = useState<HTMLDivElement | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");

  useEffect(() => {
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.documentElement.classList.add("reveal-ready");

    if (!belowFold(node)) {
      setPhase("in");
      return;
    }

    setPhase("armed");
    let cancelled = false;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry || !shownEnough(entry)) return;
        if (!cancelled) setPhase("shown");
        observer.disconnect();
      },
      { threshold: THRESHOLDS },
    );

    observer.observe(node);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [node]);

  const phaseClass =
    phase === "armed" ? "is-armed" : phase === "shown" ? "is-shown" : phase === "in" ? "is-in" : "";
  const classes = ["reveal", phaseClass, className].filter(Boolean).join(" ");
  const style = { "--reveal-delay": `${delay}ms` } as CSSProperties;

  return (
    <div ref={setNode} className={classes} style={style}>
      {children}
    </div>
  );
}

export function RevealGrid({
  children,
  className,
  preset = "cards",
}: {
  children: ReactNode;
  className?: string;
  preset?: Preset;
}) {
  const columns = useColumnCount(preset);

  return (
    <div className={className}>
      {Children.map(children, (child, index) => (
        <Reveal delay={(index % columns) * STAGGER_MS}>{child}</Reveal>
      ))}
    </div>
  );
}
