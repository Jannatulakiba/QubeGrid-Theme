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
          label="Store name"
          value={general.storeName}
          onChange={(value) => onChange("storeName", value)}
          placeholder="Enter store name"
          maxLength={60}
          helperText="Shown in the header, hero and footer."
        />
      </section>

      {/* One combined label over both swatches, as in the wireframe.
          Fieldset + legend keep it accessible; each input keeps an
          sr-only label so screen readers still name them individually. */}
      <fieldset className="rounded-lg border border-slate-200 p-3">
        <legend className="px-1 text-sm font-medium text-[#16203A]">
          Primary / secondary color
        </legend>
        <div className="mt-1 grid grid-cols-2 gap-3">
          <ColorField
            label="Primary"
            hideLabel
            value={general.primaryColor}
            fallback={DEFAULT_THEME.general.primaryColor}
            onChange={(value) => onChange("primaryColor", value)}
          />
          <ColorField
            label="Secondary"
            hideLabel
            value={general.secondaryColor}
            fallback={DEFAULT_THEME.general.secondaryColor}
            onChange={(value) => onChange("secondaryColor", value)}
          />
        </div>
        <p className="mt-2 text-xs text-slate-500">
          Left is primary (buttons, links); right is secondary (accents).
          Readable text color is picked automatically.
        </p>
      </fieldset>

      <section className="space-y-3">
        <h2 className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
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
