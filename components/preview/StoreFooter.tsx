"use client";

import { sanitizeLinkUrl } from "@/lib/theme-utils";
import type { FooterConfig } from "@/types/theme";

interface StoreFooterProps {
  storeName: string;
  footer: FooterConfig;
}

export function StoreFooter({ storeName, footer }: StoreFooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-white px-5 py-6 text-xs text-slate-600">
      <div className="flex flex-col gap-4 @md:flex-row @md:items-start @md:justify-between">
        <div className="max-w-md">
          <p
            className="text-sm font-semibold text-[#16203A]"
            style={{ fontFamily: "var(--theme-heading-font)" }}
          >
            {storeName}
          </p>
          {footer.description.trim() && (
            <p className="mt-1 leading-relaxed text-slate-600">
              {footer.description}
            </p>
          )}
        </div>

        {footer.socialLinks.length > 0 && (
          <nav
            aria-label="Social media links"
            className="flex flex-wrap gap-3"
          >
            {footer.socialLinks.map((link) => {
              const safeHref = sanitizeLinkUrl(link.url);
              const label = link.label.trim() || "Social";
              return (
                <a
                  key={link.id}
                  href={safeHref}
                  title={`Preview link: ${safeHref}`}
                  onClick={(e) => e.preventDefault()}
                  className="rounded-md border border-slate-200 bg-[#F5F7FB] px-2.5 py-1 font-medium text-[#16203A] transition-colors hover:border-slate-300"
                >
                  {label}
                </a>
              );
            })}
          </nav>
        )}
      </div>

      {footer.copyright.trim() && (
        <p className="mt-4 border-t border-slate-100 pt-3 text-slate-500">
          {footer.copyright}
        </p>
      )}
    </footer>
  );
}
