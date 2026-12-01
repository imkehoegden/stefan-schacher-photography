"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

import type { Locale } from "@/types/locale";
import type { NavigationLink } from "@/types/navigation";

type MainNavProps = {
  locale: Locale;
  data: {
    mainNavigation: NavigationLink[];
  };
};

export default function MainNavigation({ locale, data }: MainNavProps) {
  const pathname = usePathname();

  return (
    <ul className="hidden md:flex justify-center items-center gap-6">
      {data.mainNavigation.map((link) => {
        const isExternal = link.url.startsWith("http");
        const href = isExternal ? link.url : `/${locale}${link.url}`;
        const isActive =
          pathname === href ||
          (link.url !== "/" && pathname.startsWith(`${href}/`));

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
  );
}
