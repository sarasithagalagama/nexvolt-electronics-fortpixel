import React from "react";
import Link from "next/link";
import { ArrowRight, Compass, Cpu, Gauge } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SafeImage } from "@/components/ui/SafeImage";

export function HeroSection() {
  return (
    <section className="relative bg-[#0B0D10] overflow-hidden border-b border-[#1E2229]">
      {/* Desktop Hero (hidden on mobile) */}
      <div className="hidden md:block relative min-h-[600px] lg:min-h-[680px]">
        <div className="absolute inset-0">
          <SafeImage
            src="/images/hero/hero-desktop.webp"
            alt="NEXVOLT flagship wireless headphones, titanium smartphone, smartwatch, and earbuds"
            fallbackLabel="NEXVOLT Desktop Hero Campaign"
            priority
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B0D10] via-[#0B0D10]/85 to-transparent"
            aria-hidden="true"
          />
        </div>

        <Container className="relative z-10 py-20 lg:py-28 flex items-center min-h-[600px] lg:min-h-[680px]">
          <div className="max-w-xl space-y-6">
            <span className="inline-block text-xs font-semibold tracking-[0.22em] uppercase text-[#FF6B00]">
              ENGINEERED FOR WHAT&apos;S NEXT
            </span>

            <h1 className="font-display font-bold tracking-tight leading-[1.02] text-[clamp(3.25rem,6vw,5.75rem)]">
              <span className="block text-[#F7F8FA]">UPGRADE TO</span>
              <span className="block text-[#FF6B00]">NEXT GEN.</span>
            </h1>

            <p className="text-base lg:text-lg text-[#B8BFC8] max-w-md leading-relaxed">
              Discover powerful technology designed to elevate the way you work, play and connect.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-[#FF6B00] hover:bg-[#D95400] text-[#0B0D10] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors"
              >
                Explore Technology <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/new-arrivals"
                className="inline-flex items-center gap-2 bg-[#15181D]/90 hover:bg-[#20242A] border border-[#30343B] text-[#F7F8FA] font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
              >
                Shop New Arrivals
              </Link>
            </div>

            <div className="pt-4 grid grid-cols-3 gap-4 border-t border-[#22262E]">
              <div className="flex items-center gap-2 text-xs text-[#B8BFC8]">
                <Compass className="w-4 h-4 text-[#FF6B00] shrink-0" />
                <span>Precision Design</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#B8BFC8]">
                <Cpu className="w-4 h-4 text-[#FF6B00] shrink-0" />
                <span>Intelligent Tech</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#B8BFC8]">
                <Gauge className="w-4 h-4 text-[#FF6B00] shrink-0" />
                <span>Everyday Power</span>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Mobile Hero (hidden on md+) */}
      <div className="md:hidden">
        <div className="relative aspect-[4/5] w-full bg-[#15181D]">
          <SafeImage
            src="/images/hero/hero-mobile.webp"
            alt="NEXVOLT flagship devices"
            fallbackLabel="NEXVOLT Mobile Hero Campaign"
            priority
            className="w-full h-full object-cover object-center brightness-110"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B0D10] to-transparent"
            aria-hidden="true"
          />
        </div>
        <div className="px-4 pt-3 pb-7 space-y-3 bg-[#0B0D10]">
          <span className="inline-block text-[11px] font-semibold tracking-[0.2em] uppercase text-[#FF6B00]">
            ENGINEERED FOR WHAT&apos;S NEXT
          </span>
          <h1 className="font-display font-extrabold tracking-tight leading-[1.05] text-[38px] sm:text-[44px]">
            <span className="block text-[#F7F8FA]">UPGRADE TO</span>
            <span className="block text-[#FF6B00]">NEXT GEN.</span>
          </h1>
          <p className="text-sm text-[#B8BFC8] leading-relaxed">
            Discover powerful technology designed to elevate the way you work, play and connect.
          </p>
          <div className="flex flex-col gap-2 pt-1">
            <Link
              href="/shop"
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#FF6B00] hover:bg-[#D95400] text-[#0B0D10] font-bold text-sm px-5 py-3 rounded-xl transition-colors"
            >
              Explore Technology <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/new-arrivals"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#15181D] border border-[#30343B] text-[#F7F8FA] font-semibold text-xs px-5 py-2.5 rounded-xl transition-colors"
            >
              Shop New Arrivals
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
