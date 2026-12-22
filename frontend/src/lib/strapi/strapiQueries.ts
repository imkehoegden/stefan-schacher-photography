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

const workPopulate = [
  "projectGrid",
  "projectGrid.projects",
  "projectGrid.projects.project",
  "projectGrid.projects.project.coverImage",
  "projectGrid.projects.project.coverImage.image",
  "SEO",
  "SEO.shareImage",
];

const projectsPopulate = [
  "coverImage",
  "coverImage.image",
  "content",
  "content.image",
  "content.image.image",
  "content.heading",
  "SEO",
  "SEO.shareImage",
];

const contactPopulate = ["contactForm"];

const legalPopulate = [""];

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

export const getWork = async (locale: Locale) => {
  const workPage = await fetchStrapiAPI({
    locale,
    route: "work",
    populate: workPopulate,
  });

  return workPage.data;
};

export const getProjects = async (locale: Locale) => {
  const projectsPages = await fetchStrapiAPI({
    locale,
    route: "projects",
    populate: projectsPopulate,
  });

  // console.log(JSON.stringify(projectsPages, null, 2));

  return projectsPages.data;
};

export const getContactForm = async (locale: Locale) => {
  const contactForm = await fetchStrapiAPI({
    locale,
    route: "contact",
    populate: contactPopulate,
  });

  return contactForm.data;
};

export const getLegal = async (locale: Locale) => {
  const legalPages = await fetchStrapiAPI({
    locale,
    route: "legal-pages",
    populate: legalPopulate,
  });

  return legalPages.data;
};
