"use client";

import { usePathname, useRouter } from "next/navigation";
import type { Locale } from "@/types/locale";

type LanguageSwitcherProps = {
  locale: Locale;
  onClose?: () => void;
};

const toggleLanguage = (locale: Locale) => (locale === "de" ? "en" : "de");

const label = { de: "EN", en: "DE" };

export default function LanguageSwitcher({
  locale,
  onClose,
}: LanguageSwitcherProps) {
  const pathname = usePathname();
  const router = useRouter();

  const changeLanguage = () => {
    const newLocale = toggleLanguage(locale);
    const newPathname = pathname.replace(locale, newLocale);
    router.push(newPathname);
    onClose?.();
  };

  return (
    <button
      type="button"
      aria-label={locale === "de" ? "Sprache wechseln" : "Toggle language"}
      onClick={() => changeLanguage}
      className="nav-link font-light tracking-widest"
    >
      {label[locale]}
    </button>
  );
}
