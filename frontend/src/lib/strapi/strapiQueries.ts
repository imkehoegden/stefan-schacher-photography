import { fetchStrapiAPI } from "./strapiClient";

export const getHome = async (locale: string) => {
  const homepage = await fetchStrapiAPI({ locale, route: "home" });
  return homepage;
};

export const getGlobal = async (locale: string) => {
  const global = await fetchStrapiAPI({
    locale,
    route: "global",
    populate: [
      "logo",
      "header",
      "header.mainNavigation",
      "footer",
      "footer.footerNavigation",
      "footer.socialLinks",
    ],
  });

  return global.data;
};
