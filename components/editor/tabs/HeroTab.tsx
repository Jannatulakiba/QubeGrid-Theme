"use client";

import { TextAreaField } from "@/components/ui/TextAreaField";
import { TextField } from "@/components/ui/TextField";
import { ToggleSwitch } from "@/components/ui/ToggleSwitch";
import { isSafeImageUrl, isSafeLinkUrl } from "@/lib/theme-utils";
import type { HeroConfig } from "@/types/theme";

interface HeroTabProps {
  hero: HeroConfig;
  onChange: <K extends keyof HeroConfig>(key: K, value: HeroConfig[K]) => void;
}

export function HeroTab({ hero, onChange }: HeroTabProps) {
  const imageInvalid =
    hero.imageUrl.trim().length > 0 && !isSafeImageUrl(hero.imageUrl);
  const buttonUrlInvalid =
    hero.buttonUrl.trim().length > 0 && !isSafeLinkUrl(hero.buttonUrl);

  return (
    <div className="space-y-4">
      <ToggleSwitch
        label="Show Hero Section"
        description="Disable to hide the hero banner while keeping your edits."
        checked={hero.enabled}
        onChange={(checked) => onChange("enabled", checked)}
      />

      <TextField
        label="Heading"
        value={hero.heading}
        onChange={(value) => onChange("heading", value)}
        placeholder="Enter hero headline"
      />

      <TextAreaField
        label="Subheading"
        value={hero.subheading}
        onChange={(value) => onChange("subheading", value)}
        placeholder="Supporting hero description"
        rows={3}
      />

      <TextField
        label="Background Image URL"
        type="url"
        value={hero.imageUrl}
        onChange={(value) => onChange("imageUrl", value)}
        placeholder="/images/portkit-hero.svg or https://..."
        error={
          imageInvalid
            ? "Use an https://, http://, or /path image URL. Preview uses fallback."
            : undefined
        }
      />

      <TextField
        label="Button Text"
        value={hero.buttonText}
        onChange={(value) => onChange("buttonText", value)}
        placeholder="Shop Essentials"
      />

      <TextField
        label="Button URL"
        type="url"
        value={hero.buttonUrl}
        onChange={(value) => onChange("buttonUrl", value)}
        placeholder="#products or https://..."
        error={
          buttonUrlInvalid
            ? "Use http(s)://, /path, or #anchor. Preview falls back to #."
            : undefined
        }
      />
    </div>
  );
}
