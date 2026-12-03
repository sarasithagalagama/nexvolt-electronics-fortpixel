# NEXVOLT — Technology & Electronics

**Power your next.**

NEXVOLT is an independent consumer electronics e-commerce platform and technical product comparison concept designed and developed by **FortPixel** (`https://nexvolt.fortpixel.com/`).

## Visual Identity & Design System

- **Theme:** Full dark retail identity (`#0B0D10` Deep Onyx, `#15181D` Graphite, `#20242A` Elevated Surface)
- **Accent:** Electric Orange (`#FF6B00`)
- **Typography:** `Space Grotesk` (display) & `Manrope` (body)

## Technology Stack

- **Framework:** Next.js App Router (`output: "export"`)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **State & Persistence:** Zustand + `localStorage`
- **Forms & Validation:** React Hook Form + Zod
- **Icons:** Lucide React

## Key Features

- **32-Product Catalogue:** Centralized typed data across 8 categories (Audio, Smartphones, Wearables, Computing, Cameras, Gaming, Drones, Accessories) with colour and configuration variants, SKUs, and inventory.
- **Product Comparison (`/compare`):** Side-by-side comparison of up to 3 products in the same category with *Highlight Differences* and *Hide Identical Specs* controls.
- **Device Compatibility Checker (`/compatibility`):** Evaluates USB-C wattage, Qi/Qi2 wireless charging, and OS compatibility.
- **Build Your Setup (`/build-your-setup`):** Interactive multi-device bundle builder with 3 presets, 8% illustrative bundle discount, JSON export, and cart integration.
- **Cart, Wishlist & Demonstration Checkout:** Integer-cent calculations, `NEXTGEN10` promo code (10% off eligible items), illustrative shipping ($8 under $99, free at $99+), and local order previews.

## Local Development

```bash
npm install
npm run dev
```

## Cloudflare Static Deployment

The project is configured for Cloudflare Workers Static Assets:

- `next.config.ts`: `output: "export"`, `images: { unoptimized: true }`
- `wrangler.jsonc`: serves `./out` with `not_found_handling: "404-page"`

```bash
npm run build
```

---

Designed & Developed by [FortPixel](https://fortpixel.com/).
