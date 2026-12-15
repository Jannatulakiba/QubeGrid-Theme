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
 * The preview pane: white surface with the storefront rendered inside an
 * `@container` wrapper. The Desktop|Mobile switch lives in the editor's
 * top bar; `previewMode` only controls the wrapper width here, so all
 * layout inside the storefront reacts to container width, never to the
 * browser viewport.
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
      className="flex min-w-0 flex-1 flex-col bg-white p-4"
    >
      <div className="flex flex-1 items-start justify-center overflow-y-auto">
        <div
          style={scopedStyles}
          className={`@container w-full overflow-hidden rounded-xl border border-slate-200 bg-white text-[#16203A] shadow-sm transition-[max-width] duration-200 ${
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
