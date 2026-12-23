"use client";

import { useEffect, useRef } from "react";

export default function Blob() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const blob = wrapRef.current;
    const area = blob?.parentElement;
    if (!blob || !area) return;
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;

    const onMove = (e: PointerEvent) => {
      const r = area.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.8;
      const y = (e.clientY - r.top - r.height / 2) * 0.7;
      blob.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`;
    };

    area.addEventListener("pointermove", onMove);
    return () => area.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <filter id="liquid-glass" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.006 0.009" numOctaves="2" seed="7" result="noise" />
          <feGaussianBlur in="noise" stdDeviation="1.2" result="blurred" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="blurred"
            scale="20"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>

      <div className="blob-wrap" ref={wrapRef} aria-hidden="true">
        <div className="blob" />
      </div>
    </>
  );
}
