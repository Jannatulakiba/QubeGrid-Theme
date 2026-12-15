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

export function getContrastTextColor(hexColor: string): "#16203A" | "#FFFFFF" {
  const normalized = normalizeHexColor(hexColor, DEFAULT_THEME.general.primaryColor);
  const r = Number.parseInt(normalized.slice(1, 3), 16) / 255;
  const g = Number.parseInt(normalized.slice(3, 5), 16) / 255;
  const b = Number.parseInt(normalized.slice(5, 7), 16) / 255;

  const toLinear = (channel: number) =>
    channel <= 0.03928
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;

  const luminance =
    0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);

  return luminance > 0.36 ? "#16203A" : "#FFFFFF";
}

export function isSafeLinkUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) {
    return false;
  }
  if (trimmed.startsWith("#")) {
    return trimmed.length > 1;
  }
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function sanitizeLinkUrl(value: string, fallback = "#"): string {
  const trimmed = value.trim();
  return isSafeLinkUrl(trimmed) ? trimmed : fallback;
}

export function isSafeImageUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) {
    return false;
  }
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function sanitizeImageUrl(value: string, fallback: string): string {
  const trimmed = value.trim();
  return isSafeImageUrl(trimmed) ? trimmed : fallback;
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
