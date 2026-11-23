"use client";

import { useTheme } from "@/contexts/ThemeContext";
import { usePathname } from "next/navigation";
import { useRouter } from "next/router";
import { useState } from "react";

import type { Locale } from "@/types/locale";

type HeaderProps = { locale: Locale };

export default function Header({ locale }: HeaderProps) {
  const [openMenu, setOpenMenu] = useState(false);
  const { theme, toggleTheme } = useTheme();
  // const pathname = usePathname();
  // const router = useRouter();

  const themeDeEn = {
    light: { de: "DUNKEL", en: "DARK" },
    dark: { de: "HELL", en: "LIGHT" },
  };

  return <div>Header</div>;
}
