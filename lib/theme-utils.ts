import { DEFAULT_THEME } from "@/lib/default-theme";

const SAFE_HEX_REGEX = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

export function isValidHexColor(value: string): boolean {
  return SAFE_HEX_REGEX.test(value.trim());
}

export function normalizeHexColor(value: string, fallback: string): string {
  const trimmed = value.trim();
  if (!SAFE_HEX_REGEX.test(trimmed)) {
    return fallback;
  }
  if (trimmed.length === 4) {
    const [, r, g, b] = trimmed;
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
  }
  return trimmed.toUpperCase();
}

// WCAG relative luminance of an sRGB hex color (0 = black, 1 = white).
function getRelativeLuminance(hex: string): number {
  const r = Number.parseInt(hex.slice(1, 3), 16) / 255;
  const g = Number.parseInt(hex.slice(3, 5), 16) / 255;
  const b = Number.parseInt(hex.slice(5, 7), 16) / 255;

  const toLinear = (channel: number) =>
    channel <= 0.03928
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;

  return (
    0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b)
  );
}

// WCAG contrast ratio between two luminances (always >= 1).
function getContrastRatio(a: number, b: number): number {
  const lighter = Math.max(a, b);
  const darker = Math.min(a, b);
  return (lighter + 0.05) / (darker + 0.05);
}

// Pick whichever of our two fixed text colors has the higher WCAG contrast
// ratio against the given background, so any user-chosen color stays readable.
export function getContrastTextColor(hexColor: string): "#16203A" | "#FFFFFF" {
  const normalized = normalizeHexColor(
    hexColor,
    DEFAULT_THEME.general.primaryColor,
  );
  const background = getRelativeLuminance(normalized);
  const dark = getRelativeLuminance("#16203A"); // our fixed dark text color
  const white = 1; // pure white luminance
  return getContrastRatio(background, dark) >=
    getContrastRatio(background, white)
    ? "#16203A"
    : "#FFFFFF";
}

// Scheme at the start of a URL, e.g. "https:", "javascript:", "mailto:".
const SCHEME_REGEX = /^[a-z][a-z0-9+.-]*:/i;

// Browsers strip tabs and newlines from URLs before parsing them, so
// "java\tscript:alert(1)" would become "javascript:alert(1)". Remove those
// characters first so we validate the scheme the browser will actually see.
function normalizeUrlForCheck(value: string): string {
  return value.replace(/[\t\n\r]/g, "").trim();
}

export function isSafeLinkUrl(value: string): boolean {
  const trimmed = normalizeUrlForCheck(value);
  if (!trimmed || trimmed.startsWith("//")) {
    return false;
  }
  if (SCHEME_REGEX.test(trimmed)) {
    // Absolute URL: allowlist only. This is what blocks javascript:, data:,
    // vbscript: and every other unsafe scheme.
    try {
      const protocol = new URL(trimmed).protocol;
      return (
        protocol === "http:" ||
        protocol === "https:" ||
        protocol === "mailto:"
      );
    } catch {
      return false;
    }
  }
  // No scheme: relative path (/images/x.svg), query or #anchor -> safe,
  // navigation stays on the current page.
  return true;
}

export function sanitizeLinkUrl(value: string, fallback = "#"): string {
  const normalized = normalizeUrlForCheck(value);
  return isSafeLinkUrl(normalized) ? normalized : fallback;
}

export function isSafeImageUrl(value: string): boolean {
  const trimmed = normalizeUrlForCheck(value);
  if (!trimmed || trimmed.startsWith("//")) {
    return false;
  }
  if (SCHEME_REGEX.test(trimmed)) {
    // Images: http(s) only — mailto: cannot be an image source.
    try {
      const protocol = new URL(trimmed).protocol;
      return protocol === "http:" || protocol === "https:";
    } catch {
      return false;
    }
  }
  return true; // relative path to a local asset
}

export function sanitizeImageUrl(value: string, fallback: string): string {
  const normalized = normalizeUrlForCheck(value);
  return isSafeImageUrl(normalized) ? normalized : fallback;
}

export function clampProductCount(count: number, maxCount: number): number {
  if (!Number.isFinite(count)) {
    return 1;
  }
  return Math.min(Math.max(Math.round(count), 0), maxCount);
}

export function createStableId(prefix: string): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}
