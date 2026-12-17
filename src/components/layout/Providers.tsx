"use client";

import { MotionConfig } from "motion/react";
import { useEffect, type ReactNode } from "react";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";

export function Providers({ children }: { children: ReactNode }) {
  // Stores skip hydration on the server render; load localStorage after mount
  // so server and client HTML match.
  useEffect(() => {
    void useCart.persist.rehydrate();
    void useWishlist.persist.rehydrate();
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
