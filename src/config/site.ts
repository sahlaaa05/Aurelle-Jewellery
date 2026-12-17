export const siteConfig = {
  name: "Aurelle",
  tagline: "Fine jewellery",
  description:
    "Rings, earrings, bracelets and necklaces in quiet shapes, made to be worn every day and kept for years.",
  url: "http://localhost:3001",
  locale: "en-IN",
  currency: "INR",
  contact: {
    email: "",
    phone: "",
    address: "",
  },
  social: [] as { label: string; href: string }[],
  categories: [
    { slug: "rings", label: "Rings" },
    { slug: "earrings", label: "Earrings" },
    { slug: "bracelets", label: "Bracelets" },
    { slug: "necklaces", label: "Necklaces" },
    { slug: "bridal", label: "Bridal" },
    { slug: "watches", label: "Watches" },
  ],
  nav: {
    /** The four links in the header on every page. */
    primary: [
      { label: "Shop", href: "/shop" },
      { label: "Collections", href: "/collections" },
      { label: "New in", href: "/shop?filter=new" },
      { label: "Our story", href: "/about" },
    ],
    /** Full list, used in the menu drawer. */
    main: [
      { label: "Shop all", href: "/shop" },
      { label: "Rings", href: "/shop/rings" },
      { label: "Earrings", href: "/shop/earrings" },
      { label: "Bracelets", href: "/shop/bracelets" },
      { label: "Necklaces", href: "/shop/necklaces" },
      { label: "Bridal", href: "/shop/bridal" },
      { label: "Watches", href: "/shop/watches" },
      { label: "Collections", href: "/collections" },
      { label: "Our story", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
    help: [
      { label: "Our story", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Wishlist", href: "/wishlist" },
      { label: "Cart", href: "/cart" },
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;
