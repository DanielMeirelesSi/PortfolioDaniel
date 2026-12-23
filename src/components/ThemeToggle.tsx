"use client";

import { useLang } from "@/context/lang";
import { useTheme } from "@/context/theme";
import { MoonIcon } from "./Icons";

export default function ThemeToggle() {
  const { t } = useLang();
  const { toggle } = useTheme();

  return (
    <button type="button" aria-label={t.themeLabel} onClick={toggle}>
      {MoonIcon}
    </button>
  );
}
