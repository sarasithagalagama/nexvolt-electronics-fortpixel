"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Heart, GitCompare, Eye, ShoppingBag } from "lucide-react";
import { Product } from "@/types/catalogue";
import { formatPrice, calculateDiscountPercent } from "@/lib/format";
import { useStore } from "@/store/useStore";
import { SafeImage } from "@/components/ui/SafeImage";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [mounted, setMounted] = useState(false);
  const [compareMsg, setCompareMsg] = useState<string | null>(null);

  const wishlist = useStore((s) => s.wishlist);
  const compareIds = useStore((s) => s.compareIds);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const toggleCompare = useStore((s) => s.toggleCompare);
  const addToCart = useStore((s) => s.addToCart);
  const setQuickViewProductId = useStore((s) => s.setQuickViewProductId);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isWishlisted = mounted && wishlist.includes(product.id);
  const isCompared = mounted && compareIds.includes(product.id);
  const discount = calculateDiscountPercent(product.priceCents, product.originalPriceCents);

  const handleCompare = () => {
    const res = toggleCompare(product.id);
    if (!res.ok && res.message) {
      setCompareMsg(res.message);
      setTimeout(() => setCompareMsg(null), 2500);
    }
  };

  const handleQuickAdd = () => {
    addToCart({
      productId: product.id,
      variantId: product.variants[0]?.id ?? "default",
      colorName: product.colors[0]?.name ?? "Standard",
      quantity: 1,
    });
  };

  return (
    <article className="group relative flex flex-col bg-[#15181D] border border-[#2A2E35] hover:border-[#3E444E] rounded-xl overflow-hidden transition-colors">
      {/* Image Area */}
      <div className="relative aspect-square bg-[#101216] overflow-hidden">
        <Link href={`/shop/${product.slug}`} className="block w-full h-full">
          <SafeImage
            src={product.gallery[0]}
            alt={product.name}
            fallbackLabel={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5">
          {product.newArrival && (
            <span className="px-2 py-0.5 rounded bg-[#FF6B00] text-[#0B0D10] text-[10px] font-bold uppercase tracking-wider">
              New
            </span>
          )}
          {discount && (
            <span className="px-2 py-0.5 rounded bg-[#20242A] border border-[#FF6B00]/50 text-[#FF9A4D] text-[10px] font-bold uppercase tracking-wider">
              -{discount}%
            </span>
          )}
        </div>

        {/* Action Overlay Buttons */}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            className={`p-2 rounded-lg border transition-colors ${
              isWishlisted
                ? "bg-[#FF6B00] border-[#FF6B00] text-[#0B0D10]"
                : "bg-[#0B0D10]/80 border-[#30343B] text-[#F7F8FA] hover:border-[#FF6B00] hover:text-[#FF6B00]"
            }`}
          >
            <Heart className="w-3.5 h-3.5" fill={isWishlisted ? "currentColor" : "none"} />
          </button>

          <button
            type="button"
            onClick={handleCompare}
            aria-label={isCompared ? "Remove from comparison" : "Add to comparison"}
            className={`p-2 rounded-lg border transition-colors ${
              isCompared
                ? "bg-[#FF6B00] border-[#FF6B00] text-[#0B0D10]"
                : "bg-[#0B0D10]/80 border-[#30343B] text-[#F7F8FA] hover:border-[#FF6B00] hover:text-[#FF6B00]"
            }`}
          >
            <GitCompare className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setQuickViewProductId(product.id)}
            aria-label="Quick view"
            className="p-2 rounded-lg bg-[#0B0D10]/80 border border-[#30343B] text-[#F7F8FA] hover:border-[#FF6B00] hover:text-[#FF6B00] transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
        </div>

        {compareMsg && (
          <div className="absolute inset-x-2 bottom-2 bg-[#0B0D10]/95 border border-[#FF6B00] text-[#F7F8FA] text-[11px] px-2.5 py-1.5 rounded-lg text-center">
            {compareMsg}
          </div>
        )}
      </div>

      {/* Info Area */}
      <div className="p-3.5 sm:p-4 flex flex-col flex-1">
        <span className="text-[11px] font-medium uppercase tracking-wider text-[#9CA3AF]">
          {product.category}
        </span>

        <Link
          href={`/shop/${product.slug}`}
          className="mt-1 font-display font-semibold text-[13px] sm:text-base text-[#F7F8FA] hover:text-[#FF6B00] transition-colors line-clamp-1"
        >
          {product.name}
        </Link>

        <p className="mt-1 text-[11px] sm:text-xs text-[#B8BFC8] line-clamp-2 flex-1">
          {product.shortDescription}
        </p>

        <div className="mt-3 pt-3 border-t border-[#22262E] flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="font-display font-bold text-base sm:text-lg text-[#F7F8FA]">
              {formatPrice(product.priceCents)}
            </span>
            {product.originalPriceCents && (
              <span className="text-xs text-[#9CA3AF] line-through">
                {formatPrice(product.originalPriceCents)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            className="inline-flex items-center gap-1.5 bg-[#FF6B00] hover:bg-[#D95400] text-[#0B0D10] text-xs font-bold px-3 py-2 rounded-lg transition-colors shrink-0"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}
