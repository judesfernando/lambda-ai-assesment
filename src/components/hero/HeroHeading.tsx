"use client";

import { useEffect, useState } from "react";

// All letter indices in "The Superintelligence Cloud" that are eligible for pixel swap
// (letters only — spaces excluded)
const HEADING_PARTS = [
  { text: "The ", type: "prefix" as const },
  { text: "Superintelligence", type: "nowrap" as const },
  { text: "Cloud", type: "suffix" as const },
];

function getLetterIndices(text: string, offset: number): number[] {
  return text
    .split("")
    .map((char, i) => ({ char, index: i + offset }))
    .filter(({ char }) => /[a-zA-Z]/.test(char))
    .map(({ index }) => index);
}

// Precompute all eligible letter indices across the full heading
const ALL_INDICES: number[] = [];
let cursor = 0;
for (const part of HEADING_PARTS) {
  ALL_INDICES.push(...getLetterIndices(part.text, cursor));
  cursor += part.text.length;
}

function CharSpans({
  text,
  pixelSet,
  offset,
}: {
  text: string;
  pixelSet: Set<number>;
  offset: number;
}) {
  return (
    <>
      {text.split("").map((char, i) => {
        const idx = offset + i;
        if (char === " ") return <span key={idx}>&nbsp;</span>;
        const isPixel = pixelSet.has(idx);
        return (
          <span key={idx} {...(isPixel ? { "data-variant": "pixel" } : {})}>
            {char}
          </span>
        );
      })}
    </>
  );
}

export default function HeroHeading() {
  const [pixelIndices, setPixelIndices] = useState<Set<number>>(new Set());

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const swapInterval = setInterval(() => {
      const count = Math.floor(Math.random() * 3) + 1;
      const shuffled = [...ALL_INDICES].sort(() => Math.random() - 0.5);
      const selected = new Set(shuffled.slice(0, count));
      setPixelIndices(selected);

      const clearTimer = setTimeout(() => setPixelIndices(new Set()), 600);
      return () => clearTimeout(clearTimer);
    }, 2500);

    return () => clearInterval(swapInterval);
  }, []);

  // Character offsets for each heading part
  const prefixOffset = 0; // "The "
  const nowrapOffset = "The ".length; // "Superintelligence"
  const suffixOffset = "The Superintelligence".length; // "Cloud"

  return (
    <>
      {/* Reduced-motion fallback — shown only when prefers-reduced-motion: reduce */}
      <h1 className="h1-large _reducedMotionTitle_m4xpb_75">
        <span>
          The Superintelligence
          <br />
          Cloud
        </span>
      </h1>

      {/* Animated heading — hidden when prefers-reduced-motion: reduce */}
      <h1 className="h1-large _heroTitle_m4xpb_78">
        <span className="sr-only">The Superintelligence Cloud</span>
        <span aria-hidden="true" className="_fontSwapIsland_1e8ab_1">
          <CharSpans
            text="The "
            pixelSet={pixelIndices}
            offset={prefixOffset}
          />
          <span className="no-wrap">
            <CharSpans
              text="Superintelligence"
              pixelSet={pixelIndices}
              offset={nowrapOffset}
            />
          </span>
          <br />
          <CharSpans
            text="Cloud"
            pixelSet={pixelIndices}
            offset={suffixOffset}
          />
        </span>
      </h1>
    </>
  );
}
