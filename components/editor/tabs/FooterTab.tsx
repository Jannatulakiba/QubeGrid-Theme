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
    <div className="space-y-6">
      <section className="space-y-4">
        <h2 className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
          About
        </h2>
        <TextAreaField
          label="Store Description"
          value={footer.description}
          onChange={(value) => onChange("description", value)}
          placeholder="Brief description shown in the storefront footer"
          rows={3}
          maxLength={300}
          helperText="Leave empty to hide this paragraph."
        />
      </section>

      <section className="space-y-4 border-t border-slate-100 pt-5">
        <h2 className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
          Social media links
        </h2>
        <LinkListEditor
          title="Links"
          itemLabel="Social Link"
          addButtonLabel="Add Social"
          items={footer.socialLinks}
          onChange={(items) => onChange("socialLinks", items)}
          defaultNewItem={{ label: "Instagram", url: "https://instagram.com" }}
          idPrefix="social"
        />
      </section>

      <section className="space-y-4 border-t border-slate-100 pt-5">
        <h2 className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
          Legal
        </h2>
        <TextField
          label="Copyright Text"
          value={footer.copyright}
          onChange={(value) => onChange("copyright", value)}
          placeholder="© 2026 PortKit Hardware Co. All rights reserved."
          maxLength={140}
          helperText="Leave empty to hide the copyright line."
        />
      </section>
    </div>
  );
}
