"use client";

import { CustomizationPanel } from "@/components/editor/CustomizationPanel";
import { StorefrontPreview } from "@/components/preview/StorefrontPreview";
import { useThemeEditor } from "@/hooks/useThemeEditor";

/**
 * Editor shell from the wireframe: a full-width dark top bar (title +
 * Desktop|Mobile switch) above two panes — customization panel left,
 * live storefront preview right. Wrapped in a rounded card on wide
 * screens, full-bleed on mobile.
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
    `rounded px-2 py-1 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none ${
      active ? "text-white underline underline-offset-4" : "text-slate-400 hover:text-white"
    }`;

  return (
    <div className="min-h-screen bg-[#E8ECF4] p-0 lg:p-4">
      <main className="flex min-h-screen flex-col overflow-hidden bg-white lg:h-[calc(100vh-2rem)] lg:min-h-0 lg:rounded-2xl lg:border lg:border-slate-200 lg:shadow-xl">
        {/* Top bar: theme editor title + preview mode switch */}
        <header className="flex shrink-0 items-center justify-between gap-3 bg-[#16203A] px-5 py-3">
          <h1 className="text-base font-bold text-white sm:text-lg">
            Theme editor
          </h1>
          <div
            role="group"
            aria-label="Preview viewport mode"
            className="flex items-center gap-1.5"
          >
            <button
              type="button"
              onClick={() => setPreviewMode("desktop")}
              aria-pressed={previewMode === "desktop"}
              className={modeClass(previewMode === "desktop")}
            >
              Desktop
            </button>
            <span aria-hidden="true" className="text-slate-500">
              |
            </span>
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
