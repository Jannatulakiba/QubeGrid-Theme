interface Review {
  name: string;
  role: string;
  text: string;
}

// Sample content for the demo storefront.
const REVIEWS: Review[] = [
  {
    name: "Nadia R.",
    role: "Product designer",
    text: "The 65W charger replaced three bricks in my bag. It stays cool and charges my laptop and phone together.",
  },
  {
    name: "Samir K.",
    role: "Frequent traveler",
    text: "The braided cable survived a month of daily use in a backpack. Feels solid and looks great.",
  },
  {
    name: "Elena V.",
    role: "Remote developer",
    text: "The 7-in-1 hub gave my desk a clean setup. One cable now handles display, power and storage.",
  },
];

function Stars() {
  return (
    <div
      role="img"
      aria-label="5 out of 5 stars"
      className="flex gap-0.5"
      style={{ color: "var(--theme-secondary)" }}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

/** Customer reviews. 1 column narrow, 3 columns wide. */
export function Reviews() {
  return (
    <section
      aria-labelledby="reviews-heading"
      className="mx-4 my-10 @lg:mx-8 @lg:my-14"
    >
      <p
        className="text-xs font-semibold tracking-widest uppercase"
        style={{ color: "var(--theme-primary)" }}
      >
        Customer love
      </p>
      <h2
        id="reviews-heading"
        className="mt-2 text-2xl font-bold tracking-tight text-[#16203A] @lg:text-3xl"
        style={{ fontFamily: "var(--theme-heading-font)" }}
      >
        Loved by people who carry power
      </h2>

      <ul className="mt-6 grid grid-cols-1 gap-4 @3xl:grid-cols-3 @3xl:gap-5">
        {REVIEWS.map((review) => (
          <li
            key={review.name}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
          >
            <Stars />
            <blockquote className="mt-3 flex-1 text-sm leading-relaxed break-words text-slate-700">
              {review.text}
            </blockquote>
            <div className="mt-5 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold"
                style={{
                  color: "var(--theme-primary)",
                  backgroundColor:
                    "color-mix(in srgb, var(--theme-primary) 12%, white)",
                }}
              >
                {review.name.charAt(0)}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#16203A]">
                  {review.name}
                </p>
                <p className="truncate text-xs text-slate-500">{review.role}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-slate-400">Sample reviews for demo content.</p>
    </section>
  );
}