export type CategorySlug =
  | "audio"
  | "smartphones"
  | "wearables"
  | "computing"
  | "cameras"
  | "gaming"
  | "drones"
  | "accessories";

export interface ProductColor {
  name: string;
  hex: string;
  image?: string;
}

export interface ProductVariant {
  id: string;
  label: string;
  sku: string;
  priceCents: number;
  originalPriceCents?: number;
  stock: number;
  specsOverride?: Record<string, string>;
}

export interface ProductSpec {
  key: string;
  label: string;
  value: string;
  group: "Core" | "Display" | "Power" | "Connectivity" | "Physical";
}

export interface CompatibilityProfile {
  connector: "USB-C" | "Magnetic" | "Wireless" | "Proprietary" | "Universal";
  chargingWattage?: number;
  wirelessStandards?: string[];
  osFamily?: string[];
  notes?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  subcategory: string;
  shortDescription: string;
  fullDescription: string;
  priceCents: number;
  originalPriceCents?: number;
  gallery: string[];
  colors: ProductColor[];
  variants: ProductVariant[];
  sku: string;
  specs: ProductSpec[];
  compatibility: CompatibilityProfile;
  includedAccessories: string[];
  relatedProductIds: string[];
  featured: boolean;
  newArrival: boolean;
  bestSeller: boolean;
  promoEligible: boolean;
  collectionSlugs: string[];
  highlights: string[];
}

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  description: string;
  image: string;
  featuredSubcategories: string[];
}

export interface CollectionInfo {
  slug: string;
  name: string;
  eyebrow: string;
  description: string;
  image: string;
  productIds: string[];
}

export interface JournalArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  coverImage: string;
  excerpt: string;
  content: string[];
  relatedProductIds: string[];
}
