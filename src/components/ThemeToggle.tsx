"use client";

import { useEffect, useState } from "react";
import { THEME_KEY } from "@/lib/theme";
import { AutoIcon, MoonIcon, SunIcon } from "./icons";

type Theme = "auto" | "light" | "dark";
const ORDER: Theme[] = ["auto", "light", "dark"];
const LABEL: Record<Theme, string> = { auto: "Tự động theo máy", light: "Nền sáng", dark: "Nền tối" };

function apply(theme: Theme) {
  const root = document.documentElement;
  if (theme === "auto") delete root.dataset.theme;
  else root.dataset.theme = theme;
  try {
    if (theme === "auto") localStorage.removeItem(THEME_KEY);
    else localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* trình duyệt chặn localStorage: bỏ qua */
  }
}

export function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>("auto");

  useEffect(() => {
    const t = document.documentElement.dataset.theme;
    if (t === "light" || t === "dark") setTheme(t);
  }, []);

  const next = ORDER[(ORDER.indexOf(theme) + 1) % ORDER.length];
  const Icon = theme === "light" ? SunIcon : theme === "dark" ? MoonIcon : AutoIcon;

  return (
    <button
      type="button"
      className={className}
      title={`${LABEL[theme]} (bấm để chuyển sang: ${LABEL[next].toLowerCase()})`}
      aria-label={`Giao diện: ${LABEL[theme]}. Bấm để chuyển sang ${LABEL[next].toLowerCase()}`}
      onClick={() => {
        setTheme(next);
        apply(next);
      }}
    >
      <Icon />
    </button>
  );
}
