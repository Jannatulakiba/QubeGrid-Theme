"use client";

import { LinkListEditor } from "@/components/ui/LinkListEditor";
import { TextField } from "@/components/ui/TextField";
import { ToggleSwitch } from "@/components/ui/ToggleSwitch";
import { isSafeImageUrl } from "@/lib/theme-utils";
import type { HeaderConfig } from "@/types/theme";

interface HeaderTabProps {
  header: HeaderConfig;
  onChange: <K extends keyof HeaderConfig>(
    key: K,
    value: HeaderConfig[K],
  ) => void;
}

export function HeaderTab({ header, onChange }: HeaderTabProps) {
  const logoInvalid =
    header.logoUrl.trim().length > 0 && !isSafeImageUrl(header.logoUrl);

  return (
    <div className="space-y-5">
      <TextField
        label="Logo URL"
        type="url"
        value={header.logoUrl}
        onChange={(value) => onChange("logoUrl", value)}
        placeholder="/images/portkit-logo.svg or https://..."
        error={
          logoInvalid
            ? "Use an https://, http://, or /path image URL. Preview uses fallback."
            : undefined
        }
        helperText={
          !logoInvalid
            ? "Broken or empty URLs fall back to the default PortKit mark."
            : undefined
        }
      />

      <ToggleSwitch
        label="Announcement Bar"
        description="Show promotional shipping banner above the header."
        checked={header.showAnnouncement}
        onChange={(checked) => onChange("showAnnouncement", checked)}
      />

      <LinkListEditor
        title="Navigation Menu"
        itemLabel="Link"
        addButtonLabel="Add Link"
        items={header.navItems}
        onChange={(items) => onChange("navItems", items)}
        defaultNewItem={{ label: "New Link", url: "#products" }}
        idPrefix="nav"
      />
    </div>
  );
}
