type HeadingProps = {
  title: string;
};

export default function Heading({ title }: HeadingProps) {
  return (
    <h1 className="uppercase flex justify-center font-light tracking-widest text-2xl">
      {title}
    </h1>
  );
}
