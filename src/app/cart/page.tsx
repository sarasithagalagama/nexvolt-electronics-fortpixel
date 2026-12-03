"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, Tag } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { useStore, calculateCartTotals } from "@/store/useStore";
import { getProductById } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { SafeImage } from "@/components/ui/SafeImage";

export default function CartPage() {
  const [mounted, setMounted] = useState(false);
  const [promoInput, setPromoInput] = useState("");
  const [promoMsg, setPromoMsg] = useState<string | null>(null);

  const cart = useStore((s) => s.cart);
  const promoCode = useStore((s) => s.promoCode);
  const updateCartQuantity = useStore((s) => s.updateCartQuantity);
  const removeFromCart = useStore((s) => s.removeFromCart);
  const applyPromoCode = useStore((s) => s.applyPromoCode);
  const removePromoCode = useStore((s) => s.removePromoCode);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Container className="py-16 text-center text-sm text-[#9CA3AF]">
        Loading cart...
      </Container>
    );
  }

  const { subtotalCents, discountCents, shippingCents, totalCents } =
    calculateCartTotals(cart, promoCode);

  const handlePromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoMsg(res.message);
    if (res.ok) setPromoInput("");
  };

  return (
    <Container className="py-10 lg:py-16 space-y-8">
      <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#F7F8FA]">
        Shopping Cart
      </h1>

      {cart.length === 0 ? (
        <div className="bg-[#15181D] border border-[#2A2E35] rounded-2xl p-12 text-center space-y-4">
          <ShoppingBag className="w-12 h-12 text-[#30343B] mx-auto" />
          <p className="text-base font-semibold text-[#F7F8FA]">Your cart is empty.</p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-[#FF6B00] hover:bg-[#D95400] text-[#0B0D10] text-sm font-bold px-6 py-3 rounded-xl"
          >
            Explore Shop <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;
              const variant =
                product.variants.find((v) => v.id === item.variantId) || product.variants[0];
              const unitPrice = variant?.priceCents ?? product.priceCents;

              return (
                <div
                  key={`${item.productId}-${item.variantId}-${item.colorName}`}
                  className="flex flex-col sm:flex-row gap-4 p-4 rounded-2xl bg-[#15181D] border border-[#2A2E35]"
                >
                  <div className="w-24 h-24 rounded-xl overflow-hidden bg-[#101216] shrink-0">
                    <SafeImage
                      src={product.gallery[0]}
                      alt={product.name}
                      fallbackLabel={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          href={`/shop/${product.slug}`}
                          className="font-display font-bold text-base text-[#F7F8FA] hover:text-[#FF6B00]"
                        >
                          {product.name}
                        </Link>
                        <p className="text-xs text-[#9CA3AF] mt-0.5">
                          {item.colorName} &middot; {variant?.label} &middot; SKU {variant?.sku}
                        </p>
                      </div>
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

                    <div className="flex items-center justify-between mt-4">
                      <div className="inline-flex items-center border border-[#30343B] rounded-lg bg-[#0B0D10]">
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
                          className="p-2 text-[#B8BFC8] hover:text-[#F7F8FA]"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-bold text-[#F7F8FA]">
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
                          className="p-2 text-[#B8BFC8] hover:text-[#F7F8FA]"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="font-display font-bold text-lg text-[#F7F8FA]">
                        {formatPrice(unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-4">
            <div className="bg-[#15181D] border border-[#2A2E35] rounded-2xl p-6 space-y-5">
              <h2 className="font-display font-bold text-xl text-[#F7F8FA]">
                Order Summary
              </h2>

              <form onSubmit={handlePromo} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-[#9CA3AF] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo code (NEXTGEN10)"
                    className="w-full bg-[#0B0D10] border border-[#30343B] rounded-lg pl-8 pr-3 py-2 text-xs text-[#F7F8FA] placeholder-[#9CA3AF] focus:outline-none focus:border-[#FF6B00]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-3.5 py-2 rounded-lg bg-[#20242A] hover:bg-[#30343B] text-xs font-semibold text-[#F7F8FA]"
                >
                  Apply
                </button>
              </form>
              {promoMsg && <p className="text-xs text-[#FF9A4D]">{promoMsg}</p>}
              {promoCode && (
                <div className="flex items-center justify-between text-xs text-[#FF6B00]">
                  <span>Active: {promoCode}</span>
                  <button type="button" onClick={removePromoCode} className="underline">
                    Remove
                  </button>
                </div>
              )}

              <div className="space-y-2 text-sm pt-2 border-t border-[#22262E]">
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
                <div className="flex justify-between text-lg font-bold text-[#F7F8FA] pt-2 border-t border-[#22262E]">
                  <span>Total</span>
                  <span>{formatPrice(totalCents)}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#FF6B00] hover:bg-[#D95400] text-[#0B0D10] font-bold text-sm py-3.5 rounded-xl transition-colors"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </Container>
  );
}
