"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState, type ReactNode } from "react";
import { ArrowUpDown, Check, ChevronDown, SlidersHorizontal, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { Category, Product } from "@/data/types";
import {
  FINISHES,
  PRICE_BANDS,
  SORTS,
  finishOf,
  isCategory,
  searchProducts,
  type Finish,
  type PriceBandId,
  type SortId,
} from "@/lib/products";
import { ProductCard } from "./ProductCard";
import { InView } from "@/components/ui/InView";
import { BottomSheet } from "@/components/ui/BottomSheet";

/**
 * Product listing with filters (category, finish, price, new, in stock) and
 * sorting. Filter state lives in the URL so results can be shared and the back
 * button works. Used by /shop and /shop/[category].
 */
export function ShopBrowser({ products, fixedCategory }: { products: Product[]; fixedCategory?: Category }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [sheet, setSheet] = useState<"filter" | "sort" | null>(null);

  const catParam = params.get("category") ?? "";
  const category: Category | "" = fixedCategory ?? (isCategory(catParam) ? catParam : "");
  const finish = (FINISHES.find((f) => f.id === params.get("finish"))?.id ?? "") as Finish | "";
  const price = (PRICE_BANDS.find((b) => b.id === params.get("price"))?.id ?? "") as PriceBandId | "";
  const sort = (SORTS.find((s) => s.id === params.get("sort"))?.id ?? "featured") as SortId;
  const onlyNew = params.get("filter") === "new";
  const inStock = params.get("stock") === "1";
  const query = (params.get("q") ?? "").trim();
  const matchIds = query ? new Set(searchProducts(query).map((p) => p.id)) : null;

  const setParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };
  const clearAll = () => router.replace(pathname, { scroll: false });

  const band = PRICE_BANDS.find((b) => b.id === price);
  let results = products.filter(
    (p) =>
      (!category || p.category === category) &&
      (!finish || finishOf(p) === finish) &&
      (!band || (p.price >= band.min && p.price < band.max)) &&
      (!onlyNew || p.isNew) &&
      (!inStock || p.inStock) &&
      (!matchIds || matchIds.has(p.id)),
  );
  results = [...results].sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    if (sort === "new") return Number(Boolean(b.isNew)) - Number(Boolean(a.isNew));
    return Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured));
  });

  const activeCount = [fixedCategory ? "" : category, finish, price, onlyNew, inStock, query].filter(Boolean).length;

  const filters = (mobile: boolean) => (
    <div className={mobile ? "space-y-7" : "space-y-9"}>
      {!fixedCategory && !mobile ? (
        <FilterGroup title="Category">
          <Option active={!category} onClick={() => setParam("category", null)}>
            All jewellery
          </Option>
          {siteConfig.categories.map((c) => (
            <Option key={c.slug} active={category === c.slug} onClick={() => setParam("category", c.slug)}>
              {c.label}
            </Option>
          ))}
        </FilterGroup>
      ) : null}
      <FilterGroup title="Finish">
        {FINISHES.map((f) => (
          <Option key={f.id} active={finish === f.id} onClick={() => setParam("finish", finish === f.id ? null : f.id)}>
            {f.label}
          </Option>
        ))}
      </FilterGroup>
      <FilterGroup title="Price">
        {PRICE_BANDS.map((b) => (
          <Option key={b.id} active={price === b.id} onClick={() => setParam("price", price === b.id ? null : b.id)}>
            {b.label}
          </Option>
        ))}
      </FilterGroup>
      <FilterGroup title="Show">
        <Option active={onlyNew} onClick={() => setParam("filter", onlyNew ? null : "new")}>
          New in
        </Option>
        <Option active={inStock} onClick={() => setParam("stock", inStock ? null : "1")}>
          In stock only
        </Option>
      </FilterGroup>
      {activeCount > 0 && !mobile ? (
        <button
          type="button"
          onClick={clearAll}
          className="border-b border-current pb-0.5 text-sm transition-colors duration-500 hover:text-bronze"
        >
          Clear all filters
        </button>
      ) : null}
    </div>
  );

  return (
    <div className="container-site pb-24 lg:grid lg:grid-cols-[220px_1fr] lg:gap-14 lg:pb-32">
      {/* Desktop filters */}
      <aside aria-label="Filters" className="hidden lg:block">
        <div className="sticky top-28">{filters(false)}</div>
      </aside>

      <div>
        {query ? (
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <p className="font-serif text-2xl">Results for &ldquo;{query}&rdquo;</p>
            <button
              type="button"
              onClick={() => setParam("q", null)}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-line px-3 text-sm transition-colors duration-500 hover:border-ink"
            >
              <X size={14} strokeWidth={1.4} aria-hidden /> Clear search
            </button>
          </div>
        ) : null}

        {/* Mobile: app-style toolbar, sticky under the header */}
        <div className="sticky top-[72px] z-20 -mx-5 bg-ivory/95 px-5 pb-3 pt-1 backdrop-blur sm:-mx-8 sm:px-8 lg:hidden">
          <ul className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:-mx-8 sm:px-8" aria-label="Categories">
            <li className="shrink-0">
              <Chip href="/shop" active={!category}>All</Chip>
            </li>
            {siteConfig.categories.map((c) => (
              <li key={c.slug} className="shrink-0">
                <Chip href={fixedCategory ? `/shop/${c.slug}` : `/shop?category=${c.slug}`} active={category === c.slug}>
                  {c.label}
                </Chip>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center justify-between gap-3">
            <p className="text-[13px] text-stone" aria-live="polite">
              {results.length} {results.length === 1 ? "piece" : "pieces"}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setSheet("filter")}
                aria-haspopup="dialog"
                className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[14px] transition-colors ${
                  activeCount - (category && !fixedCategory ? 1 : 0) > 0 ? "border-ink bg-ink text-white" : "border-line bg-white"
                }`}
              >
                <SlidersHorizontal size={15} strokeWidth={1.5} aria-hidden />
                Filter
                {activeCount - (category && !fixedCategory ? 1 : 0) > 0 ? (
                  <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[11px] text-ink">
                    {activeCount - (category && !fixedCategory ? 1 : 0)}
                  </span>
                ) : null}
              </button>
              <button
                type="button"
                onClick={() => setSheet("sort")}
                aria-haspopup="dialog"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-white px-4 text-[14px]"
              >
                <ArrowUpDown size={15} strokeWidth={1.5} aria-hidden />
                Sort
              </button>
            </div>
          </div>
        </div>

        {/* Desktop toolbar */}
        <div className="hidden items-center justify-between gap-4 border-y border-line py-4 lg:flex">
          <p className="text-sm text-stone" aria-live="polite">
            {results.length} {results.length === 1 ? "piece" : "pieces"}
          </p>
          <label className="relative inline-flex items-center gap-2 text-[15px]">
            <span className="text-stone">Sort</span>
            <select
              value={sort}
              onChange={(e) => setParam("sort", e.target.value === "featured" ? null : e.target.value)}
              className="min-h-11 cursor-pointer appearance-none bg-transparent pr-7 text-ink focus-visible:outline-offset-2"
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
            <ChevronDown size={16} strokeWidth={1.4} aria-hidden className="pointer-events-none absolute right-0" />
          </label>
        </div>

        <BottomSheet
          open={sheet === "filter"}
          onClose={() => setSheet(null)}
          title="Filter"
          footer={
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  const next = new URLSearchParams();
                  if (category && !fixedCategory) next.set("category", category);
                  const qs = next.toString();
                  router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
                }}
                className="h-12 flex-1 rounded-full border border-line text-[15px]"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setSheet(null)}
                className="h-12 flex-[2] rounded-full bg-ink text-[15px] text-white transition-colors hover:bg-espresso"
              >
                Show {results.length} {results.length === 1 ? "piece" : "pieces"}
              </button>
            </div>
          }
        >
          {filters(true)}
        </BottomSheet>

        <BottomSheet open={sheet === "sort"} onClose={() => setSheet(null)} title="Sort by">
          <ul className="divide-y divide-line" role="radiogroup" aria-label="Sort by">
            {SORTS.map((o) => (
              <li key={o.id}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={sort === o.id}
                  onClick={() => {
                    setParam("sort", o.id === "featured" ? null : o.id);
                    setSheet(null);
                  }}
                  className="flex min-h-14 w-full items-center justify-between text-[16px]"
                >
                  {o.label}
                  {sort === o.id ? <Check size={18} strokeWidth={1.6} aria-hidden className="text-bronze" /> : null}
                </button>
              </li>
            ))}
          </ul>
        </BottomSheet>

        {results.length > 0 ? (
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-y-12 lg:mt-10 lg:grid-cols-3 lg:gap-x-8">
            {results.map((p, i) => (
              <InView as="li" key={p.id} delay={(i % 3) * 0.08}>
                <ProductCard product={p} sizes="(min-width: 1024px) 26vw, 45vw" eager={i < 3} />
              </InView>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-center py-24 text-center">
            <p className="font-serif text-3xl">No pieces match these filters</p>
            <p className="mt-3 text-stone">Try removing a filter to see more.</p>
            <button
              type="button"
              onClick={clearAll}
              className="label-caps mt-8 inline-flex min-h-12 items-center rounded-button border border-ink/30 px-7 font-medium transition-colors duration-500 hover:bg-espresso hover:text-white"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Chip({ href, active, children }: { href: string; active: boolean; children: ReactNode }) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? "page" : undefined}
      className={`inline-flex h-9 items-center rounded-full border px-4 text-[14px] transition-colors duration-300 ${
        active ? "border-ink bg-ink text-white" : "border-line bg-white text-ink/80"
      }`}
    >
      {children}
    </Link>
  );
}

function FilterGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset>
      <legend className="label-caps text-stone">{title}</legend>
      <div className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:gap-1">{children}</div>
    </fieldset>
  );
}

function Option({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`group inline-flex min-h-10 items-center gap-3 rounded-full border px-4 text-[15px] transition-colors duration-500 lg:rounded-none lg:border-0 lg:px-0 ${
        active ? "border-ink bg-ink text-white lg:bg-transparent lg:text-ink" : "border-line text-ink/80 hover:text-ink"
      }`}
    >
      <span
        aria-hidden
        className={`hidden h-3.5 w-3.5 items-center justify-center rounded-full border transition-colors duration-500 lg:inline-flex ${
          active ? "border-ink" : "border-ink/30 group-hover:border-ink"
        }`}
      >
        <span className={`h-1.5 w-1.5 rounded-full bg-ink transition-opacity duration-300 ${active ? "opacity-100" : "opacity-0"}`} />
      </span>
      {children}
    </button>
  );
}

/** Placeholder grid shown while the listing reads the URL on the client. */
export function ShopBrowserFallback() {
  return (
    <div className="container-site pb-24 lg:grid lg:grid-cols-[220px_1fr] lg:gap-14" aria-hidden>
      <div className="hidden lg:block" />
      <div>
        <div className="h-[60px] border-y border-line" />
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-y-12 lg:grid-cols-3 lg:gap-x-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <li key={i}>
              <div className="aspect-square animate-pulse rounded-tile bg-cream" />
              <div className="mx-auto mt-4 h-5 w-2/3 animate-pulse rounded bg-cream" />
              <div className="mx-auto mt-2 h-4 w-1/3 animate-pulse rounded bg-cream" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
