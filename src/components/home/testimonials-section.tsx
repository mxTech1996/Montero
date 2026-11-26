"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { dataSite } from "@/lib/data";
import { referenceSpanish, useLanguage } from "@/lib/language";

// Composition: a "QC inspection ticket" stub — a perforated top edge and a
// rotated "VERIFIED CLIENT" stamp badge (reusing the real rating field as
// a QC score) instead of a star rating row, with dot pagination below.
// Preserves the legacy name/company split logic (split on ", " or " from ").
export function TestimonialsSection() {
  const { language, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const references = dataSite.references;
  const active = references[activeIndex];
  const localized =
    language === "es" ? referenceSpanish[activeIndex] : undefined;
  const [authorName, authorTitle] = active.name.split(/, | from /);

  return (
    <section id="testimonials" className="w-full bg-background py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent">
            {t("testimonialsEyebrow")}
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            {t("testimonialsHeading")}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_minmax(0,2fr)]">
          <div className="relative flex h-36 w-36 flex-shrink-0 [margin-inline:auto] rotate-[-8deg] items-center justify-center rounded-full border-2 border-dashed border-accent text-center lg:[margin-inline:0]">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase leading-tight tracking-[0.08em] text-accent">
                {t("verifiedStamp")}
              </p>
              <p className="mt-1 font-display text-2xl font-bold text-foreground">
                QC {active.rating}/5
              </p>
            </div>
          </div>

          <div className="relative min-w-0">
            <div className="ticket-perforated relative min-h-[180px] rounded-sm border border-border bg-card p-6 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                >
                  <blockquote className="text-base leading-7 text-foreground/90 sm:text-lg">
                    {localized?.description ?? active.description}
                  </blockquote>
                  <div className="mt-6 border-t border-dashed border-border pt-4">
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.1em] text-foreground">
                      {authorName}
                    </p>
                    {authorTitle && (
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {authorTitle}
                      </p>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-5 flex items-center gap-2">
              {references.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`h-2 rounded-full transition-all ${
                    activeIndex === index ? "w-6 bg-accent" : "w-2 bg-border"
                  }`}
                  aria-label={`${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
