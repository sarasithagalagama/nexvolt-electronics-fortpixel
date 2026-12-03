"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Heart,
  GitCompare,
  ShoppingBag,
  Check,
  ChevronRight,
  Cpu,
  Package,
  Plus,
  Minus,
} from "lucide-react";
import { Product } from "@/types/catalogue";
import { formatPrice, calculateDiscountPercent } from "@/lib/format";
import { useStore } from "@/store/useStore";
import { SafeImage } from "@/components/ui/SafeImage";
import { ProductCard } from "@/components/products/ProductCard";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0]?.id ?? ""
  );
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name ?? ""
  );
  const [quantity, setQuantity] = useState(1);
  const [mounted, setMounted] = useState(false);
  const [compareFeedback, setCompareFeedback] = useState<string | null>(null);

  const wishlist = useStore((s) => s.wishlist);
  const compareIds = useStore((s) => s.compareIds);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const toggleCompare = useStore((s) => s.toggleCompare);
  const addToCart = useStore((s) => s.addToCart);
  const addRecentlyViewed = useStore((s) => s.addRecentlyViewed);

  useEffect(() => {
    setMounted(true);
    addRecentlyViewed(product.id);
  }, [product.id, addRecentlyViewed]);

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) || product.variants[0];
  const discount = calculateDiscountPercent(
    activeVariant.priceCents,
    activeVariant.originalPriceCents
  );
  const isWishlisted = mounted && wishlist.includes(product.id);
  const isCompared = mounted && compareIds.includes(product.id);

  const handleAdd = () => {
    addToCart({
      productId: product.id,
      variantId: activeVariant.id,
      colorName: selectedColor,
      quantity,
    });
  };

  const handleCompare = () => {
    const res = toggleCompare(product.id);
    if (!res.ok && res.message) {
      setCompareFeedback(res.message);
      setTimeout(() => setCompareFeedback(null), 3000);
    }
  };

  return (
    <div className="py-8 lg:py-12 space-y-16">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#9CA3AF]">
        <Link href="/" className="hover:text-[#FF6B00]">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href={`/categories/${product.category}`} className="capitalize hover:text-[#FF6B00]">
          {product.category}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#F7F8FA] font-medium truncate">{product.name}</span>
      </nav>

      {/* Main Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Gallery */}
        <div className="lg:col-span-6 space-y-3">
          <div className="aspect-square rounded-2xl overflow-hidden bg-[#15181D] border border-[#2A2E35]">
            <SafeImage
              src={product.gallery[selectedImageIdx] || product.gallery[0]}
              alt={product.name}
              fallbackLabel={product.name}
              priority
              className="w-full h-full object-cover"
            />
          </div>
          {product.gallery.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.gallery.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`aspect-square rounded-xl overflow-hidden border transition-colors bg-[#15181D] ${
                    selectedImageIdx === idx
                      ? "border-[#FF6B00]"
                      : "border-[#2A2E35] hover:border-[#9CA3AF]"
                  }`}
                >
                  <SafeImage
                    src={img}
                    alt={`${product.name} view ${idx + 1}`}
                    fallbackLabel={`View ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#FF6B00]">
                {product.category} &middot; {product.subcategory}
              </span>
              <span className="text-xs text-[#9CA3AF]">SKU: {activeVariant.sku}</span>
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#F7F8FA] mt-2">
              {product.name}
            </h1>
            <p className="text-sm sm:text-base text-[#B8BFC8] mt-3 leading-relaxed">
              {product.fullDescription}
            </p>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 pb-5 border-b border-[#22262E]">
            <span className="font-display font-bold text-3xl text-[#F7F8FA]">
              {formatPrice(activeVariant.priceCents)}
            </span>
            {activeVariant.originalPriceCents && (
              <span className="text-base text-[#9CA3AF] line-through">
                {formatPrice(activeVariant.originalPriceCents)}
              </span>
            )}
            {discount && (
              <span className="px-2.5 py-0.5 rounded bg-[#FF6B00]/15 border border-[#FF6B00]/40 text-xs font-bold text-[#FF9A4D]">
                Save {discount}%
              </span>
            )}
          </div>

          {/* Colors */}
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] block mb-2.5">
              Colour: <span className="text-[#F7F8FA]">{selectedColor}</span>
            </span>
            <div className="flex flex-wrap gap-2.5">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setSelectedColor(c.name)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-medium transition-colors ${
                    selectedColor === c.name
                      ? "border-[#FF6B00] bg-[#20242A] text-[#F7F8FA]"
                      : "border-[#30343B] bg-[#15181D] text-[#B8BFC8] hover:border-[#9CA3AF]"
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-white/20"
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
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] block mb-2.5">
                Configuration
              </span>
              <div className="flex flex-wrap gap-2.5">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariantId(v.id)}
                    className={`px-4 py-2.5 rounded-xl border text-xs font-semibold transition-colors ${
                      selectedVariantId === v.id
                        ? "border-[#FF6B00] bg-[#20242A] text-[#F7F8FA]"
                        : "border-[#30343B] bg-[#15181D] text-[#B8BFC8] hover:border-[#9CA3AF]"
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Inventory & Quantity */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center border border-[#30343B] rounded-xl bg-[#15181D]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="p-3 text-[#B8BFC8] hover:text-[#F7F8FA]"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-4 text-sm font-bold text-[#F7F8FA]">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(activeVariant.stock, q + 1))}
                aria-label="Increase quantity"
                className="p-3 text-[#B8BFC8] hover:text-[#F7F8FA]"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <span className="text-xs font-medium text-[#FF9A4D]">
              {activeVariant.stock > 0
                ? `${activeVariant.stock} units available in catalogue`
                : "Currently unavailable"}
            </span>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={handleAdd}
              disabled={activeVariant.stock === 0}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-[#FF6B00] hover:bg-[#D95400] disabled:opacity-50 text-[#0B0D10] font-bold text-sm py-3.5 px-6 rounded-xl transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Cart
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              className={`inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border text-sm font-semibold transition-colors ${
                isWishlisted
                  ? "border-[#FF6B00] bg-[#FF6B00]/15 text-[#FF6B00]"
                  : "border-[#30343B] bg-[#15181D] text-[#F7F8FA] hover:border-[#FF6B00]"
              }`}
            >
              <Heart className="w-4 h-4" fill={isWishlisted ? "currentColor" : "none"} />
              <span>{isWishlisted ? "Saved" : "Wishlist"}</span>
            </button>
            <button
              type="button"
              onClick={handleCompare}
              className={`inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border text-sm font-semibold transition-colors ${
                isCompared
                  ? "border-[#FF6B00] bg-[#FF6B00]/15 text-[#FF6B00]"
                  : "border-[#30343B] bg-[#15181D] text-[#F7F8FA] hover:border-[#FF6B00]"
              }`}
            >
              <GitCompare className="w-4 h-4" />
              <span>{isCompared ? "Comparing" : "Compare"}</span>
            </button>
          </div>
          {compareFeedback && (
            <p className="text-xs text-[#FF9A4D]">{compareFeedback}</p>
          )}

          {/* Highlights */}
          <div className="bg-[#15181D] border border-[#2A2E35] rounded-2xl p-5 space-y-2.5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
              Key Highlights
            </h2>
            <ul className="space-y-2">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2.5 text-sm text-[#F7F8FA]">
                  <Check className="w-4 h-4 text-[#FF6B00] shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Technical Specifications & What's Included */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 bg-[#15181D] border border-[#2A2E35] rounded-2xl p-6">
          <h2 className="font-display font-bold text-xl text-[#F7F8FA] mb-5">
            Technical Specifications
          </h2>
          <div className="divide-y divide-[#22262E]">
            {product.specs.map((spec) => {
              const overrideVal = activeVariant.specsOverride?.[spec.key];
              return (
                <div
                  key={spec.key}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm"
                >
                  <span className="text-[#9CA3AF] font-medium">{spec.label}</span>
                  <span className="sm:col-span-2 text-[#F7F8FA] font-medium">
                    {overrideVal ?? spec.value}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-[#15181D] border border-[#2A2E35] rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#FF6B00]">
              <Package className="w-4 h-4" />
              <h3 className="font-display font-semibold text-base text-[#F7F8FA]">
                What&apos;s Included
              </h3>
            </div>
            <ul className="space-y-2 text-sm text-[#B8BFC8]">
              <li>&bull; {product.name}</li>
              {product.includedAccessories.map((acc) => (
                <li key={acc}>&bull; {acc}</li>
              ))}
            </ul>
          </div>

          <div className="bg-[#15181D] border border-[#2A2E35] rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#FF6B00]">
              <Cpu className="w-4 h-4" />
              <h3 className="font-display font-semibold text-base text-[#F7F8FA]">
                Compatibility Profile
              </h3>
            </div>
            <p className="text-xs text-[#B8BFC8]">
              Connector: <strong className="text-[#F7F8FA]">{product.compatibility.connector}</strong>
              {product.compatibility.chargingWattage
                ? ` · ${product.compatibility.chargingWattage}W`
                : ""}
            </p>
            {product.compatibility.osFamily && (
              <p className="text-xs text-[#9CA3AF]">
                Supported OS: {product.compatibility.osFamily.join(", ")}
              </p>
            )}
            <Link
              href="/compatibility"
              className="inline-block text-xs font-semibold text-[#FF6B00] hover:text-[#FF9A4D] pt-1"
            >
              Open Compatibility Checker &rarr;
            </Link>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="space-y-5">
          <h2 className="font-display font-bold text-2xl text-[#F7F8FA]">
            Compatible &amp; Related Hardware
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedProducts.map((rp) => (
              <ProductCard key={rp.id} product={rp} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
