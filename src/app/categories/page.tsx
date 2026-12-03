import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CATEGORIES } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import { SafeImage } from "@/components/ui/SafeImage";

export const metadata: Metadata = {
  title: "Categories",
  description: "Explore NEXVOLT product categories: Audio, Wearables, Smartphones, Computing, Cameras, Gaming, Drones, and Accessories.",
};

export default function CategoriesPage() {
  return (
    <Container className="py-10 lg:py-16">
      <div className="mb-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#FF6B00]">
          Catalogue Architecture
        </span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#F7F8FA] mt-1">
          All Categories
        </h1>
        <p className="text-sm sm:text-base text-[#B8BFC8] mt-2 max-w-2xl">
          Select a hardware category to explore specifications, variants, and compatible accessories.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {CATEGORIES.map((cat) => {
          const count = getProductsByCategory(cat.slug).length;
          return (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className="group bg-[#15181D] border border-[#2A2E35] hover:border-[#FF6B00] rounded-2xl overflow-hidden transition-colors flex flex-col"
            >
              <div className="aspect-[4/3] bg-[#101216] overflow-hidden">
                <SafeImage
                  src={cat.image}
                  alt={cat.name}
                  fallbackLabel={cat.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between">
                    <h2 className="font-display font-bold text-xl text-[#F7F8FA] group-hover:text-[#FF6B00] transition-colors">
                      {cat.name}
                    </h2>
                    <span className="text-xs font-semibold text-[#9CA3AF]">
                      {count} items
                    </span>
                  </div>
                  <p className="text-xs text-[#9CA3AF] mt-1.5 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF6B00]">
                  Explore {cat.name} <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </Container>
  );
}
