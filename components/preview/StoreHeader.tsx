"use client";

import { useId, useState } from "react";
import { SafeImage } from "@/components/ui/SafeImage";
import { DEFAULT_THEME } from "@/lib/default-theme";
import { sanitizeLinkUrl } from "@/lib/theme-utils";
import type { HeaderConfig, NavItem } from "@/types/theme";

interface StoreHeaderProps {
  storeName: string;
  header: HeaderConfig;
}

export function StoreHeader({ storeName, header }: StoreHeaderProps) {
  const mobileNavId = useId();
  // The hamburger is driven by container width (not the browser viewport):
  // it shows only while the preview wrapper is narrower than the @md
  // container-query breakpoint, so Desktop/Mobile mode really changes layout.
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderLinks = (onNavigate: () => void) =>
    header.navItems.map((item: NavItem) => {
      const safeHref = sanitizeLinkUrl(item.url);
      const label = item.label.trim() || "Untitled";
      return (
        <a
          key={item.id}
          href={safeHref}
          title={`Preview link: ${safeHref}`}
          onClick={(e) => {
            e.preventDefault(); // preview links never navigate away
            onNavigate();
          }}
          className="rounded px-1 py-1 break-words transition-colors hover:text-[#16203A] focus-visible:underline focus-visible:outline-none"
        >
          {label}
        </a>
      );
    });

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
          <div className="flex min-w-0 items-center gap-2.5">
            <SafeImage
              src={header.logoUrl}
              fallbackSrc={DEFAULT_THEME.header.logoUrl}
              alt={`${storeName} logo`}
              className="h-8 w-8 shrink-0 rounded-md object-contain"
            />
            <span
              className="truncate text-lg font-bold tracking-tight text-[#16203A]"
              style={{ fontFamily: "var(--theme-heading-font)" }}
            >
              {storeName}
            </span>
          </div>

          {header.navItems.length > 0 && (
            <>
              {/* Desktop: inline nav, shown once the container reaches @md */}
              <nav
                aria-label="Storefront navigation"
                className="hidden items-center gap-x-4 text-xs font-medium text-slate-600 @md:flex @md:gap-x-5 @md:text-sm"
              >
                {renderLinks(() => {})}
              </nav>

              {/* Mobile: hamburger button */}
              <button
                type="button"
                aria-expanded={mobileMenuOpen}
                aria-controls={mobileNavId}
                aria-label={
                  mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
                }
                onClick={() => setMobileMenuOpen((open) => !open)}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-[#16203A] transition hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-[#2743D6] focus-visible:outline-none @md:hidden"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 18 18"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                >
                  {mobileMenuOpen ? (
                    <path d="M4.5 4.5l9 9M13.5 4.5l-9 9" />
                  ) : (
                    <path d="M3 5h12M3 9h12M3 13h12" />
                  )}
                </svg>
              </button>

              {/* Mobile: expanded dropdown (hidden again at @md and above) */}
              {mobileMenuOpen && (
                <nav
                  id={mobileNavId}
                  aria-label="Storefront navigation (mobile)"
                  className="flex w-full flex-col gap-0.5 border-t border-slate-100 pt-2 text-sm font-medium text-slate-600 @md:hidden"
                >
                  {renderLinks(() => setMobileMenuOpen(false))}
                </nav>
              )}
            </>
          )}
        </div>
      </header>
    </>
  );
}
