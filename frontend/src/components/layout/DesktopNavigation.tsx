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

type DesktopNavProps = {
  locale: Locale;
  data: HeaderData;
};

export default function DesktopNavigation({ locale, data }: DesktopNavProps) {
  const pathname = usePathname();

  return (
    <nav className="hidden md:flex justify-center items-center gap-12">
      <ul className="flex justify-center items-center gap-6">
        {data.mainNavigation.map((link) => {
          const href = getNavigationLink(link.url, locale);
          const isActive = isNavigationLinkActive(link.url, pathname, href);

          // console.log("Strapi URL:", link.url);
          // console.log("Generated href:", href);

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
              >
                {link.label.toUpperCase()}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="flex justify-center items-center gap-4">
        {data.showLanguageSwitcher && <LanguageSwitcher locale={locale} />}
        {data.showThemeToggle && <ThemeToggle locale={locale} />}
      </div>
    </nav>
  );
}
