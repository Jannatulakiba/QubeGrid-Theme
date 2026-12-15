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
 * Cohesive deep-navy hero: text column with a navy gradient overlay (so the
 * heading stays readable over any background), secondary accent pill and a
 * strong-contrast CTA, plus the photo in its own rounded, `object-cover`
 * column. Layout is container-query driven: two columns at `@lg`, stacked
 * with the photo below the text (fixed 3:2 ratio) on narrower containers.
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
      <div className="relative z-10 flex flex-col justify-center px-6 py-10 text-white @lg:px-10 @lg:py-14">
        {/* Navy gradient overlay on the text side keeps the heading legible. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#16203A] via-[#16203A]/95 to-[#16203A]/55"
        />
        <span
          className="inline-flex w-fit max-w-full rounded-full px-3 py-1 text-xs font-semibold tracking-wide break-words"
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

      {/* Photo column: fixed 3:2 frame while stacked, full column height at @lg. */}
      <div className="px-4 pb-4 @lg:p-3">
        <div className="aspect-[3/2] w-full overflow-hidden rounded-xl bg-[#16203A] ring-1 ring-white/10 @lg:aspect-auto @lg:h-full">
          <SafeImage
            src={hero.imageUrl}
            fallbackSrc={DEFAULT_THEME.hero.imageUrl}
            alt={`${storeName} hero image`}
            loading="eager"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
