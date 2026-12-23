"use client";

import { useEffect, useRef } from "react";

const PULL_RADIUS = 300;

export default function Blob() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const blob = wrapRef.current;
    const area = blob?.parentElement;
    if (!blob || !area) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const position = { x: 0, y: 0 };
    let pointer: { x: number; y: number } | null = null;
    let time = 0;
    let frame = 0;

    const move = () => {
      const { clientWidth: w, clientHeight: h } = area;
      time += 0.016;
      let x = Math.sin(time * 0.24) * w * 0.26 + Math.sin(time * 0.13) * w * 0.09;
      let y = Math.cos(time * 0.19) * h * 0.22 + Math.cos(time * 0.11) * h * 0.08;

      if (pointer) {
        const dx = pointer.x - position.x;
        const dy = pointer.y - position.y;
        const pull = Math.max(0, 1 - Math.hypot(dx, dy) / PULL_RADIUS) * 0.75;
        x += dx * pull;
        y += dy * pull;
      }

      position.x += (x - position.x) * 0.05;
      position.y += (y - position.y) * 0.05;
      blob.style.transform = `translate(-50%, -50%) translate(${position.x.toFixed(1)}px, ${position.y.toFixed(1)}px)`;
      frame = requestAnimationFrame(move);
    };

    const onMove = (e: PointerEvent) => {
      const r = area.getBoundingClientRect();
      pointer = { x: e.clientX - r.left - r.width / 2, y: e.clientY - r.top - r.height / 2 };
    };
    const onLeave = () => {
      pointer = null;
    };

    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(move);
    });

    visibility.observe(area);
    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", onLeave);
    return () => {
      visibility.disconnect();
      cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
    };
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
