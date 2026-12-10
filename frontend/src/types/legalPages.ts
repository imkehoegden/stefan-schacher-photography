import { BlocksRenderer } from "@strapi/blocks-react-renderer";

export type LegalPage = {
  id: number;
  title: string;
  slug: string;
  content: React.ComponentProps<typeof BlocksRenderer>["content"];
};
