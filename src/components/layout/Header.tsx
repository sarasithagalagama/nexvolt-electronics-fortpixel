"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  GitCompare,
  Cpu,
  SlidersHorizontal,
} from "lucide-react";
import { NexvoltLogo } from "@/components/brand/NexvoltLogo";
import { Container } from "@/components/ui/Container";
import { CATEGORIES } from "@/data/categories";
import { COLLECTIONS } from "@/data/collections";
import { useStore, calculateCartTotals } from "@/store/useStore";
import { SafeImage } from "@/components/ui/SafeImage";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/categories", label: "Categories", hasMega: true },
  { href: "/deals", label: "Deals" },
  { href: "/new-arrivals", label: "New Arrivals" },
  { href: "/journal", label: "Journal" },
];

export function Header() {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const cart = useStore((s) => s.cart);
  const wishlist = useStore((s) => s.wishlist);
  const promoCode = useStore((s) => s.promoCode);
  const setCartDrawerOpen = useStore((s) => s.setCartDrawerOpen);
  const setSearchOpen = useStore((s) => s.setSearchOpen);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  const { itemCount } = calculateCartTotals(cart, promoCode);

  return (
    <header className="relative z-40 bg-[#0B0D10] border-b border-[#22262E]">
      <Container>
        <div className="h-[62px] lg:h-[72px] flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Brand Wordmark */}
          <Link href="/" aria-label="NEXVOLT Home" className="shrink-0">
            <NexvoltLogo compact />
          </Link>

          {/* Center: Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              if (link.hasMega) {
                return (
                  <div
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => setMegaOpen(true)}
                    onMouseLeave={() => setMegaOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setMegaOpen((v) => !v)}
                      aria-expanded={megaOpen}
                      className={`inline-flex items-center gap-1 text-[15px] font-medium py-2 transition-colors ${
                        isActive || megaOpen
                          ? "text-[#FF6B00]"
                          : "text-[#F7F8FA] hover:text-[#FF6B00]"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[15px] font-medium py-2 transition-colors ${
                    isActive
                      ? "text-[#FF6B00]"
                      : "text-[#F7F8FA] hover:text-[#FF6B00]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="p-2.5 rounded-lg text-[#F7F8FA] hover:text-[#FF6B00] hover:bg-[#15181D] transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            <Link
              href="/account"
              aria-label="Account"
              className="hidden sm:inline-flex p-2.5 rounded-lg text-[#F7F8FA] hover:text-[#FF6B00] hover:bg-[#15181D] transition-colors"
            >
              <User className="w-5 h-5" />
            </Link>

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="hidden sm:inline-flex relative p-2.5 rounded-lg text-[#F7F8FA] hover:text-[#FF6B00] hover:bg-[#15181D] transition-colors"
            >
              <Heart className="w-5 h-5" />
              {mounted && wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#FF6B00] text-[#0B0D10] text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              aria-label="Shopping cart"
              className="relative p-2.5 rounded-lg text-[#F7F8FA] hover:text-[#FF6B00] hover:bg-[#15181D] transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {mounted && itemCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#FF6B00] text-[#0B0D10] text-[10px] font-bold flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2.5 rounded-lg text-[#F7F8FA] hover:bg-[#15181D] transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </Container>

      {/* Desktop Mega Menu */}
      {megaOpen && (
        <div
          onMouseEnter={() => setMegaOpen(true)}
          onMouseLeave={() => setMegaOpen(false)}
          className="hidden lg:block absolute left-0 right-0 top-full bg-[#15181D] border-b border-[#30343B] shadow-2xl"
        >
          <Container className="py-8">
            <div className="grid grid-cols-12 gap-8">
              <div className="col-span-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold tracking-widest uppercase text-[#9CA3AF]">
                    Product Categories
                  </span>
                  <Link
                    href="/categories"
                    className="text-xs font-semibold text-[#FF6B00] hover:text-[#FF9A4D] inline-flex items-center gap-1"
                  >
                    View all categories <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/categories/${cat.slug}`}
                      className="group flex items-center gap-3 p-2.5 rounded-lg bg-[#20242A]/60 hover:bg-[#20242A] border border-transparent hover:border-[#30343B] transition-colors"
                    >
                      <div className="w-12 h-12 rounded-md overflow-hidden bg-[#0B0D10] shrink-0">
                        <SafeImage
                          src={cat.image}
                          alt={cat.name}
                          fallbackLabel={cat.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#F7F8FA] group-hover:text-[#FF6B00] transition-colors truncate">
                          {cat.name}
                        </div>
                        <div className="text-[11px] text-[#9CA3AF] truncate">
                          {cat.featuredSubcategories[0]}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="col-span-4 border-l border-[#30343B] pl-8">
                <span className="text-xs font-semibold tracking-widest uppercase text-[#9CA3AF] block mb-4">
                  Collections &amp; Tools
                </span>
                <div className="space-y-2 mb-5">
                  {COLLECTIONS.slice(0, 4).map((col) => (
                    <Link
                      key={col.slug}
                      href={`/collections/${col.slug}`}
                      className="block text-sm text-[#B8BFC8] hover:text-[#FF6B00] transition-colors"
                    >
                      {col.name}
                    </Link>
                  ))}
                </div>
                <div className="pt-4 border-t border-[#30343B] grid grid-cols-1 gap-2">
                  <Link
                    href="/compare"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#F7F8FA] hover:text-[#FF6B00]"
                  >
                    <GitCompare className="w-4 h-4 text-[#FF6B00]" />
                    Compare Products
                  </Link>
                  <Link
                    href="/compatibility"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#F7F8FA] hover:text-[#FF6B00]"
                  >
                    <Cpu className="w-4 h-4 text-[#FF6B00]" />
                    Compatibility Checker
                  </Link>
                  <Link
                    href="/build-your-setup"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#F7F8FA] hover:text-[#FF6B00]"
                  >
                    <SlidersHorizontal className="w-4 h-4 text-[#FF6B00]" />
                    Build Your Setup
                  </Link>
                </div>
              </div>
            </div>
          </Container>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/75"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="relative w-full max-w-xs bg-[#15181D] border-r border-[#30343B] h-full flex flex-col overflow-y-auto">
            <div className="h-16 px-4 flex items-center justify-between border-b border-[#30343B]">
              <NexvoltLogo compact />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="p-2 rounded-lg text-[#B8BFC8] hover:text-[#F7F8FA]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="p-4 space-y-1 flex-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-3 py-2.5 rounded-lg text-base font-medium ${
                    pathname === link.href
                      ? "bg-[#20242A] text-[#FF6B00]"
                      : "text-[#F7F8FA] hover:bg-[#20242A]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 mt-4 border-t border-[#30343B] space-y-1">
                <Link
                  href="/compare"
                  className="block px-3 py-2 rounded-lg text-sm text-[#B8BFC8] hover:text-[#F7F8FA]"
                >
                  Product Comparison
                </Link>
                <Link
                  href="/compatibility"
                  className="block px-3 py-2 rounded-lg text-sm text-[#B8BFC8] hover:text-[#F7F8FA]"
                >
                  Compatibility Checker
                </Link>
                <Link
                  href="/build-your-setup"
                  className="block px-3 py-2 rounded-lg text-sm text-[#B8BFC8] hover:text-[#F7F8FA]"
                >
                  Build Your Setup
                </Link>
                <Link
                  href="/wishlist"
                  className="block px-3 py-2 rounded-lg text-sm text-[#B8BFC8] hover:text-[#F7F8FA]"
                >
                  Wishlist ({mounted ? wishlist.length : 0})
                </Link>
                <Link
                  href="/account"
                  className="block px-3 py-2 rounded-lg text-sm text-[#B8BFC8] hover:text-[#F7F8FA]"
                >
                  Account Overview
                </Link>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
