"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ClipboardList, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { useStore } from "@/store/useStore";
import { formatPrice } from "@/lib/format";

export default function AccountOrdersPage() {
  const [mounted, setMounted] = useState(false);
  const orderPreviews = useStore((s) => s.orderPreviews);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <Container className="py-10 lg:py-16 space-y-8">
      <div>
        <span className="text-xs font-semibold uppercase tracking-widest text-[#FF6B00]">
          Local History
        </span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#F7F8FA] mt-1">
          Order Previews
        </h1>
        <p className="text-sm text-[#9CA3AF] mt-1.5">
          Demonstration order previews stored locally in your browser.
        </p>
      </div>

      {!mounted || orderPreviews.length === 0 ? (
        <div className="bg-[#15181D] border border-[#2A2E35] rounded-2xl p-12 text-center space-y-4">
          <ClipboardList className="w-10 h-10 text-[#30343B] mx-auto" />
          <p className="text-base font-semibold text-[#F7F8FA]">No order previews yet.</p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-[#FF6B00] text-[#0B0D10] text-xs font-bold px-5 py-2.5 rounded-lg"
          >
            Explore Shop <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orderPreviews.map((order) => (
            <div
              key={order.reference}
              className="bg-[#15181D] border border-[#2A2E35] rounded-2xl p-6 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#22262E]">
                <div>
                  <span className="font-display font-bold text-base text-[#F7F8FA]">
                    {order.reference}
                  </span>
                  <span className="text-xs text-[#9CA3AF] ml-3">
                    {new Date(order.createdAt).toLocaleString()}
                  </span>
                </div>
                <span className="font-display font-bold text-lg text-[#FF6B00]">
                  {formatPrice(order.totalCents)}
                </span>
              </div>
              <div className="text-xs text-[#B8BFC8] space-y-1">
                {order.items.map((i, idx) => (
                  <div key={idx}>
                    {i.quantity}× {i.name} ({i.colorName}, {i.variantLabel})
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </Container>
  );
}
