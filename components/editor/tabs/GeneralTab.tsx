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
      <section className="space-y-3">
        <h2 className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
          Store identity
        </h2>
        <TextField
          label="Store Name"
          value={general.storeName}
          onChange={(value) => onChange("storeName", value)}
          placeholder="Enter store name"
          maxLength={60}
          helperText="Shown in the header, hero badge and footer."
        />
      </section>

      <section className="space-y-3">
        <h2 className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
          Colors
        </h2>
        <ColorField
          label="Primary Color"
          value={general.primaryColor}
          fallback={DEFAULT_THEME.general.primaryColor}
          onChange={(value) => onChange("primaryColor", value)}
          helperText="Buttons, links and the announcement bar. Text on it is chosen automatically for contrast."
        />
        <ColorField
          label="Secondary Color"
          value={general.secondaryColor}
          fallback={DEFAULT_THEME.general.secondaryColor}
          onChange={(value) => onChange("secondaryColor", value)}
          helperText="Accent chips such as price tags and hero badges."
        />
      </section>

      <section className="space-y-3">
        <h2 className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
          Typography
        </h2>
        <SelectField<FontOptionId>
          label="Font Pairing"
          value={general.font}
          options={FONT_SELECT_OPTIONS}
          onChange={(value) => onChange("font", value)}
          helperText="Applied to headings and storefront body copy."
        />
      </section>
    </div>
  );
}
