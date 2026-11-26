"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";

import { dataSite } from "@/lib/data";
import {
  introCoreServices,
  introStats,
  useLanguage,
} from "@/lib/language";

function Counter({ to }: { to: number }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return <span ref={ref}>{display}</span>;
}

// Composition: "lab report" band — text + checklist core services on the
// left, a vertical ruler-style stat list on the right (not the legacy's
// four-up number grid at the bottom), closing with a reticle-framed photo
// whose quote runs as a caption strip beneath it rather than a floating
// overlay card.
export function IntroSection() {
  const { language, t } = useLanguage();
  const stats = introStats[language];
  const coreServices = introCoreServices[language];
  const bannerImage = dataSite.services[1]?.image;

  return (
    <section id="intro" className="w-full bg-background py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent">
              {t("introEyebrow")}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {t("introHeading")}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
              {t("introParagraph")}
            </p>

            <div className="mt-8">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                {t("introCoreServicesLabel")}
              </p>
              <div className="mt-3 divide-y divide-dashed divide-border border-y border-dashed border-border">
                {coreServices.map((service) => (
                  <div key={service.code} className="flex items-center gap-4 py-3">
                    <span className="font-mono text-sm font-bold text-accent">
                      {service.code}
                    </span>
                    <span className="text-sm font-semibold text-foreground">
                      {service.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <a
              href="#about"
              className="mt-8 inline-flex items-center gap-2 font-mono text-sm font-bold text-foreground transition-colors hover:text-accent"
            >
              <span className="text-accent">&gt;</span> {t("introCta")}
            </a>
          </div>

          <div className="flex flex-col gap-3 border-l border-dashed border-border pl-8">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
              {t("introStatsLabel")}
            </p>
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="flex items-end justify-between border-b border-border pb-3"
              >
                <span className="text-xs uppercase tracking-[0.06em] text-muted-foreground">
                  {stat.label}
                </span>
                <span className="font-display text-3xl font-bold text-primary">
                  <Counter to={stat.value} />
                  <span className="text-accent">+</span>
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {bannerImage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16"
          >
            <div className="reticle relative h-56 overflow-hidden rounded-sm sm:h-72">
              <img
                src={bannerImage}
                alt="Organized retail aisle with cleaning products"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-3 border-l-2 border-accent bg-secondary/50 px-4 py-3 text-sm italic leading-6 text-foreground/80">
              {t("introQuote")}
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
