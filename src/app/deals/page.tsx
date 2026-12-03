import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { CatalogueBrowser } from "@/components/shop/CatalogueBrowser";
import { PRODUCTS } from "@/data/products";

export const metadata: Metadata = {
  title: "Deals & Offers",
  description: "Explore illustrative seasonal offers and use code NEXTGEN10 on eligible NEXVOLT hardware.",
};

export default function DealsPage() {
  const dealProducts = PRODUCTS.filter((p) => Boolean(p.originalPriceCents));
  return (
    <Container>
      <CatalogueBrowser
        title="Deals &amp; Seasonal Offers"
        description="Configured promotional pricing on select hardware. Apply code NEXTGEN10 in cart for an additional 10% off eligible products."
        initialProducts={dealProducts}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Deals" }]}
      />
    </Container>
  );
}
