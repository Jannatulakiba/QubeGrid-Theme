"use client";

import { createStableId, isSafeLinkUrl } from "@/lib/theme-utils";

export interface LinkItem {
  id: string;
  label: string;
  url: string;
}

interface LinkListEditorProps {
  title: string;
  itemLabel: string;
  addButtonLabel: string;
  items: LinkItem[];
  onChange: (items: LinkItem[]) => void;
  defaultNewItem: { label: string; url: string };
  idPrefix: string;
}

export function LinkListEditor({
  title,
  itemLabel,
  addButtonLabel,
  items,
  onChange,
  defaultNewItem,
  idPrefix,
}: LinkListEditorProps) {
  const handleAdd = () => {
    onChange([
      ...items,
      {
        id: createStableId(idPrefix),
        label: defaultNewItem.label,
        url: defaultNewItem.url,
      },
    ]);
  };

  const handleUpdate = (
    id: string,
    field: "label" | "url",
    value: string,
  ) => {
    onChange(
      items.map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      ),
    );
  };

  const handleRemove = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
  };

  // Swap an item with its neighbour so nav/social order can be changed
  // without drag-and-drop (keeps the controls keyboard accessible).
  const handleMove = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= items.length) {
      return;
    }
    const next = [...items];
    const moved = next[index];
    next[index] = next[target];
    next[target] = moved;
    onChange(next);
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-[#16203A]">{title}</span>
        <button
          type="button"
          onClick={handleAdd}
          className="rounded-md bg-[#2743D6]/10 px-2.5 py-1 text-xs font-semibold text-[#2743D6] transition hover:bg-[#2743D6]/20 focus-visible:ring-2 focus-visible:ring-[#2743D6] focus-visible:outline-none"
        >
          + {addButtonLabel}
        </button>
      </div>

      {items.length === 0 ? (
        <p className="rounded-lg border border-dashed border-slate-300 bg-[#F5F7FB] p-3 text-xs text-slate-500">
          No {itemLabel.toLowerCase()}s added yet.
        </p>
      ) : (
        <ul className="space-y-2.5">
          {items.map((item, index) => {
            const urlInvalid =
              item.url.trim().length > 0 && !isSafeLinkUrl(item.url);

            return (
              <li
                key={item.id}
                className="rounded-lg border border-slate-200 bg-[#F5F7FB] p-3"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-600">
                    {itemLabel} {index + 1}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleMove(index, -1)}
                      disabled={index === 0}
                      aria-label={`Move ${item.label || `${itemLabel} ${index + 1}`} up`}
                      className="rounded border border-slate-200 bg-white p-1 text-slate-500 transition hover:text-[#16203A] focus-visible:ring-2 focus-visible:ring-[#2743D6] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 12 12"
                        className="h-3 w-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M3 7.5 6 4.5l3 3" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMove(index, 1)}
                      disabled={index === items.length - 1}
                      aria-label={`Move ${item.label || `${itemLabel} ${index + 1}`} down`}
                      className="rounded border border-slate-200 bg-white p-1 text-slate-500 transition hover:text-[#16203A] focus-visible:ring-2 focus-visible:ring-[#2743D6] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 12 12"
                        className="h-3 w-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M3 4.5 6 7.5l3-3" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemove(item.id)}
                      aria-label={`Remove ${item.label || `${itemLabel} ${index + 1}`}`}
                      className="rounded border border-slate-200 bg-white px-1.5 py-1 text-xs font-medium text-rose-600 transition hover:bg-rose-50 focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:outline-none"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <div>
                    <label
                      htmlFor={`${item.id}-label`}
                      className="sr-only"
                    >
                      {itemLabel} {index + 1} label
                    </label>
                    <input
                      id={`${item.id}-label`}
                      type="text"
                      value={item.label}
                      maxLength={40}
                      onChange={(e) =>
                        handleUpdate(item.id, "label", e.target.value)
                      }
                      placeholder="Label"
                      className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-[#16203A] focus:border-[#2743D6] focus:ring-2 focus:ring-[#2743D6]/20 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`${item.id}-url`}
                      className="sr-only"
                    >
                      {itemLabel} {index + 1} URL
                    </label>
                    <input
                      id={`${item.id}-url`}
                      type="text"
                      value={item.url}
                      maxLength={300}
                      onChange={(e) =>
                        handleUpdate(item.id, "url", e.target.value)
                      }
                      placeholder="https://... or #section"
                      aria-invalid={urlInvalid}
                      className={`w-full rounded-md border bg-white px-2.5 py-1.5 text-xs text-[#16203A] focus:ring-2 focus:outline-none ${
                        urlInvalid
                          ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/20"
                          : "border-slate-300 focus:border-[#2743D6] focus:ring-[#2743D6]/20"
                      }`}
                    />
                    {urlInvalid && (
                      <p className="mt-1 text-[11px] text-rose-600">
                        Use http(s)://, mailto:, /path, or #anchor. Preview
                        will fall back to #.
                      </p>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
