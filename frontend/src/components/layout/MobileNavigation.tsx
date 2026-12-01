"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

import {
  getNavigationLink,
  isNavigationLinkActive,
} from "@/lib/strapi/navigation";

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
  // onClose: () => void;
  // onToggleTheme: () => void;
  // onToggleLanguage: () => void;
};

export default function MobileNavigation({
  locale,
  data,
  theme,
  themeDeEn,
  // onClose,
  // onToggleTheme,
  // onToggleLanguage,
}: MobileNavigationProps) {
  const pathname = usePathname();

  return (
    <nav className="md:hidden flex flex-col items-center gap-6 pb-6">
      <ul className="flex flex-col items-center gap-6">
        {data.mainNavigation.map((link) => {
          const href = getNavigationLink(link.url, locale);
          const isActive = isNavigationLinkActive(link.url, pathname, href);

          return (
            <li key={link.url}>
              <Link
                href={href}
                target={link.openInNewTab ? "_blank" : undefined}
                rel={link.openInNewTab ? "noopener noreferrer" : undefined}
                aria-current={isActive ? "page" : undefined}
                className={`nav-link font-light tracking-widest transition-colors ${
                  isActive ? "active-link" : ""
                }`}
                // onClick={onClose}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-col gap-4 mt-4">
        {/* {data.showLanguageSwitcher && (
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
        )} */}
      </div>
    </nav>
  );
}
