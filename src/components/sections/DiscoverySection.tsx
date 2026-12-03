import React from "react";
import Link from "next/link";
import { ArrowRight, Truck, GitCompare, Cpu, ClipboardCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SafeImage } from "@/components/ui/SafeImage";

const EDITORIAL_CARDS = [
  {
    title: "Work Smarter.",
    subtitle: "Calibrated 4K displays, ultralight laptops, and single-cable USB-C docks.",
    href: "/collections/workstation-edit",
    image: "/images/campaigns/workstation-essentials.webp",
    cta: "Explore Workstation Edit",
  },
  {
    title: "Play Without Limits.",
    subtitle: "Low-latency wireless controllers, 26K optical mice, and 165Hz QD-OLED.",
    href: "/collections/gaming-essentials",
    image: "/images/campaigns/gaming-equipment.webp",
    cta: "Explore Gaming Essentials",
  },
  {
    title: "Create Without Compromise.",
    subtitle: "Mirrorless imaging, stabilized 4K drones, and mobile workstation power.",
    href: "/collections/content-creator",
    image: "/images/campaigns/photography-cameras.webp",
    cta: "Explore Creator Setup",
  },
];

const ASSISTANCE_ITEMS = [
  {
    icon: Truck,
    title: "Delivery Information",
    desc: "Illustrative free shipping on orders $99+.",
    href: "/shipping-returns",
  },
  {
    icon: GitCompare,
    title: "Product Comparison",
    desc: "Side-by-side technical spec analysis.",
    href: "/compare",
  },
  {
    icon: Cpu,
    title: "Compatibility Guidance",
    desc: "Verify USB-C, wattage, and wireless fit.",
    href: "/compatibility",
  },
  {
    icon: ClipboardCheck,
    title: "Setup Builder",
    desc: "Configure complete multi-device bundles.",
    href: "/build-your-setup",
  },
];

export function DiscoverySection() {
  return (
    <section className="py-12 lg:py-16 bg-[#0B0D10] border-t border-[#1E2229]">
      <Container className="space-y-12">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#FF6B00]">
            Curated Environments
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#F7F8FA] mt-1 mb-6">
            Find technology that fits your life.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {EDITORIAL_CARDS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group relative rounded-2xl overflow-hidden bg-[#15181D] border border-[#2A2E35] hover:border-[#FF6B00] transition-colors flex flex-col"
              >
                <div className="aspect-[16/10] bg-[#101216] overflow-hidden">
                  <SafeImage
                    src={card.image}
                    alt={card.title}
                    fallbackLabel={card.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="font-display font-bold text-xl text-[#F7F8FA] group-hover:text-[#FF6B00] transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#9CA3AF] mt-1.5 leading-relaxed">
                      {card.subtitle}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF6B00]">
                    {card.cta} <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Shopping Assistance Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {ASSISTANCE_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className="flex items-start gap-3.5 p-4 rounded-xl bg-[#15181D] border border-[#2A2E35] hover:border-[#FF6B00] transition-colors"
              >
                <div className="p-2.5 rounded-lg bg-[#20242A] text-[#FF6B00] shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#F7F8FA]">{item.title}</h3>
                  <p className="text-xs text-[#9CA3AF] mt-0.5">{item.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
