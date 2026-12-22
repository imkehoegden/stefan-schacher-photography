import { BlocksRenderer } from "@strapi/blocks-react-renderer";
import RichTextBlocksRenderer from "@/components/blocks/RichTextBlocksRenderer";

type Section = {
  id: number;
  heading?: {
    title: string;
    subtitle?: string | null;
    level: string;
  } | null;
  content: React.ComponentProps<typeof BlocksRenderer>["content"];
};

type TextSectionProps = {
  content: Section | Section[];
};

export default function TextSection({ content }: TextSectionProps) {
  const sections = Array.isArray(content) ? content : [content];

  return (
    <div className="space-y-6">
      {sections.map((section) => (
        <section key={section.id}>
          <h2 className="text-xl font-light mb-6 flex justify-center items-center ">
            {section.heading?.title}
          </h2>

          {section.heading?.subtitle && (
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
