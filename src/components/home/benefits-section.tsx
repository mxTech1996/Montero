"use client";

import { benefitsItems, useLanguage } from "@/lib/language";

// Extra section (legacy BenefitsSection.js "THE BENEFITS" — real copy, not
// part of dataSite). Composition: three columns separated by thick accent
// partitions with an oversized outline index numeral behind each title —
// a "panel" strip, distinct from a card grid or Loyal's courthouse-column
// treatment.
export function BenefitsSection() {
  const { language, t } = useLanguage();
  const items = benefitsItems[language];

  return (
    <section id="benefits" className="w-full bg-primary py-20 text-primary-foreground md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent">
            {t("benefitsEyebrow")}
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold uppercase leading-tight tracking-wide sm:text-3xl md:text-4xl">
            {t("benefitsHeading")}
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 divide-y divide-primary-foreground/20 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {items.map((item, index) => (
            <div key={item.title} className="relative overflow-hidden px-6 py-8 first:pl-0 sm:px-8">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-6 font-display text-[7rem] font-bold leading-none text-primary-foreground/[0.07]"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="relative font-mono text-sm font-bold uppercase tracking-[0.1em] text-accent">
                {String(index + 1).padStart(2, "0")}
              </h3>
              <h4 className="relative mt-3 font-display text-lg font-bold">
                {item.title}
              </h4>
              <p className="relative mt-3 text-sm leading-6 text-primary-foreground/75">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
