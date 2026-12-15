"use client";

import { SafeImage } from "@/components/ui/SafeImage";
import { DEFAULT_THEME } from "@/lib/default-theme";
import { sanitizeLinkUrl } from "@/lib/theme-utils";
import type { HeaderConfig } from "@/types/theme";

interface StoreHeaderProps {
  storeName: string;
  header: HeaderConfig;
}

export function StoreHeader({ storeName, header }: StoreHeaderProps) {
  return (
    <>
      {header.showAnnouncement && (
        <div
          className="px-4 py-2 text-center text-xs font-medium"
          style={{
            backgroundColor: "var(--theme-primary)",
            color: "var(--theme-primary-contrast)",
          }}
        >
          <span
            className="mr-2 inline-block h-1.5 w-1.5 rounded-full align-middle"
            style={{ backgroundColor: "var(--theme-secondary)" }}
            aria-hidden="true"
          />
          Free express shipping on {storeName} orders over $50
        </div>
      )}

      <header className="border-b border-slate-200 bg-white px-5 py-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <SafeImage
              src={header.logoUrl}
              fallbackSrc={DEFAULT_THEME.header.logoUrl}
              alt={`${storeName} logo`}
              className="h-8 w-8 rounded-md object-contain"
            />
            <span
              className="text-lg font-bold tracking-tight text-[#16203A]"
              style={{ fontFamily: "var(--theme-heading-font)" }}
            >
              {storeName}
            </span>
          </div>

          {header.navItems.length > 0 && (
            <nav
              aria-label="Storefront navigation"
              className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-slate-600 @md:gap-x-5 @md:text-sm"
            >
              {header.navItems.map((item) => {
                const safeHref = sanitizeLinkUrl(item.url);
                const label = item.label.trim() || "Untitled";
                return (
                  <a
                    key={item.id}
                    href={safeHref}
                    title={`Preview link: ${safeHref}`}
                    onClick={(e) => e.preventDefault()}
                    className="transition-colors hover:text-[#16203A] focus-visible:underline focus-visible:outline-none"
                  >
                    {label}
                  </a>
                );
              })}
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
