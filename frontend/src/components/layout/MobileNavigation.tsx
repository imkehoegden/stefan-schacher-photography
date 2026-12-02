"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

import {
  getNavigationLink,
  isNavigationLinkActive,
} from "@/lib/strapi/navigation";

import ThemeToggle from "@/components/layout/ThemeToggle";

import type { Locale } from "@/types/locale";
import type { HeaderData } from "@/types/navigation";

type Theme = "light" | "dark";

type MobileNavigationProps = {
  locale: Locale;
  data: HeaderData;
  // onClose: () => void;
  // onToggleTheme: () => void;
  // onToggleLanguage: () => void;
};

export default function MobileNavigation({
  locale,
  data,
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
          <LanguageSwitcher locale={locale}/>
        )} */}

        {data.showThemeToggle && <ThemeToggle locale={locale} />}
      </div>
    </nav>
  );
}
