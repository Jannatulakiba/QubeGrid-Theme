"use client";

import { CustomizationPanel } from "@/components/editor/CustomizationPanel";
import { StorefrontPreview } from "@/components/preview/StorefrontPreview";
import { useThemeEditor } from "@/hooks/useThemeEditor";

/**
 * Editor shell: slim dark top bar (product name left, segmented
 * Desktop/Mobile control right) above two panes — customization panel left,
 * live storefront preview right.
 */
export function ThemeEditor() {
  const {
    theme,
    activeTab,
    setActiveTab,
    previewMode,
    setPreviewMode,
    updateField,
    resetTheme,
  } = useThemeEditor();

  const modeClass = (active: boolean) =>
    `rounded-md px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none ${
      active
        ? "bg-[#2743D6] text-white shadow-xs"
        : "text-slate-300 hover:bg-white/10 hover:text-white"
    }`;

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-sm">
      <main className="flex min-h-screen flex-col overflow-hidden bg-white lg:h-screen lg:min-h-0">
        {/* Slim dark top bar */}
        <header className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 bg-[#16203A] px-5 py-2.5">
          <div className="flex items-center gap-2.5">
            <span className="text-sm font-bold tracking-tight text-white">
              QubeGrid
            </span>
            <span
              aria-hidden="true"
              className="h-3.5 w-px bg-white/20"
            />
            <h1 className="text-xs font-medium text-slate-300">
              Theme Editor
            </h1>
          </div>

          <div
            role="group"
            aria-label="Preview viewport mode"
            className="inline-flex items-center gap-1 rounded-lg bg-white/10 p-1"
          >
            <button
              type="button"
              onClick={() => setPreviewMode("desktop")}
              aria-pressed={previewMode === "desktop"}
              className={modeClass(previewMode === "desktop")}
            >
              Desktop
            </button>
            <button
              type="button"
              onClick={() => setPreviewMode("mobile")}
              aria-pressed={previewMode === "mobile"}
              className={modeClass(previewMode === "mobile")}
            >
              Mobile
            </button>
          </div>
        </header>

        {/* Two-pane body */}
        <div className="flex min-h-0 min-w-0 flex-1 flex-col lg:flex-row">
          <CustomizationPanel
            theme={theme}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onUpdateField={updateField}
            onReset={resetTheme}
          />
          <StorefrontPreview theme={theme} previewMode={previewMode} />
        </div>
      </main>
    </div>
  );
}
