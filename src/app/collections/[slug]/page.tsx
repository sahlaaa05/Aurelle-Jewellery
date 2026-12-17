import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getCollection, getCollectionProducts, getCollections } from "@/lib/collections";
import { Breadcrumbs } from "@/components/shop/PageHeader";
import { ProductCard } from "@/components/shop/ProductCard";
import { SectionIntro } from "@/components/home/SectionIntro";
import { InView } from "@/components/ui/InView";

export function generateStaticParams() {
  return getCollections().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCollection(slug);
  if (!c) return {};
  return { title: `${c.name} collection`, description: c.summary, openGraph: { images: [{ url: c.image.src, alt: c.image.alt }] } };
}

export default function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  // URL data is read inside Suspense so every collection link shares one instant shell.
  return (
    <Suspense fallback={<div className="container-site h-[70svh] animate-pulse" aria-busy="true" />}>
      <CollectionContent params={params} />
    </Suspense>
  );
}

async function CollectionContent({ params }: { params: PageProps<"/collections/[slug]">["params"] }) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();
  const products = getCollectionProducts(collection);
  const others = getCollections().filter((c) => c.slug !== collection.slug);

  return (
    <>
      <div className="container-site pt-8 lg:pt-12">
        <Breadcrumbs
          crumbs={[{ label: "Home", href: "/" }, { label: "Collections", href: "/collections" }, { label: collection.name }]}
        />
      </div>

      {/* Banner: photo and story side by side */}
      <section className="container-site mt-8 grid items-end gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-8">
        <div className="relative aspect-[4/5] overflow-hidden rounded-tile bg-cream lg:col-span-5">
          <Image
            src={collection.image.src}
            alt={collection.image.alt}
            fill
            quality={90}
            loading="eager"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        </div>
        <InView delay={0.15} className="lg:col-span-6 lg:col-start-7 lg:pb-10">
          <p className="text-sm text-stone">Collection · {products.length} pieces</p>
          <h1 className="mt-4 font-serif text-[64px] font-normal italic leading-none lg:text-[112px]">{collection.name}</h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-stone lg:text-lg">{collection.description}</p>
        </InView>
      </section>

      <section aria-labelledby="pieces-title" className="container-site section-gap">
        <SectionIntro id="pieces-title" title="The pieces" />
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-y-12 lg:mt-14 lg:grid-cols-3 lg:gap-x-8">
          {products.map((p, i) => (
            <InView as="li" key={p.id} delay={(i % 3) * 0.08}>
              <ProductCard product={p} sizes="(min-width: 1024px) 30vw, 45vw" />
            </InView>
          ))}
        </ul>
      </section>

      <section aria-labelledby="more-title" className="container-site pb-24 lg:pb-32">
        <SectionIntro id="more-title" title="More collections" link={{ href: "/collections", label: "All collections" }} />
        <ul className="mt-10 grid gap-6 sm:grid-cols-3 lg:mt-14">
          {others.map((c, i) => (
            <InView as="li" key={c.slug} delay={i * 0.08}>
              <Link href={`/collections/${c.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-tile bg-cream">
                  <Image
                    src={c.image.src}
                    alt={c.image.alt}
                    fill
                    sizes="(min-width: 640px) 30vw, 100vw"
                    className="object-cover transition-transform duration-1000 ease-quiet group-hover:scale-[1.04]"
                  />
                </div>
                <p className="mt-4 font-serif text-3xl italic transition-colors duration-500 group-hover:text-bronze">{c.name}</p>
              </Link>
            </InView>
          ))}
        </ul>
      </section>
    </>
  );
}
