"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { PRODUCTS } from "@/data/products";

export interface CartItem {
  productId: string;
  variantId: string;
  colorName: string;
  quantity: number;
}

export interface SavedSetup {
  id: string;
  name: string;
  preset: string;
  itemIds: string[];
  createdAt: string;
}

export interface OrderPreview {
  reference: string;
  createdAt: string;
  items: {
    name: string;
    variantLabel: string;
    colorName: string;
    quantity: number;
    unitPriceCents: number;
  }[];
  subtotalCents: number;
  discountCents: number;
  shippingCents: number;
  totalCents: number;
  promoCode?: string;
}

interface NexvoltStore {
  cart: CartItem[];
  wishlist: string[];
  compareIds: string[];
  recentlyViewed: string[];
  recentSearches: string[];
  savedSetups: SavedSetup[];
  orderPreviews: OrderPreview[];
  promoCode: string | null;
  cartDrawerOpen: boolean;
  quickViewProductId: string | null;
  searchOpen: boolean;

  setCartDrawerOpen: (open: boolean) => void;
  setQuickViewProductId: (id: string | null) => void;
  setSearchOpen: (open: boolean) => void;

  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string, variantId: string, colorName: string) => void;
  updateCartQuantity: (productId: string, variantId: string, colorName: string, quantity: number) => void;
  clearCart: () => void;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  removePromoCode: () => void;

  toggleWishlist: (productId: string) => void;
  toggleCompare: (productId: string) => { ok: boolean; message?: string };
  removeCompare: (productId: string) => void;
  clearCompare: () => void;

  addRecentlyViewed: (productId: string) => void;
  addRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;

  saveSetup: (setup: SavedSetup) => void;
  removeSetup: (id: string) => void;
  addOrderPreview: (order: OrderPreview) => void;
}

export const useStore = create<NexvoltStore>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      compareIds: [],
      recentlyViewed: [],
      recentSearches: [],
      savedSetups: [],
      orderPreviews: [],
      promoCode: null,
      cartDrawerOpen: false,
      quickViewProductId: null,
      searchOpen: false,

      setCartDrawerOpen: (open) => set({ cartDrawerOpen: open }),
      setQuickViewProductId: (id) => set({ quickViewProductId: id }),
      setSearchOpen: (open) => set({ searchOpen: open }),

      addToCart: (item) =>
        set((state) => {
          const existingIndex = state.cart.findIndex(
            (i) =>
              i.productId === item.productId &&
              i.variantId === item.variantId &&
              i.colorName === item.colorName
          );
          const product = PRODUCTS.find((p) => p.id === item.productId);
          const variant = product?.variants.find((v) => v.id === item.variantId);
          const maxStock = variant?.stock ?? 10;

          if (existingIndex > -1) {
            const updated = [...state.cart];
            updated[existingIndex] = {
              ...updated[existingIndex],
              quantity: Math.min(maxStock, updated[existingIndex].quantity + item.quantity),
            };
            return { cart: updated, cartDrawerOpen: true };
          }
          return {
            cart: [...state.cart, { ...item, quantity: Math.min(maxStock, item.quantity) }],
            cartDrawerOpen: true,
          };
        }),

      removeFromCart: (productId, variantId, colorName) =>
        set((state) => ({
          cart: state.cart.filter(
            (i) =>
              !(
                i.productId === productId &&
                i.variantId === variantId &&
                i.colorName === colorName
              )
          ),
        })),

      updateCartQuantity: (productId, variantId, colorName, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return {
              cart: state.cart.filter(
                (i) =>
                  !(
                    i.productId === productId &&
                    i.variantId === variantId &&
                    i.colorName === colorName
                  )
              ),
            };
          }
          const product = PRODUCTS.find((p) => p.id === productId);
          const variant = product?.variants.find((v) => v.id === variantId);
          const maxStock = variant?.stock ?? 10;
          return {
            cart: state.cart.map((i) =>
              i.productId === productId &&
              i.variantId === variantId &&
              i.colorName === colorName
                ? { ...i, quantity: Math.min(maxStock, quantity) }
                : i
            ),
          };
        }),

      clearCart: () => set({ cart: [], promoCode: null }),

      applyPromoCode: (code) => {
        const normalized = code.trim().toUpperCase();
        if (normalized === "NEXTGEN10") {
          set({ promoCode: "NEXTGEN10" });
          return { ok: true, message: "NEXTGEN10 applied: 10% off eligible products." };
        }
        return { ok: false, message: "Invalid promotion code. Try NEXTGEN10." };
      },

      removePromoCode: () => set({ promoCode: null }),

      toggleWishlist: (productId) =>
        set((state) => ({
          wishlist: state.wishlist.includes(productId)
            ? state.wishlist.filter((id) => id !== productId)
            : [...state.wishlist, productId],
        })),

      toggleCompare: (productId) => {
        const state = get();
        if (state.compareIds.includes(productId)) {
          set({ compareIds: state.compareIds.filter((id) => id !== productId) });
          return { ok: true };
        }
        if (state.compareIds.length >= 3) {
          return { ok: false, message: "You can compare up to 3 products at a time." };
        }
        const target = PRODUCTS.find((p) => p.id === productId);
        if (state.compareIds.length > 0 && target) {
          const first = PRODUCTS.find((p) => p.id === state.compareIds[0]);
          if (first && first.category !== target.category) {
            return {
              ok: false,
              message: `Compare products within the same category (${first.category}).`,
            };
          }
        }
        set({ compareIds: [...state.compareIds, productId] });
        return { ok: true };
      },

      removeCompare: (productId) =>
        set((state) => ({
          compareIds: state.compareIds.filter((id) => id !== productId),
        })),

      clearCompare: () => set({ compareIds: [] }),

      addRecentlyViewed: (productId) =>
        set((state) => ({
          recentlyViewed: [
            productId,
            ...state.recentlyViewed.filter((id) => id !== productId),
          ].slice(0, 8),
        })),

      addRecentSearch: (query) => {
        const clean = query.trim();
        if (!clean) return;
        set((state) => ({
          recentSearches: [
            clean,
            ...state.recentSearches.filter((q) => q.toLowerCase() !== clean.toLowerCase()),
          ].slice(0, 6),
        }));
      },

      clearRecentSearches: () => set({ recentSearches: [] }),

      saveSetup: (setup) =>
        set((state) => ({
          savedSetups: [setup, ...state.savedSetups].slice(0, 10),
        })),

      removeSetup: (id) =>
        set((state) => ({
          savedSetups: state.savedSetups.filter((s) => s.id !== id),
        })),

      addOrderPreview: (order) =>
        set((state) => ({
          orderPreviews: [order, ...state.orderPreviews].slice(0, 10),
        })),
    }),
    {
      name: "nexvolt-store-v1",
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        compareIds: state.compareIds,
        recentlyViewed: state.recentlyViewed,
        recentSearches: state.recentSearches,
        savedSetups: state.savedSetups,
        orderPreviews: state.orderPreviews,
        promoCode: state.promoCode,
      }),
    }
  )
);

export function calculateCartTotals(cart: CartItem[], promoCode: string | null) {
  let subtotalCents = 0;
  let eligibleSubtotalCents = 0;

  for (const item of cart) {
    const product = PRODUCTS.find((p) => p.id === item.productId);
    if (!product) continue;
    const variant = product.variants.find((v) => v.id === item.variantId) || product.variants[0];
    const lineTotal = (variant?.priceCents ?? product.priceCents) * item.quantity;
    subtotalCents += lineTotal;
    if (product.promoEligible) {
      eligibleSubtotalCents += lineTotal;
    }
  }

  const discountCents =
    promoCode === "NEXTGEN10" ? Math.round(eligibleSubtotalCents * 0.1) : 0;
  const afterDiscount = Math.max(0, subtotalCents - discountCents);
  const shippingCents =
    cart.length === 0 ? 0 : afterDiscount >= 9900 ? 0 : 800;
  const totalCents = afterDiscount + shippingCents;

  return {
    subtotalCents,
    discountCents,
    shippingCents,
    totalCents,
    itemCount: cart.reduce((acc, i) => acc + i.quantity, 0),
  };
}
