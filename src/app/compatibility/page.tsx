"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { CheckCircle2, AlertTriangle, XCircle, Cpu, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PRODUCTS } from "@/data/products";
import { Product } from "@/types/catalogue";
import { formatPrice } from "@/lib/format";

type CompatStatus = "Compatible" | "Limited Compatibility" | "Not Compatible";

function evaluateCompatibility(
  device: Product,
  accessory: Product
): { status: CompatStatus; reason: string } {
  if (device.id === accessory.id) {
    return { status: "Not Compatible", reason: "Same product selected." };
  }

  // USB-C chargers / powerbanks
  if (
    accessory.subcategory === "GaN Chargers" ||
    accessory.subcategory === "Powerbanks" ||
    accessory.subcategory === "Docks & Cables"
  ) {
    if (accessory.id === "nv-mag-charger") {
      const hasQi = device.compatibility.wirelessStandards?.some((w) =>
        w.toLowerCase().includes("qi")
      );
      if (hasQi) {
        return {
          status: "Compatible",
          reason: "Device supports Qi / Qi2 magnetic wireless charging.",
        };
      }
      return {
        status: "Not Compatible",
        reason: "Device does not list Qi wireless charging support.",
      };
    }

    if (device.compatibility.connector === "USB-C") {
      const devW = device.compatibility.chargingWattage ?? 15;
      const accW = accessory.compatibility.chargingWattage ?? 15;
      if (accW >= devW) {
        return {
          status: "Compatible",
          reason: `USB-C ${accW}W output meets or exceeds device requirement (${devW}W).`,
        };
      }
      return {
        status: "Limited Compatibility",
        reason: `USB-C ${accW}W output will charge slower than device maximum (${devW}W).`,
      };
    }

    return {
      status: "Not Compatible",
      reason: `Device uses ${device.compatibility.connector} connector rather than USB-C.`,
    };
  }

  // Wireless audio / peripherals
  const sharedWireless = device.compatibility.wirelessStandards?.some((w) =>
    accessory.compatibility.wirelessStandards?.includes(w)
  );
  if (sharedWireless) {
    return {
      status: "Compatible",
      reason: "Shares compatible Bluetooth / wireless standard.",
    };
  }

  return {
    status: "Limited Compatibility",
    reason: "Requires standard USB-C or manual pairing verification.",
  };
}

export default function CompatibilityPage() {
  const primaryDevices = PRODUCTS.filter((p) => p.category !== "accessories");
  const accessories = PRODUCTS.filter((p) => p.category === "accessories");

  const [selectedDeviceId, setSelectedDeviceId] = useState(primaryDevices[0].id);
  const selectedDevice =
    primaryDevices.find((d) => d.id === selectedDeviceId) || primaryDevices[0];

  const results = useMemo(
    () =>
      accessories.map((acc) => ({
        accessory: acc,
        ...evaluateCompatibility(selectedDevice, acc),
      })),
    [selectedDevice, accessories]
  );

  return (
    <Container className="py-10 lg:py-16 space-y-8">
      <div>
        <span className="text-xs font-semibold uppercase tracking-widest text-[#FF6B00]">
          Ecosystem Verification
        </span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#F7F8FA] mt-1">
          Device Compatibility Checker
        </h1>
        <p className="text-sm sm:text-base text-[#B8BFC8] mt-2 max-w-2xl">
          Select a NEXVOLT device to verify USB-C power delivery, wireless charging, and
          accessory compatibility using centralized catalogue specifications.
        </p>
      </div>

      <div className="bg-[#15181D] border border-[#2A2E35] rounded-2xl p-6 space-y-4">
        <label
          htmlFor="device-select"
          className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] block"
        >
          Select Primary Device
        </label>
        <select
          id="device-select"
          value={selectedDeviceId}
          onChange={(e) => setSelectedDeviceId(e.target.value)}
          className="w-full max-w-md bg-[#0B0D10] border border-[#30343B] rounded-xl px-4 py-3 text-sm text-[#F7F8FA] focus:outline-none focus:border-[#FF6B00]"
        >
          {primaryDevices.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name} ({d.category})
            </option>
          ))}
        </select>

        <div className="flex flex-wrap gap-4 pt-2 text-xs text-[#B8BFC8]">
          <span className="inline-flex items-center gap-1.5">
            <Cpu className="w-4 h-4 text-[#FF6B00]" />
            Connector: <strong className="text-[#F7F8FA]">{selectedDevice.compatibility.connector}</strong>
          </span>
          {selectedDevice.compatibility.chargingWattage && (
            <span>
              Max Charge:{" "}
              <strong className="text-[#F7F8FA]">
                {selectedDevice.compatibility.chargingWattage}W
              </strong>
            </span>
          )}
          {selectedDevice.compatibility.wirelessStandards && (
            <span>
              Wireless:{" "}
              <strong className="text-[#F7F8FA]">
                {selectedDevice.compatibility.wirelessStandards.join(", ")}
              </strong>
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {results.map(({ accessory, status, reason }) => (
          <div
            key={accessory.id}
            className="bg-[#15181D] border border-[#2A2E35] rounded-2xl p-5 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg ${
                    status === "Compatible"
                      ? "bg-emerald-500/15 text-emerald-400"
                      : status === "Limited Compatibility"
                      ? "bg-[#FF6B00]/15 text-[#FF9A4D]"
                      : "bg-rose-500/15 text-rose-400"
                  }`}
                >
                  {status === "Compatible" && <CheckCircle2 className="w-3.5 h-3.5" />}
                  {status === "Limited Compatibility" && (
                    <AlertTriangle className="w-3.5 h-3.5" />
                  )}
                  {status === "Not Compatible" && <XCircle className="w-3.5 h-3.5" />}
                  {status}
                </span>
                <span className="text-sm font-bold text-[#F7F8FA]">
                  {formatPrice(accessory.priceCents)}
                </span>
              </div>
              <h2 className="font-display font-bold text-lg text-[#F7F8FA]">
                {accessory.name}
              </h2>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">{reason}</p>
            </div>

            <Link
              href={`/shop/${accessory.slug}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF6B00] hover:text-[#FF9A4D]"
            >
              View Accessory <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ))}
      </div>
    </Container>
  );
}
