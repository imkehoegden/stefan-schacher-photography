"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

import {
  getNavigationLink,
  isNavigationLinkActive,
} from "@/lib/strapi/navigation";

import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import ThemeToggle from "@/components/layout/ThemeToggle";

import type { Locale } from "@/types/locale";
import type { HeaderData } from "@/types/navigation";

type MobileNavigationProps = {
  locale: Locale;
  data: HeaderData;
  onClose: () => void;
};

export default function MobileNavigation({
  locale,
  data,
  onClose,
}: MobileNavigationProps) {
  const pathname = usePathname();

  return (
    <nav
      id="mobile-navigation"
      className="fixed inset-0 z-40 md:hidden flex font-light flex-col items-center justify-center gap-8 bg-[var(--bg)] pb-6"
    >
      <ul className="flex flex-col items-center gap-6 menu-animation">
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
                onClick={onClose}
              >
                {link.label.toUpperCase()}
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-col gap-4 mt-4 menu-animation">
        {data.showLanguageSwitcher && (
          <LanguageSwitcher locale={locale} onClose={onClose} />
        )}
        {data.showThemeToggle && (
          <ThemeToggle locale={locale} onClose={onClose} />
        )}
      </div>
    </nav>
  );
}
