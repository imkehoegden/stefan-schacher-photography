import { fetchStrapiAPI } from "./strapiClient";

export const getHome = async (locale: string) => {
  const homepage = fetchStrapiAPI({ locale, route: "home" });
  return homepage;
};
