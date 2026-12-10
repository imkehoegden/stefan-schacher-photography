"use client";

import {
  BlocksRenderer,
  type BlocksContent,
} from "@strapi/blocks-react-renderer";

type BlocksRendererClientProps = {
  content: BlocksContent;
};

export default function RichTextBlocksRenderer({
  content,
}: BlocksRendererClientProps) {
  return (
    <BlocksRenderer
      content={content}
      blocks={{
        paragraph: ({ children }) => (
          <p className="mb-4 leading-relaxed">{children}</p>
        ),

        heading: ({ children, level }) => {
          switch (level) {
            case 1:
              return (
                <h1 className="mb-4 text-3xl font-semibold">{children}</h1>
              );
            case 2:
              return (
                <h2 className="mb-4 text-2xl font-semibold">{children}</h2>
              );
            case 3:
              return <h3 className="mb-3 text-xl font-semibold">{children}</h3>;
            default:
              return <h4 className="mb-3 text-lg font-semibold">{children}</h4>;
          }
        },

        list: ({ children, format }) =>
          format === "ordered" ? (
            <ol className="mb-4 ml-6 list-decimal space-y-2">{children}</ol>
          ) : (
            <ul className="mb-4 ml-6 list-disc space-y-2">{children}</ul>
          ),

        quote: ({ children }) => (
          <blockquote className="my-6 border-l-4 border-gray-300 pl-4 italic">
            {children}
          </blockquote>
        ),

        link: ({ children, url }) => (
          <a href={url} className="underline underline-offset-4">
            {children}
          </a>
        ),
      }}
      modifiers={{
        bold: ({ children }) => (
          <strong className="font-semibold">{children}</strong>
        ),
        italic: ({ children }) => <em className="italic">{children}</em>,
        underline: ({ children }) => (
          <span className="underline">{children}</span>
        ),
      }}
    />
  );
}
