import Image from "next/image";
import type { Product } from "@/data/types";
import { Placeholder } from "@/components/ui/Placeholder";

/** First product photo, or a neutral placeholder until photos exist. Fills its parent. */
export function ProductImage({
  product,
  sizes,
  className = "",
  eager = false,
}: {
  product: Product;
  sizes: string;
  className?: string;
  /** Load immediately: use for cards in the first visible row. */
  eager?: boolean;
}) {
  const image = product.images[0];
  if (!image) {
    return (
      <div className={`absolute inset-0 ${className}`}>
        <Placeholder category={product.category} />
      </div>
    );
  }
  return (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes={sizes}
      loading={eager ? "eager" : undefined}
      className={`object-cover ${className}`}
    />
  );
}
