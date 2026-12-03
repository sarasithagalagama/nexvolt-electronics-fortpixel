import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SafeImage } from "@/components/ui/SafeImage";

export function PromotionalBanner() {
  return (
    <section className="py-8 lg:py-12 bg-[#0B0D10]">
      <Container>
        <div className="relative rounded-2xl overflow-hidden bg-[#15181D] border border-[#2A2E35] min-h-[260px] sm:min-h-[340px] lg:min-h-[420px] flex items-center">
          <div className="absolute inset-0">
            <SafeImage
              src="/images/campaigns/promo-banner.webp"
              alt="NEXVOLT seasonal technology campaign"
              fallbackLabel="NEXVOLT Promotional Campaign"
              className="w-full h-full object-cover object-center brightness-110"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#0B0D10]/95 via-[#0B0D10]/65 to-transparent"
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 p-6 sm:p-10 lg:p-14 max-w-xl space-y-4">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#FF6B00]">
              SEASONAL EDIT
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl leading-[1.05] text-[#F7F8FA]">
              MORE POWER. <br />
              <span className="text-[#FF6B00]">LESS COMPROMISE.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#B8BFC8] max-w-md">
              Discover exclusive technology edits across flagship audio, computing, and wearables.
              Use code <span className="text-[#FF9A4D] font-semibold">NEXTGEN10</span> on eligible
              hardware.
            </p>
            <div className="pt-2">
              <Link
                href="/deals"
                className="inline-flex items-center gap-2 bg-[#FF6B00] hover:bg-[#D95400] text-[#0B0D10] font-bold text-sm px-6 py-3 rounded-xl transition-colors"
              >
                Explore Deals <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
