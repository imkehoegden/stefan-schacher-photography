import type { Locale } from "@/types/locale";

export function getNavigationLink(url: string, locale: Locale) {
  const isExternal = url.startsWith("http");

  if (isExternal) {
    return url;
  }

  if (url.startsWith(`/${locale}/`) || url === `/${locale}`) {
    return url;
  }

  return `/${locale}${url.startsWith("/") ? url : `/${url}`}`;
}

export function isNavigationLinkActive(
  url: string,
  pathname: string,
  href: string,
) {
  if (url.startsWith("http")) return false;

  return pathname === href || (url !== "/" && pathname.startsWith(`${href}/`));
}
