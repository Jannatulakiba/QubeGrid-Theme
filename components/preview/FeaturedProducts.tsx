"use client";

import { SafeImage } from "@/components/ui/SafeImage";
import { MOCK_PRODUCTS } from "@/lib/mock-products";
import { clampProductCount } from "@/lib/theme-utils";
import type { Product, ProductsConfig } from "@/types/theme";

interface FeaturedProductsProps {
  products: ProductsConfig;
}

const PRODUCT_MAP = new Map<string, Product>(
  MOCK_PRODUCTS.map((product) => [product.id, product]),
);

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  if (!products.enabled) {
    return null;
  }

  const cappedCount = clampProductCount(products.count, MOCK_PRODUCTS.length);
  const selectedProducts = products.selectedIds
    .map((id) => PRODUCT_MAP.get(id))
    .filter((product): product is Product => Boolean(product))
    .slice(0, cappedCount);

  const heading = products.heading.trim() || "Featured Products";

  return (
    <section
      id="products"
      aria-label={heading}
      className="px-5 py-8 @lg:px-8"
    >
      <div className="mb-5 flex items-center justify-between gap-2">
        <h3
          className="min-w-0 text-xl font-bold break-words text-[#16203A]"
          style={{ fontFamily: "var(--theme-heading-font)" }}
        >
          {heading}
        </h3>
        <span
          className="h-1 w-10 shrink-0 rounded-full"
          style={{ backgroundColor: "var(--theme-primary)" }}
          aria-hidden="true"
        />
      </div>

      {selectedProducts.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
          No products selected. Choose products from the{" "}
          <span className="font-semibold text-[#16203A]">Products</span> tab to
          display them here.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 @sm:grid-cols-2 @xl:grid-cols-4">
          {selectedProducts.map((product) => (
            <article
              key={product.id}
              className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white p-3 shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <SafeImage
                src={product.imageUrl}
                fallbackSrc="/images/gan-charger.svg"
                alt={product.title}
                className="h-36 w-full rounded-lg object-cover"
              />
              <h4
                className="mt-3 text-sm font-semibold break-words text-[#16203A]"
                style={{ fontFamily: "var(--theme-heading-font)" }}
              >
                {product.title}
              </h4>
              {/* Spec label: neutral chip with a primary-colored dot */}
              <span className="mt-1.5 inline-flex w-fit max-w-full items-center gap-1.5 rounded-md bg-[#F5F7FB] px-2 py-1 text-[11px] font-medium text-slate-600">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: "var(--theme-primary)" }}
                />
                <span className="truncate">{product.spec}</span>
              </span>
              <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                <span
                  className="inline-block rounded-md px-2 py-0.5 text-xs font-bold"
                  style={{
                    backgroundColor: "var(--theme-secondary)",
                    color: "var(--theme-secondary-contrast)",
                  }}
                >
                  {product.price}
                </span>
                <span
                  className="inline-block rounded-md px-2 py-1 text-[11px] font-semibold"
                  style={{
                    backgroundColor: "var(--theme-primary)",
                    color: "var(--theme-primary-contrast)",
                  }}
                >
                  View
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
