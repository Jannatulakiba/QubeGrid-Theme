"use client";

import { SafeImage } from "@/components/ui/SafeImage";
import { DEFAULT_THEME } from "@/lib/default-theme";
import { sanitizeLinkUrl } from "@/lib/theme-utils";
import type { HeroConfig } from "@/types/theme";

interface HeroSectionProps {
  storeName: string;
  hero: HeroConfig;
}

/**
 * Cohesive deep-navy hero with subtle primary-color gradient, white text,
 * secondary accent pill, strong-contrast CTA button, and clean SVG artwork
 * in a two-column `@lg` layout (text-only stacked on mobile).
 */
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
      className="mx-4 my-6 grid grid-cols-1 overflow-hidden rounded-2xl border border-white/10 shadow-sm @lg:mx-8 @lg:my-8 @lg:grid-cols-2"
      style={{
        background:
          "linear-gradient(135deg, #16203A 0%, color-mix(in srgb, var(--theme-primary) 28%, #16203A) 100%)",
      }}
    >
      <div className="flex flex-col justify-center px-6 py-10 text-white @lg:px-10 @lg:py-14">
        <span
          className="inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide"
          style={{
            backgroundColor: "var(--theme-secondary)",
            color: "var(--theme-secondary-contrast)",
          }}
        >
          {storeName} Essentials
        </span>
        <h2
          className="mt-4 max-w-xl text-2xl font-bold tracking-tight break-words text-white @lg:text-4xl"
          style={{ fontFamily: "var(--theme-heading-font)" }}
        >
          {heading}
        </h2>
        <p className="mt-3 max-w-lg text-base leading-relaxed break-words text-slate-200">
          {subheading}
        </p>
        <div className="mt-7">
          <a
            href={safeButtonHref}
            title={`Preview link: ${safeButtonHref}`}
            onClick={(e) => e.preventDefault()}
            className="inline-flex max-w-full items-center rounded-xl px-5 py-3 text-sm font-semibold break-words ring-1 ring-white/25 transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            style={{
              backgroundColor: "var(--theme-primary)",
              color: "var(--theme-primary-contrast)",
            }}
          >
            {buttonText}
          </a>
        </div>
      </div>

      <div className="hidden bg-[#16203A] @lg:block">
        <SafeImage
          src={hero.imageUrl}
          fallbackSrc={DEFAULT_THEME.hero.imageUrl}
          alt={`${storeName} hero background`}
          className="h-full w-full object-cover"
        />
      </div>
    </section>
  );
}
