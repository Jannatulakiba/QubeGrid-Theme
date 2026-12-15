"use client";

import { ColorField } from "@/components/ui/ColorField";
import { SelectField } from "@/components/ui/SelectField";
import { TextField } from "@/components/ui/TextField";
import { DEFAULT_THEME, FONT_OPTIONS } from "@/lib/default-theme";
import type { FontOptionId, GeneralConfig } from "@/types/theme";

interface GeneralTabProps {
  general: GeneralConfig;
  onChange: <K extends keyof GeneralConfig>(
    key: K,
    value: GeneralConfig[K],
  ) => void;
}

const FONT_SELECT_OPTIONS = Object.values(FONT_OPTIONS).map((font) => ({
  value: font.id,
  label: font.label,
}));

export function GeneralTab({ general, onChange }: GeneralTabProps) {
  return (
    <div className="space-y-6">
      <section className="space-y-4">
        <h2 className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
          Store identity
        </h2>
        <TextField
          label="Store name"
          value={general.storeName}
          onChange={(value) => onChange("storeName", value)}
          placeholder="Enter store name"
          maxLength={60}
          helperText="Shown in the header, hero and footer."
        />
      </section>

      <section className="space-y-4 border-t border-slate-100 pt-5">
        <h2 className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
          Brand colors
        </h2>
        <ColorField
          label="Primary color"
          value={general.primaryColor}
          fallback={DEFAULT_THEME.general.primaryColor}
          onChange={(value) => onChange("primaryColor", value)}
          helperText="Used for buttons, links, and announcement bar."
        />
        <ColorField
          label="Secondary color"
          value={general.secondaryColor}
          fallback={DEFAULT_THEME.general.secondaryColor}
          onChange={(value) => onChange("secondaryColor", value)}
          helperText="Used for badges and storefront accents."
        />
      </section>

      <section className="space-y-4 border-t border-slate-100 pt-5">
        <h2 className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
          Typography
        </h2>
        <SelectField<FontOptionId>
          label="Font selection"
          value={general.font}
          options={FONT_SELECT_OPTIONS}
          onChange={(value) => onChange("font", value)}
          helperText="Applied to headings and storefront body copy."
        />
      </section>
    </div>
  );
}
