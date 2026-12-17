"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Lock } from "lucide-react";
import { formatPrice } from "@/lib/format";
import { getProductById } from "@/lib/products";
import { useHydrated } from "@/lib/useHydrated";
import { useCart } from "@/store/cart";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Field, FormNotice } from "@/components/ui/Field";

type Errors = Record<string, string>;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^[6-9]\d{9}$/;
const PIN = /^\d{6}$/;

/**
 * Checkout interface only (CLAUDE.md): contact and delivery details with
 * validation, and an order summary. No payment provider is connected, so the
 * payment step says so and no card details are ever asked for or stored.
 */
export function CheckoutView() {
  const hydrated = useHydrated(useCart);
  const items = useCart((s) => s.items);
  const [errors, setErrors] = useState<Errors>({});
  const [ready, setReady] = useState(false);

  if (!hydrated) {
    return <div className="h-[60svh] animate-pulse rounded-tile bg-cream" aria-busy="true" aria-label="Loading checkout" />;
  }

  const lines = items
    .map((item) => ({ item, product: getProductById(item.productId) }))
    .filter((l): l is { item: typeof l.item; product: NonNullable<typeof l.product> } => Boolean(l.product));

  if (lines.length === 0) {
    return (
      <div className="flex flex-col items-center py-24 text-center">
        <p className="font-serif text-[36px] leading-tight lg:text-[44px]">Your bag is empty</p>
        <p className="mt-4 text-stone">Add a piece to your bag to check out.</p>
        <ArrowLink href="/shop" className="mt-10">
          Explore the shop
        </ArrowLink>
      </div>
    );
  }

  const subtotal = lines.reduce((n, l) => n + l.product.price * l.item.quantity, 0);
  const soldOut = lines.filter((l) => !l.product.inStock);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const next: Errors = {};
    if (!EMAIL.test((d.email ?? "").trim())) next.email = "Please enter a valid email address.";
    if (!PHONE.test((d.phone ?? "").replace(/\D/g, "").slice(-10))) next.phone = "Please enter a 10-digit mobile number.";
    if (!(d.name ?? "").trim()) next.name = "Please enter the recipient's name.";
    if (!(d.address1 ?? "").trim()) next.address1 = "Please enter the address.";
    if (!(d.city ?? "").trim()) next.city = "Please enter the city.";
    if (!(d.state ?? "").trim()) next.state = "Please enter the state.";
    if (!PIN.test((d.pin ?? "").trim())) next.pin = "Please enter a 6-digit PIN code.";
    setErrors(next);
    setReady(Object.keys(next).length === 0);
    if (Object.keys(next).length) {
      document.getElementById(Object.keys(next)[0])?.focus();
    }
  };

  return (
    <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
      <form onSubmit={onSubmit} noValidate className="order-2 space-y-14 lg:order-none lg:col-span-7">
        <fieldset className="space-y-8">
          <legend className="font-serif text-[28px] leading-none">
            <span className="mr-3 inline-flex h-7 w-7 -translate-y-1 items-center justify-center rounded-full border border-ink/25 align-middle font-sans text-sm text-stone">1</span>Contact
          </legend>
          <div className="grid gap-8 sm:grid-cols-2">
            <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
            <Field label="Mobile number" name="phone" type="tel" inputMode="numeric" autoComplete="tel" error={errors.phone} />
          </div>
        </fieldset>

        <fieldset className="space-y-8">
          <legend className="font-serif text-[28px] leading-none">
            <span className="mr-3 inline-flex h-7 w-7 -translate-y-1 items-center justify-center rounded-full border border-ink/25 align-middle font-sans text-sm text-stone">2</span>Delivery address
          </legend>
          <Field label="Full name" name="name" autoComplete="name" error={errors.name} />
          <Field label="Address" name="address1" autoComplete="address-line1" error={errors.address1} />
          <Field label="Apartment, landmark (optional)" name="address2" autoComplete="address-line2" />
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
            <Field label="City" name="city" autoComplete="address-level2" error={errors.city} />
            <Field label="State" name="state" autoComplete="address-level1" error={errors.state} />
            <Field label="PIN code" name="pin" inputMode="numeric" autoComplete="postal-code" maxLength={6} error={errors.pin} className="col-span-2 sm:col-span-1" />
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-serif text-[28px] leading-none">
            <span className="mr-3 inline-flex h-7 w-7 -translate-y-1 items-center justify-center rounded-full border border-ink/25 align-middle font-sans text-sm text-stone">3</span>Payment
          </legend>
          <div className="mt-6 flex gap-4 rounded-tile border border-line p-6">
            <Lock size={20} strokeWidth={1.4} aria-hidden className="mt-0.5 shrink-0 text-stone" />
            <p className="text-[15px] leading-relaxed text-stone">
              Online payment isn&rsquo;t switched on yet. When it is, you&rsquo;ll choose how to pay here, on a
              secure payment page. We never ask for card details on this site.
            </p>
          </div>
        </fieldset>

        {ready ? (
          <FormNotice>
            Your details look good. Payment isn&rsquo;t available yet, so this order can&rsquo;t be placed today. Your bag
            is saved on this device.
          </FormNotice>
        ) : null}

        <div className="flex flex-wrap items-center gap-6">
          <button
            type="submit"
            className="label-caps inline-flex min-h-14 items-center justify-center rounded-button bg-ink px-10 font-medium text-white transition-colors duration-500 hover:bg-espresso"
          >
            Continue to payment
          </button>
          <Link href="/cart" className="border-b border-current pb-0.5 text-sm transition-colors duration-500 hover:text-bronze">
            Back to bag
          </Link>
        </div>
      </form>

      <aside aria-label="Order summary" className="order-1 lg:order-none lg:sticky lg:top-28 lg:col-span-4 lg:col-start-9 lg:self-start">
        <div className="rounded-tile bg-cream p-7 lg:p-8">
          <h2 className="font-serif text-[28px] leading-none">Your order</h2>
          <ul className="mt-6 space-y-5">
            {lines.map(({ item, product }) => {
              const image = product.images[0];
              return (
                <li key={`${item.productId}-${item.size ?? ""}`} className="flex gap-4">
                  <div className="relative w-16 shrink-0">
                    <div className="relative aspect-square overflow-hidden rounded-tile bg-ivory">
                      {image ? <Image src={image.src} alt="" fill sizes="64px" className="object-cover" /> : null}
                    </div>
                    <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1 text-[11px] text-white">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-serif text-lg leading-snug">{product.name}</p>
                    <p className="text-[13px] text-stone">{item.size ? `Size ${item.size}` : product.material}</p>
                  </div>
                  <p className="text-[15px] tabular-nums">{formatPrice(product.price * item.quantity)}</p>
                </li>
              );
            })}
          </ul>
          <dl className="mt-7 space-y-3 border-t border-ink/10 pt-5 text-[15px]">
            <div className="flex justify-between">
              <dt className="text-stone">Subtotal</dt>
              <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-stone">Delivery</dt>
              <dd>Shown once payment is on</dd>
            </div>
            <div className="flex justify-between border-t border-ink/10 pt-3 text-lg">
              <dt>Total</dt>
              <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
            </div>
          </dl>
          {soldOut.length ? (
            <p className="mt-4 text-sm text-bronze">
              {soldOut.map((l) => l.product.name).join(", ")} {soldOut.length === 1 ? "is" : "are"} sold out. Please remove{" "}
              {soldOut.length === 1 ? "it" : "them"} from your bag.
            </p>
          ) : null}
        </div>
      </aside>
    </div>
  );
}
