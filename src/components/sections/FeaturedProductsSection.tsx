"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";

type TabKey = "featured" | "new" | "bestsellers" | "deals";

const TABS: { key: TabKey; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "new", label: "New Arrivals" },
  { key: "bestsellers", label: "Best Sellers" },
  { key: "deals", label: "Deals" },
];

export function FeaturedProductsSection() {
  const [activeTab, setActiveTab] = useState<TabKey>("featured");

  const filtered = PRODUCTS.filter((p) => {
    if (activeTab === "featured") return p.featured;
    if (activeTab === "new") return p.newArrival;
    if (activeTab === "bestsellers") return p.bestSeller;
    if (activeTab === "deals") return Boolean(p.originalPriceCents);
    return true;
  }).slice(0, 8);

  return (
    <section className="py-12 lg:py-16 bg-[#0B0D10] border-t border-[#1E2229]">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#FF6B00]">
              Curated Hardware
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#F7F8FA] mt-1">
              Technology worth upgrading to.
            </h2>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`px-3.5 py-2.5 min-h-[40px] rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  activeTab === tab.key
                    ? "bg-[#FF6B00] text-[#0B0D10]"
                    : "bg-[#15181D] text-[#B8BFC8] hover:text-[#F7F8FA] border border-[#2A2E35]"
                }`}
              >
                {tab.label}
              </button>
            ))}
            <Link
              href="/shop"
              className="ml-1 text-xs sm:text-sm font-semibold text-[#B8BFC8] hover:text-[#FF6B00] inline-flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
