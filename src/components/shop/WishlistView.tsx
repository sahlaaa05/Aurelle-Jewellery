"use client";

import { getProductById } from "@/lib/products";
import { useHydrated } from "@/lib/useHydrated";
import { useWishlist } from "@/store/wishlist";
import { ArrowLink } from "@/components/ui/ArrowLink";
import type { Product } from "@/data/types";
import { ProductCard } from "./ProductCard";
import { InView } from "@/components/ui/InView";

/** Saved pieces as product cards, with empty and loading states. */
export function WishlistView() {
  const hydrated = useHydrated(useWishlist);
  const ids = useWishlist((s) => s.ids);

  if (!hydrated) {
    return (
      <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-y-12 lg:grid-cols-4 lg:gap-x-8" aria-busy="true" aria-label="Loading your wishlist">
        {[0, 1, 2, 3].map((i) => (
          <li key={i}>
            <div className="aspect-square animate-pulse rounded-tile bg-cream" />
            <div className="mx-auto mt-4 h-5 w-2/3 animate-pulse rounded bg-cream" />
          </li>
        ))}
      </ul>
    );
  }

  const products = ids.map(getProductById).filter((p): p is Product => Boolean(p));

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center py-24 text-center lg:py-32">
        <p className="font-serif text-[36px] leading-tight lg:text-[44px]">Nothing saved yet</p>
        <p className="mt-4 max-w-sm text-stone">Tap the heart on any piece to keep it here for later.</p>
        <ArrowLink href="/shop" className="mt-10">
          Explore the shop
        </ArrowLink>
      </div>
    );
  }

  return (
    <>
      <p className="mb-8 text-sm text-stone" aria-live="polite">
        {products.length} saved {products.length === 1 ? "piece" : "pieces"}
      </p>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-y-12 lg:grid-cols-4 lg:gap-x-8">
        {products.map((p, i) => (
          <InView as="li" key={p.id} delay={(i % 4) * 0.08}>
            <ProductCard product={p} eager={i < 4} />
          </InView>
        ))}
      </ul>
    </>
  );
}
