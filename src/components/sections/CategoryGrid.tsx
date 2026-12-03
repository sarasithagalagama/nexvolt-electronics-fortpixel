import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CATEGORIES } from "@/data/categories";
import { SafeImage } from "@/components/ui/SafeImage";

export function CategoryGrid() {
  return (
    <section className="py-12 lg:py-16 bg-[#0B0D10]">
      <Container>
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#FF6B00]">
              Shop By Category
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#F7F8FA] mt-1">
              Explore your technology.
            </h2>
          </div>
          <Link
            href="/categories"
            className="text-xs sm:text-sm font-semibold text-[#B8BFC8] hover:text-[#FF6B00] inline-flex items-center gap-1 transition-colors"
          >
            All categories <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-2.5 sm:gap-3">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className="group flex flex-col bg-[#181C22] border border-[#2E333C] hover:border-[#FF6B00] rounded-xl overflow-hidden transition-colors"
            >
              <div className="aspect-square bg-[#15181D] overflow-hidden">
                <SafeImage
                  src={cat.image}
                  alt={cat.name}
                  fallbackLabel={cat.name}
                  className="w-full h-full object-cover brightness-110 transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-3 flex items-center justify-between gap-1">
                <span className="text-xs sm:text-sm font-semibold text-[#F7F8FA] group-hover:text-[#FF6B00] transition-colors truncate">
                  {cat.name}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-[#9CA3AF] group-hover:text-[#FF6B00] shrink-0 transition-colors" />
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
