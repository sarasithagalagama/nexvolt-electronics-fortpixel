import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { COLLECTIONS } from "@/data/collections";
import { SafeImage } from "@/components/ui/SafeImage";

export const metadata: Metadata = {
  title: "Collections",
  description: "Curated NEXVOLT technology edits for workstations, gaming, audio, and content creation.",
};

export default function CollectionsPage() {
  return (
    <Container className="py-10 lg:py-16">
      <div className="mb-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#FF6B00]">
          Curated Edits
        </span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#F7F8FA] mt-1">
          Technology Collections
        </h1>
        <p className="text-sm sm:text-base text-[#B8BFC8] mt-2 max-w-2xl">
          Purpose-built hardware groupings designed to work together seamlessly.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {COLLECTIONS.map((col) => (
          <Link
            key={col.slug}
            href={`/collections/${col.slug}`}
            className="group bg-[#15181D] border border-[#2A2E35] hover:border-[#FF6B00] rounded-2xl overflow-hidden transition-colors flex flex-col"
          >
            <div className="aspect-[16/10] bg-[#101216] overflow-hidden">
              <SafeImage
                src={col.image}
                alt={col.name}
                fallbackLabel={col.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#FF6B00]">
                  {col.eyebrow}
                </span>
                <h2 className="font-display font-bold text-xl text-[#F7F8FA] group-hover:text-[#FF6B00] transition-colors mt-1">
                  {col.name}
                </h2>
                <p className="text-sm text-[#9CA3AF] mt-2 leading-relaxed">
                  {col.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF6B00] pt-2">
                Explore Collection <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </Container>
  );
}
