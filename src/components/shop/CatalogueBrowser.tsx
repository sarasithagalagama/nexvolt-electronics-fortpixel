"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  SlidersHorizontal,
  X,
  Grid,
  List,
  Search,
  ChevronRight,
} from "lucide-react";
import { Product, CategorySlug } from "@/types/catalogue";
import { CATEGORIES } from "@/data/categories";
import { ProductCard } from "@/components/products/ProductCard";
import { formatPrice } from "@/lib/format";
import { SafeImage } from "@/components/ui/SafeImage";
import { useStore } from "@/store/useStore";

interface CatalogueBrowserProps {
  title: string;
  description?: string;
  initialProducts: Product[];
  fixedCategory?: CategorySlug;
  breadcrumbs: { label: string; href?: string }[];
}

type SortOption = "featured" | "price-asc" | "price-desc" | "name";

export function CatalogueBrowser({
  title,
  description,
  initialProducts,
  fixedCategory,
  breadcrumbs,
}: CatalogueBrowserProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>(fixedCategory ?? "all");
  const [maxPriceDollars, setMaxPriceDollars] = useState<number>(2000);
  const [onlyDeals, setOnlyDeals] = useState(false);
  const [onlyNew, setOnlyNew] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const addToCart = useStore((s) => s.addToCart);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = initialProducts.filter((p) => {
      if (!fixedCategory && selectedCategory !== "all" && p.category !== selectedCategory) {
        return false;
      }
      if (p.priceCents > maxPriceDollars * 100) return false;
      if (onlyDeals && !p.originalPriceCents) return false;
      if (onlyNew && !p.newArrival) return false;
      if (q) {
        const match =
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.specs.some((s) => s.value.toLowerCase().includes(q));
        if (!match) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") return a.priceCents - b.priceCents;
      if (sortBy === "price-desc") return b.priceCents - a.priceCents;
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return Number(b.featured) - Number(a.featured);
    });
  }, [
    initialProducts,
    fixedCategory,
    selectedCategory,
    maxPriceDollars,
    onlyDeals,
    onlyNew,
    searchQuery,
    sortBy,
  ]);

  const clearFilters = () => {
    setSearchQuery("");
    if (!fixedCategory) setSelectedCategory("all");
    setMaxPriceDollars(2000);
    setOnlyDeals(false);
    setOnlyNew(false);
  };

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    (!fixedCategory && selectedCategory !== "all") ||
    maxPriceDollars < 2000 ||
    onlyDeals ||
    onlyNew;

  const FilterControls = () => (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <label className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] block mb-2">
          Filter by keyword
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-[#9CA3AF] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Name, spec, feature..."
            className="w-full bg-[#0B0D10] border border-[#30343B] rounded-lg pl-9 pr-3 py-2 text-xs text-[#F7F8FA] placeholder-[#9CA3AF] focus:outline-none focus:border-[#FF6B00]"
          />
        </div>
      </div>

      {/* Category */}
      {!fixedCategory && (
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] block mb-2.5">
            Category
          </span>
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                selectedCategory === "all"
                  ? "bg-[#FF6B00] text-[#0B0D10] font-bold"
                  : "text-[#B8BFC8] hover:bg-[#20242A]"
              }`}
            >
              All Categories
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => setSelectedCategory(c.slug)}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  selectedCategory === c.slug
                    ? "bg-[#FF6B00] text-[#0B0D10] font-bold"
                    : "text-[#B8BFC8] hover:bg-[#20242A]"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Price */}
      <div>
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="font-semibold uppercase tracking-wider text-[#9CA3AF]">Max Price</span>
          <span className="font-bold text-[#FF6B00]">${maxPriceDollars}</span>
        </div>
        <input
          type="range"
          min={50}
          max={2000}
          step={50}
          value={maxPriceDollars}
          onChange={(e) => setMaxPriceDollars(Number(e.target.value))}
          className="w-full accent-[#FF6B00]"
        />
      </div>

      {/* Toggles */}
      <div className="space-y-2.5 pt-2 border-t border-[#22262E]">
        <label className="flex items-center gap-2.5 text-xs text-[#F7F8FA] cursor-pointer">
          <input
            type="checkbox"
            checked={onlyDeals}
            onChange={(e) => setOnlyDeals(e.target.checked)}
            className="accent-[#FF6B00] w-4 h-4 rounded"
          />
          <span>Special Offers Only</span>
        </label>
        <label className="flex items-center gap-2.5 text-xs text-[#F7F8FA] cursor-pointer">
          <input
            type="checkbox"
            checked={onlyNew}
            onChange={(e) => setOnlyNew(e.target.checked)}
            className="accent-[#FF6B00] w-4 h-4 rounded"
          />
          <span>New Arrivals Only</span>
        </label>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearFilters}
          className="w-full py-2 rounded-lg border border-[#30343B] hover:border-[#FF6B00] text-xs font-semibold text-[#F7F8FA] transition-colors"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="py-8 lg:py-12">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#9CA3AF] mb-4">
        {breadcrumbs.map((b, idx) => (
          <React.Fragment key={b.label}>
            {idx > 0 && <ChevronRight className="w-3.5 h-3.5" />}
            {b.href ? (
              <Link href={b.href} className="hover:text-[#FF6B00] transition-colors">
                {b.label}
              </Link>
            ) : (
              <span className="text-[#F7F8FA] font-medium">{b.label}</span>
            )}
          </React.Fragment>
        ))}
      </nav>

      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#F7F8FA]">{title}</h1>
        {description && (
          <p className="text-sm sm:text-base text-[#B8BFC8] mt-2 max-w-2xl">{description}</p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="bg-[#15181D] border border-[#2A2E35] rounded-2xl p-5 sticky top-6">
            <h2 className="font-display font-semibold text-sm text-[#F7F8FA] mb-4">
              Filters
            </h2>
            <FilterControls />
          </div>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-9 space-y-5">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#15181D] border border-[#2A2E35] rounded-xl p-3 sm:px-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#20242A] text-xs font-semibold text-[#F7F8FA]"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#FF6B00]" />
                Filters
              </button>
              <span className="text-xs sm:text-sm text-[#B8BFC8]">
                <strong className="text-[#F7F8FA]">{filtered.length}</strong> products
              </span>
            </div>

            <div className="flex items-center gap-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="bg-[#0B0D10] border border-[#30343B] rounded-lg px-3 py-1.5 text-xs text-[#F7F8FA] focus:outline-none focus:border-[#FF6B00]"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name">Name: A–Z</option>
              </select>

              <div className="hidden sm:flex items-center border border-[#30343B] rounded-lg overflow-hidden">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  aria-label="Grid view"
                  className={`p-1.5 ${
                    viewMode === "grid"
                      ? "bg-[#FF6B00] text-[#0B0D10]"
                      : "bg-[#0B0D10] text-[#9CA3AF]"
                  }`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  aria-label="List view"
                  className={`p-1.5 ${
                    viewMode === "list"
                      ? "bg-[#FF6B00] text-[#0B0D10]"
                      : "bg-[#0B0D10] text-[#9CA3AF]"
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Product Grid / List */}
          {filtered.length === 0 ? (
            <div className="bg-[#15181D] border border-[#2A2E35] rounded-2xl p-12 text-center space-y-3">
              <p className="text-base font-semibold text-[#F7F8FA]">
                No products match your current filters.
              </p>
              <p className="text-sm text-[#9CA3AF]">
                Try adjusting your price range or clearing active filters.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-2 bg-[#FF6B00] hover:bg-[#D95400] text-[#0B0D10] text-xs font-bold px-4 py-2.5 rounded-lg"
              >
                Clear All Filters
              </button>
            </div>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-col sm:flex-row gap-4 p-4 rounded-xl bg-[#15181D] border border-[#2A2E35] hover:border-[#3E444E]"
                >
                  <Link
                    href={`/shop/${p.slug}`}
                    className="w-full sm:w-36 aspect-square rounded-lg overflow-hidden bg-[#101216] shrink-0"
                  >
                    <SafeImage
                      src={p.gallery[0]}
                      alt={p.name}
                      fallbackLabel={p.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-[#FF6B00] font-semibold">
                        {p.category} &middot; {p.subcategory}
                      </span>
                      <Link
                        href={`/shop/${p.slug}`}
                        className="block font-display font-bold text-lg text-[#F7F8FA] hover:text-[#FF6B00] mt-0.5"
                      >
                        {p.name}
                      </Link>
                      <p className="text-sm text-[#9CA3AF] mt-1">{p.shortDescription}</p>
                    </div>
                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#22262E]">
                      <span className="font-display font-bold text-lg text-[#F7F8FA]">
                        {formatPrice(p.priceCents)}
                      </span>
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
                        className="bg-[#FF6B00] hover:bg-[#D95400] text-[#0B0D10] text-xs font-bold px-4 py-2 rounded-lg"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/75"
            onClick={() => setMobileFiltersOpen(false)}
            aria-hidden="true"
          />
          <div className="relative w-full max-w-xs bg-[#15181D] border-r border-[#30343B] h-full p-5 overflow-y-auto">
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#30343B]">
              <span className="font-display font-semibold text-base text-[#F7F8FA]">
                Filters
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="text-[#9CA3AF] hover:text-[#F7F8FA]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <FilterControls />
          </div>
        </div>
      )}
    </div>
  );
}
