import { CollectionInfo } from "@/types/catalogue";

export const COLLECTIONS: CollectionInfo[] = [
  {
    slug: "next-gen",
    name: "The Next Gen Collection",
    eyebrow: "FLAGSHIP ARCHITECTURE",
    description:
      "Our signature lineup of flagship smartphones, studio audio, and titanium wearables engineered as one unified ecosystem.",
    image: "/images/campaigns/next-gen-collection.webp",
    productIds: ["nv-one-ultra", "nv-studio-x1", "nv-watch-ultra", "nv-aero-pro-16"],
  },
  {
    slug: "gaming-essentials",
    name: "Gaming Essentials",
    eyebrow: "LOW-LATENCY PRECISION",
    description:
      "Responsive mechanical switches, optical sensors, and spatial audio gear built for competitive play.",
    image: "/images/campaigns/gaming-equipment.webp",
    productIds: ["nv-strike-controller", "nv-apex-keyboard", "nv-precision-mouse", "nv-arena-headset"],
  },
  {
    slug: "workstation-edit",
    name: "Workstation Edit",
    eyebrow: "DESK ARCHITECTURE",
    description:
      "High-output laptops, calibrated 4K displays, and single-cable USB-C docking for focused daily output.",
    image: "/images/campaigns/workstation-essentials.webp",
    productIds: ["nv-aero-14", "nv-vision-27", "nv-vision-ultra", "nv-usbc-dock", "nv-core-mini"],
  },
  {
    slug: "premium-audio",
    name: "Premium Audio",
    eyebrow: "ACOUSTIC ENGINEERING",
    description:
      "Active noise cancellation, lossless wireless codecs, and balanced 360-degree room acoustics.",
    image: "/images/campaigns/wireless-audio.webp",
    productIds: ["nv-studio-x1", "nv-pulse-anc", "nv-airbeats-pro", "nv-soundcore-mini", "nv-bassline-360"],
  },
  {
    slug: "smart-everyday",
    name: "Smart Everyday",
    eyebrow: "PORTABLE ESSENTIALS",
    description:
      "Compact daily carry technology including GaN charging, magnetic power, and lightweight wearables.",
    image: "/images/campaigns/smart-wearables.webp",
    productIds: ["nv-watch-x", "nv-active-band", "nv-65w-hub", "nv-mag-charger", "nv-powerbank-20k"],
  },
  {
    slug: "content-creator",
    name: "Content Creator Setup",
    eyebrow: "IMAGING & AERIAL",
    description:
      "Mirrorless cameras, stabilized 4K drones, and high-speed computing for field and studio production.",
    image: "/images/campaigns/photography-cameras.webp",
    productIds: ["nv-capture-x1", "nv-capture-pro", "nv-sky-pro", "nv-aero-pro-16"],
  },
];

export function getCollectionBySlug(slug: string): CollectionInfo | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}
