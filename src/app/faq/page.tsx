import React from "react";
import type { Metadata } from "next";
import { InfoPageShell } from "@/components/layout/InfoPageShell";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about the NEXVOLT demonstration platform.",
};

const FAQS = [
  {
    q: "Is NEXVOLT an active retail store?",
    a: "No. NEXVOLT is an independent electronics e-commerce concept by FortPixel. All products, prices, and checkout previews are for demonstration purposes.",
  },
  {
    q: "How does the promo code NEXTGEN10 work?",
    a: "Applying NEXTGEN10 in the cart or checkout applies an illustrative 10% discount to eligible configured products.",
  },
  {
    q: "How is compatibility determined?",
    a: "The Compatibility Checker evaluates structured USB-C wattage, wireless standards, and OS family fields stored in the centralized product catalogue.",
  },
];

export default function FaqPage() {
  return (
    <InfoPageShell
      eyebrow="Help"
      title="Frequently Asked Questions"
      description="Common questions about NEXVOLT features, cart calculations, and demonstration disclosures."
    >
      <div className="space-y-4">
        {FAQS.map((item) => (
          <div
            key={item.q}
            className="bg-[#15181D] border border-[#2A2E35] rounded-2xl p-5 space-y-2"
          >
            <h2 className="font-display font-bold text-base text-[#F7F8FA]">{item.q}</h2>
            <p className="text-sm text-[#9CA3AF]">{item.a}</p>
          </div>
        ))}
      </div>
    </InfoPageShell>
  );
}
