"use client";

import Link from "next/link";
import { useLang } from "@/context/lang";
import ThemeToggle from "./ThemeToggle";
import LangToggle from "./LangToggle";

const SECTIONS = ["projetos", "sobre", "competencias", "contato"];

export default function Nav() {
  const { t } = useLang();

  return (
    <header className="bar in">
      <Link className="brand" href="/#inicio">
        Daniel Meireles
      </Link>
      <nav className="links" aria-label={t.navLabel}>
        {SECTIONS.map((id, i) => (
          <Link key={id} href={`/#${id}`}>
            {t.nav[i]}
          </Link>
        ))}
        <span className="tools">
          <ThemeToggle />
          <LangToggle />
        </span>
      </nav>
    </header>
  );
}
