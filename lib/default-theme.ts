import type { FontOptionId, ThemeConfig } from "@/types/theme";

export interface FontOption {
  id: FontOptionId;
  label: string;
  headingFamily: string;
  bodyFamily: string;
}

export const FONT_OPTIONS: Record<FontOptionId, FontOption> = {
  "space-grotesk-figtree": {
    id: "space-grotesk-figtree",
    label: "Space Grotesk + Figtree",
    headingFamily:
      "var(--font-space-grotesk), ui-sans-serif, system-ui, sans-serif",
    bodyFamily: "var(--font-figtree), ui-sans-serif, system-ui, sans-serif",
  },
  inter: {
    id: "inter",
    label: "Inter (Clean Sans)",
    headingFamily: "var(--font-inter), ui-sans-serif, system-ui, sans-serif",
    bodyFamily: "var(--font-inter), ui-sans-serif, system-ui, sans-serif",
  },
  "dm-mono": {
    id: "dm-mono",
    label: "DM Mono (Technical)",
    headingFamily:
      "var(--font-dm-mono), ui-monospace, SFMono-Regular, monospace",
    bodyFamily: "var(--font-figtree), ui-sans-serif, system-ui, sans-serif",
  },
};

export const DEFAULT_THEME: ThemeConfig = {
  general: {
    storeName: "PortKit",
    primaryColor: "#2743D6",
    secondaryColor: "#FFC933",
    font: "space-grotesk-figtree",
  },
  header: {
    logoUrl: "/images/portkit-logo.svg",
    navItems: [
      { id: "nav-chargers", label: "Chargers", url: "#products" },
      { id: "nav-cables", label: "Cables", url: "#products" },
      { id: "nav-audio", label: "Audio", url: "#products" },
      { id: "nav-desk", label: "Desk Gear", url: "#products" },
    ],
    showAnnouncement: true,
  },
  hero: {
    heading: "Compact power for every desk and carry.",
    subheading:
      "Precision GaN chargers, 240W braided cables, and modular USB-C gear built for daily travel.",
    // Single source of truth for the default hero photo (see README
    // "Image credits"). Components read this from DEFAULT_THEME.
    imageUrl: "/images/p1.jpg",
    buttonText: "Shop Essentials",
    buttonUrl: "#products",
    enabled: true,
  },
  products: {
    heading: "Featured Gear",
    count: 4,
    selectedIds: [
      "gan-charger-65w",
      "usbc-cable-240w",
      "power-bank-10k",
      "usbc-hub-7in1",
    ],
    enabled: true,
  },
  footer: {
    description:
      "PortKit designs compact charging, audio, and connectivity hardware engineered for modern workspaces.",
    socialLinks: [
      { id: "social-github", label: "GitHub", url: "https://github.com" },
      { id: "social-x", label: "X / Twitter", url: "https://x.com" },
      { id: "social-yt", label: "YouTube", url: "https://youtube.com" },
    ],
    copyright: "© 2026 PortKit Hardware Co. All rights reserved.",
  },
};
