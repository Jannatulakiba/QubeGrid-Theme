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
    <footer className="border-t border-slate-200 bg-white px-5 py-8 text-xs text-slate-600 @lg:px-8">
      {/* Three columns on wide containers, stacked on mobile */}
      <div className="grid grid-cols-1 gap-6 @md:grid-cols-3">
        <div className="min-w-0">
          <p
            className="text-sm font-semibold break-words text-[#16203A]"
            style={{ fontFamily: "var(--theme-heading-font)" }}
          >
            {storeName}
          </p>
          {hasDescription && (
            <p className="mt-1.5 leading-relaxed break-words">
              {footer.description}
            </p>
          )}
        </div>

        {navItems.length > 0 && (
          <nav aria-label="Footer navigation" className="min-w-0">
            <h4 className={COLUMN_HEADING_CLASS}>Shop</h4>
            <ul className="mt-2 space-y-1.5">
              {navItems.map((item) => {
                const safeHref = sanitizeLinkUrl(item.url);
                return (
                  <li key={item.id}>
                    <a
                      href={safeHref}
                      title={`Preview link: ${safeHref}`}
                      onClick={(e) => e.preventDefault()}
                      className="inline-block max-w-full break-words transition-colors hover:text-[#16203A] focus-visible:underline focus-visible:outline-none"
                    >
                      {item.label.trim() || "Untitled"}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}

        {footer.socialLinks.length > 0 && (
          <nav aria-label="Social media links" className="min-w-0">
            <h4 className={COLUMN_HEADING_CLASS}>Follow</h4>
            <div className="mt-2 flex flex-wrap gap-2">
              {footer.socialLinks.map((link) => {
                const safeHref = sanitizeLinkUrl(link.url);
                return (
                  <a
                    key={link.id}
                    href={safeHref}
                    title={`Preview link: ${safeHref}`}
                    onClick={(e) => e.preventDefault()}
                    className="max-w-full truncate rounded-md border border-slate-200 bg-[#F5F7FB] px-2.5 py-1 font-medium break-words text-[#16203A] transition-colors hover:border-slate-300 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-[#2743D6] focus-visible:outline-none"
                  >
                    {link.label.trim() || "Social"}
                  </a>
                );
              })}
            </div>
          </nav>
        )}
      </div>

      {hasCopyright && (
        <p className="mt-6 border-t border-slate-100 pt-3 break-words text-slate-500">
          {footer.copyright}
        </p>
      )}
    </footer>
  );
}
