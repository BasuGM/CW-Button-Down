import Link from "next/link";
import type { ReactNode } from "react";

export function PillLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-block rounded-full bg-brand px-8 py-4 text-xl font-bold text-white transition-all hover:scale-105 hover:bg-brand-hover ${className}`}
    >
      {children}
    </Link>
  );
}
