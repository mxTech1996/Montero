"use client";

import { motion } from "framer-motion";

import { corePillars, useLanguage } from "@/lib/language";

// Maps the legacy InfoSection.js "Core Pillars" tabs (4 real items, not
// sourced from dataSite) to a static 2x2 quadrant mosaic — each pillar is
// always visible as its own reticle-framed panel instead of a
// click-to-reveal tab, so the four fields read together as one grid.
export function WhyChooseUsSection() {
  const { language, t } = useLanguage();
  const pillars = corePillars[language];

  return (
    <section id="why-us" className="w-full bg-secondary/40 py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent">
            {t("whyUsEyebrow")}
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            {t("whyUsHeading")}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
            {t("whyUsParagraph")}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="reticle relative flex min-h-[320px] flex-col justify-end overflow-hidden bg-card p-6 sm:p-8"
            >
              <img
                src={pillar.image}
                alt={pillar.title}
                className="absolute inset-0 h-full w-full object-cover opacity-[0.16]"
              />
              <span className="relative z-10 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent">
                {pillar.field}
              </span>
              <h3 className="relative z-10 mt-2 font-display text-xl font-bold text-foreground">
                {pillar.title}
              </h3>
              <p className="relative z-10 mt-2 text-sm leading-6 text-muted-foreground">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
