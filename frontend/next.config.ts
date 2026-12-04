import type { NextConfig } from "next";

const strapiUrl = new URL(process.env.STRAPI_URL ?? "http://localhost:1337");

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  images: {
    dangerouslyAllowLocalIP: process.env.NODE_ENV === "development", // Next.js sets process.env.NODE_ENV automatically. "development" when running "npm run dev", "production" when running "npm run build" or "npm start" // for security reasons, allow local IP access only during development
    remotePatterns: [
      {
        protocol: strapiUrl.protocol.replace(":", "") as "http" | "https",
        hostname: strapiUrl.hostname,
        port: strapiUrl.port,
        pathname: "/uploads/**",
      },
    ],
  },
};

export default nextConfig;
