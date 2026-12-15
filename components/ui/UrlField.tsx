"use client";

import { useId } from "react";
import { isSafeImageUrl, isSafeLinkUrl } from "@/lib/theme-utils";

interface UrlFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  /**
   * "link"  -> http(s), mailto, /relative-path, #anchor
   * "image" -> http(s) or /relative-path only
   */
  kind?: "link" | "image";
  placeholder?: string;
  helperText?: string;
}

/**
 * URL input with inline safety validation. `javascript:` and `data:` URLs
 * (and any other scheme outside the allowlist) are flagged immediately so the
 * user sees why the preview will fall back to a safe default.
 */
export function UrlField({
  label,
  value,
  onChange,
  kind = "link",
  placeholder,
  helperText,
}: UrlFieldProps) {
  const inputId = useId();
  const messageId = `${inputId}-message`;

  const trimmed = value.trim();
  const isValid =
    trimmed.length === 0 ||
    (kind === "link" ? isSafeLinkUrl(trimmed) : isSafeImageUrl(trimmed));

  const error = isValid
    ? undefined
    : kind === "link"
      ? "Only http(s)://, mailto:, /path or #anchor links are allowed."
      : "Only http(s):// or /path image URLs are allowed.";

  return (
    <div>
      <label
        htmlFor={inputId}
        className="mb-1.5 block text-sm font-medium text-[#16203A]"
      >
        {label}
      </label>
      <input
        id={inputId}
        type="url"
        inputMode="url"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error || helperText ? messageId : undefined}
        className={`h-11 w-full rounded-lg border bg-white px-3.5 text-sm text-[#16203A] shadow-2xs transition focus:ring-2 focus:outline-none ${
          error
            ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/20"
            : "border-slate-200 focus:border-[#2743D6] focus:ring-[#2743D6]/20"
        }`}
      />
      {error ? (
        <p id={messageId} className="mt-1 text-xs text-rose-600">
          {error}
        </p>
      ) : helperText ? (
        <p id={messageId} className="mt-1 text-xs text-slate-500">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
