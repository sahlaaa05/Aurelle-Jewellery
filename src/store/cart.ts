"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = {
  productId: string;
  size?: string;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  add: (item: CartItem) => void;
  remove: (productId: string, size?: string) => void;
  setQuantity: (productId: string, size: string | undefined, quantity: number) => void;
  clear: () => void;
};

const same = (a: CartItem, productId: string, size?: string) =>
  a.productId === productId && a.size === size;

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (item) =>
        set((s) => {
          const existing = s.items.find((i) => same(i, item.productId, item.size));
          if (!existing) return { items: [...s.items, item] };
          return {
            items: s.items.map((i) =>
              same(i, item.productId, item.size)
                ? { ...i, quantity: i.quantity + item.quantity }
                : i,
            ),
          };
        }),
      remove: (productId, size) =>
        set((s) => ({ items: s.items.filter((i) => !same(i, productId, size)) })),
      setQuantity: (productId, size, quantity) =>
        set((s) => ({
          items:
            quantity <= 0
              ? s.items.filter((i) => !same(i, productId, size))
              : s.items.map((i) => (same(i, productId, size) ? { ...i, quantity } : i)),
        })),
      clear: () => set({ items: [] }),
    }),
    { name: "aurelle-cart", skipHydration: true },
  ),
);

export const selectCartCount = (s: CartState) =>
  s.items.reduce((n, i) => n + i.quantity, 0);
