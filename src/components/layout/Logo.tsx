import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Logo({
  size = "md",
  tone = "dark",
}: {
  size?: "md" | "lg";
  tone?: "dark" | "light";
}) {
  return (
    <Link
      href="/"
      className="inline-flex flex-col items-center leading-none"
      aria-label={`${siteConfig.name}, home`}
    >
      <span
        className={`font-serif font-medium tracking-[0.08em] ${
          size === "lg" ? "text-4xl" : "text-[28px] lg:text-[34px]"
        } ${tone === "light" ? "text-white" : ""}`}
      >
        {siteConfig.name}
      </span>
      <span
        className={`mt-1 text-[10px] uppercase tracking-[0.42em] ${
          tone === "light" ? "text-white/80" : "text-stone"
        }`}
      >
        {siteConfig.tagline}
      </span>
    </Link>
  );
}
