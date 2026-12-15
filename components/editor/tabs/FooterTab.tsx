"use client";

import { LinkListEditor } from "@/components/ui/LinkListEditor";
import { TextAreaField } from "@/components/ui/TextAreaField";
import { TextField } from "@/components/ui/TextField";
import type { FooterConfig } from "@/types/theme";

interface FooterTabProps {
  footer: FooterConfig;
  onChange: <K extends keyof FooterConfig>(
    key: K,
    value: FooterConfig[K],
  ) => void;
}

export function FooterTab({ footer, onChange }: FooterTabProps) {
  return (
    <div className="space-y-5">
      <TextAreaField
        label="Store Description"
        value={footer.description}
        onChange={(value) => onChange("description", value)}
        placeholder="Brief description shown in the storefront footer"
        rows={3}
      />

      <LinkListEditor
        title="Social Media Links"
        itemLabel="Social Link"
        addButtonLabel="Add Social"
        items={footer.socialLinks}
        onChange={(items) => onChange("socialLinks", items)}
        defaultNewItem={{ label: "Instagram", url: "https://instagram.com" }}
        idPrefix="social"
      />

      <TextField
        label="Copyright Text"
        value={footer.copyright}
        onChange={(value) => onChange("copyright", value)}
        placeholder="© 2026 PortKit Hardware Co. All rights reserved."
      />
    </div>
  );
}
