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
          className="text-xl font-bold text-[#16203A]"
          style={{ fontFamily: "var(--theme-heading-font)" }}
        >
          {heading}
        </h3>
        <span
          className="h-1 w-10 rounded-full"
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
              className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white p-3 shadow-2xs"
            >
              <SafeImage
                src={product.imageUrl}
                fallbackSrc="/images/gan-charger.svg"
                alt={product.title}
                className="h-36 w-full rounded-lg object-cover"
              />
              <h4
                className="mt-3 text-sm font-semibold text-[#16203A]"
                style={{ fontFamily: "var(--theme-heading-font)" }}
              >
                {product.title}
              </h4>
              <p className="mt-0.5 text-xs text-slate-500">{product.spec}</p>
              <div className="mt-auto flex items-center justify-between pt-3">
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
                  className="text-xs font-semibold"
                  style={{ color: "var(--theme-primary)" }}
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
