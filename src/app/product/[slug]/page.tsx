import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Plus } from "lucide-react";
import { siteConfig } from "@/config/site";
import { formatPrice } from "@/lib/format";
import { getProductBySlug, getProducts, getRelatedProducts } from "@/lib/products";
import { Badge } from "@/components/ui/Badge";
import { Placeholder } from "@/components/ui/Placeholder";
import { Breadcrumbs } from "@/components/shop/PageHeader";
import { ProductPurchase } from "@/components/shop/ProductPurchase";
import { ProductCard } from "@/components/shop/ProductCard";
import { SectionIntro } from "@/components/home/SectionIntro";
import { InView } from "@/components/ui/InView";

export function generateStaticParams() {
  return getProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  const image = product.images[0];
  return {
    title: product.name,
    description: product.description,
    openGraph: image ? { images: [{ url: image.src, alt: image.alt }] } : undefined,
  };
}

const care =
  "Store each piece on its own in a soft pouch so it doesn't scratch. Put jewellery on after perfume, lotion and hairspray, and take it off before swimming, bathing or exercise. Wipe gently with a soft dry cloth.";

export default function ProductPage({ params }: PageProps<"/product/[slug]">) {
  // URL data is read inside Suspense so every product link shares one instant shell.
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: { params: PageProps<"/product/[slug]">["params"] }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = siteConfig.categories.find((c) => c.slug === product.category);
  const related = getRelatedProducts(product, 4);
  const [main, ...rest] = product.images;

  return (
    <>
      <div className="container-site pb-20 pt-8 lg:pb-28 lg:pt-12">
        <Breadcrumbs
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/shop" },
            { label: category?.label ?? "Jewellery", href: `/shop/${product.category}` },
            { label: product.name },
          ]}
        />

        <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16 xl:gap-24">
          {/* Gallery: stays in view while the details scroll (desktop) */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <InView className="space-y-4">
            <div className="relative aspect-square overflow-hidden rounded-tile bg-cream">
              {main ? (
                <Image
                  src={main.src}
                  alt={main.alt}
                  fill
                  quality={90}
                  loading="eager"
                  sizes="(min-width: 1024px) 52vw, 100vw"
                  className={`object-cover ${product.inStock ? "" : "opacity-80"}`}
                />
              ) : (
                <Placeholder category={product.category} label={`${product.name}, photo coming soon`} />
              )}
              <div className="absolute left-4 top-4">
                {!product.inStock ? <Badge tone="muted">Sold out</Badge> : product.isNew ? <Badge>New</Badge> : null}
              </div>
            </div>
            {rest.length > 0 ? (
              <div className="grid grid-cols-2 gap-4">
                {rest.map((img) => (
                  <div key={img.src} className="relative aspect-square overflow-hidden rounded-tile bg-cream">
                    <Image src={img.src} alt={img.alt} fill quality={90} sizes="26vw" className="object-cover" />
                  </div>
                ))}
              </div>
            ) : null}
            </InView>
          </div>

          {/* Details: scroll normally beside the pinned photo */}
          <InView delay={0.15}>
            <h1 className="font-serif text-[40px] font-normal leading-[1.05] lg:text-[54px]">{product.name}</h1>
            <p className="mt-4 text-xl">{formatPrice(product.price)}</p>
            <p className="mt-1 text-sm text-stone">{product.material}</p>

            <p className="mt-8 max-w-md border-t border-line pt-8 text-base leading-relaxed text-ink/85">
              {product.description}
            </p>

            <div className="mt-8">
              <ProductPurchase product={product} />
            </div>

            <div className="mt-10 border-t border-line">
              <Detail title="Details" open>
                <dl className="grid grid-cols-[110px_1fr] gap-y-2">
                  <dt className="text-stone">Material</dt>
                  <dd>{product.material}</dd>
                  <dt className="text-stone">Category</dt>
                  <dd>{category?.label}</dd>
                  {product.sizes?.length ? (
                    <>
                      <dt className="text-stone">Sizes</dt>
                      <dd>
                        {product.sizes[0]} to {product.sizes[product.sizes.length - 1]}
                      </dd>
                    </>
                  ) : null}
                </dl>
              </Detail>
              <Detail title="Care">{care}</Detail>
              <Detail title="Delivery and returns">
                Delivery options, timings and costs are shown at checkout. Our full returns policy will be
                published here.
              </Detail>
            </div>
          </InView>
        </div>
      </div>

      {related.length > 0 ? (
        <section aria-labelledby="related-title" className="container-site pb-24 lg:pb-32">
          <SectionIntro
            id="related-title"
            title="You may also like"
            link={{ href: `/shop/${product.category}`, label: `More ${category?.label.toLowerCase() ?? "pieces"}` }}
          />
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:gap-y-12 lg:mt-14 lg:grid-cols-4 lg:gap-x-8">
            {related.map((p, i) => (
              <InView as="li" key={p.id} delay={i * 0.08}>
                <ProductCard product={p} />
              </InView>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}

function Detail({ title, open, children }: { title: string; open?: boolean; children: React.ReactNode }) {
  return (
    <details open={open} className="group border-b border-line">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between text-[15px] [&::-webkit-details-marker]:hidden">
        {title}
        <Plus
          size={16}
          strokeWidth={1.4}
          aria-hidden
          className="transition-transform duration-500 ease-quiet group-open:rotate-45"
        />
      </summary>
      <div className="pb-6 text-[15px] leading-relaxed text-stone">{children}</div>
    </details>
  );
}

function ProductSkeleton() {
  return (
    <div className="container-site pb-20 pt-8 lg:pb-28 lg:pt-12" aria-busy="true" aria-label="Loading product">
      <div className="h-5 w-64 animate-pulse rounded bg-cream" />
      <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16 xl:gap-24">
        <div className="aspect-square animate-pulse rounded-tile bg-cream" />
        <div className="space-y-4">
          <div className="h-12 w-3/4 animate-pulse rounded bg-cream" />
          <div className="h-6 w-1/4 animate-pulse rounded bg-cream" />
          <div className="mt-10 h-24 animate-pulse rounded bg-cream" />
          <div className="h-14 animate-pulse rounded bg-cream" />
        </div>
      </div>
    </div>
  );
}
