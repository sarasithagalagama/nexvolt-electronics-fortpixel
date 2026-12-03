"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { NexvoltLogo } from "@/components/brand/NexvoltLogo";
import { CATEGORIES } from "@/data/categories";

function FooterAccordion({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-[#22262E] md:border-none">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full py-3.5 md:hidden flex items-center justify-between text-xs font-semibold tracking-widest uppercase text-[#F7F8FA]"
      >
        <span>{title}</span>
        <ChevronDown
          className={`w-4 h-4 text-[#FF6B00] transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <h3 className="hidden md:block text-xs font-semibold tracking-widest uppercase text-[#F7F8FA] mb-4">
        {title}
      </h3>
      <div className={`${open ? "block pb-4" : "hidden"} md:block`}>
        {children}
      </div>
    </div>
  );
}

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#08090C] border-t border-[#22262E] text-[#B8BFC8]">
      <Container className="py-10 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-3 pb-2 md:pb-0">
            <NexvoltLogo showTagline />
            <p className="text-sm text-[#9CA3AF] max-w-sm leading-relaxed">
              Precision-engineered consumer electronics, technical comparison tools, and modular
              workstation ecosystems. Power your next.
            </p>
            <p className="text-xs text-[#9CA3AF]">
              An independent electronics e-commerce concept by FortPixel.
            </p>
          </div>

          {/* Shop Categories */}
          <div className="lg:col-span-2">
            <FooterAccordion title="Shop">
              <ul className="space-y-2.5 text-sm">
                {CATEGORIES.slice(0, 6).map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={`/categories/${cat.slug}`}
                      className="hover:text-[#FF6B00] transition-colors"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/deals" className="text-[#FF6B00] hover:text-[#FF9A4D] transition-colors">
                    Deals &amp; Offers
                  </Link>
                </li>
              </ul>
            </FooterAccordion>
          </div>

          {/* Platform Tools */}
          <div className="lg:col-span-2">
            <FooterAccordion title="Tools & Features">
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link href="/compare" className="hover:text-[#FF6B00] transition-colors">
                    Product Comparison
                  </Link>
                </li>
                <li>
                  <Link href="/compatibility" className="hover:text-[#FF6B00] transition-colors">
                    Compatibility Checker
                  </Link>
                </li>
                <li>
                  <Link href="/build-your-setup" className="hover:text-[#FF6B00] transition-colors">
                    Build Your Setup
                  </Link>
                </li>
                <li>
                  <Link href="/wishlist" className="hover:text-[#FF6B00] transition-colors">
                    Wishlist
                  </Link>
                </li>
                <li>
                  <Link href="/cart" className="hover:text-[#FF6B00] transition-colors">
                    Shopping Cart
                  </Link>
                </li>
                <li>
                  <Link href="/journal" className="hover:text-[#FF6B00] transition-colors">
                    Technology Journal
                  </Link>
                </li>
              </ul>
            </FooterAccordion>
          </div>

          {/* Customer Information */}
          <div className="lg:col-span-2">
            <FooterAccordion title="Information">
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link href="/about" className="hover:text-[#FF6B00] transition-colors">
                    About NEXVOLT
                  </Link>
                </li>
                <li>
                  <Link href="/support" className="hover:text-[#FF6B00] transition-colors">
                    Support
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-[#FF6B00] transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/shipping-returns" className="hover:text-[#FF6B00] transition-colors">
                    Shipping &amp; Returns
                  </Link>
                </li>
                <li>
                  <Link href="/warranty-information" className="hover:text-[#FF6B00] transition-colors">
                    Warranty Information
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#FF6B00] transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </FooterAccordion>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-2 pt-2 md:pt-0">
            <h3 className="text-xs font-semibold tracking-widest uppercase text-[#F7F8FA] mb-3">
              Stay Connected
            </h3>
            <p className="text-xs text-[#9CA3AF] mb-3 leading-relaxed">
              Receive product release notes and editorial updates.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 text-xs text-[#FF6B00] bg-[#15181D] border border-[#30343B] rounded-lg p-3">
                <Check className="w-4 h-4 shrink-0" />
                <span>Preview confirmed locally. No real subscription is submitted.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="flex">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    aria-label="Email address"
                    className="w-full min-w-0 bg-[#15181D] border border-[#30343B] rounded-l-lg px-3 py-2 text-xs text-[#F7F8FA] placeholder-[#9CA3AF] focus:outline-none focus:border-[#FF6B00]"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="bg-[#FF6B00] hover:bg-[#D95400] text-[#0B0D10] px-3 rounded-r-lg transition-colors shrink-0"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-[11px] text-[#9CA3AF]">
                  Demonstration interface only; no personal data is transmitted.
                </p>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-[#22262E] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9CA3AF]">
          <div className="flex flex-wrap items-center gap-4">
            <span>&copy; {new Date().getFullYear()} NEXVOLT.</span>
            <Link href="/privacy" className="hover:text-[#F7F8FA]">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-[#F7F8FA]">
              Terms
            </Link>
          </div>
          <div>
            Designed &amp; Developed by{" "}
            <a
              href="https://fortpixel.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F7F8FA] hover:text-[#FF6B00] font-medium transition-colors"
            >
              FortPixel
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
