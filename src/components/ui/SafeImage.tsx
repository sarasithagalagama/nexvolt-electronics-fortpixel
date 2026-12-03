"use client";

import React, { useState } from "react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  priority?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = "",
  fallbackLabel,
  priority = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#15181D] via-[#1B1F26] to-[#0B0D10] text-center p-4 select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-10 h-10 rounded-full border border-[#30343B] bg-[#20242A] flex items-center justify-center mb-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B00]" />
        </div>
        <span className="text-[11px] font-medium tracking-wider uppercase text-[#9CA3AF] line-clamp-2 max-w-[180px]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
