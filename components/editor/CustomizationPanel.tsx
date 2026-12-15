"use client";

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
}

export function CustomizationPanel({
  theme,
  activeTab,
  onTabChange,
  onUpdateField,
}: CustomizationPanelProps) {
  return (
    <aside className="flex w-full flex-col border-b border-slate-200 bg-white lg:w-[380px] lg:shrink-0 lg:border-r lg:border-b-0">
      <div className="border-b border-slate-200 px-5 py-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#2743D6] uppercase">
              QubeGrid Editor
            </p>
            <h1 className="text-lg font-bold text-[#16203A]">
              Theme Customizer
            </h1>
          </div>
          <span className="rounded-full bg-[#FFC933] px-2.5 py-0.5 text-xs font-semibold text-[#16203A]">
            Live
          </span>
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
