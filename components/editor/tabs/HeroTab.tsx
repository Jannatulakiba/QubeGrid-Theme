"use client";

import { TextAreaField } from "@/components/ui/TextAreaField";
import { TextField } from "@/components/ui/TextField";
import { ToggleSwitch } from "@/components/ui/ToggleSwitch";
import { UrlField } from "@/components/ui/UrlField";
import { DEFAULT_THEME } from "@/lib/default-theme";
import type { HeroConfig } from "@/types/theme";

interface HeroTabProps {
  hero: HeroConfig;
  onChange: <K extends keyof HeroConfig>(key: K, value: HeroConfig[K]) => void;
}

export function HeroTab({ hero, onChange }: HeroTabProps) {
  return (
    <div className="space-y-6">
      <section className="space-y-4">
        <h2 className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
          Visibility
        </h2>
        <ToggleSwitch
          label="Show Hero Section"
          description="Disable to hide the hero banner while keeping your edits."
          checked={hero.enabled}
          onChange={(checked) => onChange("enabled", checked)}
        />
      </section>

      <section className="space-y-4 border-t border-slate-100 pt-5">
        <h2 className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
          Content
        </h2>
        <TextField
          label="Heading"
          value={hero.heading}
          onChange={(value) => onChange("heading", value)}
          placeholder="Enter hero headline"
          maxLength={120}
          helperText="Long headlines wrap; keep an eye on the mobile preview."
        />
        <TextAreaField
          label="Subheading"
          value={hero.subheading}
          onChange={(value) => onChange("subheading", value)}
          placeholder="Supporting hero description"
          rows={3}
          maxLength={300}
          helperText="One or two sentences of supporting copy."
        />
        <UrlField
          label="Background Image URL"
          kind="image"
          value={hero.imageUrl}
          onChange={(value) => onChange("imageUrl", value)}
          placeholder={`${DEFAULT_THEME.hero.imageUrl} or https://...`}
          helperText="Shown in the hero photo column; invalid or broken URLs fall back to the default photo."
        />
      </section>

      <section className="space-y-4 border-t border-slate-100 pt-5">
        <h2 className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
          Call to action
        </h2>
        <TextField
          label="Button Text"
          value={hero.buttonText}
          onChange={(value) => onChange("buttonText", value)}
          placeholder="Shop Essentials"
          maxLength={40}
        />
        <UrlField
          label="Button URL"
          kind="link"
          value={hero.buttonUrl}
          onChange={(value) => onChange("buttonUrl", value)}
          placeholder="#products or https://..."
          helperText="Preview links never navigate away; hover the button to see the target."
        />
      </section>
    </div>
  );
}
