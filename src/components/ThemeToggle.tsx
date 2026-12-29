"use client";

import { useLang } from "@/context/lang";
import { useTheme } from "@/context/theme";
import { MoonIcon, SunIcon } from "./Icons";

export default function ThemeToggle() {
  const { t } = useLang();
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className={isDark ? "theme sun" : "theme moon"}
      aria-label={isDark ? t.toLight : t.toDark}
      onClick={toggle}
    >
      {isDark ? SunIcon : MoonIcon}
      <span>{isDark ? t.lightMode : t.darkMode}</span>
    </button>
  );
}
