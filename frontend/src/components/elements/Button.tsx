"use client";

import Link from "next/link";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
};

export default function Button({
  children,
  href,
  type = "button",
  onClick,
  disabled = false,
}: ButtonProps) {
  const buttonContent = (
    <>
      <span className="uppercase">{children}</span>
      <span className="text-2xl -translate-y-1">&#8594;</span>
    </>
  );

  return (
    <div className="flex justify-center">
      {href ? (
        <Link
          href={href}
          className="m-10 px-4 py-2 bg-transparent tracking-widest cursor-pointer nav-link flex items-center gap-2"
        >
          {buttonContent}
        </Link>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className="m-10 px-4 py-2 bg-transparent tracking-widest cursor-pointer nav-link flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {buttonContent}
        </button>
      )}
    </div>
  );
}
