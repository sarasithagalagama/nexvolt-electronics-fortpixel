import React from "react";
import Link from "next/link";
import { Zap, Sparkles, SlidersHorizontal } from "lucide-react";
import { Container } from "@/components/ui/Container";

export function AnnouncementBar() {
  return (
    <div className="bg-[#08090C] border-b border-[#1E2229] text-xs text-[#B8BFC8]">
      <Container className="py-1.5 sm:py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Zap className="w-3.5 h-3.5 text-[#FF6B00] shrink-0" aria-hidden="true" />
          <span>Discover next-generation technology.</span>
        </div>
        <div className="hidden sm:flex items-center gap-6">
          <Link
            href="/new-arrivals"
            className="inline-flex items-center gap-1.5 hover:text-[#F7F8FA] transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FF6B00]" aria-hidden="true" />
            <span>Explore the latest arrivals</span>
          </Link>
          <Link
            href="/build-your-setup"
            className="inline-flex items-center gap-1.5 hover:text-[#F7F8FA] transition-colors"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#FF6B00]" aria-hidden="true" />
            <span>Build your ultimate setup</span>
          </Link>
        </div>
      </Container>
    </div>
  );
}
