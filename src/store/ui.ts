"use client";

import { create } from "zustand";

/** Shared UI state that several components open or close (not persisted). */
type UIState = {
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  searchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
};

export const useUI = create<UIState>()((set) => ({
  cartOpen: false,
  openCart: () => set({ cartOpen: true, searchOpen: false }),
  closeCart: () => set({ cartOpen: false }),
  searchOpen: false,
  openSearch: () => set({ searchOpen: true, cartOpen: false }),
  closeSearch: () => set({ searchOpen: false }),
}));
