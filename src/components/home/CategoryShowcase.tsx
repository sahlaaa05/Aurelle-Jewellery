import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import type { Category } from "@/data/types";
import { InView } from "@/components/ui/InView";
import { SectionIntro } from "./SectionIntro";

/** Cut-out pieces on the page background, no tiles (sample images until real product cut-outs exist). */
const cutouts: Record<Category, string> = {
  rings: "/images/categories/rings-halo.png",
  earrings: "/images/categories/earrings.png",
  bracelets: "/images/categories/bracelets.png",
  necklaces: "/images/categories/necklaces.png",
  bridal: "/images/categories/bridal.png",
  watches: "/images/categories/watches.png",
};

/** A compact row of small cut-out pieces with caps labels, like a charm display. */
export function CategoryShowcase() {
  return (
    <section aria-labelledby="categories-title" className="container-site section-gap">
      <SectionIntro id="categories-title" title="Shop by category" align="center" />
      <ul className="mx-auto mt-10 grid max-w-[1200px] grid-cols-3 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:mt-14 lg:grid-cols-6">
        {siteConfig.categories.map((c, i) => (
          <InView as="li" key={c.slug} delay={i * 0.07}>
            <Link href={`/shop/${c.slug}`} className="group flex flex-col items-center text-center">
              <div className="relative h-[76px] w-full max-w-[104px] transition-transform duration-700 ease-quiet group-hover:-translate-y-1.5 sm:h-[110px] sm:max-w-[150px] lg:h-[130px] lg:max-w-[160px]">
                <Image
                  src={cutouts[c.slug as Category]}
                  alt=""
                  fill
                  quality={90}
                  sizes="(min-width: 640px) 160px, 104px"
                  className="object-contain"
                />
              </div>
              <p className="mt-3 font-serif text-[12px] uppercase tracking-[0.14em] sm:mt-5 sm:text-[15px] sm:tracking-[0.16em] text-ink transition-colors duration-500 group-hover:text-bronze">
                {c.label}
              </p>
            </Link>
          </InView>
        ))}
      </ul>
    </section>
  );
}
