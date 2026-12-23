"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/context/lang";
import { socials, ticker } from "@/data/content";
import Blob from "./Blob";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import Reveal from "./Reveal";

function Track() {
  const row = ticker.map((label) => (
    <span key={label}>
      {label}
      <i>/</i>
    </span>
  ));
  return (
    <div className="track">
      <span>{row}</span>
      <span>{row}</span>
    </div>
  );
}

function RoleWord({ words }: { words: string[] }) {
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

  return <span className={leaving ? "rot out" : "rot"}>{words[index]}</span>;
}

export default function Hero() {
  const { t } = useLang();

  return (
    <div className="wrap in" id="inicio">
      <div className="grid-bg" />
      <Blob />

      <div className="hero">
        <Reveal as="p" className="eyebrow">
          {t.rolePrefix} <RoleWord words={t.roleWords} />
        </Reveal>
        <Reveal as="h1" className="name" delay={0.1}>
          Daniel Meireles
        </Reveal>
        <Reveal className="hero-socials" delay={0.2}>
          <a className="social-btn" href={socials.github} aria-label="GitHub">
            {GitHubIcon}
          </a>
          <a className="social-btn" href={socials.linkedin} aria-label="LinkedIn">
            {LinkedInIcon}
          </a>
        </Reveal>
      </div>

      <div className="ticker" aria-hidden="true">
        <Track />
      </div>
    </div>
  );
}
