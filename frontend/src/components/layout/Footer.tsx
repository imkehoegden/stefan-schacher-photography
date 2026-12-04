import Link from "next/link";

type FooterProps = {
  data: {
    copyrightText: string;
    footerNavigation: {
      id: number;
      label: string;
      url: string;
      openInNewTab: boolean;
    }[];
  };
};

export default function Footer({ data }: FooterProps) {
  return (
    <footer className="w-full px-8 pb-12 pt-8 flex flex-col md:flex-col lg:flex-row tracking-widest justify-between items-center font-light gap-4">
      <div className="text-[var(--copyright)] uppercase">
        © {data.copyrightText} {new Date().getFullYear()}
      </div>

      <nav className="flex flex-col md:flex-col lg:flex-row justify-between items-center gap-4 lg:gap-6 uppercase">
        {data.footerNavigation.map((link) => (
          <Link
            key={link.id}
            href={link.url}
            target={link.openInNewTab ? "_blank" : undefined}
            rel={link.openInNewTab ? "noopener noreferrer" : undefined}
            className="nav-link transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
