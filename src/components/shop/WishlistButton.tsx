"use client";

import { Heart } from "lucide-react";
import { useWishlist } from "@/store/wishlist";

export function WishlistButton({ productId, productName }: { productId: string; productName: string }) {
  const saved = useWishlist((s) => s.ids.includes(productId));
  const toggle = useWishlist((s) => s.toggle);

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${productName} from wishlist` : `Save ${productName} to wishlist`}
      onClick={() => toggle(productId)}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink transition-colors duration-500 hover:text-bronze"
    >
      <Heart
        size={17}
        strokeWidth={1.4}
        className={saved ? "fill-bronze text-bronze" : ""}
        aria-hidden
      />
    </button>
  );
}
