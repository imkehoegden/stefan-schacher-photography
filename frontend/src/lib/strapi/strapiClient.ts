const STRAPI_URL = process.env.STRAPI_URL;

type StrapiAPIParams = {
  locale: string;
  route: string;
};

export const fetchStrapiAPI = async ({ locale, route }: StrapiAPIParams) => {
  if (!STRAPI_URL) {
    throw new Error("Strapi URL is not defined.");
  }

  const url = new URL(`/api/${route}`, STRAPI_URL); // new URL(path, baseURL)

  url.searchParams.set("locale", locale); // Use .searchParams to access the query parameters of the URL. // .set(name, value) sets the query param.

  //   const res = await fetch(`${STRAPI_URL}/api/${route}?locale=${locale}`);

  const res = await fetch(url);

  if (!res.ok) {
    throw new Error("The Strapi API is not reachable.");
  }

  const data = await res.json();

  return data;
};
