import { JournalArticle } from "@/types/catalogue";

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "choosing-wireless-headphones-for-everyday-use",
    title: "Choosing Wireless Headphones for Everyday Use",
    category: "Audio",
    readTime: "4 min read",
    publishedAt: "2026-11-18",
    coverImage: "/images/journal/wireless-headphones-guide.webp",
    excerpt:
      "How driver architecture, active noise cancellation, and multipoint Bluetooth shape daily listening comfort.",
    content: [
      "Selecting everyday wireless headphones comes down to balancing acoustic clarity, ergonomic clamping force, and battery endurance. Over-ear planar and dynamic drivers each offer distinct advantages depending on whether you prioritize studio detail or compact travel weight.",
      "Active noise cancellation (ANC) relies on both outward-facing microphones and seal quality around the earcup. Memory-foam cushions with breathable protein leather help maintain passive isolation even before digital cancellation engages.",
      "For hybrid workdays, Bluetooth multipoint allows seamless switching between a laptop and smartphone without manual re-pairing, while USB-C wired audio ensures zero-latency playback when battery runs low.",
    ],
    relatedProductIds: ["nv-studio-x1", "nv-pulse-anc", "nv-airbeats-pro"],
  },
  {
    slug: "understanding-smartphone-specifications",
    title: "Understanding Smartphone Specifications",
    category: "Smartphones",
    readTime: "5 min read",
    publishedAt: "2026-11-10",
    coverImage: "/images/journal/smartphone-specs-guide.webp",
    excerpt:
      "A practical breakdown of LTPO OLED refresh rates, UFS storage speeds, and camera sensor optics.",
    content: [
      "Modern smartphone spec sheets often highlight peak numbers, but real-world fluidity depends on how the display, memory, and storage work together. LTPO OLED panels dynamically scale from 1Hz to 120Hz, preserving battery during static reading while keeping scrolling razor-sharp.",
      "UFS 4.0 storage doubles sequential read speeds over older generations, noticeably reducing app launch times and 4K video export delays.",
      "When evaluating camera systems, sensor size and optical stabilization matter more than raw megapixel counts—especially in low-light environments where larger pixels capture cleaner detail.",
    ],
    relatedProductIds: ["nv-one-pro", "nv-one-ultra", "nv-edge"],
  },
  {
    slug: "building-a-productive-home-workstation",
    title: "Building a Productive Home Workstation",
    category: "Computing",
    readTime: "6 min read",
    publishedAt: "2026-11-02",
    coverImage: "/images/journal/home-workstation-guide.webp",
    excerpt:
      "Designing a single-cable USB-C desk setup with calibrated 4K displays and ergonomic input.",
    content: [
      "A clutter-free workstation starts with power and display consolidation. Monitors with 90W USB-C Power Delivery allow a single cable to drive a 4K display, charge your laptop, and connect desktop peripherals.",
      "Pairing a 75% gasket-mounted mechanical keyboard with an ultralight wireless mouse reduces wrist strain while keeping desk space open for notebooks or audio interfaces.",
      "For creators working across multiple machines, a dedicated USB-C dock with 2.5Gb Ethernet and UHS-II SD card slots eliminates dongle juggling.",
    ],
    relatedProductIds: ["nv-aero-14", "nv-vision-27", "nv-usbc-dock"],
  },
  {
    slug: "essential-accessories-for-a-gaming-setup",
    title: "Essential Accessories for a Gaming Setup",
    category: "Gaming",
    readTime: "4 min read",
    publishedAt: "2026-10-24",
    coverImage: "/images/journal/gaming-setup-guide.webp",
    excerpt:
      "Why polling rate, Hall-effect thumbsticks, and low-latency 2.4GHz wireless matter for competitive play.",
    content: [
      "Input latency is the invisible factor in responsive gameplay. Modern 2.4GHz wireless dongles achieve 1000Hz to 4000Hz polling rates, matching wired responsiveness without cable drag.",
      "Hall-effect magnetic thumbsticks eliminate physical potentiometer wear, preventing stick drift over thousands of hours of use.",
      "Rounding out the setup with a 165Hz QD-OLED monitor and a lightweight 52g mouse ensures every micro-adjustment translates cleanly on screen.",
    ],
    relatedProductIds: ["nv-strike-controller", "nv-apex-keyboard", "nv-precision-mouse"],
  },
  {
    slug: "what-to-consider-when-choosing-a-smartwatch",
    title: "What to Consider When Choosing a Smartwatch",
    category: "Wearables",
    readTime: "4 min read",
    publishedAt: "2026-10-15",
    coverImage: "/images/journal/smartwatch-buying-guide.webp",
    excerpt:
      "Comparing case materials, sapphire glass durability, dual-band GPS, and multi-day battery life.",
    content: [
      "A smartwatch is worn continuously, making case material and weight critical. Grade 5 titanium offers high strength-to-weight ratio for adventure models, while 316L stainless steel suits classic everyday wear.",
      "Dual-frequency L1+L5 GPS significantly improves route accuracy in dense urban corridors or wooded trails.",
      "Finally, consider charging cadence: 5 to 10 days of battery life means fewer interruptions and more consistent sleep and recovery tracking.",
    ],
    relatedProductIds: ["nv-watch-x", "nv-watch-ultra", "nv-active-band"],
  },
];

export function getArticleBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug);
}
