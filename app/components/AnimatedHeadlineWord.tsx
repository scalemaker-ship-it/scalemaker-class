"use client";

import { useEffect, useState } from "react";

// Mirrors the "words" cycle in the Optimus reference (create → build → scale → ship):
// every 2.5s the word swaps and remounts (via key={wordIndex}) so each glyph
// replays its blur+rise char-in animation. Here the cycle tells SCALEMAKER's own
// arc — start → build → deploy → automate → level up.
const WORDS = ["만든다", "배포한다", "자동화한다", "고도화한다"];

export default function AnimatedHeadlineWord() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setWordIndex(WORDS.length - 1);
      return;
    }
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % WORDS.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className="relative inline-block">
      <span key={wordIndex} className="inline-flex">
        {Array.from(WORDS[wordIndex]).map((ch, i) => (
          <span key={i} className="char-in inline-block" style={{ animationDelay: `${i * 50}ms` }}>
            {ch}
          </span>
        ))}
      </span>
      <span className="absolute -bottom-1 left-0 right-0 -z-10 h-3 bg-go/15" aria-hidden />
    </span>
  );
}
