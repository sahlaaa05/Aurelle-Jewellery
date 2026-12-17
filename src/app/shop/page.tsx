import type { Metadata } from "next";
import { Suspense } from "react";
import { getProducts } from "@/lib/products";
import { PageHeader } from "@/components/shop/PageHeader";
import { ShopBrowser, ShopBrowserFallback } from "@/components/shop/ShopBrowser";

export const metadata: Metadata = {
  title: "Shop all jewellery",
  description: "Rings, earrings, bracelets and necklaces in simple shapes, made for every day.",
};

export default function ShopPage() {
  const products = getProducts();
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Shop" }]}
        title="Shop all"
        intro="Every piece in one place. Filter by category, finish or price."
      />
      {/* The listing reads filters from the URL, so it renders inside Suspense. */}
      <Suspense fallback={<ShopBrowserFallback />}>
        <ShopBrowser products={products} />
      </Suspense>
    </>
  );
}
