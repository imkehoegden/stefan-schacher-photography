"use client";

import { useState } from "react";
import Link from "next/link";

import DesktopNavigation from "@/components/layout/DesktopNavigation";
import MobileNavigation from "@/components/layout/MobileNavigation";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import ThemeToggle from "@/components/layout/ThemeToggle";

import type { Locale } from "@/types/locale";
import type { HeaderData } from "@/types/navigation";

type HeaderProps = {
  locale: Locale;
  siteName: string;
  data: HeaderData;
};

export default function Header({ locale, siteName, data }: HeaderProps) {
  const [openMenu, setOpenMenu] = useState(false);

  const toggleMenu = () => setOpenMenu((prev) => !prev);
  const closeMenu = () => setOpenMenu(false);

  return (
    <header>
      {/* noch in header hinufügen: className="sticky top-0 z-50" */}
      <div className="flex items-center justify-between px-8 pb-8 gap-12 tracking-widest font-light">
        <div
          className="text-2xl tracking-widest font-light relative z-50"
          style={{ color: "var(--logo)" }}
        >
          <Link href={`/${locale}`}>{siteName.toUpperCase()}</Link>
        </div>

        <DesktopNavigation locale={locale} data={data} />

        <button
          type="button"
          className="relative z-50 md:hidden"
          aria-expanded={openMenu}
          aria-controls="mobile-navigation"
          aria-label={
            openMenu
              ? locale === "de"
                ? "Menü schließen"
                : "Close menu"
              : locale === "de"
                ? "Menü öffnen"
                : "Open menu"
          }
          onClick={toggleMenu}
        >
          {openMenu ? "✕" : "☰"}
        </button>

        <div className="hidden md:flex justify-center items-center gap-4">
          {data.showLanguageSwitcher && <LanguageSwitcher locale={locale} />}
          {data.showThemeToggle && <ThemeToggle locale={locale} />}
        </div>
      </div>

      {openMenu && (
        <MobileNavigation locale={locale} data={data} onClose={closeMenu} />
      )}
    </header>
  );
}
