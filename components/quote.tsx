import type { ReactNode } from "react";
import Link from "next/link";

export function Quote({
  children,
  name,
  href = "/testimonials",
}: {
  children: ReactNode;
  name: string;
  href?: string;
}) {
  return (
    <blockquote className="relative -mx-4 mb-10 bg-yellow-100 p-8 text-left text-2xl leading-snug text-black shadow-md lg:-mx-8 lg:rounded-lg">
      <div>{children}</div>
      <Link
        href={href}
        className="absolute -bottom-3 right-4 flex items-center bg-yellow-200 px-4 py-1 font-bold text-black italic no-underline shadow-md transition-colors hover:bg-yellow-300 lg:-rotate-6"
      >
        {name}
      </Link>
    </blockquote>
  );
}

export function Highlight({ children }: { children: ReactNode }) {
  return <span className="box-decoration-clone bg-highlight font-bold">{children}</span>;
}
