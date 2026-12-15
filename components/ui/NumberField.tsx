"use client";

import { useId } from "react";

interface NumberFieldProps {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
  helperText?: string;
}

export function NumberField({
  label,
  value,
  min,
  max,
  onChange,
  helperText,
}: NumberFieldProps) {
  const inputId = useId();
  const helperId = `${inputId}-helper`;

  const handleStep = (delta: number) => {
    const next = Math.min(Math.max(value + delta, min), max);
    onChange(next);
  };

  return (
    <div>
      <label
        htmlFor={inputId}
        className="mb-1.5 block text-sm font-medium text-[#16203A]"
      >
        {label}
      </label>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => handleStep(-1)}
          disabled={value <= min}
          aria-label={`Decrease ${label}`}
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-sm font-semibold text-[#16203A] transition hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-[#2743D6] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40"
        >
          -
        </button>
        <input
          id={inputId}
          type="number"
          min={min}
          max={max}
          value={value}
          onChange={(e) => {
            const parsed = Number.parseInt(e.target.value, 10);
            if (Number.isNaN(parsed)) {
              onChange(min);
              return;
            }
            onChange(Math.min(Math.max(parsed, min), max));
          }}
          aria-describedby={helperText ? helperId : undefined}
          className="h-11 w-20 rounded-lg border border-slate-200 bg-white px-3 text-center text-sm font-medium text-[#16203A] shadow-2xs focus:border-[#2743D6] focus:ring-2 focus:ring-[#2743D6]/20 focus:outline-none"
        />
        <button
          type="button"
          onClick={() => handleStep(1)}
          disabled={value >= max}
          aria-label={`Increase ${label}`}
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-sm font-semibold text-[#16203A] transition hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-[#2743D6] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40"
        >
          +
        </button>
      </div>
      {helperText && (
        <p id={helperId} className="mt-1 text-xs text-slate-500">
          {helperText}
        </p>
      )}
    </div>
  );
}
