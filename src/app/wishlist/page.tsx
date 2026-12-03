"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { useStore } from "@/store/useStore";
import { getProductById } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";

export default function WishlistPage() {
  const [mounted, setMounted] = useState(false);
  const wishlist = useStore((s) => s.wishlist);

  useEffect(() => {
    setMounted(true);
  }, []);

  const items = (mounted ? wishlist : [])
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <Container className="py-10 lg:py-16 space-y-8">
      <div>
        <span className="text-xs font-semibold uppercase tracking-widest text-[#FF6B00]">
          Saved Hardware
        </span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#F7F8FA] mt-1">
          Wishlist ({items.length})
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="bg-[#15181D] border border-[#2A2E35] rounded-2xl p-12 text-center space-y-4">
          <Heart className="w-10 h-10 text-[#30343B] mx-auto" />
          <p className="text-base font-semibold text-[#F7F8FA]">Your wishlist is empty.</p>
          <p className="text-sm text-[#9CA3AF]">
            Save products while browsing to compare or add them to your cart later.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-[#FF6B00] hover:bg-[#D95400] text-[#0B0D10] text-xs font-bold px-5 py-2.5 rounded-lg"
          >
            Continue Shopping <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </Container>
  );
}
