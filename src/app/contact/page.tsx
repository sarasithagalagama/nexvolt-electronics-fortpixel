"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
import { InfoPageShell } from "@/components/layout/InfoPageShell";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <InfoPageShell
      eyebrow="Get in Touch"
      title="Contact NEXVOLT"
      description="This is a local demonstration contact interface. No personal data is transmitted externally."
    >
      {submitted ? (
        <div className="p-6 rounded-2xl bg-[#15181D] border border-[#FF6B00]/40 flex items-center gap-3 text-[#FF9A4D]">
          <Check className="w-5 h-5 shrink-0" />
          <span className="text-sm">
            Preview message recorded locally. No external submission was sent.
          </span>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="bg-[#15181D] border border-[#2A2E35] rounded-2xl p-6 space-y-4"
        >
          <div>
            <label className="text-xs font-semibold text-[#9CA3AF] block mb-1.5">
              Subject
            </label>
            <input
              type="text"
              required
              placeholder="Product inquiry"
              className="w-full bg-[#0B0D10] border border-[#30343B] rounded-xl px-4 py-3 text-sm text-[#F7F8FA] focus:outline-none focus:border-[#FF6B00]"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#9CA3AF] block mb-1.5">
              Message
            </label>
            <textarea
              rows={4}
              required
              placeholder="Write your demonstration inquiry..."
              className="w-full bg-[#0B0D10] border border-[#30343B] rounded-xl px-4 py-3 text-sm text-[#F7F8FA] focus:outline-none focus:border-[#FF6B00]"
            />
          </div>
          <button
            type="submit"
            className="bg-[#FF6B00] hover:bg-[#D95400] text-[#0B0D10] font-bold text-sm px-6 py-3 rounded-xl transition-colors"
          >
            Preview Message
          </button>
        </form>
      )}
    </InfoPageShell>
  );
}
