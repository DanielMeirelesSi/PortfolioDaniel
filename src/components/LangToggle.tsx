"use client";

import { useLang } from "@/context/lang";

export default function LangToggle() {
  const { lang, toggle, t } = useLang();

  return (
    <button type="button" aria-label={t.langLabel} onClick={toggle}>
      <span className={lang === "pt" ? "on" : undefined}>PT</span>/
      <span className={lang === "en" ? "on" : undefined}>EN</span>
    </button>
  );
}
