"use client";

import { useState } from "react";
import { sanitizeImageUrl } from "@/lib/theme-utils";

interface SafeImageProps {
  src: string;
  fallbackSrc: string;
  alt: string;
  className?: string;
  /** Above-the-fold imagery uses "eager"; grids use "lazy". */
  loading?: "eager" | "lazy";
}

export function SafeImage({
  src,
  fallbackSrc,
  alt,
  className = "",
  loading,
}: SafeImageProps) {
  const sanitized = sanitizeImageUrl(src, fallbackSrc);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const [fallbackFailed, setFallbackFailed] = useState(false);

  const isPrimaryFailed = failedSrc === sanitized;
  const activeSrc = isPrimaryFailed ? fallbackSrc : sanitized;

  if (fallbackFailed && isPrimaryFailed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-slate-200 text-xs font-medium text-slate-500 ${className}`}
      >
        Image unavailable
      </div>
    );
  }

  return (
    <img
      src={activeSrc}
      alt={alt}
      className={className}
      loading={loading}
      onError={() => {
        if (!isPrimaryFailed && sanitized !== fallbackSrc) {
          setFailedSrc(sanitized);
        } else {
          setFallbackFailed(true);
        }
      }}
    />
  );
}
