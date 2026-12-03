"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { X, ShoppingBag, ArrowRight, Check } from "lucide-react";
import { useStore } from "@/store/useStore";
import { getProductById } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { SafeImage } from "@/components/ui/SafeImage";

export function QuickViewModal() {
  const quickViewProductId = useStore((s) => s.quickViewProductId);
  const setQuickViewProductId = useStore((s) => s.setQuickViewProductId);
  const addToCart = useStore((s) => s.addToCart);

  const product = quickViewProductId ? getProductById(quickViewProductId) : undefined;
  const [selectedVariantId, setSelectedVariantId] = useState("");
  const [selectedColor, setSelectedColor] = useState("");

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0]?.id ?? "");
      setSelectedColor(product.colors[0]?.name ?? "");
    }
  }, [product]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) || product.variants[0];

  const handleAdd = () => {
    addToCart({
      productId: product.id,
      variantId: activeVariant.id,
      colorName: selectedColor,
      quantity: 1,
    });
    setQuickViewProductId(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/80"
        onClick={() => setQuickViewProductId(null)}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-label={`Quick view ${product.name}`}
        className="relative w-full max-w-3xl bg-[#15181D] border border-[#30343B] rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2"
      >
        <button
          type="button"
          onClick={() => setQuickViewProductId(null)}
          aria-label="Close quick view"
          className="absolute top-3 right-3 z-10 p-2 rounded-lg bg-[#0B0D10]/80 text-[#B8BFC8] hover:text-[#F7F8FA]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-square bg-[#0B0D10]">
          <SafeImage
            src={product.gallery[0]}
            alt={product.name}
            fallbackLabel={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#FF6B00]">
              {product.category} &middot; {product.subcategory}
            </span>
            <h2 className="font-display font-bold text-2xl text-[#F7F8FA]">
              {product.name}
            </h2>
            <div className="flex items-baseline gap-2.5">
              <span className="font-display font-bold text-2xl text-[#F7F8FA]">
                {formatPrice(activeVariant.priceCents)}
              </span>
              {activeVariant.originalPriceCents && (
                <span className="text-sm text-[#9CA3AF] line-through">
                  {formatPrice(activeVariant.originalPriceCents)}
                </span>
              )}
            </div>
            <p className="text-sm text-[#B8BFC8] leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Colors */}
            <div>
              <span className="text-xs font-semibold text-[#9CA3AF] block mb-2">
                Colour: <span className="text-[#F7F8FA]">{selectedColor}</span>
              </span>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium ${
                      selectedColor === c.name
                        ? "border-[#FF6B00] bg-[#20242A] text-[#F7F8FA]"
                        : "border-[#30343B] text-[#B8BFC8] hover:border-[#9CA3AF]"
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-white/20"
                      style={{ backgroundColor: c.hex }}
                    />
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Variants */}
            {product.variants.length > 1 && (
              <div>
                <span className="text-xs font-semibold text-[#9CA3AF] block mb-2">
                  Configuration
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVariantId(v.id)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-medium ${
                        selectedVariantId === v.id
                          ? "border-[#FF6B00] bg-[#20242A] text-[#F7F8FA]"
                          : "border-[#30343B] text-[#B8BFC8] hover:border-[#9CA3AF]"
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <ul className="space-y-1.5 pt-1">
              {product.highlights.slice(0, 3).map((h) => (
                <li key={h} className="flex items-center gap-2 text-xs text-[#B8BFC8]">
                  <Check className="w-3.5 h-3.5 text-[#FF6B00] shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5 pt-2">
            <button
              type="button"
              onClick={handleAdd}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#FF6B00] hover:bg-[#D95400] text-[#0B0D10] font-bold text-sm py-3 rounded-xl transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Cart
            </button>
            <Link
              href={`/shop/${product.slug}`}
              onClick={() => setQuickViewProductId(null)}
              className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#B8BFC8] hover:text-[#FF6B00] py-2"
            >
              View Full Specifications <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
