"use client";

import { useId } from "react";

interface TextAreaFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  helperText?: string;
  rows?: number;
  maxLength?: number;
}

export function TextAreaField({
  label,
  value,
  onChange,
  placeholder,
  helperText,
  rows = 3,
  maxLength,
}: TextAreaFieldProps) {
  const inputId = useId();
  const helperId = `${inputId}-helper`;

  return (
    <div>
      <label
        htmlFor={inputId}
        className="mb-1.5 block text-sm font-medium text-[#16203A]"
      >
        {label}
      </label>
      <textarea
        id={inputId}
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        aria-describedby={helperText ? helperId : undefined}
        className="w-full resize-y rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#16203A] shadow-2xs transition focus:border-[#2743D6] focus:ring-2 focus:ring-[#2743D6]/20 focus:outline-none"
      />
      {helperText && (
        <p id={helperId} className="mt-1 text-xs text-slate-500">
          {helperText}
        </p>
      )}
    </div>
  );
}
