"use client";

import { useId, useState } from "react";
import { isValidHexColor, normalizeHexColor } from "@/lib/theme-utils";

interface ColorFieldProps {
  label: string;
  /** Keep the label for screen readers but hide it visually (grouped fields). */
  hideLabel?: boolean;
  value: string;
  fallback: string;
  onChange: (value: string) => void;
  helperText?: string;
}

export function ColorField({
  label,
  hideLabel = false,
  value,
  fallback,
  onChange,
  helperText,
}: ColorFieldProps) {
  const inputId = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const displayValue = draft ?? value;
  const normalizedPickerValue = normalizeHexColor(value, fallback);
  const isInvalid = draft !== null && !isValidHexColor(draft);

  const handleTextChange = (next: string) => {
    setDraft(next);
    if (isValidHexColor(next)) {
      onChange(normalizeHexColor(next, fallback));
    }
  };

  const handleTextBlur = () => {
    if (draft !== null && isValidHexColor(draft)) {
      onChange(normalizeHexColor(draft, fallback));
    }
    setDraft(null);
  };

  return (
    <div>
      <label
        htmlFor={inputId}
        className={
          hideLabel
            ? "sr-only"
            : "mb-1.5 block text-sm font-medium text-[#16203A]"
        }
      >
        {label}
      </label>
      <div className="flex items-center gap-2.5">
        <input
          type="color"
          aria-label={`${label} color picker`}
          value={normalizedPickerValue}
          onChange={(e) => {
            setDraft(null);
            onChange(normalizeHexColor(e.target.value, fallback));
          }}
          className="h-11 w-12 shrink-0 cursor-pointer rounded-lg border border-slate-200 bg-white p-1 shadow-2xs focus:border-[#2743D6] focus:ring-2 focus:ring-[#2743D6]/20 focus:outline-none"
        />
        <input
          id={inputId}
          type="text"
          value={displayValue}
          onChange={(e) => handleTextChange(e.target.value)}
          onBlur={handleTextBlur}
          placeholder={fallback}
          maxLength={7}
          aria-invalid={isInvalid}
          className={`h-11 w-full rounded-lg border bg-white px-3.5 font-mono text-sm text-[#16203A] uppercase shadow-2xs transition focus:ring-2 focus:outline-none ${
            isInvalid
              ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/20"
              : "border-slate-200 focus:border-[#2743D6] focus:ring-[#2743D6]/20"
          }`}
        />
      </div>
      {isInvalid ? (
        <p className="mt-1 text-xs text-rose-600">
          Enter a valid 3 or 6-digit hex color (e.g. {fallback}).
        </p>
      ) : helperText ? (
        <p className="mt-1 text-xs text-slate-500">{helperText}</p>
      ) : null}
    </div>
  );
}
