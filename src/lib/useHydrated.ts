"use client";

import { useSyncExternalStore } from "react";

type PersistedStore = {
  persist: {
    hasHydrated: () => boolean;
    onFinishHydration: (fn: () => void) => () => void;
  };
};

/**
 * True once a persisted Zustand store has loaded from localStorage. Lets pages
 * show a loading state instead of flashing "your bag is empty" on first paint.
 */
export function useHydrated(store: PersistedStore): boolean {
  return useSyncExternalStore(
    (cb) => store.persist.onFinishHydration(cb),
    () => store.persist.hasHydrated(),
    () => false,
  );
}
