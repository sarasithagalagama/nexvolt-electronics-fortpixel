"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";

function SearchResultsInner() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQ);

  const trimmed = query.trim().toLowerCase();
  const results = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.shortDescription.toLowerCase().includes(trimmed) ||
          p.specs.some((s) => s.value.toLowerCase().includes(trimmed))
      )
    : PRODUCTS;

  return (
    <Container className="py-10 lg:py-16">
      <div className="max-w-2xl mb-8">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#F7F8FA]">
          Search Catalogue
        </h1>
        <div className="relative mt-4">
          <Search className="w-5 h-5 text-[#FF6B00] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by product name, category, or specification..."
            className="w-full bg-[#15181D] border border-[#30343B] rounded-xl pl-12 pr-4 py-3.5 text-sm text-[#F7F8FA] placeholder-[#9CA3AF] focus:outline-none focus:border-[#FF6B00]"
          />
        </div>
        <p className="text-xs text-[#9CA3AF] mt-2">
          Showing {results.length} {results.length === 1 ? "result" : "results"}
          {trimmed ? ` for "${query}"` : ""}
        </p>
      </div>

      {results.length === 0 ? (
        <div className="bg-[#15181D] border border-[#2A2E35] rounded-2xl p-12 text-center">
          <p className="text-base font-semibold text-[#F7F8FA]">No matching products found.</p>
          <p className="text-sm text-[#9CA3AF] mt-1">
            Try searching for Audio, Smartphones, Wearables, or Computing.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {results.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </Container>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-[#9CA3AF]">Loading search...</div>}>
      <SearchResultsInner />
    </Suspense>
  );
}
