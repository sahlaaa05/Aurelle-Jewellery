"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { Heart, Search, ShoppingBag, User } from "lucide-react";
import { siteConfig } from "@/config/site";
import { selectCartCount, useCart } from "@/store/cart";
import { useUI } from "@/store/ui";
import { Logo } from "./Logo";
import { MenuDrawer } from "./MenuDrawer";

const ICON = { size: 20, strokeWidth: 1.4, "aria-hidden": true } as const;

/** Three uneven lines (Ref C / E). */
function MenuGlyph() {
  return (
    <svg width="22" height="14" viewBox="0 0 22 14" fill="none" aria-hidden>
      <path d="M1 1h20M1 7h13M1 13h17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function HeaderIcon({ href, label, children, className = "" }: { href: string; label: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className={`relative h-11 w-11 items-center justify-center rounded-full transition-colors duration-500 hover:bg-current/10 ${className}`}
    >
      {children}
    </Link>
  );
}

/**
 * The one header used on every page (Ref E). Same layout everywhere; on the
 * homepage it starts transparent with white text over the hero and turns solid
 * ivory once the hero has scrolled away.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const count = useCart(selectCartCount);
  const openCart = useUI((s) => s.openCart);
  const openSearch = useUI((s) => s.openSearch);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const isHome = pathname === "/";
  const [overHero, setOverHero] = useState(true);
  useEffect(() => {
    if (!isHome) return;
    const hero = document.getElementById("hero");
    if (!hero) return;
    // Solid once half the hero has scrolled away, so hero text never sits
    // behind the transparent header.
    const onScroll = () => setOverHero(hero.getBoundingClientRect().bottom > window.innerHeight * 0.5);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome]);
  const transparent = isHome && overHero;

  return (
    <header
      className={`sticky top-0 z-30 border-b transition-[background-color,color,border-color] duration-500 ease-quiet ${
        transparent
          ? "border-transparent bg-transparent text-white"
          : "border-line bg-ivory text-ink"
      }`}
    >
      <div className="grid h-[72px] grid-cols-[1fr_auto_1fr] items-center px-5 lg:h-20 lg:px-12">
        {/* Left: menu + primary links */}
        <div className="flex items-center gap-6">
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="menu-drawer"
            onClick={() => setMenuOpen(true)}
            className="-ml-3 inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-500 hover:bg-current/10 lg:hidden"
          >
            <MenuGlyph />
          </button>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-8 text-[15px]">
              {siteConfig.nav.primary.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className="relative py-1 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-quiet hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <Logo tone={transparent ? "light" : "dark"} />

        {/* Right: icons, evenly spaced */}
        <div className="-mr-3 flex items-center justify-end gap-1 lg:gap-2">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search"
            aria-haspopup="dialog"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-500 hover:bg-current/10"
          >
            <Search {...ICON} />
          </button>
          <HeaderIcon href="/wishlist" label="Wishlist" className="hidden lg:inline-flex">
            <Heart {...ICON} />
          </HeaderIcon>
          <HeaderIcon href="/account" label="Account" className="hidden lg:inline-flex">
            <User {...ICON} />
          </HeaderIcon>
          {/* Bag opens the slide-in drawer rather than a full page */}
          <button
            type="button"
            onClick={openCart}
            aria-label={count ? `Open bag, ${count} ${count === 1 ? "item" : "items"}` : "Open bag"}
            aria-haspopup="dialog"
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-500 hover:bg-current/10"
          >
            <ShoppingBag {...ICON} />
            {count > 0 ? (
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-bronze px-1 text-[10px] font-medium text-white">
                {count}
              </span>
            ) : null}
          </button>
        </div>
      </div>

      <MenuDrawer open={menuOpen} onClose={closeMenu} />
    </header>
  );
}
