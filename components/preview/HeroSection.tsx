"use client";

import { SafeImage } from "@/components/ui/SafeImage";
import { DEFAULT_THEME } from "@/lib/default-theme";
import { sanitizeLinkUrl } from "@/lib/theme-utils";
import type { HeroConfig } from "@/types/theme";

interface HeroSectionProps {
  storeName: string;
  hero: HeroConfig;
}

// Decorative spec chips (not controls). Hidden on narrow containers.
const SPEC_CHIPS = [
  { label: "65W GaN", className: "top-10 right-10", delay: "0s" },
  { label: "240W Cable", className: "top-1/2 right-24", delay: "1.2s" },
  { label: "USB-C PD 3.0", className: "bottom-12 right-12", delay: "2.4s" },
];

/**
 * Full-bleed hero. The photo comes from the theme state (Hero tab Image URL)
 * and is the section background, with a slow Ken Burns zoom. Navy overlays
 * keep the text readable on any image. Text fades up in sequence. Layout is
 * container-query driven so Mobile preview really changes.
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
      className="relative isolate mx-4 my-6 flex min-h-[420px] items-center overflow-hidden rounded-2xl bg-[#16203A] shadow-sm @lg:mx-8 @lg:my-8 @lg:min-h-[540px]"
    >
      <SafeImage
        src={hero.imageUrl}
        fallbackSrc={DEFAULT_THEME.hero.imageUrl}
        alt=""
        loading="eager"
        className="hero-kenburns absolute inset-0 -z-20 h-full w-full object-cover"
      />

      {/* Narrow containers: flat tint. Wide containers: left-to-right fade. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[#16203A]/75 @lg:hidden"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-[#16203A] via-[#16203A]/80 to-[#16203A]/10 @lg:block"
      />
      <div
        aria-hidden="true"
        className="absolute -right-24 -bottom-24 -z-10 h-72 w-72 rounded-full opacity-30 blur-3xl"
        style={{ backgroundColor: "var(--theme-primary)" }}
      />

      {/* Floating spec chips: decorative, wide containers only */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden @3xl:block">
        {SPEC_CHIPS.map((chip) => (
          <span
            key={chip.label}
            className={`hero-float absolute rounded-full border border-white/25 bg-white/15 px-4 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-md ${chip.className}`}
            style={{ animationDelay: chip.delay }}
          >
            <span
              className="mr-2 inline-block h-2 w-2 rounded-full align-middle"
              style={{ backgroundColor: "var(--theme-secondary)" }}
            />
            {chip.label}
          </span>
        ))}
      </div>

      <div className="relative z-10 w-full px-6 py-12 text-white @lg:px-12 @lg:py-16">
        <span
          className="hero-fade-up inline-flex w-fit max-w-full rounded-full px-3 py-1 text-xs font-semibold tracking-wide break-words"
          style={{
            backgroundColor: "var(--theme-secondary)",
            color: "var(--theme-secondary-contrast)",
            animationDelay: "0.05s",
          }}
        >
          {storeName} Essentials
        </span>
        <h2
          className="hero-fade-up mt-5 max-w-xl text-3xl leading-tight font-bold tracking-tight break-words text-white @lg:text-5xl"
          style={{
            fontFamily: "var(--theme-heading-font)",
            animationDelay: "0.2s",
          }}
        >
          {heading}
        </h2>
        <p
          className="hero-fade-up mt-4 max-w-lg text-base leading-relaxed break-words text-slate-200 @lg:text-lg"
          style={{ animationDelay: "0.35s" }}
        >
          {subheading}
        </p>
        <div
          className="hero-fade-up mt-8"
          style={{ animationDelay: "0.5s" }}
        >
          <a
            href={safeButtonHref}
            title={`Preview link: ${safeButtonHref}`}
            onClick={(e) => e.preventDefault()}
            className="inline-flex max-w-full items-center rounded-xl px-6 py-3 text-sm font-semibold break-words shadow-lg ring-1 ring-white/25 transition hover:-translate-y-0.5 hover:opacity-95 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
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