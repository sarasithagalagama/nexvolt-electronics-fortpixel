import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/products";
import { CATEGORIES } from "@/data/categories";
import { COLLECTIONS } from "@/data/collections";
import { JOURNAL_ARTICLES } from "@/data/journal";

export const dynamic = "force-static";

const BASE_URL = "https://nexvolt.fortpixel.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/shop",
    "/categories",
    "/new-arrivals",
    "/deals",
    "/collections",
    "/compare",
    "/compatibility",
    "/build-your-setup",
    "/search",
    "/wishlist",
    "/cart",
    "/checkout",
    "/account",
    "/account/orders",
    "/about",
    "/journal",
    "/support",
    "/contact",
    "/faq",
    "/shipping-returns",
    "/warranty-information",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
  }));

  const productRoutes = PRODUCTS.map((p) => ({
    url: `${BASE_URL}/shop/${p.slug}`,
    lastModified: new Date(),
  }));

  const categoryRoutes = CATEGORIES.map((c) => ({
    url: `${BASE_URL}/categories/${c.slug}`,
    lastModified: new Date(),
  }));

  const collectionRoutes = COLLECTIONS.map((c) => ({
    url: `${BASE_URL}/collections/${c.slug}`,
    lastModified: new Date(),
  }));

  const journalRoutes = JOURNAL_ARTICLES.map((a) => ({
    url: `${BASE_URL}/journal/${a.slug}`,
    lastModified: new Date(),
  }));

  return [
    ...staticRoutes,
    ...productRoutes,
    ...categoryRoutes,
    ...collectionRoutes,
    ...journalRoutes,
  ];
}
