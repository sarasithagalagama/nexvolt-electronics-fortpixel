import React from "react";
import type { Metadata } from "next";
import { InfoPageShell } from "@/components/layout/InfoPageShell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy disclosure for the NEXVOLT demonstration platform.",
};

export default function PrivacyPage() {
  return (
    <InfoPageShell
      eyebrow="Legal"
      title="Privacy Policy"
      description="How local browser storage is used in the NEXVOLT demonstration."
    >
      <p>
        NEXVOLT stores non-sensitive shopping selections—such as cart items, wishlist IDs,
        comparison selections, and saved setups—locally in your browser&apos;s{" "}
        <code>localStorage</code>.
      </p>
      <p>
        No personal contact details, payment card numbers, or analytics profiles are transmitted
        to external servers.
      </p>
    </InfoPageShell>
  );
}
