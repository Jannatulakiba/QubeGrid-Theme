"use client";

import { useCallback, useState } from "react";
import { DEFAULT_THEME } from "@/lib/default-theme";
import type { EditorTab, PreviewMode, ThemeConfig } from "@/types/theme";

export function useThemeEditor() {
  const [theme, setTheme] = useState<ThemeConfig>(DEFAULT_THEME);
  const [activeTab, setActiveTab] = useState<EditorTab>("general");
  const [previewMode, setPreviewMode] = useState<PreviewMode>("desktop");

  const updateField = useCallback(
    <S extends keyof ThemeConfig, K extends keyof ThemeConfig[S]>(
      section: S,
      key: K,
      value: ThemeConfig[S][K],
    ) => {
      setTheme((prev) => ({
        ...prev,
        [section]: {
          ...prev[section],
          [key]: value,
        },
      }));
    },
    [],
  );

  return {
    theme,
    activeTab,
    setActiveTab,
    previewMode,
    setPreviewMode,
    updateField,
  };
}
