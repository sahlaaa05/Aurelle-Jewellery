"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, Heart, ShoppingBag } from "lucide-react";
import { useHydrated } from "@/lib/useHydrated";
import { selectCartCount, useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { useUI } from "@/store/ui";
import { Field, FormNotice } from "@/components/ui/Field";

type Mode = "signin" | "create";
type Errors = Partial<Record<"name" | "email" | "password", string>>;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Account area. No sign-in service is connected yet, so the forms validate and
 * then say so plainly; nothing is stored or sent. Bag and wishlist already work
 * on this device and are linked here.
 */
export function AccountView() {
  const [mode, setMode] = useState<Mode>("signin");
  const [errors, setErrors] = useState<Errors>({});
  const [notice, setNotice] = useState<string | null>(null);

  const cartReady = useHydrated(useCart);
  const wishReady = useHydrated(useWishlist);
  const bagCount = useCart(selectCartCount);
  const wishCount = useWishlist((s) => s.ids.length);
  const openCart = useUI((s) => s.openCart);

  const switchMode = (m: Mode) => {
    setMode(m);
    setErrors({});
    setNotice(null);
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");
    const next: Errors = {};
    if (mode === "create" && !name) next.name = "Please enter your name.";
    if (!EMAIL.test(email)) next.email = "Please enter a valid email address.";
    if (mode === "create" ? password.length < 8 : !password) {
      next.password = mode === "create" ? "Use at least 8 characters." : "Please enter your password.";
    }
    setErrors(next);
    if (Object.keys(next).length) return;
    setNotice(
      "Accounts are opening soon, so you can't sign in just yet. Your bag and wishlist are already saved on this device.",
    );
  };

  return (
    <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
      {/* Sign in / create account */}
      <div className="lg:col-span-6">
        <div role="tablist" aria-label="Account" className="inline-flex rounded-full border border-line p-1">
          {(
            [
              ["signin", "Sign in"],
              ["create", "Create account"],
            ] as const
          ).map(([m, label]) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={mode === m}
              onClick={() => switchMode(m)}
              className={`min-h-10 rounded-full px-5 text-[15px] transition-colors duration-500 ${
                mode === m ? "bg-ink text-white" : "text-ink/75 hover:text-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <h2 className="mt-10 font-serif text-[36px] leading-tight lg:text-[44px]">
          {mode === "signin" ? "Welcome back" : "Create your account"}
        </h2>
        <p className="mt-3 max-w-md text-stone">
          {mode === "signin"
            ? "Sign in to see your orders and saved details."
            : "Save your details for faster checkout and keep track of your orders."}
        </p>

        <form key={mode} onSubmit={onSubmit} noValidate className="mt-10 max-w-md space-y-8">
          {mode === "create" ? <Field label="Full name" name="name" autoComplete="name" error={errors.name} /> : null}
          <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
          <Field
            label="Password"
            name="password"
            type="password"
            autoComplete={mode === "signin" ? "current-password" : "new-password"}
            hint={mode === "create" ? "At least 8 characters." : undefined}
            error={errors.password}
          />
          {notice ? <FormNotice>{notice}</FormNotice> : null}
          <button
            type="submit"
            className="label-caps inline-flex min-h-14 w-full items-center justify-center rounded-button bg-ink font-medium text-white transition-colors duration-500 hover:bg-espresso"
          >
            {mode === "signin" ? "Sign in" : "Create account"}
          </button>
        </form>
      </div>

      {/* Saved on this device */}
      <aside className="lg:col-span-5 lg:col-start-8">
        <div className="rounded-tile bg-cream p-7 lg:p-9">
          <h2 className="font-serif text-[28px] leading-none">On this device</h2>
          <p className="mt-3 text-[15px] text-stone">You can use these without an account.</p>
          <ul className="mt-7 divide-y divide-ink/10 border-y border-ink/10">
            <li>
              <Link href="/wishlist" className="group flex min-h-16 items-center justify-between gap-4">
                <span className="flex items-center gap-3">
                  <Heart size={18} strokeWidth={1.4} aria-hidden />
                  Wishlist
                </span>
                <span className="flex items-center gap-2 text-stone">
                  {wishReady ? `${wishCount} saved` : ""}
                  <ArrowUpRight size={16} strokeWidth={1.4} aria-hidden className="transition-transform duration-500 group-hover:rotate-45" />
                </span>
              </Link>
            </li>
            <li>
              <button type="button" onClick={openCart} className="group flex min-h-16 w-full items-center justify-between gap-4">
                <span className="flex items-center gap-3">
                  <ShoppingBag size={18} strokeWidth={1.4} aria-hidden />
                  Bag
                </span>
                <span className="flex items-center gap-2 text-stone">
                  {cartReady ? `${bagCount} ${bagCount === 1 ? "item" : "items"}` : ""}
                  <ArrowUpRight size={16} strokeWidth={1.4} aria-hidden className="transition-transform duration-500 group-hover:rotate-45" />
                </span>
              </button>
            </li>
          </ul>
          <p className="mt-7 text-[15px] text-stone">
            Need help?{" "}
            <Link href="/contact" className="text-ink underline underline-offset-4 hover:text-bronze">
              Contact us
            </Link>
          </p>
        </div>
      </aside>
    </div>
  );
}
