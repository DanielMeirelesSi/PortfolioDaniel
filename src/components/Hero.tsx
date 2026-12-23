"use client";

import { useLang } from "@/context/lang";
import { socials, ticker } from "@/data/content";
import Blob from "./Blob";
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

export default function Hero() {
  const { t, lang } = useLang();

  return (
    <div className="wrap in" id="inicio">
      <div className="grid-bg" />
      <Blob />

      <div className="hero">
        <Reveal as="p" className="eyebrow">
          {t.heroRole}
        </Reveal>
        <Reveal as="h1" className="name" delay={0.1}>
          Daniel Meireles
        </Reveal>
        <Reveal as="p" className="say" delay={0.2}>
          {t.heroIntro}
        </Reveal>
        <Reveal className="row" delay={0.3}>
          <a className="cta" href="#projetos">
            {t.heroProjects}
          </a>
          <a className="showbtn" href={socials.cv[lang]}>
            {t.heroResume}
          </a>
          <a className="showbtn" href={socials.github}>
            GitHub
          </a>
          <a className="showbtn" href={socials.linkedin}>
            LinkedIn
          </a>
        </Reveal>
      </div>

      <div className="ticker" aria-hidden="true">
        <Track />
      </div>
    </div>
  );
}
