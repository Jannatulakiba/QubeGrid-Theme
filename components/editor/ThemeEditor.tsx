"use client";

import { CustomizationPanel } from "@/components/editor/CustomizationPanel";
import { StorefrontPreview } from "@/components/preview/StorefrontPreview";
import { useThemeEditor } from "@/hooks/useThemeEditor";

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

  return (
    <main className="flex min-h-screen flex-col bg-[#F5F7FB] lg:flex-row">
      <CustomizationPanel
        theme={theme}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onUpdateField={updateField}
        onReset={resetTheme}
      />
      <StorefrontPreview
        theme={theme}
        previewMode={previewMode}
        onPreviewModeChange={setPreviewMode}
      />
    </main>
  );
}
