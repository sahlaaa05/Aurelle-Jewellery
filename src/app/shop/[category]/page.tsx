import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { siteConfig } from "@/config/site";
import type { Category } from "@/data/types";
import { CATEGORIES, getProductsByCategory, isCategory } from "@/lib/products";
import { PageHeader } from "@/components/shop/PageHeader";
import { ShopBrowser, ShopBrowserFallback } from "@/components/shop/ShopBrowser";

const intros: Record<Category, string> = {
  rings: "Bands, halos and stacking rings, in sizes 10 to 18.",
  earrings: "Studs, drops and pearls for every day.",
  bracelets: "Cuffs, bangles and fine chains.",
  necklaces: "Pendants and fine chains, made for layering.",
  bridal: "Engagement rings and wedding bands, in sizes 10 to 18.",
  watches: "Simple watches with leather straps and clean dials.",
};

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ category }));
}

function labelOf(category: Category) {
  return siteConfig.categories.find((c) => c.slug === category)?.label ?? category;
}

export async function generateMetadata({ params }: PageProps<"/shop/[category]">): Promise<Metadata> {
  const { category } = await params;
  if (!isCategory(category)) return {};
  return { title: labelOf(category), description: intros[category] };
}

export default function CategoryPage({ params }: PageProps<"/shop/[category]">) {
  // URL data is read inside Suspense so every category link shares one instant shell.
  return (
    <Suspense fallback={<ShopBrowserFallback />}>
      <CategoryContent params={params} />
    </Suspense>
  );
}

async function CategoryContent({ params }: { params: PageProps<"/shop/[category]">["params"] }) {
  const { category } = await params;
  if (!isCategory(category)) notFound();

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Shop", href: "/shop" }, { label: labelOf(category) }]}
        title={labelOf(category)}
        intro={intros[category]}
      />
      <Suspense fallback={<ShopBrowserFallback />}>
        <ShopBrowser products={getProductsByCategory(category)} fixedCategory={category} />
      </Suspense>
    </>
  );
}
