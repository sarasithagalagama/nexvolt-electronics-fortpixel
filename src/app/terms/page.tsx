import React from "react";
import type { Metadata } from "next";
import { InfoPageShell } from "@/components/layout/InfoPageShell";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for the NEXVOLT demonstration platform.",
};

export default function TermsPage() {
  return (
    <InfoPageShell
      eyebrow="Legal"
      title="Terms of Use"
      description="Terms governing the NEXVOLT portfolio demonstration."
    >
      <p>
        NEXVOLT is an independent electronics e-commerce concept designed and developed by
        FortPixel. All product names, specifications, and prices are fictional demonstration data.
      </p>
    </InfoPageShell>
  );
}
