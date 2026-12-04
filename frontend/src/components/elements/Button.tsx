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
        className="m-10 px-4 py-2 bg-transparent tracking-widest cursor-pointer nav-link flex items-center gap-2"
      >
        <span className="uppercase">{children}</span>
        <span className="text-2xl -translate-y-1">&#8594;</span>
      </Link>
    </div>
  );
}
