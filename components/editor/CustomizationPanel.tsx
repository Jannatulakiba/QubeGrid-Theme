"use client";

import { useState } from "react";
import { FooterTab } from "@/components/editor/tabs/FooterTab";
import { GeneralTab } from "@/components/editor/tabs/GeneralTab";
import { HeaderTab } from "@/components/editor/tabs/HeaderTab";
import { HeroTab } from "@/components/editor/tabs/HeroTab";
import { ProductsTab } from "@/components/editor/tabs/ProductsTab";
import type { EditorTab, ThemeConfig } from "@/types/theme";

const TABS: { id: EditorTab; label: string }[] = [
  { id: "general", label: "General" },
  { id: "header", label: "Header" },
  { id: "hero", label: "Hero" },
  { id: "products", label: "Products" },
  { id: "footer", label: "Footer" },
];

interface CustomizationPanelProps {
  theme: ThemeConfig;
  activeTab: EditorTab;
  onTabChange: (tab: EditorTab) => void;
  onUpdateField: <S extends keyof ThemeConfig, K extends keyof ThemeConfig[S]>(
    section: S,
    key: K,
    value: ThemeConfig[S][K],
  ) => void;
  onReset: () => void;
}

export function CustomizationPanel({
  theme,
  activeTab,
  onTabChange,
  onUpdateField,
  onReset,
}: CustomizationPanelProps) {
  // Two-step inline confirmation instead of window.confirm (which blocks the
  // thread and cannot be styled).
  const [confirmingReset, setConfirmingReset] = useState(false);

  return (
    <aside className="flex w-full flex-col border-b border-slate-200 bg-white lg:w-[380px] lg:shrink-0 lg:border-r lg:border-b-0">
      <div className="border-b border-slate-200 px-5 py-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#2743D6] uppercase">
              QubeGrid Editor
            </p>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-[#16203A]">
                Theme Customizer
              </h1>
              <span className="rounded-full bg-[#FFC933] px-2 py-0.5 text-[10px] font-semibold text-[#16203A]">
                Live
              </span>
            </div>
          </div>
          <div aria-live="polite">
            {confirmingReset ? (
              <div className="flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-2 py-1.5">
                <span className="text-xs font-medium text-amber-900">
                  Reset all?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onReset();
                    setConfirmingReset(false);
                  }}
                  className="rounded-md bg-rose-600 px-2 py-1 text-xs font-semibold text-white transition hover:bg-rose-700 focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:outline-none"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingReset(false)}
                  className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-[#16203A] transition hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-[#2743D6] focus-visible:outline-none"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmingReset(true)}
                className="rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-600 transition hover:border-slate-400 hover:text-[#16203A] focus-visible:ring-2 focus-visible:ring-[#2743D6] focus-visible:outline-none"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      <nav
        aria-label="Theme customization sections"
        className="flex gap-1 overflow-x-auto border-b border-slate-200 bg-slate-50 px-3 py-2"
      >
        {TABS.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              aria-current={isActive ? "page" : undefined}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-[#2743D6] focus-visible:outline-none ${
                isActive
                  ? "bg-[#2743D6] text-white shadow-xs"
                  : "text-slate-600 hover:bg-slate-200/70 hover:text-[#16203A]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      <div className="flex-1 overflow-y-auto p-5">
        {activeTab === "general" && (
          <GeneralTab
            general={theme.general}
            onChange={(key, value) => onUpdateField("general", key, value)}
          />
        )}
        {activeTab === "header" && (
          <HeaderTab
            header={theme.header}
            onChange={(key, value) => onUpdateField("header", key, value)}
          />
        )}
        {activeTab === "hero" && (
          <HeroTab
            hero={theme.hero}
            onChange={(key, value) => onUpdateField("hero", key, value)}
          />
        )}
        {activeTab === "products" && (
          <ProductsTab
            products={theme.products}
            onChange={(key, value) => onUpdateField("products", key, value)}
          />
        )}
        {activeTab === "footer" && (
          <FooterTab
            footer={theme.footer}
            onChange={(key, value) => onUpdateField("footer", key, value)}
          />
        )}
      </div>
    </aside>
  );
}
