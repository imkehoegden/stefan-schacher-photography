"use client";

import { useTheme } from "@/contexts/ThemeContext";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

import type { Locale } from "@/types/locale";

type NavigationLink = {
  label: string;
  url: string;
  openInNewTab: Boolean;
};

type HeaderProps = {
  locale: Locale;
  data: {
    mainNavigation: NavigationLink[];
    showThemeToggle: boolean;
    showLanguageSwitcher: boolean;
  };
};

export default function Header({ locale, data }: HeaderProps) {
  const [openMenu, setOpenMenu] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();

  const themeDeEn = {
    light: { de: "DUNKEL", en: "DARK" },
    dark: { de: "HELL", en: "LIGHT" },
  };

  return <div>Header</div>;
}
