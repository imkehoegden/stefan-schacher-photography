"use client";

import { useTheme } from "@/contexts/ThemeContext";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

import Link from "next/link";

import type { Locale } from "@/types/locale";

type NavigationLink = {
  label: string;
  url: string;
  openInNewTab: boolean;
};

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
        <ul>
          {data.mainNavigation.map((link) => (
            <li key={link.url}>
              <Link
                href={`/${locale}${link.url}`}
                target={link.openInNewTab ? "_blank" : undefined}
                rel={link.openInNewTab ? "noopener noreferrer" : undefined}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
