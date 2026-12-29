"use client";

import Image from "next/image";
import { useState } from "react";
import { useLang } from "@/context/lang";
import { skillProjects, stack, type SkillProject, type Tech } from "@/data/content";

export default function Skills() {
  const { t, lang } = useLang();
  const [project, setProject] = useState<SkillProject | null>(null);

  const techClass = (item: Tech) => {
    if (!project) return "tech";
    return item.usedIn.includes(project) ? "tech hit" : "tech dim";
  };

  return (
    <section className="in" id="competencias">
      <h2 className="sec-title">{t.skillsTitle}</h2>
      <p className="sub">{t.skillsSub}</p>

      <div className="pfilter" role="group" aria-label={t.skillsFilter}>
        <button type="button" aria-pressed={project === null} onClick={() => setProject(null)}>
          {t.skillsAll}
        </button>
        {skillProjects.map((p) => (
          <button type="button" key={p.id} aria-pressed={project === p.id} onClick={() => setProject(p.id)}>
            {p[lang]}
          </button>
        ))}
      </div>

      <div className="stack">
        {stack.map((group) => (
          <div className={`tone-${group.tone}`} key={group.pt}>
            <h3>{group[lang]}</h3>
            <div className="techs">
              {group.items.map((item) => {
                const name = typeof item.n === "string" ? item.n : item.n[lang];
                return (
                  <span className={techClass(item)} key={name}>
                    {item.icon && (
                      <Image
                        src={item.icon}
                        alt=""
                        width={20}
                        height={20}
                        unoptimized
                        className={item.dark ? "ic-adapt" : undefined}
                      />
                    )}
                    {name}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
