"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { Heart, Search, User, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { IconButton } from "@/components/ui/IconButton";
import { useUI } from "@/store/ui";

export function MenuDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const openSearch = useUI((s) => s.openSearch);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previous?.focus();
    };
  }, [open, onClose]);

  // Portal to <body> so the drawer is never trapped by a transformed or
  // blurred ancestor (the sticky header, the hero card).
  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-40">
          <motion.div
            className="absolute inset-0 bg-ink/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            id="menu-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col bg-ivory px-6 pb-8 pt-4"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex justify-end">
              <IconButton ref={closeRef} label="Close menu" onClick={onClose} className="-mr-2.5">
                <X size={22} strokeWidth={1.4} />
              </IconButton>
            </div>
            <nav aria-label="Mobile" className="mt-4">
              <ul className="space-y-1">
                {siteConfig.nav.main.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="block py-2.5 font-serif text-[28px] leading-tight"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto space-y-3 border-t border-line pt-6 text-base">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  openSearch();
                }}
                className="flex items-center gap-3 py-1"
              >
                <Search size={18} strokeWidth={1.4} aria-hidden />
                Search
              </button>
              {[
                { href: "/wishlist", label: "Wishlist", Icon: Heart },
                { href: "/account", label: "Account", Icon: User },
              ].map(({ href, label, Icon }) => (
                <Link key={label} href={href} onClick={onClose} className="flex items-center gap-3 py-1">
                  <Icon size={18} strokeWidth={1.4} aria-hidden />
                  {label}
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
