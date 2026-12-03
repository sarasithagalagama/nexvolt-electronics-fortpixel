"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Tag } from "lucide-react";
import { useStore, calculateCartTotals } from "@/store/useStore";
import { getProductById } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { SafeImage } from "@/components/ui/SafeImage";

export function CartDrawer() {
  const [mounted, setMounted] = useState(false);
  const [promoInput, setPromoInput] = useState("");
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);

  const cart = useStore((s) => s.cart);
  const promoCode = useStore((s) => s.promoCode);
  const cartDrawerOpen = useStore((s) => s.cartDrawerOpen);
  const setCartDrawerOpen = useStore((s) => s.setCartDrawerOpen);
  const updateCartQuantity = useStore((s) => s.updateCartQuantity);
  const removeFromCart = useStore((s) => s.removeFromCart);
  const applyPromoCode = useStore((s) => s.applyPromoCode);
  const removePromoCode = useStore((s) => s.removePromoCode);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !cartDrawerOpen) return null;

  const { subtotalCents, discountCents, shippingCents, totalCents, itemCount } =
    calculateCartTotals(cart, promoCode);

  const handlePromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res.message);
    if (res.ok) setPromoInput("");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/70"
        onClick={() => setCartDrawerOpen(false)}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-label="Shopping Cart"
        className="relative w-full max-w-md bg-[#15181D] border-l border-[#30343B] h-full flex flex-col shadow-2xl"
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-[#30343B]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#FF6B00]" />
            <h2 className="font-display font-semibold text-lg text-[#F7F8FA]">
              Your Cart ({itemCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(false)}
            aria-label="Close cart"
            className="p-2 rounded-lg text-[#9CA3AF] hover:text-[#F7F8FA]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-12 h-12 text-[#30343B] mb-3" />
              <p className="text-[#F7F8FA] font-medium mb-1">Your cart is empty</p>
              <p className="text-sm text-[#9CA3AF] mb-6">
                Explore our latest audio, computing, and wearable devices.
              </p>
              <Link
                href="/shop"
                onClick={() => setCartDrawerOpen(false)}
                className="inline-flex items-center gap-2 bg-[#FF6B00] hover:bg-[#D95400] text-[#0B0D10] font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors"
              >
                Explore Shop <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            cart.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;
              const variant =
                product.variants.find((v) => v.id === item.variantId) || product.variants[0];
              const unitPrice = variant?.priceCents ?? product.priceCents;

              return (
                <div
                  key={`${item.productId}-${item.variantId}-${item.colorName}`}
                  className="flex gap-3.5 p-3 rounded-xl bg-[#20242A] border border-[#30343B]"
                >
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#0B0D10] shrink-0">
                    <SafeImage
                      src={product.gallery[0]}
                      alt={product.name}
                      fallbackLabel={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/shop/${product.slug}`}
                        onClick={() => setCartDrawerOpen(false)}
                        className="text-sm font-semibold text-[#F7F8FA] hover:text-[#FF6B00] truncate"
                      >
                        {product.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(item.productId, item.variantId, item.colorName)
                        }
                        aria-label="Remove item"
                        className="text-[#9CA3AF] hover:text-[#FF6B00] p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[#9CA3AF] mt-0.5">
                      {item.colorName} &middot; {variant?.label}
                    </p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[#30343B] rounded-lg bg-[#15181D]">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(
                              item.productId,
                              item.variantId,
                              item.colorName,
                              item.quantity - 1
                            )
                          }
                          aria-label="Decrease quantity"
                          className="p-1.5 text-[#B8BFC8] hover:text-[#F7F8FA]"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold text-[#F7F8FA]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(
                              item.productId,
                              item.variantId,
                              item.colorName,
                              item.quantity + 1
                            )
                          }
                          aria-label="Increase quantity"
                          className="p-1.5 text-[#B8BFC8] hover:text-[#F7F8FA]"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-[#F7F8FA]">
                        {formatPrice(unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-5 border-t border-[#30343B] bg-[#0B0D10] space-y-4">
            {/* Promo Code */}
            <form onSubmit={handlePromo} className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="w-3.5 h-3.5 text-[#9CA3AF] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (try NEXTGEN10)"
                  className="w-full bg-[#15181D] border border-[#30343B] rounded-lg pl-8 pr-3 py-2 text-xs text-[#F7F8FA] placeholder-[#9CA3AF] focus:outline-none focus:border-[#FF6B00]"
                />
              </div>
              <button
                type="submit"
                className="px-3.5 py-2 rounded-lg bg-[#20242A] hover:bg-[#30343B] text-xs font-semibold text-[#F7F8FA] transition-colors"
              >
                Apply
              </button>
            </form>
            {promoFeedback && (
              <p className="text-xs text-[#FF9A4D]">{promoFeedback}</p>
            )}
            {promoCode && (
              <div className="flex items-center justify-between text-xs text-[#FF6B00]">
                <span>Active promo: {promoCode}</span>
                <button
                  type="button"
                  onClick={removePromoCode}
                  className="underline hover:text-[#FF9A4D]"
                >
                  Remove
                </button>
              </div>
            )}

            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#B8BFC8]">
                <span>Subtotal</span>
                <span>{formatPrice(subtotalCents)}</span>
              </div>
              {discountCents > 0 && (
                <div className="flex justify-between text-[#FF6B00]">
                  <span>Discount ({promoCode})</span>
                  <span>-{formatPrice(discountCents)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#B8BFC8]">
                <span>Illustrative Shipping</span>
                <span>{shippingCents === 0 ? "Free" : formatPrice(shippingCents)}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#F7F8FA] pt-2 border-t border-[#22262E]">
                <span>Total</span>
                <span>{formatPrice(totalCents)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/cart"
                onClick={() => setCartDrawerOpen(false)}
                className="text-center py-2.5 rounded-lg border border-[#30343B] hover:border-[#F7F8FA] text-sm font-semibold text-[#F7F8FA] transition-colors"
              >
                View Cart
              </Link>
              <Link
                href="/checkout"
                onClick={() => setCartDrawerOpen(false)}
                className="text-center py-2.5 rounded-lg bg-[#FF6B00] hover:bg-[#D95400] text-sm font-semibold text-[#0B0D10] transition-colors"
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
