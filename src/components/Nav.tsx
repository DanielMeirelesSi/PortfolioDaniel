"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/context/lang";
import { socials } from "@/data/content";
import ThemeToggle from "./ThemeToggle";
import LangToggle from "./LangToggle";

const SECTIONS = ["projetos", "sobre", "competencias", "contato"];

export default function Nav() {
  const { t, lang } = useLang();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    headerRef.current?.querySelector<HTMLElement>(".links a")?.focus();

    const onClick = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      burgerRef.current?.focus();
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="bar in" ref={headerRef}>
      <Link className="brand" href="/#inicio">
        Daniel Meireles
      </Link>
      <nav className={open ? "links open" : "links"} id="menu" aria-label={t.navLabel} onClick={() => setOpen(false)}>
        {SECTIONS.map((id, i) => (
          <Link key={id} href={`/#${id}`}>
            {t.nav[i]}
          </Link>
        ))}
        <a href={socials.cv[lang]}>{t.nav[SECTIONS.length]}</a>
        <div className="lang-menu">
          <LangToggle />
        </div>
      </nav>
      <div className="tools">
        <ThemeToggle />
        <div className="lang-bar">
          <LangToggle />
        </div>
        <button
          type="button"
          className="burger"
          ref={burgerRef}
          aria-label={t.menuLabel}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
        </button>
      </div>
    </header>
  );
}
