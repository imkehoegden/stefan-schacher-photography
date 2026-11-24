const STRAPI_URL = process.env.STRAPI_URL;

type StrapiAPIParams = {
  locale: string;
  route: string;
  populate?: string | string[];
};

export const fetchStrapiAPI = async ({
  locale,
  route,
  populate,
}: StrapiAPIParams) => {
  if (!STRAPI_URL) {
    throw new Error("Strapi URL is not defined.");
  }

  const url = new URL(`/api/${route}`, STRAPI_URL); // new URL(path, baseURL)

  url.searchParams.set("locale", locale); // Use .searchParams to access the query parameters of the URL. // .set(name, value) sets the query param.

  //   const res = await fetch(`${STRAPI_URL}/api/${route}?locale=${locale}`);

  if (typeof populate === "string") {
    url.searchParams.set("populate", populate);
  } else if (Array.isArray(populate)) {
    populate.forEach((field, index) => {
      url.searchParams.set(`populate[${index}]`, field);
    });
  }

  const res = await fetch(url);

  if (!res.ok) {
    // const error = await res.text();

    // console.error("Strapi API Error:", {
    //   status: res.status,
    //   statusText: res.statusText,
    //   url: url.toString(),
    //   error,
    // });

    throw new Error(`Strapi API Error: ${res.status}`);
  }

  const data = await res.json();

  return data;
};
