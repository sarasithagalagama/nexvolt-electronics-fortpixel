"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { useStore } from "@/store/useStore";
import { formatPrice } from "@/lib/format";

export default function OrderConfirmationPage() {
  const [mounted, setMounted] = useState(false);
  const orderPreviews = useStore((s) => s.orderPreviews);

  useEffect(() => {
    setMounted(true);
  }, []);

  const latest = mounted ? orderPreviews[0] : undefined;

  return (
    <Container className="py-12 lg:py-20 max-w-2xl">
      <div className="bg-[#15181D] border border-[#2A2E35] rounded-2xl p-6 sm:p-10 space-y-6">
        <div className="flex items-center gap-3 text-[#FF6B00]">
          <CheckCircle2 className="w-8 h-8 shrink-0" />
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest">
              Local Order Preview
            </span>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#F7F8FA]">
              Your order preview is ready.
            </h1>
          </div>
        </div>

        <p className="text-sm text-[#B8BFC8] leading-relaxed">
          No actual order was placed and no payment was collected. This preview is stored locally
          in your browser for demonstration purposes.
        </p>

        {latest && (
          <div className="bg-[#0B0D10] border border-[#22262E] rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between text-xs text-[#9CA3AF]">
              <span>
                Reference: <strong className="text-[#F7F8FA]">{latest.reference}</strong>
              </span>
              <span>{new Date(latest.createdAt).toLocaleDateString()}</span>
            </div>

            <div className="divide-y divide-[#22262E] text-sm">
              {latest.items.map((item, idx) => (
                <div key={idx} className="py-2.5 flex justify-between gap-2">
                  <div>
                    <div className="text-[#F7F8FA] font-medium">
                      {item.quantity}× {item.name}
                    </div>
                    <div className="text-xs text-[#9CA3AF]">
                      {item.colorName} &middot; {item.variantLabel}
                    </div>
                  </div>
                  <span className="font-semibold text-[#F7F8FA]">
                    {formatPrice(item.unitPriceCents * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#22262E] flex justify-between font-bold text-base text-[#F7F8FA]">
              <span>Total</span>
              <span className="text-[#FF6B00]">{formatPrice(latest.totalCents)}</span>
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-3">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-[#FF6B00] hover:bg-[#D95400] text-[#0B0D10] font-bold text-sm px-6 py-3 rounded-xl"
          >
            Continue Shopping <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/account/orders"
            className="inline-flex items-center gap-2 border border-[#30343B] text-[#F7F8FA] font-semibold text-sm px-6 py-3 rounded-xl"
          >
            View Order Previews
          </Link>
        </div>
      </div>
    </Container>
  );
}
