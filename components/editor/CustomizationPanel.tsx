"use client";

import { Fragment, useState } from "react";
import { FooterTab } from "@/components/editor/tabs/FooterTab";
import { GeneralTab } from "@/components/editor/tabs/GeneralTab";
import { HeaderTab } from "@/components/editor/tabs/HeaderTab";
import { HeroTab } from "@/components/editor/tabs/HeroTab";
import { ProductsTab } from "@/components/editor/tabs/ProductsTab";
import type { EditorTab, ThemeConfig } from "@/types/theme";

// Tabs as plain text links, split into the two rows from the wireframe:
//   General • Header • Hero
//   Featured Products • Footer
const TAB_ROWS: EditorTab[][] = [
  ["general", "header", "hero"],
  ["products", "footer"],
];

const TAB_LABELS: Record<EditorTab, string> = {
  general: "General",
  header: "Header",
  hero: "Hero",
  products: "Featured Products",
  footer: "Footer",
};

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
    <aside className="flex w-full min-h-0 flex-col border-b border-slate-200 bg-white lg:w-[380px] lg:shrink-0 lg:border-r lg:border-b-0">
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
        <h2 className="text-lg font-bold text-[#16203A]">
          Customization panel
        </h2>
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

      <nav
        aria-label="Theme customization sections"
        className="shrink-0 border-b border-slate-100 px-5 py-3"
      >
        {TAB_ROWS.map((row) => (
          <div
            key={row.join("-")}
            className="flex flex-wrap items-center gap-x-1 text-sm"
          >
            {row.map((tab, index) => {
              const isActive = tab === activeTab;
              return (
                <Fragment key={tab}>
                  {index > 0 && (
                    <span aria-hidden="true" className="text-slate-300">
                      •
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onTabChange(tab)}
                    aria-current={isActive ? "page" : undefined}
                    className={`rounded px-1.5 py-1 transition-colors focus-visible:ring-2 focus-visible:ring-[#2743D6] focus-visible:outline-none ${
                      isActive
                        ? "font-semibold text-[#2743D6] underline underline-offset-4"
                        : "font-medium text-slate-600 hover:text-[#16203A]"
                    }`}
                  >
                    {TAB_LABELS[tab]}
                  </button>
                </Fragment>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="min-h-0 flex-1 overflow-y-auto p-5">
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
