import Link from "next/link";

export default function Button({
  children,
  href,
}: {
  children: React.ReactNode;
  href: string;
}) {
  return (
    <div className="flex justify-center">
      <Link
        href={href}
        className="m-10 px-4 py-2 bg-transparent tracking-widest nav-link cursor-pointer flex items-center"
      >
        <span>{children}</span>
        <span className="ml-2 text-2xl">&#8594;</span>
      </Link>
    </div>
  );
}
