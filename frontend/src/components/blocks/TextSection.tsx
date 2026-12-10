import { BlocksRenderer } from "@strapi/blocks-react-renderer";
import RichTextBlocksRenderer from "@/components/blocks/RichTextBlocksRenderer";

type TextSectionProps = {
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

export default function TextSection({ content }: TextSectionProps) {
  return (
    <div className="space-y-6">
      {content.map((section) => (
        <section key={section.id}>
          <h2 className="text-xl font-light mb-6">{section.heading.title}</h2>

          {section.heading.subtitle && (
            <h3 className="mb-4 text-lg text-gray-500">
              {section.heading.subtitle}
            </h3>
          )}

          <RichTextBlocksRenderer content={section.content} />
        </section>
      ))}
    </div>
  );
}
