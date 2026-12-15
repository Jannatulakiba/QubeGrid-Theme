"use client";

import { useId } from "react";

interface SelectOption<T extends string> {
  value: T;
  label: string;
}

interface SelectFieldProps<T extends string> {
  label: string;
  value: T;
  options: SelectOption<T>[];
  onChange: (value: T) => void;
  helperText?: string;
}

export function SelectField<T extends string>({
  label,
  value,
  options,
  onChange,
  helperText,
}: SelectFieldProps<T>) {
  const selectId = useId();
  const helperId = `${selectId}-helper`;

  return (
    <div>
      <label
        htmlFor={selectId}
        className="mb-1.5 block text-sm font-medium text-[#16203A]"
      >
        {label}
      </label>
      <select
        id={selectId}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        aria-describedby={helperText ? helperId : undefined}
        className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-[#16203A] shadow-2xs transition focus:border-[#2743D6] focus:ring-2 focus:ring-[#2743D6]/20 focus:outline-none"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {helperText && (
        <p id={helperId} className="mt-1 text-xs text-slate-500">
          {helperText}
        </p>
      )}
    </div>
  );
}
