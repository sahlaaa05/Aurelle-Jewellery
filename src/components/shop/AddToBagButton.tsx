"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import type { Product } from "@/data/types";
import { useCart } from "@/store/cart";
import { useUI } from "@/store/ui";

/**
 * Quick add on product cards. Pieces that need a size link to the product
 * page instead; sold-out pieces show nothing.
 */
export function AddToBagButton({ product, className = "" }: { product: Product; className?: string }) {
  const add = useCart((s) => s.add);
  const openCart = useUI((s) => s.openCart);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1800);
    return () => clearTimeout(t);
  }, [added]);

  if (!product.inStock) return null;

  const base =
    "flex min-h-11 w-full items-center justify-center gap-2 rounded-button bg-white/95 px-4 text-[13px] font-medium uppercase tracking-[0.12em] text-ink backdrop-blur transition-colors duration-500 hover:bg-espresso hover:text-white";

  if (product.sizes?.length) {
    return (
      <Link href={`/product/${product.slug}`} className={`${base} ${className}`}>
        Choose a size
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        add({ productId: product.id, quantity: 1 });
        setAdded(true);
        openCart();
      }}
      className={`${base} ${className}`}
      aria-live="polite"
    >
      {added ? (
        <>
          <Check size={15} strokeWidth={1.6} aria-hidden /> Added to bag
        </>
      ) : (
        <>
          <ShoppingBag size={15} strokeWidth={1.5} aria-hidden /> Add to bag
        </>
      )}
    </button>
  );
}
