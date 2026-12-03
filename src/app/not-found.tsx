import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="py-24 text-center space-y-5">
      <span className="text-xs font-semibold uppercase tracking-widest text-[#FF6B00]">
        404 — Page Not Found
      </span>
      <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#F7F8FA]">
        Signal Lost.
      </h1>
      <p className="text-sm sm:text-base text-[#9CA3AF] max-w-md mx-auto">
        The page you requested could not be found. Return to the homepage or browse the
        catalogue.
      </p>
      <div className="pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-[#FF6B00] hover:bg-[#D95400] text-[#0B0D10] font-bold text-sm px-6 py-3 rounded-xl transition-colors"
        >
          Back to Home <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </Container>
  );
}
