"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Search, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { formatPrice } from "@/lib/format";
import { searchProducts } from "@/lib/products";
import { useUI } from "@/store/ui";

const EASE = [0.22, 1, 0.36, 1] as const;
const SUGGESTIONS = ["Rings", "Hoops", "Pearl", "Gold chain"];
const MAX_RESULTS = 5;

/**
 * Compact search panel: one rounded field, a few suggestions, and a short
 * list of matches. Enter (or "See all") shows every match on the shop page.
 */
export function SearchOverlay() {
  const open = useUI((s) => s.searchOpen);
  const close = useUI((s) => s.closeSearch);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const t = setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previous?.focus();
    };
  }, [open, close]);

  if (typeof document === "undefined") return null;

  const q = query.trim();
  const all = q ? searchProducts(q) : [];
  const results = all.slice(0, MAX_RESULTS);
  const categoryLabel = (slug: string) => siteConfig.categories.find((c) => c.slug === slug)?.label ?? slug;

  const finish = () => {
    close();
    setQuery("");
  };
  const submit = () => {
    if (!q) return;
    finish();
    router.push(`/shop?q=${encodeURIComponent(q)}`);
  };

  return createPortal(
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-50">
          <motion.div
            className="absolute inset-0 bg-ink/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={finish}
            aria-hidden
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search"
            className="absolute inset-x-0 top-0 bg-ivory"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <div className="mx-auto max-w-2xl px-5 pb-8 pt-6 lg:pb-10 lg:pt-8">
              {/* Field row */}
              <div className="flex items-center gap-3">
                <form
                  role="search"
                  onSubmit={(e) => {
                    e.preventDefault();
                    submit();
                  }}
                  className="flex h-13 flex-1 items-center gap-3 rounded-full border border-line bg-white px-5 transition-colors duration-300 focus-within:border-ink/40"
                >
                  <Search size={18} strokeWidth={1.5} aria-hidden className="shrink-0 text-stone" />
                  <label htmlFor="site-search" className="sr-only">
                    Search jewellery
                  </label>
                  <input
                    ref={inputRef}
                    id="site-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search jewellery"
                    autoComplete="off"
                    enterKeyHint="search"
                    className="h-full min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-stone/70 focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
                  />
                  {query ? (
                    <button
                      type="button"
                      onClick={() => {
                        setQuery("");
                        inputRef.current?.focus();
                      }}
                      aria-label="Clear search"
                      className="-mr-2 inline-flex h-8 w-8 items-center justify-center rounded-full text-stone transition-colors hover:bg-cream hover:text-ink"
                    >
                      <X size={15} strokeWidth={1.5} aria-hidden />
                    </button>
                  ) : null}
                </form>
                <button
                  type="button"
                  onClick={finish}
                  className="shrink-0 px-1 text-[15px] text-stone transition-colors duration-300 hover:text-ink"
                >
                  Close
                </button>
              </div>

              {/* Below the field */}
              {!q ? (
                <div className="mt-5 flex flex-wrap items-center gap-2 px-1">
                  <span className="mr-1 text-sm text-stone">Try</span>
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setQuery(s);
                        inputRef.current?.focus();
                      }}
                      className="min-h-9 rounded-full border border-line px-3.5 text-sm transition-colors duration-300 hover:border-ink"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              ) : results.length === 0 ? (
                <p className="mt-8 px-1 text-[15px] text-stone">
                  No pieces match &ldquo;{q}&rdquo;. Try &ldquo;ring&rdquo; or &ldquo;gold&rdquo;.
                </p>
              ) : (
                <div className="mt-5">
                  <ul className="divide-y divide-line">
                    {results.map((p) => {
                      const image = p.images[0];
                      return (
                        <li key={p.id}>
                          <Link
                            href={`/product/${p.slug}`}
                            onClick={finish}
                            className="group flex items-center gap-4 rounded-tile px-1 py-3 transition-colors duration-300 hover:bg-cream/70"
                          >
                            <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-tile bg-cream">
                              {image ? <Image src={image.src} alt="" fill sizes="56px" className="object-cover" /> : null}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate font-serif text-lg leading-snug group-hover:text-bronze">
                                {p.name}
                              </span>
                              <span className="block text-[13px] text-stone">{categoryLabel(p.category)}</span>
                            </span>
                            <span className="shrink-0 text-[15px] tabular-nums">{formatPrice(p.price)}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                  <button
                    type="button"
                    onClick={submit}
                    className="group mt-4 inline-flex items-center gap-2 px-1 text-[15px] transition-colors duration-300 hover:text-bronze"
                  >
                    {all.length > results.length ? `See all ${all.length} results` : "View in shop"}
                    <ArrowRight size={15} strokeWidth={1.5} aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
