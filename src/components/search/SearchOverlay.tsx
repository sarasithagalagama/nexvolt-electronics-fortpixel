"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X, Clock, ArrowRight, Trash2 } from "lucide-react";
import { useStore } from "@/store/useStore";
import { PRODUCTS } from "@/data/products";
import { CATEGORIES } from "@/data/categories";
import { formatPrice } from "@/lib/format";
import { SafeImage } from "@/components/ui/SafeImage";

export function SearchOverlay() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const searchOpen = useStore((s) => s.searchOpen);
  const setSearchOpen = useStore((s) => s.setSearchOpen);
  const recentSearches = useStore((s) => s.recentSearches);
  const addRecentSearch = useStore((s) => s.addRecentSearch);
  const clearRecentSearches = useStore((s) => s.clearRecentSearches);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(!searchOpen);
      } else if (e.key === "Escape" && searchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen, setSearchOpen]);

  if (!searchOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.shortDescription.toLowerCase().includes(trimmed) ||
          p.specs.some((s) => s.value.toLowerCase().includes(trimmed))
      ).slice(0, 6)
    : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    addRecentSearch(query.trim());
    setSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
      <div
        className="fixed inset-0 bg-black/80"
        onClick={() => setSearchOpen(false)}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-label="Global Search"
        className="relative w-full max-w-2xl bg-[#15181D] border border-[#30343B] rounded-2xl shadow-2xl overflow-hidden"
      >
        <form onSubmit={handleSubmit} className="flex items-center px-4 border-b border-[#30343B]">
          <Search className="w-5 h-5 text-[#FF6B00] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search headphones, smartphones, laptops, specs..."
            className="w-full bg-transparent px-3 py-4 text-sm sm:text-base text-[#F7F8FA] placeholder-[#9CA3AF] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="p-1.5 text-[#9CA3AF] hover:text-[#F7F8FA]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="ml-2 p-1.5 rounded-lg text-[#9CA3AF] hover:text-[#F7F8FA]"
          >
            <X className="w-5 h-5" />
          </button>
        </form>

        <div className="p-5 max-h-[65vh] overflow-y-auto space-y-6">
          {trimmed ? (
            matches.length > 0 ? (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
                    Matching Products
                  </span>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="text-xs font-semibold text-[#FF6B00] hover:text-[#FF9A4D] inline-flex items-center gap-1"
                  >
                    View all results <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="space-y-2">
                  {matches.map((p) => (
                    <Link
                      key={p.id}
                      href={`/shop/${p.slug}`}
                      onClick={() => {
                        addRecentSearch(query.trim());
                        setSearchOpen(false);
                      }}
                      className="flex items-center gap-3 p-2.5 rounded-xl bg-[#20242A]/60 hover:bg-[#20242A] border border-transparent hover:border-[#30343B] transition-colors"
                    >
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#0B0D10] shrink-0">
                        <SafeImage
                          src={p.gallery[0]}
                          alt={p.name}
                          fallbackLabel={p.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-[#F7F8FA] truncate">
                          {p.name}
                        </div>
                        <div className="text-xs text-[#9CA3AF] capitalize">
                          {p.category} &middot; {p.subcategory}
                        </div>
                      </div>
                      <div className="text-sm font-bold text-[#F7F8FA]">
                        {formatPrice(p.priceCents)}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-sm text-[#F7F8FA] font-medium mb-1">
                  No products found for &ldquo;{query}&rdquo;
                </p>
                <p className="text-xs text-[#9CA3AF]">
                  Try searching for a category like Audio, Smartphones, or Computing.
                </p>
              </div>
            )
          ) : (
            <>
              {recentSearches.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
                      Recent Searches
                    </span>
                    <button
                      type="button"
                      onClick={clearRecentSearches}
                      className="text-xs text-[#9CA3AF] hover:text-[#FF6B00] inline-flex items-center gap-1"
                    >
                      <Trash2 className="w-3 h-3" /> Clear
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {recentSearches.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setQuery(term)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#20242A] hover:bg-[#30343B] text-xs text-[#F7F8FA]"
                      >
                        <Clock className="w-3 h-3 text-[#FF6B00]" />
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] block mb-2.5">
                  Browse Categories
                </span>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/categories/${cat.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="px-3 py-1.5 rounded-lg bg-[#20242A] hover:border-[#FF6B00] border border-[#30343B] text-xs font-medium text-[#B8BFC8] hover:text-[#F7F8FA] transition-colors"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
