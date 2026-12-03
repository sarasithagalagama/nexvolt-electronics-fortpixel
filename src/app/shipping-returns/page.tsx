import React from "react";
import type { Metadata } from "next";
import { InfoPageShell } from "@/components/layout/InfoPageShell";

export const metadata: Metadata = {
  title: "Shipping & Returns",
  description: "Illustrative shipping calculations and return policy information for NEXVOLT.",
};

export default function ShippingReturnsPage() {
  return (
    <InfoPageShell
      eyebrow="Delivery"
      title="Shipping &amp; Returns"
      description="Illustrative delivery calculations used within the NEXVOLT shopping cart and checkout preview."
    >
      <p>
        Orders below $99 include an illustrative $8 shipping fee. Orders of $99 or more qualify
        for illustrative free shipping.
      </p>
      <p>
        Because NEXVOLT is a demonstration e-commerce concept, no physical shipments or returns
        are processed.
      </p>
    </InfoPageShell>
  );
}
