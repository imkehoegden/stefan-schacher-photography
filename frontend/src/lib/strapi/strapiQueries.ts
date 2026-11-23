import { fetchStrapiAPI } from "./strapiClient";

export const getHome = (locale: string) => {
  const homepage = fetchStrapiAPI({ locale, route: "home" }); // Do not await, because not doing anything with the result here yet. We are simply passing on the promise. Therefore, only use await in the pages or components.
  return homepage;
};

export const getGlobal = (locale: string) => {
  const global = fetchStrapiAPI({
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
  return global;
};
