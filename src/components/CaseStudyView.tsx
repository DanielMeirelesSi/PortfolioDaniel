"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { useLang } from "@/context/lang";
import type { CaseBlock, CaseStudy } from "@/data/content";

const LONGEST_BAR = 81.65;

function Block({ block }: { block: CaseBlock }) {
  switch (block.type) {
    case "flow":
      return (
        <ol className="arch">
          {block.items.map((item) => (
            <li key={item.title}>
              {item.title}
              <span>{item.text}</span>
            </li>
          ))}
        </ol>
      );
    case "decisions":
      return (
        <div className="dec">
          {block.items.map((item) => (
            <div key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <p>
                <b>{item.noteLabel}</b> {item.note}
              </p>
            </div>
          ))}
        </div>
      );
    case "code":
      return (
        <pre tabIndex={0} aria-label={block.label}>
          <code>
            {block.before}
            <mark>{block.highlight}</mark>
            {block.after}
          </code>
        </pre>
      );
    case "bars": {
      const max = Math.max(...block.items.map((item) => item.value));
      return (
        <div className="bars">
          {block.items.map((item) => (
            <div key={item.label}>
              {item.label}
              <i style={{ "--w": `${(item.value / max) * LONGEST_BAR}%` } as CSSProperties}>{item.value}</i>
            </div>
          ))}
        </div>
      );
    }
    case "pipeline":
      return (
        <ol className="pipe" aria-label={block.label}>
          {block.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      );
  }
}

export default function CaseStudyView({ study }: { study: CaseStudy }) {
  const { t, lang } = useLang();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const c = study[lang];

  useEffect(() => titleRef.current?.focus({ preventScroll: true }), []);

  return (
    <main className="case in">
      <Link className="back" href="/#projetos">
        {t.caseBack}
      </Link>
      <h1 ref={titleRef} tabIndex={-1}>
        {c.title}
      </h1>
      <p className="sub">{c.summary}</p>
      <div className="row">
        <a className="cta" href={study.repo}>
          {t.repoLabel}
        </a>
        {study.ci && (
          <a className="showbtn" href={study.ci}>
            {t.caseCi}
          </a>
        )}
      </div>

      {c.sections.map((section) => (
        <section className="case-part" key={section.title}>
          <h2>{section.title}</h2>
          {section.text && <p>{section.text}</p>}
          {section.blocks?.map((block) => <Block key={block.type} block={block} />)}
        </section>
      ))}

      <p className="more">
        <Link className="showbtn" href="/#projetos">
          {t.caseMore}
        </Link>
      </p>
    </main>
  );
}
