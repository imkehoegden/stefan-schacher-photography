import { fetchStrapiAPI } from "./strapiClient";
import type { Locale } from "@/types/locale";

const globalPopulate = [
  "logo",
  "header",
  "header.mainNavigation",
  "footer",
  "footer.footerNavigation",
  "footer.socialLinks",
];

const homePopulate = [
  "heroSlider",
  "heroSlider.slides",
  "heroSlider.slides.image",
  "heroSlider.slides.image.image",
  "heroSlider.slides.heading",
  "heroSlider.slides.button",
  "homeGallery",
  "homeGallery.images",
  "homeGallery.images.image",
  "button",
];

const aboutPopulate = [
  "heroImage",
  "heroImage.image",
  "heroImage.image.image",
  "aboutContent.mainText",
  "aboutContent.mainText.heading",
  "aboutContent.list",
  "aboutContent.list.heading",
  "aboutContent.list.items",
  "aboutContent.sidebar",
  "aboutContent.sidebar.heading",
];

export const getGlobal = async (locale: Locale) => {
  const global = await fetchStrapiAPI({
    locale,
    route: "global",
    populate: globalPopulate,
  });

  return global.data;
};

export const getHome = async (locale: Locale) => {
  const homepage = await fetchStrapiAPI({
    locale,
    route: "home",
    populate: homePopulate,
  });

  // console.log(JSON.stringify(homepage, null, 2));

  return homepage.data;
};

export const getAbout = async (locale: Locale) => {
  const aboutPage = await fetchStrapiAPI({
    locale,
    route: "about",
    populate: aboutPopulate,
  });

  return aboutPage.data;
};
