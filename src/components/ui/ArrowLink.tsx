import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

/**
 * The site's "View all" style: an outlined pill with a round dark arrow badge.
 * On hover the pill fills and the arrow turns.
 */
export function ArrowLink({
  href,
  children,
  tone = "dark",
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  const light = tone === "light";
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-12 items-center gap-4 rounded-full border py-1.5 pl-6 pr-1.5 text-[15px] transition-colors duration-500 ease-quiet ${
        light
          ? "border-white/40 text-white hover:border-white hover:bg-white hover:text-ink"
          : "border-ink/20 text-ink hover:border-espresso hover:bg-espresso hover:text-white"
      } ${className}`}
    >
      <span>{children}</span>
      <span
        className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-500 ${
          light ? "bg-white text-ink group-hover:bg-ink group-hover:text-white" : "bg-ink text-white group-hover:bg-white group-hover:text-ink"
        }`}
        aria-hidden
      >
        <ArrowUpRight
          size={16}
          strokeWidth={1.5}
          className="transition-transform duration-500 ease-quiet group-hover:rotate-45"
        />
      </span>
    </Link>
  );
}
