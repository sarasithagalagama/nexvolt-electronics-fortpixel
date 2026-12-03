import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { JOURNAL_ARTICLES } from "@/data/journal";
import { SafeImage } from "@/components/ui/SafeImage";

export const metadata: Metadata = {
  title: "Technology Journal",
  description: "Guides on wireless audio, smartphone specifications, home workstations, gaming setups, and wearables.",
};

export default function JournalPage() {
  return (
    <Container className="py-10 lg:py-16 space-y-10">
      <div>
        <span className="text-xs font-semibold uppercase tracking-widest text-[#FF6B00]">
          Editorial
        </span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#F7F8FA] mt-1">
          Technology Journal
        </h1>
        <p className="text-sm sm:text-base text-[#B8BFC8] mt-2 max-w-2xl">
          Practical hardware guides and specification breakdowns to help you choose the right
          equipment.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {JOURNAL_ARTICLES.map((article) => (
          <Link
            key={article.slug}
            href={`/journal/${article.slug}`}
            className="group bg-[#15181D] border border-[#2A2E35] hover:border-[#FF6B00] rounded-2xl overflow-hidden flex flex-col transition-colors"
          >
            <div className="aspect-[3/2] bg-[#101216] overflow-hidden">
              <SafeImage
                src={article.coverImage}
                alt={article.title}
                fallbackLabel={article.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#FF6B00]">
                  <span>{article.category}</span>
                  <span className="text-[#9CA3AF]">&middot; {article.readTime}</span>
                </div>
                <h2 className="font-display font-bold text-xl text-[#F7F8FA] group-hover:text-[#FF6B00] transition-colors mt-1.5">
                  {article.title}
                </h2>
                <p className="text-sm text-[#9CA3AF] mt-2 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF6B00] pt-2">
                Read Article <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </Container>
  );
}
