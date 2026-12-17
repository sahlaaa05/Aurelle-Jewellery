"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Heart, Minus, Plus } from "lucide-react";
import type { Product } from "@/data/types";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { useUI } from "@/store/ui";

const MAX_QTY = 10;

/** Size, quantity, add to bag and wishlist on the product page. */
export function ProductPurchase({ product }: { product: Product }) {
  const add = useCart((s) => s.add);
  const openCart = useUI((s) => s.openCart);
  const saved = useWishlist((s) => s.ids.includes(product.id));
  const toggleWish = useWishlist((s) => s.toggle);

  const needsSize = Boolean(product.sizes?.length);
  const [size, setSize] = useState<string | undefined>();
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [added, setAdded] = useState(false);

  const onAdd = () => {
    if (needsSize && !size) {
      setSizeError(true);
      return;
    }
    add({ productId: product.id, size, quantity: qty });
    setAdded(true);
    openCart();
  };

  return (
    <div className="space-y-7">
      {needsSize ? (
        <fieldset>
          <div className="flex items-baseline justify-between">
            <legend className="text-[15px]">
              Ring size{size ? <span className="text-stone">: {size}</span> : null}
            </legend>
          </div>
          <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Ring size">
            {product.sizes!.map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={size === s}
                onClick={() => {
                  setSize(s);
                  setSizeError(false);
                  setAdded(false);
                }}
                className={`h-12 min-w-12 rounded-button border px-3 text-[15px] transition-colors duration-300 ${
                  size === s ? "border-ink bg-ink text-white" : "border-line hover:border-ink"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          {sizeError ? (
            <p role="alert" className="mt-3 text-sm text-bronze">
              Please choose a size.
            </p>
          ) : null}
        </fieldset>
      ) : null}

      {product.inStock ? (
        <>
          <div>
            <p className="text-[15px]" id="qty-label">
              Quantity
            </p>
            <div
              className="mt-3 inline-flex h-12 items-center rounded-button border border-line"
              role="group"
              aria-labelledby="qty-label"
            >
              <button
                type="button"
                aria-label="Decrease quantity"
                disabled={qty <= 1}
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="inline-flex h-full w-12 items-center justify-center disabled:opacity-30"
              >
                <Minus size={16} strokeWidth={1.4} aria-hidden />
              </button>
              <span className="w-10 text-center tabular-nums" aria-live="polite">
                {qty}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                disabled={qty >= MAX_QTY}
                onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))}
                className="inline-flex h-full w-12 items-center justify-center disabled:opacity-30"
              >
                <Plus size={16} strokeWidth={1.4} aria-hidden />
              </button>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onAdd}
              className="label-caps inline-flex min-h-14 flex-1 items-center justify-center gap-2 rounded-button bg-ink px-8 font-medium text-white transition-colors duration-500 hover:bg-espresso"
            >
              {added ? (
                <>
                  <Check size={16} strokeWidth={1.6} aria-hidden /> Added to bag
                </>
              ) : (
                "Add to bag"
              )}
            </button>
            <WishToggle saved={saved} onClick={() => toggleWish(product.id)} name={product.name} />
          </div>
          {added ? (
            <p className="text-sm text-stone" role="status">
              Added to your bag.{" "}
              <Link href="/cart" className="text-ink underline underline-offset-4 hover:text-bronze">
                View bag
              </Link>
            </p>
          ) : null}
        </>
      ) : (
        <div className="flex gap-3">
          <button
            type="button"
            disabled
            className="label-caps inline-flex min-h-14 flex-1 cursor-not-allowed items-center justify-center rounded-button bg-cream px-8 font-medium text-stone"
          >
            Sold out
          </button>
          <WishToggle saved={saved} onClick={() => toggleWish(product.id)} name={product.name} />
        </div>
      )}
    </div>
  );
}

function WishToggle({ saved, onClick, name }: { saved: boolean; onClick: () => void; name: string }) {
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
      onClick={onClick}
      className="inline-flex min-h-14 w-14 items-center justify-center rounded-button border border-line transition-colors duration-500 hover:border-ink"
    >
      <Heart size={20} strokeWidth={1.4} aria-hidden className={saved ? "fill-bronze text-bronze" : ""} />
    </button>
  );
}
