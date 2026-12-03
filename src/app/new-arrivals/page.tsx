import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { CatalogueBrowser } from "@/components/shop/CatalogueBrowser";
import { PRODUCTS } from "@/data/products";

export const metadata: Metadata = {
  title: "New Arrivals",
  description: "Explore the latest NEXVOLT hardware releases across audio, smartphones, wearables, and computing.",
};

export default function NewArrivalsPage() {
  const newProducts = PRODUCTS.filter((p) => p.newArrival);
  return (
    <Container>
      <CatalogueBrowser
        title="New Arrivals"
        description="Our newest hardware releases engineered for performance and daily precision."
        initialProducts={newProducts}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "New Arrivals" }]}
      />
    </Container>
  );
}
