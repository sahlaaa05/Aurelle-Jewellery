"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Minus, Plus, X } from "lucide-react";
import { formatPrice } from "@/lib/format";
import { getProductById } from "@/lib/products";
import { useCart } from "@/store/cart";
import { useUI } from "@/store/ui";
import { Placeholder } from "@/components/ui/Placeholder";

const EASE = [0.22, 1, 0.36, 1] as const;
const MAX_QTY = 10;

/**
 * Slim bag panel that slides in from the right (opened from the header bag
 * icon and after adding a piece). The full /cart page stays for "View bag".
 */
export function CartDrawer() {
  const open = useUI((s) => s.cartOpen);
  const close = useUI((s) => s.closeCart);
  const items = useCart((s) => s.items);
  const setQuantity = useCart((s) => s.setQuantity);
  const remove = useCart((s) => s.remove);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previous?.focus();
    };
  }, [open, close]);

  if (typeof document === "undefined") return null;

  const lines = items
    .map((item) => ({ item, product: getProductById(item.productId) }))
    .filter((l): l is { item: typeof l.item; product: NonNullable<typeof l.product> } => Boolean(l.product));
  const count = lines.reduce((n, l) => n + l.item.quantity, 0);
  const subtotal = lines.reduce((n, l) => n + l.product.price * l.item.quantity, 0);

  return createPortal(
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-50">
          <motion.div
            className="absolute inset-0 bg-ink/35"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={close}
            aria-hidden
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="bag-title"
            className="absolute inset-y-0 right-0 flex w-full max-w-[420px] flex-col bg-ivory shadow-[-24px_0_60px_-30px_rgba(30,27,24,0.35)]"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <h2 id="bag-title" className="font-serif text-[28px] leading-none">
                Your bag{count ? <span className="ml-2 font-sans text-sm text-stone">({count})</span> : null}
              </h2>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close bag"
                className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-500 hover:bg-cream"
              >
                <X size={20} strokeWidth={1.4} aria-hidden />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <p className="font-serif text-[30px] leading-tight">Your bag is empty</p>
                <p className="mt-3 text-stone">Pieces you add will appear here.</p>
                <Link
                  href="/shop"
                  onClick={close}
                  className="group mt-8 inline-flex min-h-12 items-center gap-4 rounded-full border border-ink/20 py-1.5 pl-6 pr-1.5 text-[15px] transition-colors duration-500 hover:border-ink hover:bg-espresso hover:text-white"
                >
                  Explore the shop
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-white transition-colors duration-500 group-hover:bg-white group-hover:text-ink" aria-hidden>
                    <ArrowUpRight size={16} strokeWidth={1.5} className="transition-transform duration-500 group-hover:rotate-45" />
                  </span>
                </Link>
              </div>
            ) : (
              <>
                {/* Lines */}
                <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
                  {lines.map(({ item, product }) => {
                    const image = product.images[0];
                    return (
                      <li key={`${item.productId}-${item.size ?? ""}`} className="flex gap-4 py-5">
                        <Link
                          href={`/product/${product.slug}`}
                          onClick={close}
                          tabIndex={-1}
                          aria-hidden
                          className="relative aspect-square w-20 shrink-0 overflow-hidden rounded-tile bg-cream"
                        >
                          {image ? (
                            <Image src={image.src} alt="" fill sizes="80px" className="object-cover" />
                          ) : (
                            <Placeholder category={product.category} />
                          )}
                        </Link>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-3">
                            <Link
                              href={`/product/${product.slug}`}
                              onClick={close}
                              className="font-serif text-lg leading-snug transition-colors duration-500 hover:text-bronze"
                            >
                              {product.name}
                            </Link>
                            <p className="shrink-0 text-[15px] tabular-nums">
                              {formatPrice(product.price * item.quantity)}
                            </p>
                          </div>
                          <p className="mt-0.5 truncate text-[13px] text-stone">
                            {item.size ? `Size ${item.size}` : product.material}
                          </p>
                          {!product.inStock ? <p className="mt-1 text-[13px] text-bronze">Sold out</p> : null}
                          <div className="mt-auto flex items-center justify-between pt-3">
                            <div
                              className="inline-flex h-9 items-center rounded-button border border-line"
                              role="group"
                              aria-label={`Quantity of ${product.name}`}
                            >
                              <button
                                type="button"
                                aria-label="Decrease quantity"
                                onClick={() => setQuantity(item.productId, item.size, item.quantity - 1)}
                                className="inline-flex h-full w-9 items-center justify-center"
                              >
                                <Minus size={13} strokeWidth={1.4} aria-hidden />
                              </button>
                              <span className="w-7 text-center text-sm tabular-nums">{item.quantity}</span>
                              <button
                                type="button"
                                aria-label="Increase quantity"
                                disabled={item.quantity >= MAX_QTY}
                                onClick={() => setQuantity(item.productId, item.size, item.quantity + 1)}
                                className="inline-flex h-full w-9 items-center justify-center disabled:opacity-30"
                              >
                                <Plus size={13} strokeWidth={1.4} aria-hidden />
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() => remove(item.productId, item.size)}
                              className="text-[13px] text-stone underline underline-offset-4 transition-colors duration-500 hover:text-ink"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                {/* Footer */}
                <div className="border-t border-line px-6 pb-6 pt-5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[15px]">Subtotal</span>
                    <span className="text-lg tabular-nums">{formatPrice(subtotal)}</span>
                  </div>
                  <p className="mt-1 text-[13px] text-stone">Delivery is calculated at checkout.</p>
                  <div className="mt-5 grid gap-2.5">
                    <Link
                      href="/checkout"
                      onClick={close}
                      className="label-caps inline-flex min-h-13 w-full items-center justify-center rounded-button bg-ink font-medium text-white transition-colors duration-500 hover:bg-espresso"
                    >
                      Checkout
                    </Link>
                    <Link
                      href="/cart"
                      onClick={close}
                      className="label-caps inline-flex min-h-13 w-full items-center justify-center rounded-button border border-ink/25 font-medium transition-colors duration-500 hover:border-ink hover:bg-espresso hover:text-white"
                    >
                      View bag
                    </Link>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
