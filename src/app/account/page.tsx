"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Heart, GitCompare, Bookmark, ClipboardList, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { useStore } from "@/store/useStore";
import { getProductById } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";

export default function AccountPage() {
  const [mounted, setMounted] = useState(false);
  const wishlist = useStore((s) => s.wishlist);
  const compareIds = useStore((s) => s.compareIds);
  const savedSetups = useStore((s) => s.savedSetups);
  const orderPreviews = useStore((s) => s.orderPreviews);
  const recentlyViewed = useStore((s) => s.recentlyViewed);

  useEffect(() => {
    setMounted(true);
  }, []);

  const recentProducts = (mounted ? recentlyViewed : [])
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 4);

  return (
    <Container className="py-10 lg:py-16 space-y-10">
      <div>
        <span className="text-xs font-semibold uppercase tracking-widest text-[#FF6B00]">
          Local Account Preview
        </span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#F7F8FA] mt-1">
          Shopping Overview
        </h1>
        <p className="text-sm text-[#9CA3AF] mt-2 max-w-2xl">
          Account features operate locally in your browser. No passwords or personal contact
          details are collected or stored externally.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          href="/wishlist"
          className="bg-[#15181D] border border-[#2A2E35] hover:border-[#FF6B00] rounded-2xl p-5 space-y-2 transition-colors"
        >
          <Heart className="w-5 h-5 text-[#FF6B00]" />
          <div className="font-display font-bold text-2xl text-[#F7F8FA]">
            {mounted ? wishlist.length : 0}
          </div>
          <div className="text-xs text-[#9CA3AF]">Saved Products</div>
        </Link>

        <Link
          href="/compare"
          className="bg-[#15181D] border border-[#2A2E35] hover:border-[#FF6B00] rounded-2xl p-5 space-y-2 transition-colors"
        >
          <GitCompare className="w-5 h-5 text-[#FF6B00]" />
          <div className="font-display font-bold text-2xl text-[#F7F8FA]">
            {mounted ? compareIds.length : 0}
          </div>
          <div className="text-xs text-[#9CA3AF]">Active Comparison</div>
        </Link>

        <Link
          href="/build-your-setup"
          className="bg-[#15181D] border border-[#2A2E35] hover:border-[#FF6B00] rounded-2xl p-5 space-y-2 transition-colors"
        >
          <Bookmark className="w-5 h-5 text-[#FF6B00]" />
          <div className="font-display font-bold text-2xl text-[#F7F8FA]">
            {mounted ? savedSetups.length : 0}
          </div>
          <div className="text-xs text-[#9CA3AF]">Saved Setups</div>
        </Link>

        <Link
          href="/account/orders"
          className="bg-[#15181D] border border-[#2A2E35] hover:border-[#FF6B00] rounded-2xl p-5 space-y-2 transition-colors"
        >
          <ClipboardList className="w-5 h-5 text-[#FF6B00]" />
          <div className="font-display font-bold text-2xl text-[#F7F8FA]">
            {mounted ? orderPreviews.length : 0}
          </div>
          <div className="text-xs text-[#9CA3AF]">Order Previews</div>
        </Link>
      </div>

      {recentProducts.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-xl text-[#F7F8FA]">
              Recently Viewed
            </h2>
            <Link
              href="/shop"
              className="text-xs font-semibold text-[#FF6B00] inline-flex items-center gap-1"
            >
              Browse Shop <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {recentProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </Container>
  );
}
