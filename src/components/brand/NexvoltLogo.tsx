import React from "react";

interface NexvoltLogoProps {
  variant?: "default" | "white" | "black" | "orange";
  compact?: boolean;
  showTagline?: boolean;
  className?: string;
}

export function NexvoltLogo({
  compact = false,
  className = "",
}: NexvoltLogoProps) {
  return (
    <img
      src="/images/brand/nexvolt-logo.png"
      alt="NEXVOLT — Technology & Electronics"
      className={`${compact ? "w-[136px] sm:w-[155px] h-auto" : "w-[165px] sm:w-[190px] h-auto"} object-contain select-none ${className}`}
    />
  );
}
