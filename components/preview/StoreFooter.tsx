"use client";

import { sanitizeLinkUrl } from "@/lib/theme-utils";
import type { FooterConfig, NavItem } from "@/types/theme";

interface StoreFooterProps {
  storeName: string;
  footer: FooterConfig;
  navItems: NavItem[];
}

const COLUMN_HEADING_CLASS =
  "text-xs font-semibold tracking-wider text-[#16203A] uppercase";

export function StoreFooter({ storeName, footer, navItems }: StoreFooterProps) {
  const hasDescription = footer.description.trim().length > 0;
  const hasCopyright = footer.copyright.trim().length > 0;

  return (
    <footer className="border-t border-slate-200 bg-slate-50/60 px-6 py-10 text-sm text-slate-600 @lg:px-10">
      {/* Three tidy columns on wide containers, stacked on mobile */}
      <div className="grid grid-cols-1 gap-8 @md:grid-cols-3">
        <div className="min-w-0">
          <p
            className="text-base font-semibold break-words text-[#16203A]"
            style={{ fontFamily: "var(--theme-heading-font)" }}
          >
            {storeName}
          </p>
          {hasDescription && (
            <p className="mt-2 leading-relaxed break-words text-slate-600">
              {footer.description}
            </p>
          )}
        </div>

        <nav aria-label="Footer navigation" className="min-w-0">
          <h4 className={COLUMN_HEADING_CLASS}>Shop</h4>
          {navItems.length > 0 ? (
            <ul className="mt-3 space-y-2">
              {navItems.map((item) => {
                const safeHref = sanitizeLinkUrl(item.url);
                return (
                  <li key={item.id}>
                    <a
                      href={safeHref}
                      title={`Preview link: ${safeHref}`}
                      onClick={(e) => e.preventDefault()}
                      className="inline-block max-w-full break-words text-slate-600 transition-colors hover:text-[#16203A] focus-visible:underline focus-visible:outline-none"
                    >
                      {item.label.trim() || "Untitled"}
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="mt-3 text-xs text-slate-500">No links configured.</p>
          )}
        </nav>

        <nav aria-label="Social media links" className="min-w-0">
          <h4 className={COLUMN_HEADING_CLASS}>Follow</h4>
          {footer.socialLinks.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {footer.socialLinks.map((link) => {
                const safeHref = sanitizeLinkUrl(link.url);
                return (
                  <a
                    key={link.id}
                    href={safeHref}
                    title={`Preview link: ${safeHref}`}
                    onClick={(e) => e.preventDefault()}
                    className="max-w-full truncate rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium break-words text-[#16203A] shadow-2xs transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-[#2743D6] focus-visible:outline-none"
                  >
                    {link.label.trim() || "Social"}
                  </a>
                );
              })}
            </div>
          ) : (
            <p className="mt-3 text-xs text-slate-500">No social links.</p>
          )}
        </nav>
      </div>

      {hasCopyright && (
        <p className="mt-8 border-t border-slate-200/80 pt-4 text-xs break-words text-slate-500">
          {footer.copyright}
        </p>
      )}
    </footer>
  );
}
