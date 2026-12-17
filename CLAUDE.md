# Aurelle: ornaments website

An online store for ornaments and jewellery: rings, earrings, bracelets, necklaces. The look is light, calm and premium: warm off-white pages, soft beige product tiles, a fine serif, and plenty of white space. Product photography does most of the work.

## Design references (source of truth)

Open the reference images before writing or changing any UI. Match their layout, spacing, shapes and mood. If this file and an image disagree, follow the image and say so.

- `replica/screens/ref-a-store.jpg` (**Ref A**): light storefront with a two-row header, image hero, "Shop essentials" grid, editorial pair, brand statement and "Browse by collection"
- `replica/screens/ref-b-store.jpg` (**Ref B**): light storefront with a category icon row, product cards with hearts, carousel arrows and large editorial tiles (its split hero is replaced by Ref C)
- `replica/screens/ref-d-collections.jpg` (**Ref D**): the Collections section only (two overlapping editorial photos)
- `replica/screens/ref-e-hero.png` (**Ref E**): the homepage hero and the single-row header used on every page
- Ref C (`ref-c-hero.jpg`) and Ref A/B headers are superseded by Ref E.

The full breakdown is in `replica/recon.md`, and the feature checklist in `replica/features.csv` (mark `clone` as `yes` when a feature is built).

These screenshots are reference only. They never go in `public/` or ship with the site.

### Use our own brand and content

The references define the UI style only. Do not copy their logos, their brand names ("spring", "Auriane", "Stellaire", "Luméa"), their photos or their text.

- Brand name: **Aurelle**. Keep it in `src/config/site.ts`, never hardcoded elsewhere. Check trademark and domain availability before launch.
- Until real photos arrive, use the neutral `Placeholder` component with the correct aspect ratio.
- Write original copy. Do not invent reviews, certifications, purity claims, discounts, "best seller" labels or shipping promises.

## Tech stack

- Next.js 16 (App Router) with TypeScript in strict mode. This version differs from older Next.js: read `node_modules/next/dist/docs/` before using an API you are unsure of (see `AGENTS.md`). `cacheComponents` is on, so avoid `new Date()` and other uncached values in server components.
- Tailwind CSS v4, with the design tokens below defined in `src/app/globals.css` under `@theme`
- Motion (`motion/react`) for animation
- Zustand for cart and wishlist, persisted to localStorage (rehydrated on the client to avoid hydration mismatches)
- Lucide for icons
- Product data in `src/data/products.ts` for version 1, read only through `src/lib/products.ts` so a database can replace it later

Ask before adding any other dependency.

## Commands

```bash
npm run dev      # local development on http://localhost:3001 (3000 is used by another project)
npm run build    # production build, must pass before work is done
npm run lint     # must pass before work is done
```

## Structure

```
replica/               recon map, feature matrix, reference screenshots (never shipped)
public/images/         hero/, products/, editorial/
src/app/               routes
src/components/ui/     Button, Badge, IconButton, Placeholder, JewelleryIcon
src/components/layout/ SiteHeader (the only header), MenuDrawer (portalled to body), Logo, Footer
public/assets/         hero.gif, img1.jpg to img3.jpg (supplied photos)
public/images/products/ sample product photos, 900px squares named by product slug (free Shopify Burst stock plus supplied img1/img2); replace with real photography
src/components/home/   one file per homepage section
src/components/shop/   ProductCard, ProductImage, WishlistButton, ProductGrid, Filters, CartDrawer
src/config/site.ts     brand name, links, currency, contact details
src/data/              products
src/lib/               helpers
src/store/             cart, wishlist
```

## Design tokens

Colours estimated by eye from the references.

| Token | Value | Use |
|---|---|---|
| `ivory` | `#FBF8F3` | Page background |
| `cream` | `#F1ECE5` | Product tiles, placeholders |
| `blush` | `#EFE5E0` | Hero text panel |
| `champagne` | `#F5EDD3` | Announcement bar |
| `sage` | `#DDE3D3` | Soft button |
| `clay` | `#7A5E4D` | Editorial photo placeholders (white text sits on it) |
| `ink` | `#1E1B18` | Text, solid buttons |
| `stone` | `#6B645B` | Secondary text (4.5:1 on ivory) |
| `line` | `#E6DFD6` | Hairline dividers, outlined controls |
| `bronze` | `#8C5A2B` | Accent: active nav, "New" badge, counts |
| `espresso` | `#2A1D16` | Footer background, and the hover colour of every solid dark button (Add to bag, Checkout, Send, the `ArrowLink` pill) |
| `white` | `#FFFFFF` | Heart buttons, text on photos |

**Type** (loaded with `next/font`)

- Cormorant Garamond (400 to 600): logo, headings, editorial titles, brand statement
- Jost: navigation, body, product names, prices, buttons
- Headings in sentence case. Small labels (nav, badges, buttons) may use letter-spaced uppercase at 12px or more.

**Shape and spacing**

- Tile radius: 6px (`rounded-tile`). Buttons: 4px (`rounded-button`). Hero card: 20px (`rounded-panel`); hero collection card: 12px (`rounded-card`). Hero buttons are full pills. Icon buttons are circles.
- Content width: max 1440px, with 20px side padding on mobile and 48px on desktop (`container-site`).
- Sections are separated by standard space only: 64px mobile, 104px desktop (`section-gap`). No dividers.
- No drop shadows and no gradients, except a dark scrim behind text on photos.

## Homepage, top to bottom

Sections open the same way (`SectionIntro`: on phones a 30px serif title with a small "View all →" text link on the same row; from 640px a larger title (40px, 60px desktop) and an optional `ArrowLink`, the site's "View all" button: an outlined pill with a round dark arrow badge that fills on hover; no small labels or numbers above titles) and are separated by standard space only (`section-gap`: 64px mobile, 104px desktop). Section content fades up as it scrolls in (`InView`).

1. **Header** (Ref E): the same `SiteHeader` on every page, one row. Desktop: Shop, Collections, New in, Our story on the left (no menu icon), logo centred, search / wishlist / account / bag icons on the right. Mobile: menu icon, logo, bag; the menu icon opens the drawer. On `/` it is transparent over the hero and turns solid ivory once half the hero has scrolled away. No announcement bar.
2. **Hero** (Ref E): full-bleed, full screen, pulled up under the header. `hero.gif` with light scrims only at the top and top-left. Text sits on the left, vertically centred from 1024px (near the top on phones), max 620px wide, stacked with even gaps: serif headline "Fine jewellery / for every day", one short line ("Simple rings, earrings, bracelets and necklaces."), a white "Shop now" button and an outlined "New in" button (hidden on phones). The jewellery across the lower right must stay uncovered. From 1280px, `HeroProductCard` sits bottom right. No category links in the hero.
3. **Shop by category** (`CategoryShowcase`): centred title, then a compact row (max 920px) of four small transparent cut-out pieces (`public/images/categories/*.png`, about 150 to 170px wide) straight on the page background, each with a small uppercase serif label underneath, like a charm display. No tiles, no counts. Hover lifts the piece.
4. **Shop essentials**: title + "View all pieces", four product cards.
5. **Collections** (Ref D, `CollectionsShowcase`): title "Stories in gold and stone" + "All collections", two overlapping photos with italic serif names, short text and a link, gentle parallax.
6. **Quote scene** (`QuoteReveal`): pinned, 300vh of scroll, full screen. `public/assets/quote-rings.jpg` (rose gold engagement ring and band on cream paper, product-photography style, 3200px, quality 90; rings in the upper third) starts black and white; colour blooms outward from the rings. The quote, the signature and an "Explore the pieces" `ArrowLink` (to /shop) appear on the open paper below the rings. Only after the photo is in full colour does the quote appear: centred on the photo, small italic serif (26 to 36px), a bronze opening quote mark, "Not made to be noticed, but to be kept. / Worn quietly through ordinary days, / until it becomes a part of you." coming into focus word by word, signed with the brand name. No veil, overlay or background behind the text. Reduced motion: the finished state, not pinned.
7. **New this season**: title + "Shop new pieces", carousel with round arrows.
8. **Footer**: dark coffee brown (`espresso`, #2A1D16) with ivory text. On the left: the Aurelle logo (40 to 48px, with "Fine jewellery" under it), then the serif statement and an "Explore the collection" link. Shop / Help / Connect link columns on the right. No oversized wordmark. Then a legal row (copyright, prices in INR, back to top). Accents use `champagne` on the dark background.

## Other pages

Built: `/shop` and `/shop/[category]` (`ShopBrowser`: filters for category, finish, price, new in, in stock; sorting; filter state in the URL; empty result state), `/product/[slug]` (photo pinned on desktop while the details scroll; gallery, price, material, description, ring sizes with validation, quantity, add to bag, wishlist, Details / Care / Delivery accordion, related pieces), a slide-in bag (`CartDrawer`, opened from the header bag icon and after any add to bag; state in `src/store/ui.ts`), `/cart` as the full "View bag" page (`CartView`: lines, quantity, remove, summary, empty and loading states; checkout button disabled until a payment provider is chosen), `/wishlist` (`WishlistView`), and a styled not-found page. Product cards have a quick add that slides up on hover (rings link to the product page to pick a size). Pages that read `params` do it inside `<Suspense>` (Next 16 instant navigation). Catalogue: 32 sample products across six categories (rings, earrings, bracelets, necklaces, bridal, watches); category cut-outs in `public/images/categories/`. Also built: search (`SearchOverlay`: a compact centred panel with one rounded field, four suggestion chips, and up to five result rows; Enter or "See all" goes to `/shop?q=`), `/collections` and `/collections/[slug]` (data in `src/data/collections.ts`, read through `src/lib/collections.ts`), `/about` (placeholder, claim-free story copy), `/contact` (`ContactForm`: validates, opens the visitor's email app when `siteConfig.contact.email` is set, otherwise says messages aren't switched on), `/account` (`AccountView`: sign-in and create-account forms that validate and then say accounts are opening soon; nothing is stored), and `/checkout` (`CheckoutView`: contact and delivery details with validation and an order summary; the payment step says payment isn't switched on and never asks for card details). Forms share `Field` from `src/components/ui/Field.tsx`. Not connected yet: authentication, a mail service, and a payment provider (ask which one before connecting).


Extend the same style: ivory background, cream product tiles, serif headings, bronze accents.

- `/shop` and `/shop/[category]`: grid with filters for category, price and material, plus sorting
- `/product/[slug]`: gallery, name, price, material, size (rings need a size), quantity, add to cart, wishlist, care details, related items
- `/collections`, `/about`, `/contact`
- `/wishlist`, `/cart`
- `/checkout`: interface only in version 1. Never collect or store card details. Ask which payment provider to use before connecting one.

## Product shape

```ts
type Product = {
  id: string
  slug: string
  name: string
  category: 'rings' | 'earrings' | 'bracelets' | 'necklaces' | 'bridal' | 'watches'
  price: number          // smallest currency unit: paise
  material: string
  description: string
  images: { src: string; alt: string }[]
  sizes?: string[]
  inStock: boolean
  isNew?: boolean
  isFeatured?: boolean
}
```

Currency is INR. It is set in `site.ts`, and every price is formatted with `formatPrice()` in `src/lib/format.ts`.

## Responsive

The references show desktop only. Build mobile with equal care and check 375, 768, 1024 and 1440px.

- Header: menu icon, logo and bag only, same component as desktop. Everything else is in the menu drawer.
- Hero (below 1024px): same as desktop: full-bleed photo with the header transparent over it and Phones: full screen; headline and line centred in the space above the ring, the Shop now button centred in the space below it, so nothing covers the jewellery; with no overlay or scrim on phones (the photo keeps its original colours); a soft text shadow on the headline and line keeps them readable. Tablets: about 112vw tall. Category links and product card are hidden below 1280px.
- Category row: scrolls sideways inside its own row if it does not fit.
- Products: two columns; the carousel shows about 1.5 cards and swipes.
- Editorial pair and category tiles: stacked or scrollable.
- The page itself must never scroll sideways.

## Motion

Every section animates on scroll, using four shared pieces: `RevealText` (headings: words rise from a mask; used by `SectionIntro`, `PageHeader` and page titles), `InView` (blocks and grid items fade up once, grids staggered by column), `ScrollLayer` (hero only: photo drifts and zooms, text lifts and fades out before reaching the header), and the custom scroll scenes (`CollectionsShowcase`, `QuoteReveal`). Use these for any new section rather than adding new animation styles.


- Slow and quiet: 400 to 800ms, ease-out. Nothing bounces.
- Hero: one gentle load sequence (photo, then headline, then button).
- Product tiles: the photo scales to about 1.04 on hover.
- Respect `prefers-reduced-motion`.

## Quality rules

- Server components by default; add `'use client'` only where interaction needs it.
- Use `next/image` with correct `sizes`. Only the hero image gets priority loading. Large editorial photos use `quality={90}` (allowed in `next.config.ts` `images.qualities`) and source files at least 2400px wide; never upscale a small photo to full screen.
- Use tokens, not raw hex values, in components.
- Body text at least 16px on mobile and 4.5:1 contrast.
- Put a dark scrim behind text on photos.
- Every control works by keyboard, has a visible focus state, and icon buttons have an `aria-label`.
- Build empty, loading, error and out-of-stock states.
- Each page has its own title, description and social image.

## Build order

1. Scaffold, tokens, fonts, `site.ts` (done)
2. Header, menu drawer, footer
3. Homepage sections, one at a time
4. Product data, shop and product pages
5. Cart and wishlist
6. Remaining pages
7. Mobile, accessibility and performance pass

After each UI step, take a screenshot, compare it with the references, and fix differences before moving on.

## Done means

- Build and lint pass, with no console errors
- The result matches the references at 1440px and works at 375px
- No leftover reference branding, photos or copy
