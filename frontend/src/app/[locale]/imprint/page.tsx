import TextSection from "@/components/blocks/TextSection";
import { BlocksRenderer } from "@strapi/blocks-react-renderer";
import BlocksRendererClient from "@/components/blocks/BlocksRendererClient";

type ImprintProps = {
  content: {
    id: number;
    heading: {
      title: string;
      subtitle: string | null;
      level: string;
    };
    content: React.ComponentProps<typeof BlocksRenderer>["content"];
  }[];
};

export default function Imprint({ content }: ImprintProps) {
  return <TextSection>{content}</TextSection>;
}
