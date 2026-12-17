import { products } from "@/data/products";
import type { Category, Product } from "@/data/types";

/** The only way components read product data, so a database can replace it later. */
export function getProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(category: Category): Product[] {
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(limit = 4): Product[] {
  return products.filter((p) => p.isFeatured).slice(0, limit);
}

export function getNewProducts(limit = 8): Product[] {
  return products.filter((p) => p.isNew).slice(0, limit);
}

/** Same category first, then anything else, never the product itself. */
export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const same = products.filter((p) => p.id !== product.id && p.category === product.category);
  const other = products.filter((p) => p.id !== product.id && p.category !== product.category);
  return [...same, ...other].slice(0, limit);
}

/** Simple text search over name, category, material and description. */
export function searchProducts(query: string, limit?: number): Product[] {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const hits = products.filter((p) => {
    const text = `${p.name} ${p.category} ${p.material} ${p.description}`.toLowerCase();
    return words.every((w) => text.includes(w) || (w.endsWith("s") && text.includes(w.slice(0, -1))));
  });
  // Name matches first.
  hits.sort((a, b) => Number(b.name.toLowerCase().includes(words[0])) - Number(a.name.toLowerCase().includes(words[0])));
  return limit ? hits.slice(0, limit) : hits;
}

export function getCategoryCounts(): Record<Category, number> {
  const counts = Object.fromEntries(CATEGORIES.map((c) => [c, 0])) as Record<Category, number>;
  for (const p of products) counts[p.category] += 1;
  return counts;
}

export const CATEGORIES: Category[] = ["rings", "earrings", "bracelets", "necklaces", "bridal", "watches"];

export function isCategory(value: string): value is Category {
  return (CATEGORIES as string[]).includes(value);
}

/* ---------- Filters (shared by the shop and category pages) ---------- */

export type Finish = "gold" | "rose-gold" | "silver";

export const FINISHES: { id: Finish; label: string }[] = [
  { id: "gold", label: "Gold" },
  { id: "rose-gold", label: "Rose gold" },
  { id: "silver", label: "Silver" },
];

/** Derived from the material text, so it stays correct when products change. */
export function finishOf(p: Product): Finish | null {
  if (/rose gold/i.test(p.material)) return "rose-gold";
  if (/gold/i.test(p.material)) return "gold";
  if (/silver|steel/i.test(p.material)) return "silver";
  return null; // e.g. a bamboo watch: no metal finish
}

/** Price bands in paise. */
export const PRICE_BANDS = [
  { id: "under-2500", label: "Under ₹2,500", min: 0, max: 250000 },
  { id: "2500-4000", label: "₹2,500 to ₹4,000", min: 250000, max: 400000 },
  { id: "over-4000", label: "Over ₹4,000", min: 400000, max: Infinity },
] as const;

export type PriceBandId = (typeof PRICE_BANDS)[number]["id"];

export const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "new", label: "Newest" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
] as const;

export type SortId = (typeof SORTS)[number]["id"];
