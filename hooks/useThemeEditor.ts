"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { DEFAULT_THEME } from "@/lib/default-theme";
import { loadStoredTheme, saveStoredTheme } from "@/lib/theme-storage";
import type { EditorTab, PreviewMode, ThemeConfig } from "@/types/theme";

// Wait for typing to pause before writing to localStorage.
const SAVE_DEBOUNCE_MS = 400;

export function useThemeEditor() {
  // Hydration safety: the server render AND the first client render both use
  // the defaults, so they always match. Saved data is applied in an effect
  // after mount (localStorage only exists in the browser).
  const [theme, setTheme] = useState<ThemeConfig>(DEFAULT_THEME);
  const [activeTab, setActiveTab] = useState<EditorTab>("general");
  const [previewMode, setPreviewMode] = useState<PreviewMode>("desktop");
  const [hasLoadedSaved, setHasLoadedSaved] = useState(false);

  // One-time load after mount; corrupt/blocked storage falls back to defaults
  // inside loadStoredTheme (returns null -> we keep DEFAULT_THEME).
  // The read is deferred into a callback: setState may not run synchronously
  // in an effect body (react-hooks/set-state-in-effect), and localStorage is
  // only safe to touch after mount anyway.
  useEffect(() => {
    const timer = setTimeout(() => {
      const saved = loadStoredTheme();
      if (saved) {
        setTheme(saved);
      }
      setHasLoadedSaved(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Debounced save. Gated on hasLoadedSaved so we never write defaults over
  // a saved theme before it has been read.
  const pendingSave = useRef<ThemeConfig | null>(null);
  useEffect(() => {
    if (!hasLoadedSaved) {
      return;
    }
    pendingSave.current = theme;
    const timer = setTimeout(() => {
      saveStoredTheme(theme);
      pendingSave.current = null;
    }, SAVE_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [theme, hasLoadedSaved]);

  // If the editor unmounts while a save is pending, flush it immediately so
  // the last keystrokes are not lost. (Separate effect: cleanup of the effect
  // above runs on every change and must only cancel the timer.)
  useEffect(() => {
    return () => {
      if (pendingSave.current) {
        saveStoredTheme(pendingSave.current);
      }
    };
  }, []);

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

  // Reset to defaults. The debounced save then persists the defaults under
  // the same key, so a reload also shows the default theme. No page reload.
  const resetTheme = useCallback(() => {
    setTheme(DEFAULT_THEME);
  }, []);

  return {
    theme,
    activeTab,
    setActiveTab,
    previewMode,
    setPreviewMode,
    updateField,
    resetTheme,
  };
}
