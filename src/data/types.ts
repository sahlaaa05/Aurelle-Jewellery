export type Category = "rings" | "earrings" | "bracelets" | "necklaces" | "bridal" | "watches";

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: Category;
  /** Smallest currency unit (paise). */
  price: number;
  material: string;
  description: string;
  images: { src: string; alt: string }[];
  sizes?: string[];
  inStock: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
};
