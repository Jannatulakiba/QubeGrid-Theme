"use client";

import { useId } from "react";

interface TextFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  helperText?: string;
  error?: string;
  type?: "text" | "url";
  maxLength?: number;
}

export function TextField({
  label,
  value,
  onChange,
  placeholder,
  helperText,
  error,
  type = "text",
  maxLength,
}: TextFieldProps) {
  const inputId = useId();
  const messageId = `${inputId}-message`;
  const hasMessage = Boolean(error || helperText);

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
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        aria-invalid={Boolean(error)}
        aria-describedby={hasMessage ? messageId : undefined}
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
