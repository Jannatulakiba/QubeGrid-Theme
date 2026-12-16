import type { CSSProperties } from "react";

interface UseCase {
  number: string;
  title: string;
  text: string;
  style: CSSProperties;
}

// Cards use the theme colors, so changing primary/secondary recolors them.
const USE_CASES: UseCase[] = [
  {
    number: "01",
    title: "Travel",
    text: "Compact chargers and cables that fit any carry-on.",
    style: {
      backgroundColor: "var(--theme-primary)",
      color: "var(--theme-primary-contrast)",
    },
  },
  {
    number: "02",
    title: "Desk",
    text: "Hubs and stands for a clean, modular workspace.",
    style: {
      backgroundColor: "var(--theme-secondary)",
      color: "var(--theme-secondary-contrast)",
    },
  },
  {
    number: "03",
    title: "Focus",
    text: "Noise-cancelling audio for long work sessions.",
    style: { backgroundColor: "#16203A", color: "#FFFFFF" },
  },
  {
    number: "04",
    title: "Everyday",
    text: "Power banks and cables for the daily commute.",
    style: {
      backgroundColor: "color-mix(in srgb, var(--theme-primary) 12%, white)",
      color: "#16203A",
    },
  },
];

/** Numbered "shop by use" cards. 2 columns narrow, 4 columns wide. */
export function ShopByUse() {
  return (
    <section
      aria-labelledby="use-heading"
      className="mx-4 my-10 @lg:mx-8 @lg:my-14"
    >
      <p
        className="text-xs font-semibold tracking-widest uppercase"
        style={{ color: "var(--theme-primary)" }}
      >
        Gallery
      </p>
      <h2
        id="use-heading"
        className="mt-2 text-2xl font-bold tracking-tight text-[#16203A] @lg:text-3xl"
        style={{ fontFamily: "var(--theme-heading-font)" }}
      >
        Shop by use
      </h2>
      <p className="mt-2 max-w-xl text-sm text-slate-600 @lg:text-base">
        Pick the setup that matches how you work, travel and live.
      </p>

      <ul className="mt-6 grid grid-cols-2 gap-3 @3xl:grid-cols-4 @3xl:gap-5">
        {USE_CASES.map((item) => (
          <li
            key={item.number}
            className="flex min-h-[170px] flex-col justify-between rounded-2xl p-4 @lg:min-h-[220px] @lg:p-5"
            style={item.style}
          >
            <span className="text-xs font-semibold tracking-widest uppercase opacity-80">
              {item.number} / Use
            </span>
            <div>
              <h3
                className="text-xl font-bold break-words @lg:text-2xl"
                style={{ fontFamily: "var(--theme-heading-font)" }}
              >
                {item.title}
              </h3>
              <p className="mt-1 hidden text-sm leading-snug opacity-90 @lg:block">
                {item.text}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}