"use client";

import { NumberField } from "@/components/ui/NumberField";
import { TextField } from "@/components/ui/TextField";
import { ToggleSwitch } from "@/components/ui/ToggleSwitch";
import { MOCK_PRODUCTS } from "@/lib/mock-products";
import type { ProductsConfig } from "@/types/theme";

interface ProductsTabProps {
  products: ProductsConfig;
  onChange: <K extends keyof ProductsConfig>(
    key: K,
    value: ProductsConfig[K],
  ) => void;
}

export function ProductsTab({ products, onChange }: ProductsTabProps) {
  const toggleProduct = (productId: string) => {
    const exists = products.selectedIds.includes(productId);
    const nextIds = exists
      ? products.selectedIds.filter((id) => id !== productId)
      : [...products.selectedIds, productId];
    onChange("selectedIds", nextIds);
  };

  return (
    <div className="space-y-6">
      <section className="space-y-4">
        <h2 className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
          Visibility
        </h2>
        <ToggleSwitch
          label="Show Featured Products"
          description="Toggle the product grid visibility in the storefront preview."
          checked={products.enabled}
          onChange={(checked) => onChange("enabled", checked)}
        />
      </section>

      <section className="space-y-4 border-t border-slate-100 pt-5">
        <h2 className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
          Section heading
        </h2>
        <TextField
          label="Heading"
          value={products.heading}
          onChange={(value) => onChange("heading", value)}
          placeholder="Featured Gear"
          maxLength={80}
        />
        <NumberField
          label="Number of Products"
          value={products.count}
          min={1}
          max={MOCK_PRODUCTS.length}
          onChange={(value) => onChange("count", value)}
          helperText={`Showing up to ${products.count} of ${products.selectedIds.length} selected products (max ${MOCK_PRODUCTS.length}).`}
        />
      </section>

      <section className="space-y-4 border-t border-slate-100 pt-5">
        <div className="flex items-center justify-between">
          <h2 className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
            Select products
          </h2>
          <span className="text-xs text-slate-500">
            {products.selectedIds.length} / {MOCK_PRODUCTS.length} selected
          </span>
        </div>
        <p className="text-xs text-slate-500">
          Products appear in the order selected. Deselecting all shows an empty
          state in the preview.
        </p>

        <div className="space-y-2">
          {MOCK_PRODUCTS.map((product) => {
            const isChecked = products.selectedIds.includes(product.id);
            return (
              <label
                key={product.id}
                className={`flex cursor-pointer items-start gap-3 rounded-lg border p-2.5 transition ${
                  isChecked
                    ? "border-[#2743D6]/40 bg-[#2743D6]/5"
                    : "border-slate-200 bg-white hover:bg-slate-50"
                }`}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleProduct(product.id)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#2743D6] focus:ring-2 focus:ring-[#2743D6] focus:outline-none"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-xs font-semibold text-[#16203A]">
                      {product.title}
                    </span>
                    <span className="shrink-0 text-xs font-medium text-slate-600">
                      {product.price}
                    </span>
                  </div>
                  <p className="truncate text-[11px] text-slate-500">
                    {product.spec}
                  </p>
                </div>
              </label>
            );
          })}
        </div>
      </section>
    </div>
  );
}
