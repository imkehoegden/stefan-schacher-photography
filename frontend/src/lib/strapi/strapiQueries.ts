import { fetchStrapiAPI } from "./strapiClient";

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

export const getHome = async (locale: string) => {
  const homepage = await fetchStrapiAPI({
    locale,
    route: "home",
    populate: [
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
    ],
  });

  // console.log(JSON.stringify(homepage, null, 2));

  return homepage.data;
};
