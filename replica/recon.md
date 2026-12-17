# Recon map: jewellery storefront UI (web)

Scope: homepage layout and UI patterns of two jewellery storefront designs, rebuilt for our own brand (Aurelle). UI style and section patterns only; no logos, names, photos or copy.
For: the user's own jewellery business (rings, earrings, bracelets, necklaces), INR pricing.
Date: 2026-12-15

## Sources

| # | source | URL | notes |
| --- | --- | --- | --- |
| A | Storefront design, "spring" brand (homepage screenshot) | https://i.pinimg.com/736x/92/eb/49/92eb49e7effa439ad1b51581d3ea0a69.jpg | Saved as `replica/screens/ref-a-store.jpg`. 600x1200, cropped below "Browse by collection". |
| B | Storefront design, "Auriane" brand (homepage screenshot) | https://i.pinimg.com/736x/57/96/b0/5796b002b9daa1fbc77f52ece17ce978.jpg | Saved as `replica/screens/ref-b-store.jpg`. 564x1002, cropped below the sale row. |
| C | Hero concept, ring on sand (hero only) | https://i.pinimg.com/1200x/b5/2a/90/b52a90f723d3fd7f3180532804b44752.jpg | Saved as `replica/screens/ref-c-hero.jpg`. 1080x1080. Only the rounded rectangle is the site; the blurred desert around it is presentation. **Replaces Ref B's split hero.** Itself replaced by Ref E. |
| D | Storefront design, "Stellaire" brand (homepage screenshot) | https://i.pinimg.com/736x/4e/64/6e/4e646ecbb90228f12f039b29b85a0dfd.jpg | Saved as `replica/screens/ref-d-collections.jpg`. 601x1201. Used for the **Collection** section only: two overlapping editorial photos, each with a collection name, short text and a link. |
| E | Hero design, "Luméa" brand (screenshot supplied by the user, no URL) | n/a (pasted image) | Saved as `replica/screens/ref-e-hero.png`. Full-bleed photo hero, single-row transparent header, big serif headline top left, short text top right, bracketed category links bottom left, product spotlight card bottom right. **Replaces Ref C.** |

Also asked for: a full-height photo section that starts black and white, turns to colour as the user scrolls, then reveals a quote (user's own idea, Awwwards-style scroll storytelling).

Only static images: no live site, help docs or flows were available, so everything past the homepage is planned from `CLAUDE.md`, not observed.

## Core loop

A shopper browses by category or featured edit, opens a product, and adds it to the cart.

## Screens

Observed (homepage only, desktop only):

| ID | screen | route / how to reach | purpose | key components | states seen |
| --- | --- | --- | --- | --- | --- |
| S01 | Homepage | `/` | Brand mood, entry points into categories and products | AnnouncementBar, SiteHeader (transparent over hero), Hero (E), CategoryRow, ProductCard grid, CollectionsShowcase (D), QuoteReveal, ProductCarousel, CategoryTiles, Footer | filled, desktop |

Planned, not in the references (from `CLAUDE.md`, styled with the same patterns):

| ID | screen | route | purpose | states to build |
| --- | --- | --- | --- | --- |
| S02 | Shop | `/shop` | All products, filters, sort | filled, empty filter result, loading |
| S03 | Category | `/shop/[category]` | One category | filled, empty, unknown category (404) |
| S04 | Product | `/product/[slug]` | Gallery, price, size, add to cart | in stock, out of stock, size required |
| S05 | Collections | `/collections` | Editorial entry points | filled |
| S06 | Wishlist | `/wishlist` | Saved products | empty, filled |
| S07 | Cart | `/cart` | Review and change items | empty, filled |
| S08 | Checkout | `/checkout` | Interface only in v1 | form, validation errors |
| S09 | About | `/about` | Brand story | filled |
| S10 | Contact | `/contact` | Contact details and form | form, sent, error |
| S11 | Menu drawer | header menu button (mobile) | Navigation on small screens | open, closed |

## Flows

```
F01 Shopper buys a featured piece
    S01 product card -> S04 pick size -> add to cart -> S07 -> S08
    happy path clicks: 4 (card, size, add, checkout)
    edge: ring with no size picked, out of stock, quantity over stock

F02 Shopper browses a category
    S01 category icon -> S03 -> filter / sort -> S04
    happy path clicks: 2
    edge: filter returns nothing

F03 Shopper saves for later
    S01 or S03 heart on card -> S06
    happy path clicks: 1 (heart) + 1 to view
    edge: wishlist empty, item later goes out of stock
```

## Components

| component | variants | states | used on | ref |
| --- | --- | --- | --- | --- |
| AnnouncementBar | text + link | default | all | A (pale yellow strip) |
| SiteHeader | one header on every page, one row: menu icon + Shop / Collections / New in / Our story left, logo centre, search / wishlist / bag (count) / account icons right. On `/` transparent with white text over the hero, solid ivory once the hero scrolls away; solid ivory everywhere else | transparent, solid, cart count, mobile (menu, logo, bag) | all | E (replaces the A two-row header and the C hero header) |
| MenuDrawer | left drawer | open, closed | mobile | new |
| Logo | wordmark + small descriptor | default | header, footer | B (name + "jewelry" under it) |
| Button | solid, outline, soft (sage) | default, hover, focus, disabled | all | A ("Shop hoops" soft, "View all" outline), B ("Explore" outline with arrow, "View all" solid) |
| IconButton | circle (heart on card), plain (header) | default, hover, focus, active (wishlisted) | cards, header | B |
| Badge | new, sold out | default | product cards | A, B (small square-cornered labels top-left) |
| Hero | full-bleed photo, full screen height; big serif headline + white button top left; short text top right; bracketed category links bottom left; product spotlight card bottom right | load animation; below 1280px links and card hidden | S01 | E |
| HeroProductCard | product photo + white panel: name, short description, price, round dark arrow button | hover, focus | S01 | E |
| CollectionsShowcase | heading + view all; two overlapping editorial photos with italic serif collection name, short text and link; gentle parallax | default, reduced motion, mobile stacked | S01 | D |
| CategoryRow | line icon + name + item count | hover, focus | S01 | B |
| ProductCard | square tinted tile, centred name, material, price | hover (image scale), out of stock | S01-S06 | A + B |
| ProductCarousel | row with side arrows | at start, middle, end | S01 | B |
| QuoteReveal | sticky full-height photo that goes from black and white to colour with scroll, then a quote reveals word by word | scroll progress, reduced motion (static colour + full quote) | S01 | user idea |
| CollectionTile | portrait photo + label | hover | S01 | A ("Browse by collection") |
| Footer | logo, link columns, contact | default | all | not shown, kept simple |

Visual notes:

- Page background warm off-white; product tiles a slightly darker beige-grey; hero text panel a pale blush.
- Thin hairline dividers between sections (A).
- Headings in a delicate high-contrast serif, sentence case, centred. Nav and small labels in a small, letter-spaced uppercase sans.
- Corners: small radius on tiles; buttons are rectangles with slight radius in both references.
- No shadows. Lots of white space.

## Inferred data model

```
Product   id, slug, name, category, price (paise), material, description, images[], sizes?, inStock, isNew?, isFeatured?
          evidence: S01 cards show name, material line (B), price, "new" / sold-out style badges (A, B)
          confidence: high (already fixed in CLAUDE.md)

Category  slug, label, item count (derived)
          evidence: B category row shows a count under each name
          confidence: high

CartItem  productId, size?, quantity
          evidence: header bag with total (B)
          confidence: high

WishlistItem  productId
          evidence: heart on each card (B)
          confidence: high
```

Relationships: Category 1-n Product. Cart n-n Product (through CartItem). Wishlist n-n Product.

## Feature matrix

See `features.csv`. Must: 15, should: 6, could: 3, skip: 12.

## Out of scope (cannot or should not be cloned)

- Both brands' names, logos, photos and copy. We use Aurelle, placeholders and our own text.
- "Free shipping over $50" (A): a business promise we have not been given. The bar shows neutral text from `site.ts` instead.
- "Best seller", "Selling fast", "On sale" badges and the "25% off" countdown (B): need real sales data or a real discount. CLAUDE.md forbids inventing them.
- Colour-swatch variants on cards (B): our product shape has no colour variants yet.
- Currency and language switchers (B): INR and English only in v1.
- Social icons in the top bar (B): no social links supplied yet; they go in the footer once `site.ts` has them.

## Size

Screens 11, flows 3, entities 4. Hard parts: the carousel's keyboard and swipe behaviour, cart and wishlist state that survives reloads without hydration errors, and a mobile header and drawer that stay accessible. Size: M (a few weeks for every page and state; the homepage alone is a few days).
