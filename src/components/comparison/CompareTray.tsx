"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { GitCompare, X, ArrowRight } from "lucide-react";
import { useStore } from "@/store/useStore";
import { getProductById } from "@/data/products";
import { SafeImage } from "@/components/ui/SafeImage";

export function CompareTray() {
  const [mounted, setMounted] = useState(false);
  const compareIds = useStore((s) => s.compareIds);
  const removeCompare = useStore((s) => s.removeCompare);
  const clearCompare = useStore((s) => s.clearCompare);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || compareIds.length === 0) return null;

  const products = compareIds
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-24px)] max-w-3xl bg-[#15181D] border border-[#30343B] rounded-2xl shadow-2xl p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <GitCompare className="w-4 h-4 text-[#FF6B00] shrink-0" />
          <span className="text-xs sm:text-sm font-semibold text-[#F7F8FA]">
            Compare ({products.length}/3)
          </span>
        </div>

        <div className="flex items-center gap-2 flex-1 overflow-x-auto py-0.5">
          {products.map((p) => (
            <div
              key={p.id}
              className="inline-flex items-center gap-2 bg-[#20242A] border border-[#30343B] rounded-lg px-2.5 py-1.5 shrink-0"
            >
              <div className="w-6 h-6 rounded overflow-hidden bg-[#0B0D10]">
                <SafeImage
                  src={p.gallery[0]}
                  alt={p.name}
                  fallbackLabel={p.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xs text-[#F7F8FA] max-w-[110px] truncate">
                {p.name.replace("NEXVOLT ", "")}
              </span>
              <button
                type="button"
                onClick={() => removeCompare(p.id)}
                aria-label={`Remove ${p.name} from comparison`}
                className="text-[#9CA3AF] hover:text-[#FF6B00]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={clearCompare}
            className="text-xs text-[#9CA3AF] hover:text-[#F7F8FA] px-2 py-1.5"
          >
            Clear
          </button>
          <Link
            href="/compare"
            className="inline-flex items-center gap-1.5 bg-[#FF6B00] hover:bg-[#D95400] text-[#0B0D10] text-xs font-bold px-3.5 py-2 rounded-lg transition-colors"
          >
            Compare <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
