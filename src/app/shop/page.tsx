import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { CatalogueBrowser } from "@/components/shop/CatalogueBrowser";
import { PRODUCTS } from "@/data/products";

export const metadata: Metadata = {
  title: "Shop All Technology",
  description: "Browse the complete NEXVOLT catalogue of audio, smartphones, wearables, computing, cameras, gaming, and drones.",
};

export default function ShopPage() {
  return (
    <Container>
      <CatalogueBrowser
        title="Shop All Technology"
        description="Explore precision-engineered hardware across eight specialized categories."
        initialProducts={PRODUCTS}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Shop" }]}
      />
    </Container>
  );
}
