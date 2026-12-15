"use client";

import { SafeImage } from "@/components/ui/SafeImage";
import { DEFAULT_THEME } from "@/lib/default-theme";
import { sanitizeLinkUrl } from "@/lib/theme-utils";
import type { HeroConfig } from "@/types/theme";

interface HeroSectionProps {
  storeName: string;
  hero: HeroConfig;
}

export function HeroSection({ storeName, hero }: HeroSectionProps) {
  if (!hero.enabled) {
    return null;
  }

  const safeButtonHref = sanitizeLinkUrl(hero.buttonUrl);
  const heading = hero.heading.trim() || "Hero Headline";
  const subheading =
    hero.subheading.trim() ||
    "Add a supporting description for your storefront hero.";
  const buttonText = hero.buttonText.trim() || "Shop Now";

  return (
    <section
      aria-label="Hero banner"
      className="relative overflow-hidden bg-[#16203A] px-6 py-10 text-white @lg:px-10 @lg:py-14"
    >
      <SafeImage
        src={hero.imageUrl}
        fallbackSrc={DEFAULT_THEME.hero.imageUrl}
        alt={`${storeName} hero background`}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#16203A]/90 via-[#16203A]/75 to-[#16203A]/55"
      />

      <div className="relative z-10">
        <span
          className="inline-block rounded-full px-3 py-1 text-xs font-semibold"
          style={{
            backgroundColor: "var(--theme-secondary)",
            color: "var(--theme-secondary-contrast)",
          }}
        >
          {storeName} Essentials
        </span>
        <h2
          className="mt-4 max-w-xl text-2xl font-bold tracking-tight break-words @lg:text-4xl"
          style={{ fontFamily: "var(--theme-heading-font)" }}
        >
          {heading}
        </h2>
        <p className="mt-3 max-w-lg text-sm break-words text-slate-200 @lg:text-base">
          {subheading}
        </p>
        <div className="mt-6">
          <a
            href={safeButtonHref}
            title={`Preview link: ${safeButtonHref}`}
            onClick={(e) => e.preventDefault()}
            className="inline-flex max-w-full items-center rounded-lg px-4 py-2.5 text-sm font-semibold break-words shadow-xs transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            style={{
              backgroundColor: "var(--theme-primary)",
              color: "var(--theme-primary-contrast)",
            }}
          >
            {buttonText}
          </a>
        </div>
      </div>
    </section>
  );
}
