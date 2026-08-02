import Link from "next/link";
import { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({
  href,
  children,
  variant = "primary",
}: ButtonProps) {
  const baseClass =
    "inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-medium transition-all duration-300";

  const variants = {
    primary:
      "bg-blue-600 text-white hover:bg-blue-500 hover:-translate-y-0.5",
    secondary:
      "border border-zinc-700 text-zinc-200 hover:border-zinc-500 hover:bg-zinc-900",
  };

  return (
    <Link href={href} className={`${baseClass} ${variants[variant]}`}>
      {children}
    </Link>
  );
}