"use client";

import { useTheme } from "@/contexts/ThemeContext";
import type { Locale } from "@/types/locale";

type ThemeToggleProps = {
  locale: Locale;
  onClose?: () => void;
};

const label = {
  light: { de: "DUNKEL", en: "DARK" },
  dark: { de: "HELL", en: "LIGHT" },
};

export default function ThemeToggle({ locale, onClose }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => {
        toggleTheme();
        onClose?.();
      }}
      aria-label={
        locale === "de" ? "Farbschema wechseln" : "Toggle color theme"
      }
      className="nav-link font-light tracking-widest"
    >
      {label[theme][locale]}
    </button>
  );
}
