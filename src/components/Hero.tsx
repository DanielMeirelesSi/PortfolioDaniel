"use client";

import { useLang } from "@/context/lang";
import { socials, ticker } from "@/data/content";
import Blob from "./Blob";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import Reveal from "./Reveal";
import RotatingWord from "./RotatingWord";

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

export default function Hero() {
  const { t } = useLang();

  return (
    <div className="wrap in" id="inicio">
      <div className="grid-bg" />
      <Blob />

      <div className="hero">
        <Reveal as="p" className="eyebrow">
          {t.rolePrefix} <RotatingWord words={t.roleWords} />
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
