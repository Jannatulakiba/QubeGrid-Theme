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
 * Wireframe-style hero: an inset rounded box with a soft secondary tint,
 * heading/subheading/button left-aligned. The background image sits in its
 * own column on wide containers and is hidden below `@lg`, so mobile gets
 * a stacked text-only hero (container queries, not viewport breakpoints).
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
      className="mx-4 my-5 grid grid-cols-1 overflow-hidden rounded-xl border border-black/5 @lg:mx-6 @lg:grid-cols-2"
      // Soft tint of the secondary color over white: stays light for any
      // user-chosen color, so dark heading text always keeps contrast.
      style={{
        backgroundColor: "color-mix(in srgb, var(--theme-secondary) 16%, #FFFFFF)",
      }}
    >
      <div className="px-6 py-8 @lg:px-8 @lg:py-12">
        <h2
          className="max-w-xl text-2xl font-bold tracking-tight break-words text-[#16203A] @lg:text-4xl"
          style={{ fontFamily: "var(--theme-heading-font)" }}
        >
          {heading}
        </h2>
        <p className="mt-3 max-w-lg text-sm break-words text-slate-600 @lg:text-base">
          {subheading}
        </p>
        <div className="mt-6">
          <a
            href={safeButtonHref}
            title={`Preview link: ${safeButtonHref}`}
            onClick={(e) => e.preventDefault()}
            className="inline-flex max-w-full items-center rounded-lg px-4 py-2.5 text-sm font-semibold break-words shadow-xs transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#16203A] focus-visible:outline-none"
            style={{
              backgroundColor: "var(--theme-primary)",
              color: "var(--theme-primary-contrast)",
            }}
          >
            {buttonText}
          </a>
        </div>
      </div>

      <div className="hidden @lg:block">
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
