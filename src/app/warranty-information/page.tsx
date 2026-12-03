import React from "react";
import type { Metadata } from "next";
import { InfoPageShell } from "@/components/layout/InfoPageShell";

export const metadata: Metadata = {
  title: "Warranty Information",
  description: "Demonstration warranty disclosure for NEXVOLT.",
};

export default function WarrantyPage() {
  return (
    <InfoPageShell
      eyebrow="Coverage"
      title="Warranty Information"
      description="Clarification regarding product warranties on the NEXVOLT demonstration platform."
    >
      <p>
        NEXVOLT is a portfolio concept project by FortPixel. No actual hardware warranties,
        service guarantees, or repair programs are offered.
      </p>
    </InfoPageShell>
  );
}
