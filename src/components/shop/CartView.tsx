"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { formatPrice } from "@/lib/format";
import { getProductById } from "@/lib/products";
import { useHydrated } from "@/lib/useHydrated";
import { useCart } from "@/store/cart";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Placeholder } from "@/components/ui/Placeholder";

const MAX_QTY = 10;

/** The bag: lines with quantity and remove, a summary, and the empty and loading states. */
export function CartView() {
  const hydrated = useHydrated(useCart);
  const items = useCart((s) => s.items);
  const setQuantity = useCart((s) => s.setQuantity);
  const remove = useCart((s) => s.remove);

  if (!hydrated) return <CartSkeleton />;

  const lines = items
    .map((item) => ({ item, product: getProductById(item.productId) }))
    .filter((l): l is { item: typeof l.item; product: NonNullable<typeof l.product> } => Boolean(l.product));

  if (lines.length === 0) {
    return (
      <div className="flex flex-col items-center py-24 text-center lg:py-32">
        <p className="font-serif text-[36px] leading-tight lg:text-[44px]">Your bag is empty</p>
        <p className="mt-4 max-w-sm text-stone">Pieces you add will appear here, ready when you are.</p>
        <ArrowLink href="/shop" className="mt-10">
          Explore the shop
        </ArrowLink>
      </div>
    );
  }

  const count = lines.reduce((n, l) => n + l.item.quantity, 0);
  const subtotal = lines.reduce((n, l) => n + l.product.price * l.item.quantity, 0);
  const hasUnavailable = lines.some((l) => !l.product.inStock);

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_380px] lg:gap-16">
      <ul className="divide-y divide-line border-y border-line">
        {lines.map(({ item, product }) => {
          const image = product.images[0];
          const key = `${item.productId}-${item.size ?? ""}`;
          return (
            <li key={key} className="flex gap-5 py-7 sm:gap-7">
              <Link
                href={`/product/${product.slug}`}
                className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-tile bg-cream sm:w-32"
                tabIndex={-1}
                aria-hidden
              >
                {image ? (
                  <Image src={image.src} alt="" fill sizes="128px" className="object-cover" />
                ) : (
                  <Placeholder category={product.category} />
                )}
              </Link>
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Link
                      href={`/product/${product.slug}`}
                      className="font-serif text-xl leading-snug transition-colors duration-500 hover:text-bronze lg:text-2xl"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-1 text-sm text-stone">
                      {product.material}
                      {item.size ? ` · Size ${item.size}` : ""}
                    </p>
                    {!product.inStock ? (
                      <p className="mt-2 text-sm text-bronze">Sold out. Remove it to continue.</p>
                    ) : null}
                  </div>
                  <p className="text-base tabular-nums">{formatPrice(product.price * item.quantity)}</p>
                </div>
                <div className="mt-auto flex items-center justify-between pt-5">
                  <div className="inline-flex h-10 items-center rounded-button border border-line" role="group" aria-label={`Quantity of ${product.name}`}>
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setQuantity(item.productId, item.size, item.quantity - 1)}
                      className="inline-flex h-full w-10 items-center justify-center"
                    >
                      <Minus size={14} strokeWidth={1.4} aria-hidden />
                    </button>
                    <span className="w-8 text-center text-[15px] tabular-nums" aria-live="polite">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      disabled={item.quantity >= MAX_QTY}
                      onClick={() => setQuantity(item.productId, item.size, item.quantity + 1)}
                      className="inline-flex h-full w-10 items-center justify-center disabled:opacity-30"
                    >
                      <Plus size={14} strokeWidth={1.4} aria-hidden />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(item.productId, item.size)}
                    className="border-b border-current pb-0.5 text-sm text-stone transition-colors duration-500 hover:text-ink"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <aside aria-label="Order summary" className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-tile bg-cream p-7 lg:p-9">
          <h2 className="font-serif text-[28px] leading-none">Summary</h2>
          <dl className="mt-8 space-y-4 text-[15px]">
            <div className="flex justify-between">
              <dt className="text-stone">
                Subtotal ({count} {count === 1 ? "item" : "items"})
              </dt>
              <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-stone">Delivery</dt>
              <dd>Calculated at checkout</dd>
            </div>
            <div className="flex justify-between border-t border-ink/10 pt-4 text-lg">
              <dt>Total</dt>
              <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
            </div>
          </dl>
          {hasUnavailable ? (
            <>
              <button
                type="button"
                disabled
                aria-describedby="checkout-note"
                className="label-caps mt-8 inline-flex min-h-14 w-full cursor-not-allowed items-center justify-center rounded-button bg-ink/40 font-medium text-white"
              >
                Checkout
              </button>
              <p id="checkout-note" className="mt-3 text-center text-sm text-stone">
                Remove sold-out pieces to continue.
              </p>
            </>
          ) : (
            <Link
              href="/checkout"
              className="label-caps mt-8 inline-flex min-h-14 w-full items-center justify-center rounded-button bg-ink font-medium text-white transition-colors duration-500 hover:bg-espresso"
            >
              Checkout
            </Link>
          )}
        </div>
        <Link
          href="/shop"
          className="mt-6 inline-block border-b border-current pb-0.5 text-sm transition-colors duration-500 hover:text-bronze"
        >
          Continue shopping
        </Link>
      </aside>
    </div>
  );
}

function CartSkeleton() {
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_380px] lg:gap-16" aria-busy="true" aria-label="Loading your bag">
      <div className="space-y-6 border-y border-line py-7">
        {[0, 1].map((i) => (
          <div key={i} className="flex gap-7">
            <div className="aspect-square w-32 animate-pulse rounded-tile bg-cream" />
            <div className="flex-1 space-y-3 pt-2">
              <div className="h-6 w-1/2 animate-pulse rounded bg-cream" />
              <div className="h-4 w-1/3 animate-pulse rounded bg-cream" />
            </div>
          </div>
        ))}
      </div>
      <div className="h-72 animate-pulse rounded-tile bg-cream" />
    </div>
  );
}
