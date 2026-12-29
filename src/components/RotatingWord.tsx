"use client";

import { useEffect, useState } from "react";
import type { Tone } from "@/data/content";

const TONES: Tone[] = ["blue", "coral", "teal", "violet", "amber"];

export default function RotatingWord({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let swap = 0;
    const cycle = window.setInterval(() => {
      setLeaving(true);
      swap = window.setTimeout(() => {
        setIndex((i) => (i + 1) % words.length);
        setLeaving(false);
      }, 350);
    }, 2600);
    return () => {
      window.clearInterval(cycle);
      window.clearTimeout(swap);
    };
  }, [words.length]);

  const tone = `tone-${TONES[index % TONES.length]}`;
  return <span className={leaving ? `rot ${tone} out` : `rot ${tone}`}>{words[index]}</span>;
}
