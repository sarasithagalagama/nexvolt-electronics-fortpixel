import React from "react";

interface NexvoltLogoProps {
  variant?: "default" | "white" | "black" | "orange";
  compact?: boolean;
  showTagline?: boolean;
  className?: string;
}

export function NexvoltMonogram({
  className = "w-8 h-8",
  accent = "#FF6B00",
  primary = "#F7F8FA",
}: {
  className?: string;
  accent?: string;
  primary?: string;
}) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 28V8H10.5L21.5 22.5V8H27V28H20.5L9.5 13.5V28H4Z"
        fill={primary}
      />
      <path
        d="M27 8H32L24 28H19.5L27 8Z"
        fill={accent}
      />
      <rect x="4" y="30.5" width="14" height="2" fill={accent} />
    </svg>
  );
}

export function NexvoltLogo({
  variant = "default",
  compact = false,
  showTagline = false,
  className = "",
}: NexvoltLogoProps) {
  const primaryColor =
    variant === "black" ? "#0B0D10" : variant === "orange" ? "#FF6B00" : "#F7F8FA";
  const accentColor =
    variant === "white" ? "#F7F8FA" : variant === "black" ? "#0B0D10" : "#FF6B00";

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <NexvoltMonogram
        className={compact ? "w-7 h-7 shrink-0" : "w-8 h-8 shrink-0"}
        primary={primaryColor}
        accent={accentColor}
      />
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-[0.14em] uppercase ${
            compact ? "text-lg" : "text-xl"
          }`}
          style={{ color: primaryColor }}
        >
          NEX<span style={{ color: accentColor }}>VOLT</span>
        </span>
        {showTagline && (
          <span className="text-[9px] font-medium tracking-[0.22em] uppercase text-[#9CA3AF] mt-1">
            TECHNOLOGY &amp; ELECTRONICS
          </span>
        )}
      </div>
    </div>
  );
}
