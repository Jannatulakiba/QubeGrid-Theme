"use client";

import { useId } from "react";

interface ToggleSwitchProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function ToggleSwitch({
  label,
  description,
  checked,
  onChange,
}: ToggleSwitchProps) {
  const switchId = useId();
  const descId = `${switchId}-desc`;

  return (
    <div className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-[#F5F7FB] p-3">
      <div className="min-w-0">
        <label
          htmlFor={switchId}
          className="block cursor-pointer text-sm font-medium text-[#16203A]"
        >
          {label}
        </label>
        {description && (
          <p id={descId} className="mt-0.5 text-xs text-slate-500">
            {description}
          </p>
        )}
      </div>
      <button
        id={switchId}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-describedby={description ? descId : undefined}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:ring-2 focus-visible:ring-[#2743D6] focus-visible:ring-offset-2 focus-visible:outline-none ${
          checked ? "bg-[#2743D6]" : "bg-slate-300"
        }`}
      >
        <span
          aria-hidden="true"
          className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
            checked ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}
