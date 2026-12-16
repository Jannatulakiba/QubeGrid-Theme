interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Is a 65W charger enough for my laptop?",
    answer:
      "Most thin-and-light laptops charge fully at 65W. Check the wattage printed on your original charger and choose the same or higher.",
  },
  {
    question: "Will the cable work with my phone and laptop?",
    answer:
      "Every PortKit cable is USB-C. Devices negotiate power automatically, so each one only draws what it supports.",
  },
  {
    question: "What does the warranty cover?",
    answer:
      "All devices include a 2-year limited warranty against manufacturing defects.",
  },
  {
    question: "How long does shipping take?",
    answer:
      "Orders ship within one business day. Tracked delivery usually takes 3 to 7 business days.",
  },
];

/** FAQ using native <details>: opens and closes without any JavaScript. */
export function Faq() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="mx-4 my-10 @lg:mx-8 @lg:my-14"
    >
      <div className="grid gap-6 @3xl:grid-cols-[1fr_1.6fr] @3xl:gap-12">
        <div>
          <p
            className="text-xs font-semibold tracking-widest uppercase"
            style={{ color: "var(--theme-primary)" }}
          >
            Got a question?
          </p>
          <h2
            id="faq-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-[#16203A] @lg:text-3xl"
            style={{ fontFamily: "var(--theme-heading-font)" }}
          >
            Frequently asked questions
          </h2>
          <p className="mt-2 text-sm text-slate-600 @lg:text-base">
            Quick answers about power, compatibility and delivery.
          </p>
        </div>

        <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {FAQ_ITEMS.map((item) => (
            <details key={item.question} className="group px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-[#16203A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--theme-primary)] [&::-webkit-details-marker]:hidden">
                <span className="min-w-0 break-words">{item.question}</span>
                <span
                  aria-hidden="true"
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-lg leading-none transition-transform group-open:rotate-45"
                  style={{
                    backgroundColor: "var(--theme-primary)",
                    color: "var(--theme-primary-contrast)",
                  }}
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed break-words text-slate-600">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}