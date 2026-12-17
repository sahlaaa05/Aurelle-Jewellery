import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { InView } from "@/components/ui/InView";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { RevealText } from "@/components/ui/RevealText";

/**
 * The one way every section opens: a serif title and an optional link.
 * Phones: compact title with a small "View all" text link on the same row.
 * Tablet and up: larger title with the `ArrowLink` pill at the right.
 */
export function SectionIntro({
  id,
  title,
  link,
  align = "left",
}: {
  id: string;
  title: string;
  link?: { href: string; label: string };
  align?: "left" | "center";
}) {
  if (align === "center") {
    return (
      <InView className="flex flex-col items-center gap-6 text-center">
        <RevealText
          as="h2"
          id={id}
          text={title}
          className="font-serif text-[30px] font-normal leading-[1.1] sm:text-[40px] lg:text-[60px]"
        />
        {link ? <ArrowLink href={link.href}>{link.label}</ArrowLink> : null}
      </InView>
    );
  }

  return (
    <InView className="flex items-end justify-between gap-4 sm:gap-x-10">
      <RevealText
        as="h2"
        id={id}
        text={title}
        className="min-w-0 font-serif text-[30px] font-normal leading-[1.1] sm:text-[40px] lg:text-[60px]"
      />
      {link ? (
        <>
          {/* Phones: short text link on the title row */}
          <Link
            href={link.href}
            className="group mb-1.5 inline-flex shrink-0 items-center gap-1.5 border-b border-ink/30 pb-0.5 text-[14px] transition-colors duration-300 hover:border-ink sm:hidden"
          >
            View all
            <ArrowRight
              size={14}
              strokeWidth={1.5}
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
            <span className="sr-only">: {link.label}</span>
          </Link>
          {/* Tablet and up: pill button */}
          <div className="hidden shrink-0 sm:block">
            <ArrowLink href={link.href}>{link.label}</ArrowLink>
          </div>
        </>
      ) : null}
    </InView>
  );
}
