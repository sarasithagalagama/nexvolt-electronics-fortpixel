import React from "react";
import { Container } from "@/components/ui/Container";

interface InfoPageShellProps {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}

export function InfoPageShell({
  eyebrow,
  title,
  description,
  children,
}: InfoPageShellProps) {
  return (
    <Container className="py-10 lg:py-16 max-w-4xl space-y-8">
      <div className="space-y-2 border-b border-[#22262E] pb-6">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#FF6B00]">
          {eyebrow}
        </span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#F7F8FA]">
          {title}
        </h1>
        <p className="text-sm sm:text-base text-[#B8BFC8] leading-relaxed">
          {description}
        </p>
      </div>
      <div className="space-y-6 text-sm sm:text-base text-[#B8BFC8] leading-relaxed">
        {children}
      </div>
    </Container>
  );
}
