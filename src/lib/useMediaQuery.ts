"use client";

import { useSyncExternalStore } from "react";

/** True when the media query matches. Server render assumes the wide layout. */
export function useMediaQuery(query: string, serverValue = true): boolean {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

/** Desktop layout (Tailwind `lg`, 1024px and up). */
export const useIsDesktop = () => useMediaQuery("(min-width: 1024px)");
