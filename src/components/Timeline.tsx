"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { useLang } from "@/context/lang";
import { timeline } from "@/data/content";
import { ArrowIcon } from "./Icons";

export default function Timeline() {
  const { t, lang } = useLang();
  const pathRef = useRef<HTMLDivElement>(null);
  const scrollIndex = useRef(-1);
  const autoScroll = useRef(0);
  const [active, setActive] = useState(-1);
  const [y, setY] = useState<number>();

  const pointTo = useCallback((index: number) => {
    const card = pathRef.current?.querySelectorAll<HTMLElement>(".edu-card")[index];
    if (!card) return;
    setActive(index);
    setY(card.offsetTop + card.offsetHeight / 2);
  }, []);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    let frame = 0;

    const follow = (force = false) => {
      const line = window.innerHeight * 0.55 - path.getBoundingClientRect().top;
      let index = 0;
      path.querySelectorAll<HTMLElement>(".edu-card").forEach((card, i) => {
        if (card.offsetTop <= line) index = i;
      });
      const changed = index !== scrollIndex.current;
      scrollIndex.current = index;
      if (force || (changed && !autoScroll.current)) pointTo(index);
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        follow();
      });
    };
    const sizes = new ResizeObserver(() => follow(true));

    sizes.observe(path);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      sizes.disconnect();
      cancelAnimationFrame(frame);
      window.clearTimeout(autoScroll.current);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pointTo, lang]);

  const select = (index: number) => {
    pointTo(index);
    window.clearTimeout(autoScroll.current);
    autoScroll.current = window.setTimeout(() => {
      autoScroll.current = 0;
    }, 900);
    pathRef.current?.querySelectorAll(".edu-card")[index]?.scrollIntoView({ block: "nearest" });
  };

  return (
    <div className="path" ref={pathRef} style={y === undefined ? undefined : ({ "--y": `${y}px` } as CSSProperties)}>
      <div className="rail" aria-hidden="true">
        <i />
      </div>
      <button
        type="button"
        className="arrow"
        aria-label={t.timelineNext}
        onClick={() => select((active + 1) % timeline.length)}
      >
        {ArrowIcon}
      </button>
      {timeline.map((item, i) => {
        const c = item[lang];
        const classes = ["edu-card", `tone-${item.tone}`, item.highlight && "key", i === active && "now", i <= active && "seen"];
        return (
          <article
            key={item.id}
            className={classes.filter(Boolean).join(" ")}
            onPointerEnter={(e) => e.pointerType === "mouse" && pointTo(i)}
            aria-current={i === active ? "step" : undefined}
            onClick={() => select(i)}
            onFocus={() => pointTo(i)}
          >
            <div className="when">
              {item.when}
              {c.note && <small>{c.note}</small>}
            </div>
            <div>
              <h4>{c.title}</h4>
              <p>{c.desc}</p>
            </div>
            {item.file ? (
              <a className="showbtn" href={item.file}>
                {t.certLabel}
              </a>
            ) : (
              <span className="pill">{c.tag}</span>
            )}
          </article>
        );
      })}
    </div>
  );
}
