"use client";

import React, { useState, useMemo } from "react";
import {
  ShoppingBag,
  Bookmark,
  RotateCcw,
  Copy,
  Download,
  Check,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PRODUCTS, getProductById } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { useStore } from "@/store/useStore";

type PresetKey = "work" | "gaming" | "everyday";

const PRESETS: Record<
  PresetKey,
  {
    label: string;
    primary: string;
    monitor: string;
    keyboard: string;
    mouse: string;
    audio: string;
    charging: string;
  }
> = {
  work: {
    label: "Work & Productivity",
    primary: "nv-aero-14",
    monitor: "nv-vision-27",
    keyboard: "nv-apex-keyboard",
    mouse: "nv-precision-mouse",
    audio: "nv-studio-x1",
    charging: "nv-usbc-dock",
  },
  gaming: {
    label: "Gaming & Entertainment",
    primary: "nv-aero-pro-16",
    monitor: "nv-vision-ultra",
    keyboard: "nv-apex-keyboard",
    mouse: "nv-precision-mouse",
    audio: "nv-arena-headset",
    charging: "nv-65w-hub",
  },
  everyday: {
    label: "Everyday Technology",
    primary: "nv-one-pro",
    monitor: "",
    keyboard: "",
    mouse: "",
    audio: "nv-airbeats-pro",
    charging: "nv-powerbank-20k",
  },
};

export default function BuildYourSetupPage() {
  const [preset, setPreset] = useState<PresetKey>("work");
  const [slots, setSlots] = useState(PRESETS.work);
  const [copied, setCopied] = useState(false);
  const [savedMsg, setSavedMsg] = useState(false);

  const addToCart = useStore((s) => s.addToCart);
  const saveSetup = useStore((s) => s.saveSetup);

  const applyPreset = (key: PresetKey) => {
    setPreset(key);
    setSlots(PRESETS[key]);
  };

  const selectedProducts = useMemo(() => {
    const ids = [
      slots.primary,
      slots.monitor,
      slots.keyboard,
      slots.mouse,
      slots.audio,
      slots.charging,
    ].filter(Boolean);
    return ids
      .map((id) => getProductById(id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));
  }, [slots]);

  const subtotalCents = selectedProducts.reduce((sum, p) => sum + p.priceCents, 0);
  const bundleDiscountCents =
    selectedProducts.length >= 3 ? Math.round(subtotalCents * 0.08) : 0;
  const afterDiscount = subtotalCents - bundleDiscountCents;
  const shippingCents = afterDiscount === 0 ? 0 : afterDiscount >= 9900 ? 0 : 800;
  const totalCents = afterDiscount + shippingCents;

  const handleAddAllToCart = () => {
    for (const p of selectedProducts) {
      addToCart({
        productId: p.id,
        variantId: p.variants[0]?.id ?? "default",
        colorName: p.colors[0]?.name ?? "Standard",
        quantity: 1,
      });
    }
  };

  const handleSave = () => {
    saveSetup({
      id: `setup-${Date.now()}`,
      name: `${PRESETS[preset].label} (${selectedProducts.length} items)`,
      preset: PRESETS[preset].label,
      itemIds: selectedProducts.map((p) => p.id),
      createdAt: new Date().toISOString(),
    });
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2500);
  };

  const handleCopy = async () => {
    const text = selectedProducts
      .map((p) => `${p.name} — ${formatPrice(p.priceCents)}`)
      .join("\n");
    await navigator.clipboard.writeText(
      `NEXVOLT Setup (${PRESETS[preset].label})\n${text}\nTotal: ${formatPrice(totalCents)}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportJson = () => {
    const data = {
      preset: PRESETS[preset].label,
      items: selectedProducts.map((p) => ({
        id: p.id,
        name: p.name,
        sku: p.sku,
        priceCents: p.priceCents,
      })),
      subtotalCents,
      bundleDiscountCents,
      totalCents,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `nexvolt-setup-${preset}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const slotConfigs = [
    {
      key: "primary" as const,
      label: "Primary Device",
      options: PRODUCTS.filter((p) =>
        ["computing", "smartphones"].includes(p.category) && p.subcategory !== "Monitors"
      ),
    },
    {
      key: "monitor" as const,
      label: "Monitor / Display",
      options: PRODUCTS.filter((p) => p.subcategory === "Monitors"),
    },
    {
      key: "keyboard" as const,
      label: "Keyboard",
      options: PRODUCTS.filter((p) => p.subcategory === "Keyboards"),
    },
    {
      key: "mouse" as const,
      label: "Mouse",
      options: PRODUCTS.filter((p) => p.subcategory === "Mice"),
    },
    {
      key: "audio" as const,
      label: "Audio Equipment",
      options: PRODUCTS.filter((p) => p.category === "audio" || p.subcategory === "Headsets"),
    },
    {
      key: "charging" as const,
      label: "Power & Docking",
      options: PRODUCTS.filter((p) => p.category === "accessories"),
    },
  ];

  return (
    <Container className="py-10 lg:py-16 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#FF6B00]">
            Interactive Bundle Builder
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#F7F8FA] mt-1">
            Build Your Setup
          </h1>
          <p className="text-sm text-[#B8BFC8] mt-1.5">
            Configure a multi-device ecosystem. Selecting 3 or more items applies an illustrative
            8% bundle discount.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(Object.keys(PRESETS) as PresetKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => applyPreset(key)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                preset === key
                  ? "bg-[#FF6B00] text-[#0B0D10]"
                  : "bg-[#15181D] border border-[#30343B] text-[#B8BFC8] hover:text-[#F7F8FA]"
              }`}
            >
              {PRESETS[key].label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-4">
          {slotConfigs.map((slot) => (
            <div
              key={slot.key}
              className="bg-[#15181D] border border-[#2A2E35] rounded-2xl p-5 space-y-2.5"
            >
              <label className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] block">
                {slot.label}
              </label>
              <select
                value={slots[slot.key]}
                onChange={(e) =>
                  setSlots((prev) => ({ ...prev, [slot.key]: e.target.value }))
                }
                className="w-full bg-[#0B0D10] border border-[#30343B] rounded-xl px-4 py-3 text-sm text-[#F7F8FA] focus:outline-none focus:border-[#FF6B00]"
              >
                <option value="">None selected</option>
                {slot.options.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.name} — {formatPrice(opt.priceCents)}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5">
          <div className="bg-[#15181D] border border-[#2A2E35] rounded-2xl p-6 space-y-5 sticky top-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-xl text-[#F7F8FA]">
                Setup Summary
              </h2>
              <button
                type="button"
                onClick={() => applyPreset(preset)}
                className="inline-flex items-center gap-1 text-xs text-[#9CA3AF] hover:text-[#FF6B00]"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>

            <div className="divide-y divide-[#22262E] text-sm">
              {selectedProducts.map((p) => (
                <div key={p.id} className="py-2.5 flex justify-between gap-3">
                  <span className="text-[#B8BFC8] truncate">{p.name}</span>
                  <span className="font-semibold text-[#F7F8FA] shrink-0">
                    {formatPrice(p.priceCents)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#22262E] space-y-2 text-sm">
              <div className="flex justify-between text-[#B8BFC8]">
                <span>Subtotal</span>
                <span>{formatPrice(subtotalCents)}</span>
              </div>
              {bundleDiscountCents > 0 && (
                <div className="flex justify-between text-[#FF6B00]">
                  <span>Illustrative Bundle Discount (8%)</span>
                  <span>-{formatPrice(bundleDiscountCents)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#B8BFC8]">
                <span>Illustrative Shipping</span>
                <span>{shippingCents === 0 ? "Free" : formatPrice(shippingCents)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-[#F7F8FA] pt-2 border-t border-[#22262E]">
                <span>Total</span>
                <span>{formatPrice(totalCents)}</span>
              </div>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={handleAddAllToCart}
                disabled={selectedProducts.length === 0}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#FF6B00] hover:bg-[#D95400] disabled:opacity-50 text-[#0B0D10] font-bold text-sm py-3.5 rounded-xl transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                Add Entire Setup to Cart
              </button>

              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-[#30343B] hover:border-[#FF6B00] text-xs font-semibold text-[#F7F8FA]"
                >
                  {savedMsg ? <Check className="w-3.5 h-3.5 text-[#FF6B00]" /> : <Bookmark className="w-3.5 h-3.5" />}
                  {savedMsg ? "Saved" : "Save"}
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-[#30343B] hover:border-[#FF6B00] text-xs font-semibold text-[#F7F8FA]"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#FF6B00]" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? "Copied" : "Copy"}
                </button>
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-[#30343B] hover:border-[#FF6B00] text-xs font-semibold text-[#F7F8FA]"
                >
                  <Download className="w-3.5 h-3.5" />
                  JSON
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}
