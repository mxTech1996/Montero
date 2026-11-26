"use client";

import { motion } from "framer-motion";

import { dataSite } from "@/lib/data";
import { infoSpanish, useLanguage } from "@/lib/language";

// Maps dataSite.info (5 real items) to the "about" slot, styled as a
// spec-sheet document — a section code ("§01") instead of a circular
// medallion, two-column rows (code+title / description) separated by a
// dashed rule, no photography. Distinct from a card grid or image+list.
export function AboutUsSection() {
  const { language, t } = useLanguage();
  const info = dataSite.info;

  return (
    <section id="about" className="w-full bg-background py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-2xl border-b-2 border-foreground pb-6">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent">
            {t("aboutEyebrow")}
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            {t("aboutHeading")}
          </h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            {t("aboutParagraph")}
          </p>
        </div>

        <div className="mt-2">
          {info.map((item, index) => {
            const copy = language === "es" ? infoSpanish[index] : item;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="grid grid-cols-1 gap-2 border-b border-dashed border-border py-7 sm:grid-cols-[14rem_1fr] sm:gap-8"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-bold text-accent">
                    §{String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {copy.title}
                  </h3>
                </div>
                <p className="text-sm leading-6 text-muted-foreground">
                  {copy.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
