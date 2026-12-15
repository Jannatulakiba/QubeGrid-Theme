"use client";

import type { CSSProperties } from "react";
import { FeaturedProducts } from "@/components/preview/FeaturedProducts";
import { HeroSection } from "@/components/preview/HeroSection";
import { StoreFooter } from "@/components/preview/StoreFooter";
import { StoreHeader } from "@/components/preview/StoreHeader";
import { DEFAULT_THEME, FONT_OPTIONS } from "@/lib/default-theme";
import { getContrastTextColor, normalizeHexColor } from "@/lib/theme-utils";
import type { PreviewMode, ThemeConfig } from "@/types/theme";

interface StorefrontPreviewProps {
  theme: ThemeConfig;
  previewMode: PreviewMode;
  onPreviewModeChange: (mode: PreviewMode) => void;
}

interface ScopedThemeStyle extends CSSProperties {
  "--theme-primary": string;
  "--theme-secondary": string;
  "--theme-primary-contrast": string;
  "--theme-secondary-contrast": string;
  "--theme-heading-font": string;
  "--theme-body-font": string;
}

export function StorefrontPreview({
  theme,
  previewMode,
  onPreviewModeChange,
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
      className="flex min-w-0 flex-1 flex-col bg-[#E8ECF4] p-4"
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="text-xs font-medium text-slate-600">
          Live Storefront Preview
        </span>
        <div
          role="group"
          aria-label="Preview viewport mode"
          className="inline-flex rounded-lg border border-slate-300 bg-white p-0.5 shadow-xs"
        >
          {(["desktop", "mobile"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => onPreviewModeChange(mode)}
              aria-pressed={previewMode === mode}
              className={`rounded-md px-3 py-1 text-xs font-medium capitalize transition-colors focus-visible:ring-2 focus-visible:ring-[#2743D6] focus-visible:outline-none ${
                previewMode === mode
                  ? "bg-[#16203A] text-white"
                  : "text-slate-600 hover:text-[#16203A]"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-1 items-start justify-center overflow-y-auto">
        <div
          style={scopedStyles}
          className={`@container w-full overflow-hidden rounded-xl border border-slate-200 bg-[#F5F7FB] text-[#16203A] shadow-lg transition-[max-width] duration-200 ${
            previewMode === "mobile" ? "max-w-[375px]" : "max-w-full"
          }`}
        >
          <StoreHeader storeName={displayName} header={theme.header} />
          <HeroSection storeName={displayName} hero={theme.hero} />
          <FeaturedProducts products={theme.products} />
          <StoreFooter
            storeName={displayName}
            footer={theme.footer}
            navItems={theme.header.navItems}
          />
        </div>
      </div>
    </section>
  );
}
