import { CategoryInfo } from "@/types/catalogue";

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: "audio",
    name: "Audio",
    description: "Wireless over-ear headphones, ANC earbuds, and 360-degree portable speakers.",
    image: "/images/categories/audio.webp",
    featuredSubcategories: ["Wireless Headphones", "ANC Earbuds", "Portable Speakers"],
  },
  {
    slug: "wearables",
    name: "Wearables",
    description: "Titanium smartwatches, fitness trackers, and everyday connected bands.",
    image: "/images/categories/wearables.webp",
    featuredSubcategories: ["Smartwatches", "Fitness Bands", "Classic Series"],
  },
  {
    slug: "smartphones",
    name: "Smartphones",
    description: "Precision-engineered smartphones with multi-camera arrays and OLED displays.",
    image: "/images/categories/smartphones.webp",
    featuredSubcategories: ["Flagship Pro", "Ultra Series", "Compact & Lite"],
  },
  {
    slug: "computing",
    name: "Computing",
    description: "Ultralight laptops, compact workstations, and calibrated 4K displays.",
    image: "/images/categories/computing.webp",
    featuredSubcategories: ["Laptops", "Mini PCs", "Monitors"],
  },
  {
    slug: "cameras",
    name: "Cameras",
    description: "Mirrorless imaging systems and rugged 4K action cameras.",
    image: "/images/categories/cameras.webp",
    featuredSubcategories: ["Mirrorless", "Pro Cinema", "Action Cameras"],
  },
  {
    slug: "gaming",
    name: "Gaming",
    description: "Low-latency controllers, mechanical keyboards, precision mice, and headsets.",
    image: "/images/categories/gaming.webp",
    featuredSubcategories: ["Controllers", "Keyboards", "Mice", "Headsets"],
  },
  {
    slug: "drones",
    name: "Drones",
    description: "Stabilized 4K aerial platforms engineered for compact travel and cinema.",
    image: "/images/categories/drones.webp",
    featuredSubcategories: ["Compact Drones", "Pro Aerial"],
  },
  {
    slug: "accessories",
    name: "Accessories",
    description: "GaN fast chargers, magnetic power, Thunderbolt docks, and braided cables.",
    image: "/images/categories/accessories.webp",
    featuredSubcategories: ["GaN Chargers", "Powerbanks", "Docks & Cables"],
  },
];

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
