import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { InfoPageShell } from "@/components/layout/InfoPageShell";

export const metadata: Metadata = {
  title: "Support",
  description: "NEXVOLT product support, compatibility guidance, and demonstration resources.",
};

export default function SupportPage() {
  return (
    <InfoPageShell
      eyebrow="Customer Guidance"
      title="Support Center"
      description="Find answers on product compatibility, illustrative delivery tiers, and specification comparisons."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          href="/compatibility"
          className="p-5 rounded-2xl bg-[#15181D] border border-[#2A2E35] hover:border-[#FF6B00] transition-colors"
        >
          <h2 className="font-display font-bold text-lg text-[#F7F8FA]">
            Compatibility Checker
          </h2>
          <p className="text-xs text-[#9CA3AF] mt-1">
            Verify USB-C wattage, Qi wireless charging, and OS support.
          </p>
        </Link>
        <Link
          href="/compare"
          className="p-5 rounded-2xl bg-[#15181D] border border-[#2A2E35] hover:border-[#FF6B00] transition-colors"
        >
          <h2 className="font-display font-bold text-lg text-[#F7F8FA]">
            Product Comparison
          </h2>
          <p className="text-xs text-[#9CA3AF] mt-1">
            Compare up to three products in the same category side by side.
          </p>
        </Link>
      </div>
    </InfoPageShell>
  );
}
