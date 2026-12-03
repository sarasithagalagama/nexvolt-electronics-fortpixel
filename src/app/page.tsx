import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { CategoryGrid } from "@/components/sections/CategoryGrid";
import { FeaturedProductsSection } from "@/components/sections/FeaturedProductsSection";
import { PromotionalBanner } from "@/components/sections/PromotionalBanner";
import { DiscoverySection } from "@/components/sections/DiscoverySection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoryGrid />
      <FeaturedProductsSection />
      <PromotionalBanner />
      <DiscoverySection />
    </>
  );
}
