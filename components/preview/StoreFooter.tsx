"use client";

import { sanitizeLinkUrl } from "@/lib/theme-utils";
import type { FooterConfig, NavItem } from "@/types/theme";

interface StoreFooterProps {
  storeName: string;
  footer: FooterConfig;
  navItems: NavItem[];
}

const COLUMN_HEADING_CLASS =
  "text-xs font-semibold tracking-widest text-white uppercase";

const LINK_CLASS =
  "inline-block max-w-full break-words text-slate-300 transition-colors hover:text-white focus-visible:underline focus-visible:outline-none";

// Static store information (display text, not links, so nothing looks fake).
const INFO_ITEMS = [
  "Shipping policy",
  "Returns and refunds",
  "2-year warranty",
  "Contact support",
];

export function StoreFooter({ storeName, footer, navItems }: StoreFooterProps) {
  const hasDescription = footer.description.trim().length > 0;
  const hasCopyright = footer.copyright.trim().length > 0;

  return (
    <footer
      className="bg-[#16203A] px-6 py-12 text-sm text-slate-300 @lg:px-10"
      style={{ borderTop: "3px solid var(--theme-primary)" }}
    >
      {/* 4 columns on wide containers, 2 on medium, stacked on mobile */}
      <div className="grid grid-cols-1 gap-10 @md:grid-cols-2 @3xl:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="min-w-0">
          <p
            className="text-lg font-bold break-words text-white"
            style={{ fontFamily: "var(--theme-heading-font)" }}
          >
            {storeName}
          </p>
          {hasDescription && (
            <p className="mt-3 max-w-sm leading-relaxed break-words text-slate-300">
              {footer.description}
            </p>
          )}
        </div>

        <nav aria-label="Footer navigation" className="min-w-0">
          <h3 className={COLUMN_HEADING_CLASS}>Shop</h3>
          {navItems.length > 0 ? (
            <ul className="mt-4 space-y-2.5">
              {navItems.map((item) => {
                const safeHref = sanitizeLinkUrl(item.url);
                return (
                  <li key={item.id}>
                    <a
                      href={safeHref}
                      title={`Preview link: ${safeHref}`}
                      onClick={(e) => e.preventDefault()}
                      className={LINK_CLASS}
                    >
                      {item.label.trim() || "Untitled"}
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="mt-4 text-xs text-slate-400">No links configured.</p>
          )}
        </nav>

        <div className="min-w-0">
          <h3 className={COLUMN_HEADING_CLASS}>Information</h3>
          <ul className="mt-4 space-y-2.5 text-slate-300">
            {INFO_ITEMS.map((item) => (
              <li key={item} className="break-words">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Social media links" className="min-w-0">
          <h3 className={COLUMN_HEADING_CLASS}>Follow</h3>
          {footer.socialLinks.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {footer.socialLinks.map((link) => {
                const safeHref = sanitizeLinkUrl(link.url);
                return (
                  <a
                    key={link.id}
                    href={safeHref}
                    title={`Preview link: ${safeHref}`}
                    onClick={(e) => e.preventDefault()}
                    className="max-w-full truncate rounded-lg border border-white/20 px-3 py-1.5 text-xs font-medium break-words text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                  >
                    {link.label.trim() || "Social"}
                  </a>
                );
              })}
            </div>
          ) : (
            <p className="mt-4 text-xs text-slate-400">No social links.</p>
          )}
        </nav>
      </div>

      {hasCopyright && (
        <p className="mt-10 border-t border-white/10 pt-5 text-xs break-words text-slate-400">
          {footer.copyright}
        </p>
      )}
    </footer>
  );
}