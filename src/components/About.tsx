"use client";

import Image from "next/image";
import { useLang } from "@/context/lang";
import { stack } from "@/data/content";
import Timeline from "./Timeline";

const LEVELS = [1, 2, 3];

export default function About() {
  const { t, lang } = useLang();

  return (
    <section className="in" id="sobre">
      <div className="about-grid">
        <div className="about-text">
          <h2 className="sec-title">{t.aboutTitle}</h2>
          <p className="about-lead">{t.aboutLead}</p>
          {t.aboutParas.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="photo">
          <Image src="/new-profile-photo2.jpeg" alt="Daniel Meireles" width={960} height={1280} sizes="250px" quality={90} />
        </div>
      </div>

      <h3 className="h3">{t.timelineTitle}</h3>
      <Timeline />

      <h3 className="h3">{t.langTitle}</h3>
      <div className="lang">
        <h4>{t.langName}</h4>
        {t.langSkills.map((skill) => (
          <div key={skill.label}>
            <p>
              <span>{skill.label}</span>
              <b>{skill.level}</b>
            </p>
            <div className="lv" aria-hidden="true">
              {LEVELS.map((n) => (
                <i key={n} className={n <= skill.score ? "f" : undefined} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="stack">
        {t.aboutCats.map((cat, ci) => (
          <div className="stack-cat" key={cat}>
            <h4>{cat}</h4>
            <div className="stack-grid">
              {(stack[ci] ?? []).map((item) => {
                const name = typeof item.n === "string" ? item.n : item.n[lang];
                return (
                  <div className="tech" key={name}>
                    {item.url && (
                      <img src={item.url} alt="" className={item.dark ? "ic-adapt" : ""} loading="lazy" />
                    )}
                    <span>{name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
