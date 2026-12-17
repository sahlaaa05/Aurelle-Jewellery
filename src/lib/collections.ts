import { collections, type Collection } from "@/data/collections";
import type { Product } from "@/data/types";
import { getProductById } from "./products";

/** The only way components read collections, so a CMS or database can replace it later. */
export function getCollections(): Collection[] {
  return collections;
}

export function getCollection(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug);
}

export function getCollectionProducts(collection: Collection): Product[] {
  return collection.productIds.map(getProductById).filter((p): p is Product => Boolean(p));
}

export type { Collection };
