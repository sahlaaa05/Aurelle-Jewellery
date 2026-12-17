/**
 * Editorial collections. Each points at existing products by id.
 * SAMPLE DATA: names, copy and groupings are placeholders to edit.
 * Read only through src/lib/collections.ts.
 */
export type Collection = {
  slug: string;
  name: string;
  /** One short line for cards and the homepage. */
  summary: string;
  /** A longer paragraph for the collection page. */
  description: string;
  image: { src: string; alt: string };
  productIds: string[];
};

export const collections: Collection[] = [
  {
    slug: "nocturne",
    name: "Nocturne",
    summary: "Clear stones and slim hoops that catch the light after dark. Made for evenings, worn well past them.",
    description:
      "Pieces for the hours after dark: clear stones, soft halos and a little shine. Easy to dress up, and quiet enough to keep on long after the evening ends.",
    image: { src: "/assets/img4.jpg", alt: "Woman in low light wearing a solitaire ring, a stone band and stone-set hoop earrings" },
    productIds: ["p02", "p11", "p05", "p25", "p19", "p29"],
  },
  {
    slug: "pave",
    name: "Pavé",
    summary: "Small hoops and huggies covered in tiny clear stones, made to catch the light from every angle.",
    description:
      "Tiny stones set close together so the whole surface sparkles. Huggies, hoops and bands that feel delicate but are made for everyday wear.",
    image: { src: "/assets/img6.jpg", alt: "Gold pavé huggie hoops and long pavé hoops hanging from bare branches" },
    productIds: ["p31", "p32", "p13", "p14", "p23", "p24"],
  },
  {
    slug: "everyday-gold",
    name: "Everyday gold",
    summary: "Fine chains, slim cuffs and stacking bands to wear together, every day.",
    description:
      "The pieces you reach for without thinking: fine chains, slim cuffs and stacking bands that layer easily and go with everything.",
    image: { src: "/assets/img3.jpg", alt: "Woman wearing gold chain bracelets, stacked rings and a gold chain necklace" },
    productIds: ["p07", "p21", "p10", "p17", "p01", "p08"],
  },
  {
    slug: "tulle",
    name: "Tulle",
    summary: "Soft gold rings set with smooth, rounded stones, meant to be layered and worn together.",
    description:
      "Rounded stones in warm gold settings: green, black, cream and blue. Made to be layered, mixed and worn together.",
    image: { src: "/assets/img2.jpg", alt: "Hand wrapped in sheer tulle wearing gold rings with green, black and cream stones" },
    productIds: ["p03", "p18", "p19", "p04", "p06", "p16"],
  },
];
