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

type MainNavProps = {
  locale: Locale;
  data: HeaderData;
};

export default function MainNavigation({ locale, data }: MainNavProps) {
  const pathname = usePathname();

  return (
    <>
      <ul className="hidden md:flex justify-center items-center gap-6">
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
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="flex flex-col gap-4 mt-4">
        {data.showLanguageSwitcher && <LanguageSwitcher locale={locale} />}
        {data.showThemeToggle && <ThemeToggle locale={locale} />}
      </div>
    </>
  );
}
