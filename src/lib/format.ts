import { siteConfig } from "@/config/site";

const priceFormatter = new Intl.NumberFormat(siteConfig.locale, {
  style: "currency",
  currency: siteConfig.currency,
  maximumFractionDigits: 0,
});

/** Format a price stored in the smallest currency unit (paise). */
export function formatPrice(amountInMinorUnits: number): string {
  return priceFormatter.format(amountInMinorUnits / 100);
}
