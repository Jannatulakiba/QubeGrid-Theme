"use client";

import { SafeImage } from "@/components/ui/SafeImage";
import { CATEGORIES } from "@/lib/mock-categories";
import { PRODUCT_IMAGE_FALLBACK } from "@/lib/mock-products";

/**
 * "Shop by category" cards. Static showcase content (not part of the five
 * editor tabs). Layout uses container queries so Mobile preview really
 * switches layout: 2 columns narrow, 4 columns wide.
 */
export function CategoryShowcase() {
  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="mx-4 my-10 @lg:mx-8 @lg:my-14"
    >
      <p
        className="text-xs font-semibold tracking-widest uppercase"
        style={{ color: "var(--theme-primary)" }}
      >
        Browse
      </p>
      <h2
        id="categories-heading"
        className="mt-2 text-2xl font-bold tracking-tight text-[#16203A] @lg:text-3xl"
        style={{ fontFamily: "var(--theme-heading-font)" }}
      >
        Shop by category
      </h2>
      <p className="mt-2 max-w-xl text-sm text-slate-600 @lg:text-base">
        Find the right gear for your desk, your bag and your commute.
      </p>

      <ul className="mt-6 grid grid-cols-2 gap-3 @3xl:grid-cols-4 @3xl:gap-5">
        {CATEGORIES.map((category) => (
          <li key={category.id}>
            <a
              href="#products"
              title={`Preview link: ${category.title}`}
              onClick={(e) => e.preventDefault()}
              className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-[#16203A] focus-visible:ring-2 focus-visible:ring-[color:var(--theme-primary)] focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              <SafeImage
                src={category.imageUrl}
                fallbackSrc={PRODUCT_IMAGE_FALLBACK}
                alt={`${category.title} category`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#16203A]/90 via-[#16203A]/30 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white">
                <div className="min-w-0">
                  <h3
                    className="text-base font-semibold break-words @lg:text-lg"
                    style={{ fontFamily: "var(--theme-heading-font)" }}
                  >
                    {category.title}
                  </h3>
                  <p className="mt-1 hidden text-xs leading-snug text-slate-200 @lg:block">
                    {category.description}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform group-hover:translate-x-0.5"
                  style={{
                    backgroundColor: "var(--theme-secondary)",
                    color: "var(--theme-secondary-contrast)",
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14" />
                    <path d="m13 6 6 6-6 6" />
                  </svg>
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}