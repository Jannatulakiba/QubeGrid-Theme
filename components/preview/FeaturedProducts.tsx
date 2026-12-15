"use client";

import { SafeImage } from "@/components/ui/SafeImage";
import { MOCK_PRODUCTS, PRODUCT_IMAGE_FALLBACK } from "@/lib/mock-products";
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
      className="px-6 py-10 @lg:px-10 @lg:py-12"
    >
      <div className="mb-6 flex items-center justify-between gap-3">
        <h3
          className="min-w-0 text-xl font-bold tracking-tight break-words text-[#16203A] @lg:text-2xl"
          style={{ fontFamily: "var(--theme-heading-font)" }}
        >
          {heading}
        </h3>
        <span
          className="h-1 w-12 shrink-0 rounded-full"
          style={{ backgroundColor: "var(--theme-primary)" }}
          aria-hidden="true"
        />
      </div>

      {selectedProducts.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-600">
          No products selected. Choose products from the{" "}
          <span className="font-semibold text-[#16203A]">Products</span> tab to
          display them here.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 @sm:grid-cols-2 @xl:grid-cols-4">
          {selectedProducts.map((product) => (
            <article
              key={product.id}
              className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white p-4 shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl border border-slate-200/70 bg-slate-50">
                <SafeImage
                  src={product.imageUrl}
                  fallbackSrc={PRODUCT_IMAGE_FALLBACK}
                  alt={`${product.title} — ${product.spec}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                />
              </div>
              <h4
                className="mt-4 line-clamp-2 min-h-[2.75rem] text-base font-semibold leading-snug break-words text-[#16203A]"
                style={{ fontFamily: "var(--theme-heading-font)" }}
              >
                {product.title}
              </h4>
              <span className="mt-2 inline-flex w-fit max-w-full items-center rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                <span className="truncate">{product.spec}</span>
              </span>
              <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                <span className="text-base font-bold text-[#16203A]">
                  {product.price}
                </span>
                <span
                  className="inline-flex items-center rounded-lg px-3 py-1.5 text-xs font-semibold"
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
