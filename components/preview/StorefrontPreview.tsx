"use client";
import { CategoryShowcase } from "@/components/preview/CategoryShowcase";
import { ValueBar } from "@/components/preview/ValueBar";
import type { CSSProperties } from "react";
import { FeaturedProducts } from "@/components/preview/FeaturedProducts";
import { HeroSection } from "@/components/preview/HeroSection";
import { StoreFooter } from "@/components/preview/StoreFooter";
import { StoreHeader } from "@/components/preview/StoreHeader";
import { DEFAULT_THEME, FONT_OPTIONS } from "@/lib/default-theme";
import { getContrastTextColor, normalizeHexColor } from "@/lib/theme-utils";
import type { PreviewMode, ThemeConfig } from "@/types/theme";
import { Faq } from "@/components/preview/Faq";
import { Reviews } from "@/components/preview/Reviews";
import { ShopByUse } from "@/components/preview/ShopByUse";
interface StorefrontPreviewProps {
  theme: ThemeConfig;
  previewMode: PreviewMode;
}

interface ScopedThemeStyle extends CSSProperties {
  "--theme-primary": string;
  "--theme-secondary": string;
  "--theme-primary-contrast": string;
  "--theme-secondary-contrast": string;
  "--theme-heading-font": string;
  "--theme-body-font": string;
}

/**
 * Preview pane: soft gray canvas with a single thin-scrolled viewport.
 * The storefront renders as a white card (full-width in Desktop mode,
 * centered 375px rounded frame in Mobile mode) using `@container` queries.
 */
export function StorefrontPreview({
  theme,
  previewMode,
}: StorefrontPreviewProps) {
  const fontConfig =
    FONT_OPTIONS[theme.general.font] ??
    FONT_OPTIONS[DEFAULT_THEME.general.font];

  const primaryColor = normalizeHexColor(
    theme.general.primaryColor,
    DEFAULT_THEME.general.primaryColor,
  );
  const secondaryColor = normalizeHexColor(
    theme.general.secondaryColor,
    DEFAULT_THEME.general.secondaryColor,
  );

  // Scoped CSS variables: set on the storefront wrapper ONLY — never on the
  // editor UI, so user theme colors cannot restyle the controls.
  const scopedStyles: ScopedThemeStyle = {
    "--theme-primary": primaryColor,
    "--theme-secondary": secondaryColor,
    "--theme-primary-contrast": getContrastTextColor(primaryColor),
    "--theme-secondary-contrast": getContrastTextColor(secondaryColor),
    "--theme-heading-font": fontConfig.headingFamily,
    "--theme-body-font": fontConfig.bodyFamily,
    fontFamily: "var(--theme-body-font)",
  };

  const displayName = theme.general.storeName.trim() || "Untitled Store";

  return (
    <section
      aria-label="Live storefront preview"
      className="thin-scrollbar flex min-h-0 min-w-0 flex-1 items-start justify-center overflow-y-auto bg-[#F1F5F9] p-4 sm:p-6"
    >
      <div
        style={scopedStyles}
        className={`@container w-full overflow-hidden bg-white text-base text-[#16203A] transition-[max-width] duration-200 ${
          previewMode === "mobile"
            ? "max-w-[375px] rounded-2xl border border-slate-300 shadow-md"
            : "max-w-full rounded-xl border border-slate-200/80 shadow-sm"
        }`}
      >
                <StoreHeader storeName={displayName} header={theme.header} />
        <HeroSection storeName={displayName} hero={theme.hero} />
        <ValueBar />
        <CategoryShowcase />
        <FeaturedProducts products={theme.products} />
        <ShopByUse />
        <Reviews />
        <Faq />
        <StoreFooter
          storeName={displayName}
          footer={theme.footer}
          navItems={theme.header.navItems}
        />
      </div>
    </section>
  );
}
