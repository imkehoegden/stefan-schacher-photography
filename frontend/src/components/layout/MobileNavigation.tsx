"use client";

import Link from "next/link";

import type { Locale } from "@/types/locale";
import type { HeaderData } from "@/types/navigation";

type Theme = "light" | "dark";

type MobileNavigationProps = {
  locale: Locale;
  data: HeaderData;
  theme: Theme;
  themeDeEn: {
    light: { de: string; en: string };
    dark: { de: string; en: string };
  };
  onClose: () => void;
  onToggleTheme: () => void;
  onToggleLanguage: () => void;
};

export default function MobileNavigation({
  locale,
  data,
  theme,
  themeDeEn,
  onClose,
  onToggleTheme,
  onToggleLanguage,
}: MobileNavigationProps) {
  return (
    <nav
      id="mobile-navigation"
      className="md:hidden flex flex-col items-center gap-6 pb-6"
    >
      {data.mainNavigation.map((link) => {
        const isExternal = /^https?:\/\//.test(link.url);

        const href = isExternal ? link.url : `/${locale}${link.url}`;

        return (
          <Link
            key={link.url}
            href={href}
            target={link.openInNewTab ? "_blank" : undefined}
            rel={link.openInNewTab ? "noopener noreferrer" : undefined}
            className="nav-link font-light tracking-widest"
            onClick={onClose}
          >
            {link.label}
          </Link>
        );
      })}

      <div className="flex flex-col gap-4 mt-4">
        {data.showLanguageSwitcher && (
          <button
            onClick={onToggleLanguage}
            className="nav-link font-light tracking-widest"
          >
            {locale === "de" ? "EN" : "DE"}
          </button>
        )}

        {data.showThemeToggle && (
          <button
            onClick={onToggleTheme}
            className="nav-link font-light tracking-widest"
          >
            {themeDeEn[theme][locale]}
          </button>
        )}
      </div>
    </nav>
  );
}
