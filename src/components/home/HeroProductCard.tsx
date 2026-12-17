import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/types";
import { formatPrice } from "@/lib/format";

/** Product spotlight in the hero's bottom-right corner (Ref E). */
export function HeroProductCard({ product }: { product: Product }) {
  const image = product.images[0];
  return (
    <Link
      href={`/product/${product.slug}`}
      className="group flex w-[316px] overflow-hidden rounded-card bg-white text-ink"
    >
      <div className="relative w-[108px] shrink-0 overflow-hidden bg-cream">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="108px"
            className="object-cover transition-transform duration-700 ease-quiet group-hover:scale-[1.05]"
          />
        ) : null}
      </div>
      <div className="flex flex-1 flex-col px-4 py-3.5">
        <p className="text-[10px] uppercase tracking-[0.16em] text-stone">Spotlight</p>
        <p className="mt-1 font-serif text-lg leading-tight">{product.name}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm">{formatPrice(product.price)}</span>
          <span
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink text-white transition-colors duration-500 group-hover:bg-espresso"
            aria-hidden
          >
            <ArrowUpRight size={15} strokeWidth={1.5} />
          </span>
        </div>
      </div>
    </Link>
  );
}
