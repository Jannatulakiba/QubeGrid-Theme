import { MOCK_PRODUCTS } from "@/lib/mock-products";
import { DEFAULT_THEME, FONT_OPTIONS } from "@/lib/default-theme";
import {
  clampProductCount,
  isValidHexColor,
  normalizeHexColor,
} from "@/lib/theme-utils";
import type { FontOptionId, NavItem, ThemeConfig } from "@/types/theme";

// Versioned key: bump the suffix if the ThemeConfig shape changes so old
// stored data is ignored instead of misread.
export const THEME_STORAGE_KEY = "qubegrid-theme-v1";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readString(value: unknown, fallback: string): string {
  return typeof value === "string" ? value : fallback;
}

function readBoolean(value: unknown, fallback: boolean): boolean {
  return typeof value === "boolean" ? value : fallback;
}

function readColor(value: unknown, fallback: string): string {
  if (typeof value !== "string" || !isValidHexColor(value)) {
    return fallback;
  }
  return normalizeHexColor(value, fallback);
}

function readFont(value: unknown, fallback: FontOptionId): FontOptionId {
  return typeof value === "string" && value in FONT_OPTIONS
    ? (value as FontOptionId)
    : fallback;
}

// Product count must be an integer inside [1, product list length].
function readCount(value: unknown, fallback: number): number {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return fallback;
  }
  return Math.max(1, clampProductCount(value, MOCK_PRODUCTS.length));
}

function readSelectedIds(value: unknown, fallback: string[]): string[] {
  if (!Array.isArray(value)) {
    return fallback;
  }
  const seen = new Set<string>();
  for (const entry of value) {
    if (typeof entry === "string") {
      seen.add(entry);
    }
  }
  // Unknown ids are harmless: the preview already filters products it cannot
  // find in MOCK_PRODUCTS. We only need a de-duplicated string array.
  return Array.from(seen);
}

// Nav/social entries: keep well-formed records, repair missing/duplicate ids
// so React keys stay stable after a reload.
function readLinkList(
  value: unknown,
  fallback: NavItem[],
  idPrefix: string,
): NavItem[] {
  if (!Array.isArray(value)) {
    return fallback;
  }
  const seen = new Set<string>();
  const items: NavItem[] = [];
  for (const entry of value) {
    if (!isRecord(entry)) continue;
    if (typeof entry.label !== "string" || typeof entry.url !== "string") {
      continue;
    }
    let id =
      typeof entry.id === "string" && entry.id.trim().length > 0
        ? entry.id
        : `${idPrefix}-${items.length}`;
    while (seen.has(id)) {
      id = `${idPrefix}-${items.length}-${seen.size}`;
    }
    seen.add(id);
    items.push({ id, label: entry.label, url: entry.url });
  }
  return items;
}

/**
 * Merge parsed storage data onto the defaults, field by field, keeping only
 * values of the expected type. Anything missing, malformed or out of range
 * falls back to the default, so partially corrupt JSON can never crash the UI.
 */
export function validateTheme(raw: unknown): ThemeConfig {
  if (!isRecord(raw)) {
    return DEFAULT_THEME;
  }
  const general = isRecord(raw.general) ? raw.general : {};
  const header = isRecord(raw.header) ? raw.header : {};
  const hero = isRecord(raw.hero) ? raw.hero : {};
  const products = isRecord(raw.products) ? raw.products : {};
  const footer = isRecord(raw.footer) ? raw.footer : {};

  return {
    general: {
      storeName: readString(general.storeName, DEFAULT_THEME.general.storeName),
      primaryColor: readColor(
        general.primaryColor,
        DEFAULT_THEME.general.primaryColor,
      ),
      secondaryColor: readColor(
        general.secondaryColor,
        DEFAULT_THEME.general.secondaryColor,
      ),
      font: readFont(general.font, DEFAULT_THEME.general.font),
    },
    header: {
      logoUrl: readString(header.logoUrl, DEFAULT_THEME.header.logoUrl),
      navItems: readLinkList(
        header.navItems,
        DEFAULT_THEME.header.navItems,
        "nav",
      ),
      showAnnouncement: readBoolean(
        header.showAnnouncement,
        DEFAULT_THEME.header.showAnnouncement,
      ),
    },
    hero: {
      heading: readString(hero.heading, DEFAULT_THEME.hero.heading),
      subheading: readString(hero.subheading, DEFAULT_THEME.hero.subheading),
      imageUrl: readString(hero.imageUrl, DEFAULT_THEME.hero.imageUrl),
      buttonText: readString(hero.buttonText, DEFAULT_THEME.hero.buttonText),
      buttonUrl: readString(hero.buttonUrl, DEFAULT_THEME.hero.buttonUrl),
      enabled: readBoolean(hero.enabled, DEFAULT_THEME.hero.enabled),
    },
    products: {
      heading: readString(products.heading, DEFAULT_THEME.products.heading),
      count: readCount(products.count, DEFAULT_THEME.products.count),
      selectedIds: readSelectedIds(
        products.selectedIds,
        DEFAULT_THEME.products.selectedIds,
      ),
      enabled: readBoolean(products.enabled, DEFAULT_THEME.products.enabled),
    },
    footer: {
      description: readString(
        footer.description,
        DEFAULT_THEME.footer.description,
      ),
      socialLinks: readLinkList(
        footer.socialLinks,
        DEFAULT_THEME.footer.socialLinks,
        "social",
      ),
      copyright: readString(footer.copyright, DEFAULT_THEME.footer.copyright),
    },
  };
}

/**
 * Read the saved theme after mount. Returns null when nothing usable is
 * stored (first run, corrupt JSON, storage blocked/disabled) so callers can
 * keep the defaults. Never runs during SSR.
 */
export function loadStoredTheme(): ThemeConfig | null {
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (raw === null) {
      return null;
    }
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) {
      return null;
    }
    return validateTheme(parsed);
  } catch {
    // JSON.parse throws on malformed data; localStorage itself throws when
    // storage is blocked (private mode, disabled cookies). Both -> defaults.
    return null;
  }
}

/** Persist the theme; a blocked/full storage quota is non-fatal. */
export function saveStoredTheme(theme: ThemeConfig): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(theme));
  } catch {
    // Ignore: the editor still works in-memory for this session.
  }
}
