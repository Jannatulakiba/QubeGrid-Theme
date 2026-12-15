"use client";

import { LinkListEditor } from "@/components/ui/LinkListEditor";
import { ToggleSwitch } from "@/components/ui/ToggleSwitch";
import { UrlField } from "@/components/ui/UrlField";
import { DEFAULT_THEME } from "@/lib/default-theme";
import type { HeaderConfig } from "@/types/theme";

interface HeaderTabProps {
  header: HeaderConfig;
  onChange: <K extends keyof HeaderConfig>(
    key: K,
    value: HeaderConfig[K],
  ) => void;
}

export function HeaderTab({ header, onChange }: HeaderTabProps) {
  return (
    <div className="space-y-6">
      <section className="space-y-4">
        <h2 className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
          Branding
        </h2>
        <UrlField
          label="Logo URL"
          kind="image"
          value={header.logoUrl}
          onChange={(value) => onChange("logoUrl", value)}
          placeholder={`${DEFAULT_THEME.header.logoUrl} or https://...`}
          helperText="Broken or empty URLs fall back to the default PortKit mark."
        />
      </section>

      <section className="space-y-4 border-t border-slate-100 pt-5">
        <h2 className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
          Announcement
        </h2>
        <ToggleSwitch
          label="Show Announcement Bar"
          description="Promotional banner above the header, using the primary color."
          checked={header.showAnnouncement}
          onChange={(checked) => onChange("showAnnouncement", checked)}
        />
      </section>

      <section className="space-y-4 border-t border-slate-100 pt-5">
        <h2 className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
          Navigation menu
        </h2>
        <p className="text-xs text-slate-500">
          Order here matches the preview. Use the arrows to reorder, including
          the collapsed mobile menu.
        </p>
        <LinkListEditor
          title="Menu Items"
          itemLabel="Link"
          addButtonLabel="Add Link"
          items={header.navItems}
          onChange={(items) => onChange("navItems", items)}
          defaultNewItem={{ label: "New Link", url: "#products" }}
          idPrefix="nav"
        />
      </section>
    </div>
  );
}
