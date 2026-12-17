import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { RevealText } from "@/components/ui/RevealText";
import { InView } from "@/components/ui/InView";

export type Crumb = { label: string; href?: string };

/** Breadcrumb, serif page title and optional intro, used at the top of inner pages. */
export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-stone lg:text-sm">
        {crumbs.map((c, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {c.href ? (
              <Link href={c.href} className="transition-colors duration-500 hover:text-ink">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink">
                {c.label}
              </span>
            )}
            {i < crumbs.length - 1 ? <ChevronRight size={14} strokeWidth={1.4} aria-hidden /> : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeader({
  crumbs,
  title,
  intro,
  aside,
}: {
  crumbs: Crumb[];
  title: string;
  intro?: string;
  aside?: ReactNode;
}) {
  return (
    <header className="container-site pb-6 pt-5 lg:pb-14 lg:pt-12">
      <Breadcrumbs crumbs={crumbs} />
      <div className="mt-5 flex flex-wrap items-end justify-between gap-6 lg:mt-10">
        <div>
          <RevealText as="h1" text={title} className="font-serif text-[38px] font-normal leading-[1.02] sm:text-[44px] lg:text-[68px]" />
          {intro ? (
            <InView delay={0.2}>
              <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-stone lg:mt-4 lg:text-base">{intro}</p>
            </InView>
          ) : null}
        </div>
        {aside}
      </div>
    </header>
  );
}
