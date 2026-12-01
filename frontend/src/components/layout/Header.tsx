"use client";

import { useTheme } from "@/contexts/ThemeContext";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

import Link from "next/link";

import MainNavigation from "@/components/layout/MainNavigation";

import type { Locale } from "@/types/locale";
import type { NavigationLink } from "@/types/navigation";

type HeaderProps = {
  locale: Locale;
  siteName: string;
  data: {
    mainNavigation: NavigationLink[];
    showThemeToggle: boolean;
    showLanguageSwitcher: boolean;
  };
};

export default function Header({ locale, siteName, data }: HeaderProps) {
  const [openMenu, setOpenMenu] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();

  const themeDeEn = {
    light: { de: "DUNKEL", en: "DARK" },
    dark: { de: "HELL", en: "LIGHT" },
  };

  return (
    <header>
      <nav className="flex items-center justify-between px-8 pb-8 gap-8 tracking-widest font-light sticky top-0">
        <div className="text-2xl" style={{ color: "var(--logo)" }}>
          <Link href={`/${locale}`}>{siteName}</Link>
        </div>
        <MainNavigation locale={locale} data={data} />
      </nav>
    </header>
  );
}
