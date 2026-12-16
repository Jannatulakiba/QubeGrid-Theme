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
      className="px-4 py-10 @lg:px-8 @lg:py-14"
    >
      <div className="mb-7 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p
            className="text-xs font-semibold tracking-widest uppercase"
            style={{ color: "var(--theme-primary)" }}
          >
            Best sellers
          </p>
          <h2
            className="mt-2 text-2xl font-bold tracking-tight break-words text-[#16203A] @lg:text-3xl"
            style={{ fontFamily: "var(--theme-heading-font)" }}
          >
            {heading}
          </h2>
        </div>
        <span
          className="mb-2 h-1 w-12 shrink-0 rounded-full"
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
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-3 shadow-2xs transition duration-200 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl bg-slate-50">
                <SafeImage
                  src={product.imageUrl}
                  fallbackSrc={PRODUCT_IMAGE_FALLBACK}
                  alt={`${product.title} - ${product.spec}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                />
                <span
                  className="absolute top-2.5 left-2.5 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide"
                  style={{
                    backgroundColor: "var(--theme-secondary)",
                    color: "var(--theme-secondary-contrast)",
                  }}
                >
                  Featured
                </span>
              </div>
              <div className="flex flex-1 flex-col px-1 pt-4 pb-1">
                <h3
                  className="line-clamp-2 min-h-[2.75rem] text-base font-semibold leading-snug break-words text-[#16203A]"
                  style={{ fontFamily: "var(--theme-heading-font)" }}
                >
                  {product.title}
                </h3>
                <span className="mt-2 inline-flex w-fit max-w-full items-center rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                  <span className="truncate">{product.spec}</span>
                </span>
                <div className="mt-auto flex items-center justify-between gap-2 pt-5">
                  <span className="text-lg font-bold text-[#16203A]">
                    {product.price}
                  </span>
                  <span
                    className="inline-flex items-center rounded-lg px-3.5 py-2 text-xs font-semibold"
                    style={{
                      backgroundColor: "var(--theme-primary)",
                      color: "var(--theme-primary-contrast)",
                    }}
                  >
                    View
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}