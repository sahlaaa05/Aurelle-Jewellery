import type { Metadata } from "next";
import Image from "next/image";
import { getCollectionProducts, getCollections } from "@/lib/collections";
import { PageHeader } from "@/components/shop/PageHeader";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { InView } from "@/components/ui/InView";

export const metadata: Metadata = {
  title: "Collections",
  description: "Our collections: small edits of pieces made to be worn together.",
};

export default function CollectionsPage() {
  const collections = getCollections();
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Collections" }]}
        title="Collections"
        intro="Small edits of pieces made to be worn together."
      />
      <div className="container-site space-y-24 pb-24 lg:space-y-36 lg:pb-36">
        {collections.map((c, i) => {
          const count = getCollectionProducts(c).length;
          const flip = i % 2 === 1;
          return (
            <article key={c.slug} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
              <InView className={`lg:col-span-6 ${flip ? "lg:order-2 lg:col-start-7" : ""}`}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-tile bg-cream">
                  <Image
                    src={c.image.src}
                    alt={c.image.alt}
                    fill
                    quality={90}
                    loading={i === 0 ? "eager" : undefined}
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </InView>
              <InView
                delay={0.15}
                className={`lg:col-span-5 ${flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}
              >
                <p className="text-sm text-stone">
                  {String(i + 1).padStart(2, "0")} · {count} pieces
                </p>
                <h2 className="mt-4 font-serif text-[56px] font-normal italic leading-none lg:text-[84px]">{c.name}</h2>
                <p className="mt-6 max-w-md text-base leading-relaxed text-stone lg:text-[17px]">{c.description}</p>
                <ArrowLink href={`/collections/${c.slug}`} className="mt-9">
                  Shop the collection
                </ArrowLink>
              </InView>
            </article>
          );
        })}
      </div>
    </>
  );
}
