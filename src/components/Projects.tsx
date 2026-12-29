"use client";

import Link from "next/link";
import { useLang } from "@/context/lang";
import { featured, projects, socials } from "@/data/content";
import Preview, { RaceDemo } from "./Previews";

function Featured() {
  const { t, lang } = useLang();
  const c = featured[lang];

  return (
    <article className="feat">
      <div className="ftxt">
        <h4>{c.title}</h4>
        <p>{c.desc}</p>
        <p className="facts">
          {c.facts.map((f) => (
            <span key={f.value}>
              <b>{f.value}</b> {f.label}
            </span>
          ))}
        </p>
        <ul className="ptags">
          {featured.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="row">
          <Link className="cta" href={featured.caseStudy}>
            {t.caseLabel}
          </Link>
          <a className="showbtn" href={featured.repo}>
            {t.repoLabel}
          </a>
        </div>
      </div>
      <RaceDemo />
    </article>
  );
}

export default function Projects() {
  const { t, lang } = useLang();

  return (
    <section className="in" id="projetos">
      <h2 className="sec-title">{t.projectsTitle}</h2>
      <p className="sub">{t.projectsSub}</p>

      <h3 className="plabel">{t.featuredLabel}</h3>
      <Featured />

      <h3 className="plabel">{t.othersLabel}</h3>
      <div className="pgrid">
        {projects.map((p) => {
          const c = p[lang];
          return (
            <article className={`pcard tone-${p.tone}`} key={p.id}>
              <div className="view">
                <Preview project={p} />
              </div>
              <div className="pbody">
                <h4>{c.title}</h4>
                <p>{c.desc}</p>
                {c.award && <p className="award">{c.award}</p>}
                <ul className="ptags">
                  {p.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <a className="plink" href={p.repo}>
                  {t.repoLabel}
                </a>
              </div>
            </article>
          );
        })}
        <div className="pmore">
          <h4>{t.moreTitle}</h4>
          <p>{t.moreText}</p>
          <a className="showbtn" href={socials.github}>
            {t.allProjects}
          </a>
        </div>
      </div>
    </section>
  );
}
