"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { useStore, calculateCartTotals } from "@/store/useStore";
import { getProductById } from "@/data/products";
import { formatPrice } from "@/lib/format";

const checkoutSchema = z.object({
  fullName: z.string().min(2, "Enter a name for the order preview"),
  email: z.string().email("Enter a valid email format"),
  deliveryMethod: z.enum(["standard", "express"]),
  city: z.string().min(2, "Enter a city"),
  country: z.string().min(2, "Enter a country"),
});

type CheckoutForm = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const cart = useStore((s) => s.cart);
  const promoCode = useStore((s) => s.promoCode);
  const addOrderPreview = useStore((s) => s.addOrderPreview);
  const clearCart = useStore((s) => s.clearCart);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: "",
      email: "",
      deliveryMethod: "standard",
      city: "",
      country: "",
    },
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Container className="py-16 text-center text-sm text-[#9CA3AF]">
        Loading checkout...
      </Container>
    );
  }

  const { subtotalCents, discountCents, shippingCents, totalCents } =
    calculateCartTotals(cart, promoCode);

  const fillSampleDetails = () => {
    setValue("fullName", "Alex Mercer");
    setValue("email", "preview@nexvolt.example");
    setValue("deliveryMethod", "standard");
    setValue("city", "San Francisco");
    setValue("country", "United States");
  };

  const onSubmit = () => {
    const reference = `NV-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    const items = cart
      .map((item) => {
        const product = getProductById(item.productId);
        if (!product) return null;
        const variant =
          product.variants.find((v) => v.id === item.variantId) || product.variants[0];
        return {
          name: product.name,
          variantLabel: variant?.label ?? "Standard",
          colorName: item.colorName,
          quantity: item.quantity,
          unitPriceCents: variant?.priceCents ?? product.priceCents,
        };
      })
      .filter((i): i is NonNullable<typeof i> => Boolean(i));

    addOrderPreview({
      reference,
      createdAt: new Date().toISOString(),
      items,
      subtotalCents,
      discountCents,
      shippingCents,
      totalCents,
      promoCode: promoCode ?? undefined,
    });
    clearCart();
    router.push("/order-confirmation");
  };

  if (cart.length === 0) {
    return (
      <Container className="py-16 text-center space-y-4">
        <h1 className="font-display font-bold text-3xl text-[#F7F8FA]">Checkout</h1>
        <p className="text-sm text-[#9CA3AF]">Your cart is empty.</p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 bg-[#FF6B00] text-[#0B0D10] font-bold text-sm px-6 py-3 rounded-xl"
        >
          Return to Shop
        </Link>
      </Container>
    );
  }

  return (
    <Container className="py-10 lg:py-16 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#FF6B00]">
            Demonstration Checkout
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#F7F8FA] mt-1">
            Order Preview
          </h1>
        </div>
        <button
          type="button"
          onClick={fillSampleDetails}
          className="px-4 py-2 rounded-lg bg-[#20242A] hover:bg-[#30343B] border border-[#30343B] text-xs font-semibold text-[#F7F8FA]"
        >
          Use Sample Details
        </button>
      </div>

      {/* Stepper */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        {[
          { num: 1, label: "01 — Contact" },
          { num: 2, label: "02 — Delivery" },
          { num: 3, label: "03 — Review" },
        ].map((s) => (
          <button
            key={s.num}
            type="button"
            onClick={() => setStep(s.num as 1 | 2 | 3)}
            className={`p-3 rounded-xl border text-left text-xs font-semibold transition-colors ${
              step === s.num
                ? "border-[#FF6B00] bg-[#FF6B00]/10 text-[#FF6B00]"
                : "border-[#2A2E35] bg-[#15181D] text-[#9CA3AF]"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-[#15181D] border border-[#2A2E35] rounded-2xl p-6 space-y-5">
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="font-display font-bold text-xl text-[#F7F8FA]">
                01 — Contact Information
              </h2>
              <div>
                <label className="text-xs font-semibold text-[#9CA3AF] block mb-1.5">
                  Full Name
                </label>
                <input
                  {...register("fullName")}
                  placeholder="Alex Mercer"
                  className="w-full bg-[#0B0D10] border border-[#30343B] rounded-xl px-4 py-3 text-sm text-[#F7F8FA] focus:outline-none focus:border-[#FF6B00]"
                />
                {errors.fullName && (
                  <p className="text-xs text-rose-400 mt-1">{errors.fullName.message}</p>
                )}
              </div>
              <div>
                <label className="text-xs font-semibold text-[#9CA3AF] block mb-1.5">
                  Email Address
                </label>
                <input
                  {...register("email")}
                  placeholder="preview@nexvolt.example"
                  className="w-full bg-[#0B0D10] border border-[#30343B] rounded-xl px-4 py-3 text-sm text-[#F7F8FA] focus:outline-none focus:border-[#FF6B00]"
                />
                {errors.email && (
                  <p className="text-xs text-rose-400 mt-1">{errors.email.message}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 bg-[#FF6B00] hover:bg-[#D95400] text-[#0B0D10] font-bold text-sm px-6 py-3 rounded-xl"
              >
                Continue to Delivery <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="font-display font-bold text-xl text-[#F7F8FA]">
                02 — Delivery Preferences
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#9CA3AF] block mb-1.5">
                    City
                  </label>
                  <input
                    {...register("city")}
                    placeholder="San Francisco"
                    className="w-full bg-[#0B0D10] border border-[#30343B] rounded-xl px-4 py-3 text-sm text-[#F7F8FA] focus:outline-none focus:border-[#FF6B00]"
                  />
                  {errors.city && (
                    <p className="text-xs text-rose-400 mt-1">{errors.city.message}</p>
                  )}
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#9CA3AF] block mb-1.5">
                    Country
                  </label>
                  <input
                    {...register("country")}
                    placeholder="United States"
                    className="w-full bg-[#0B0D10] border border-[#30343B] rounded-xl px-4 py-3 text-sm text-[#F7F8FA] focus:outline-none focus:border-[#FF6B00]"
                  />
                  {errors.country && (
                    <p className="text-xs text-rose-400 mt-1">{errors.country.message}</p>
                  )}
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-[#9CA3AF] block mb-1.5">
                  Illustrative Delivery Tier
                </label>
                <select
                  {...register("deliveryMethod")}
                  className="w-full bg-[#0B0D10] border border-[#30343B] rounded-xl px-4 py-3 text-sm text-[#F7F8FA] focus:outline-none focus:border-[#FF6B00]"
                >
                  <option value="standard">Standard Delivery (Free at $99+ / $8 below)</option>
                  <option value="express">Express Demonstration Tier</option>
                </select>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 border border-[#30343B] text-[#F7F8FA] text-sm font-semibold px-5 py-3 rounded-xl"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex items-center gap-2 bg-[#FF6B00] hover:bg-[#D95400] text-[#0B0D10] font-bold text-sm px-6 py-3 rounded-xl"
                >
                  Review Order <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h2 className="font-display font-bold text-xl text-[#F7F8FA]">
                03 — Review Order
              </h2>
              <div className="p-4 rounded-xl bg-[#0B0D10] border border-[#2A2E35] text-xs text-[#B8BFC8] space-y-1">
                <p>
                  <strong className="text-[#F7F8FA]">Contact:</strong>{" "}
                  {watch("fullName") || "Not provided"} ({watch("email") || "Not provided"})
                </p>
                <p>
                  <strong className="text-[#F7F8FA]">Destination:</strong>{" "}
                  {watch("city") || "—"}, {watch("country") || "—"}
                </p>
              </div>
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#FF6B00]/10 border border-[#FF6B00]/30 text-xs text-[#FF9A4D]">
                <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  Demonstration checkout: No payment card details are collected, no real order is
                  placed, and no personal data is transmitted externally.
                </span>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1.5 border border-[#30343B] text-[#F7F8FA] text-sm font-semibold px-5 py-3 rounded-xl"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#FF6B00] hover:bg-[#D95400] text-[#0B0D10] font-bold text-sm px-6 py-3 rounded-xl"
                >
                  Preview Order <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Summary */}
        <div className="lg:col-span-5">
          <div className="bg-[#15181D] border border-[#2A2E35] rounded-2xl p-6 space-y-4">
            <h2 className="font-display font-bold text-lg text-[#F7F8FA]">
              Order Summary
            </h2>
            <div className="divide-y divide-[#22262E] text-sm">
              {cart.map((item) => {
                const p = getProductById(item.productId);
                if (!p) return null;
                const v = p.variants.find((vr) => vr.id === item.variantId) || p.variants[0];
                return (
                  <div
                    key={`${item.productId}-${item.variantId}-${item.colorName}`}
                    className="py-2.5 flex justify-between gap-2"
                  >
                    <span className="text-[#B8BFC8] truncate">
                      {item.quantity}× {p.name}
                    </span>
                    <span className="font-semibold text-[#F7F8FA] shrink-0">
                      {formatPrice((v?.priceCents ?? p.priceCents) * item.quantity)}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="pt-3 border-t border-[#22262E] space-y-1.5 text-sm">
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
          </div>
        </div>
      </form>
    </Container>
  );
}
