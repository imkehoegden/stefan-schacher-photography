import Image from "next/image";

type ImageBlockProps = {
  heroImage: {
    image: {
      altText: string;
      image: {
        url: string;
        width: number;
        height: number;
      };
    };
  };
};

export default function ImageBlock({ heroImage }: ImageBlockProps) {
  return (
    <div className="aspect-16/9 overflow-hidden flex items-center justify-center">
      <Image
        src={`${process.env.NEXT_PUBLIC_STRAPI_URL}${heroImage.image.image.url}`}
        alt={heroImage.image.altText}
        loading="eager"
        className="w-full h-full object-cover"
        width={heroImage.image.image.width}
        height={heroImage.image.image.height}
      />
    </div>
  );
}
