import React from "react";
import type { Metadata } from "next";
import { InfoPageShell } from "@/components/layout/InfoPageShell";

export const metadata: Metadata = {
  title: "About NEXVOLT",
  description: "Learn about NEXVOLT, an independent electronics e-commerce concept designed and developed by FortPixel.",
};

export default function AboutPage() {
  return (
    <InfoPageShell
      eyebrow="Brand Identity"
      title="About NEXVOLT"
      description="Power your next. NEXVOLT is an independent consumer electronics and technology retail concept designed and developed by FortPixel."
    >
      <p>
        NEXVOLT demonstrates modern electronics e-commerce architecture: structured technical
        specifications, side-by-side product comparison, device compatibility verification, and
        interactive multi-device setup building.
      </p>
      <p>
        All 32 products, technical specifications, and prices in this catalogue are fictional
        demonstration data created to showcase a cohesive dark-theme retail experience.
      </p>
    </InfoPageShell>
  );
}
