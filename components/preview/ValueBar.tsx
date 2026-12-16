import type { ReactNode } from "react";

interface ValueItem {
  title: string;
  text: string;
  icon: ReactNode;
}

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const ITEMS: ValueItem[] = [
  {
    title: "Free shipping",
    text: "On orders over $50",
    icon: (
      <Icon>
        <path d="M1 3h15v13H1z" />
        <path d="M16 8h4l3 3v5h-7z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </Icon>
    ),
  },
  {
    title: "2-year warranty",
    text: "On every PortKit device",
    icon: (
      <Icon>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </Icon>
    ),
  },
  {
    title: "30-day returns",
    text: "Simple, no-hassle refunds",
    icon: (
      <Icon>
        <polyline points="1 4 1 10 7 10" />
        <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
      </Icon>
    ),
  },
  {
    title: "Secure checkout",
    text: "Encrypted payments",
    icon: (
      <Icon>
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </Icon>
    ),
  },
];

/** Static trust strip under the hero. 2 columns narrow, 4 columns wide. */
export function ValueBar() {
  return (
    <section
      aria-label="Store benefits"
      className="mx-4 -mt-2 @lg:mx-8"
    >
      <ul className="grid grid-cols-2 gap-4 rounded-2xl border border-slate-200 bg-white p-4 @3xl:grid-cols-4 @3xl:p-5">
        {ITEMS.map((item) => (
          <li key={item.title} className="flex items-center gap-3">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
              style={{
                color: "var(--theme-primary)",
                backgroundColor:
                  "color-mix(in srgb, var(--theme-primary) 12%, white)",
              }}
            >
              {item.icon}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#16203A]">
                {item.title}
              </p>
              <p className="text-xs text-slate-500">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}