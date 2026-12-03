"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { GitCompare, X, ShoppingBag, Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { useStore } from "@/store/useStore";
import { PRODUCTS, getProductById } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { SafeImage } from "@/components/ui/SafeImage";

export default function ComparePage() {
  const [mounted, setMounted] = useState(false);
  const [highlightDiff, setHighlightDiff] = useState(true);
  const [hideIdentical, setHideIdentical] = useState(false);

  const compareIds = useStore((s) => s.compareIds);
  const toggleCompare = useStore((s) => s.toggleCompare);
  const removeCompare = useStore((s) => s.removeCompare);
  const clearCompare = useStore((s) => s.clearCompare);
  const addToCart = useStore((s) => s.addToCart);

  useEffect(() => {
    setMounted(true);
  }, []);

  const products = useMemo(
    () =>
      (mounted ? compareIds : [])
        .map((id) => getProductById(id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [mounted, compareIds]
  );

  const specKeys = useMemo(() => {
    const map = new Map<string, string>();
    for (const p of products) {
      for (const s of p.specs) {
        if (!map.has(s.key)) map.set(s.key, s.label);
      }
    }
    return Array.from(map.entries()).map(([key, label]) => ({ key, label }));
  }, [products]);

  const activeCategory = products[0]?.category;
  const availableToAdd = activeCategory
    ? PRODUCTS.filter((p) => p.category === activeCategory && !compareIds.includes(p.id))
    : PRODUCTS.slice(0, 6);

  return (
    <Container className="py-10 lg:py-16 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#FF6B00]">
            Technical Analysis
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#F7F8FA] mt-1">
            Product Comparison
          </h1>
          <p className="text-sm text-[#B8BFC8] mt-1.5">
            Compare up to three products within the same category side by side.
          </p>
        </div>

        {products.length > 0 && (
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setHighlightDiff((v) => !v)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                highlightDiff
                  ? "border-[#FF6B00] bg-[#FF6B00]/15 text-[#FF9A4D]"
                  : "border-[#30343B] bg-[#15181D] text-[#B8BFC8]"
              }`}
            >
              Highlight Differences
            </button>
            <button
              type="button"
              onClick={() => setHideIdentical((v) => !v)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                hideIdentical
                  ? "border-[#FF6B00] bg-[#FF6B00]/15 text-[#FF9A4D]"
                  : "border-[#30343B] bg-[#15181D] text-[#B8BFC8]"
              }`}
            >
              Hide Identical Specs
            </button>
            <button
              type="button"
              onClick={clearCompare}
              className="px-3.5 py-2 rounded-lg text-xs font-semibold border border-[#30343B] text-[#9CA3AF] hover:text-[#F7F8FA]"
            >
              Clear All
            </button>
          </div>
        )}
      </div>

      {products.length === 0 ? (
        <div className="bg-[#15181D] border border-[#2A2E35] rounded-2xl p-10 text-center space-y-4">
          <GitCompare className="w-10 h-10 text-[#FF6B00] mx-auto" />
          <h2 className="font-display font-semibold text-xl text-[#F7F8FA]">
            No products selected for comparison
          </h2>
          <p className="text-sm text-[#9CA3AF] max-w-md mx-auto">
            Select up to three products from the same category using the compare button on any
            product card, or add one below.
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {PRODUCTS.slice(0, 4).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => toggleCompare(p.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#20242A] hover:border-[#FF6B00] border border-[#30343B] text-xs font-medium text-[#F7F8FA]"
              >
                <Plus className="w-3.5 h-3.5 text-[#FF6B00]" />
                {p.name.replace("NEXVOLT ", "")}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {products.length < 3 && availableToAdd.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 bg-[#15181D] border border-[#2A2E35] rounded-xl p-3.5">
              <span className="text-xs font-semibold text-[#9CA3AF] mr-1">
                Add to compare ({activeCategory}):
              </span>
              {availableToAdd.slice(0, 4).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => toggleCompare(p.id)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#20242A] hover:border-[#FF6B00] border border-[#30343B] text-xs text-[#F7F8FA]"
                >
                  <Plus className="w-3 h-3 text-[#FF6B00]" />
                  {p.name.replace("NEXVOLT ", "")}
                </button>
              ))}
            </div>
          )}

          <div className="overflow-x-auto rounded-2xl border border-[#2A2E35] bg-[#15181D]">
            <table className="w-full min-w-[640px] text-left border-collapse">
              <thead>
                <tr className="border-b border-[#2A2E35]">
                  <th className="p-4 w-48 text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] align-top">
                    Specification
                  </th>
                  {products.map((p) => (
                    <th key={p.id} className="p-4 align-top min-w-[200px]">
                      <div className="space-y-3">
                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={() => removeCompare(p.id)}
                            aria-label={`Remove ${p.name}`}
                            className="p-1 text-[#9CA3AF] hover:text-[#FF6B00]"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <Link
                          href={`/shop/${p.slug}`}
                          className="block aspect-square max-w-[160px] rounded-xl overflow-hidden bg-[#101216] border border-[#2A2E35]"
                        >
                          <SafeImage
                            src={p.gallery[0]}
                            alt={p.name}
                            fallbackLabel={p.name}
                            className="w-full h-full object-cover"
                          />
                        </Link>
                        <div>
                          <Link
                            href={`/shop/${p.slug}`}
                            className="font-display font-bold text-base text-[#F7F8FA] hover:text-[#FF6B00] block"
                          >
                            {p.name}
                          </Link>
                          <span className="font-display font-bold text-lg text-[#FF6B00] block mt-1">
                            {formatPrice(p.priceCents)}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            addToCart({
                              productId: p.id,
                              variantId: p.variants[0]?.id ?? "default",
                              colorName: p.colors[0]?.name ?? "Standard",
                              quantity: 1,
                            })
                          }
                          className="inline-flex items-center gap-1.5 bg-[#FF6B00] hover:bg-[#D95400] text-[#0B0D10] text-xs font-bold px-3.5 py-2 rounded-lg"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          Add to Cart
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#22262E] text-sm">
                {specKeys.map(({ key, label }) => {
                  const values = products.map(
                    (p) => p.specs.find((s) => s.key === key)?.value ?? "—"
                  );
                  const allSame = values.every((v) => v === values[0]);
                  if (hideIdentical && allSame) return null;

                  return (
                    <tr
                      key={key}
                      className={
                        highlightDiff && !allSame ? "bg-[#FF6B00]/[0.04]" : ""
                      }
                    >
                      <td className="p-4 text-xs font-semibold text-[#9CA3AF]">
                        {label}
                      </td>
                      {values.map((val, idx) => (
                        <td
                          key={`${key}-${idx}`}
                          className={`p-4 text-sm ${
                            highlightDiff && !allSame
                              ? "text-[#F7F8FA] font-semibold"
                              : "text-[#B8BFC8]"
                          }`}
                        >
                          {val}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </Container>
  );
}
