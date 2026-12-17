import Link from "next/link";
import type { Product } from "@/data/types";
import { formatPrice } from "@/lib/format";
import { Badge } from "@/components/ui/Badge";
import { ProductImage } from "./ProductImage";
import { WishlistButton } from "./WishlistButton";
import { AddToBagButton } from "./AddToBagButton";

/**
 * Product tile used everywhere (home, shop, wishlist, related). Square cream
 * tile, badge top left, heart top right, quick add sliding up on hover,
 * centred name, material and price.
 */
export function ProductCard({
  product,
  sizes = "(min-width: 1024px) 22vw, 45vw",
  eager = false,
}: {
  product: Product;
  sizes?: string;
  /** Load the photo immediately (first visible row). */
  eager?: boolean;
}) {
  const href = `/product/${product.slug}`;
  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-square overflow-hidden rounded-tile bg-cream">
        <Link href={href} tabIndex={-1} aria-hidden className="absolute inset-0">
          <ProductImage
            product={product}
            sizes={sizes}
            eager={eager}
            className={`transition-transform duration-700 ease-quiet group-hover:scale-[1.04] ${
              product.inStock ? "" : "opacity-70"
            }`}
          />
        </Link>
        <div className="pointer-events-none absolute left-3 top-3 flex gap-1.5">
          {!product.inStock ? <Badge tone="muted">Sold out</Badge> : product.isNew ? <Badge>New</Badge> : null}
        </div>
        <div className="absolute right-3 top-3">
          <WishlistButton productId={product.id} productName={product.name} />
        </div>
        {/* Quick add: slides up on hover or keyboard focus (pointer devices with hover) */}
        <div className="absolute inset-x-3 bottom-3 hidden translate-y-[calc(100%+12px)] opacity-0 transition-[translate,opacity] duration-500 ease-quiet group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:hover)]:block">
          <AddToBagButton product={product} />
        </div>
      </div>
      <div className="mt-3 text-center sm:mt-4">
        <h3 className="truncate font-serif text-[17px] leading-snug sm:text-xl" title={product.name}>
          <Link href={href} className="transition-colors duration-500 hover:text-bronze">
            {product.name}
          </Link>
        </h3>
        <p className="mt-0.5 truncate text-[13px] text-stone sm:mt-1 sm:text-sm">{product.material}</p>
        <p className="mt-1 text-[15px] sm:mt-1.5 sm:text-base">{formatPrice(product.price)}</p>
      </div>
    </article>
  );
}
