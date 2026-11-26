"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { dataSite } from "@/lib/data";
import { useLanguage } from "@/lib/language";

// Composition: image LEFT inside a reticle-corner frame (the inspection
// device), dark petrol panel RIGHT carrying the headline/CTA plus a pair of
// small "specimen plate" thumbnails along the bottom — the inverse split
// of Homelon2's headline-left/image-right hero, with no floating numbered
// badge box.
export function HeroSection() {
  const { language, t } = useLanguage();

  return (
    <section id="home" className="w-full bg-background">
      <div className="grid min-h-[620px] grid-cols-1 lg:grid-cols-[1.05fr_1fr]">
        <motion.div
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="reticle relative order-2 min-h-[320px] overflow-hidden lg:order-1 lg:min-h-full"
        >
          <img
            src={dataSite.image_hero}
            alt="Cleaning professional preparing hygiene supplies"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          className="order-1 flex flex-col justify-center bg-primary px-6 py-14 text-primary-foreground md:px-12 lg:order-2 lg:py-20"
        >
          <motion.span
            variants={{
              hidden: { y: 12, opacity: 0 },
              visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
            }}
            className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-accent"
          >
            {t("heroEyebrow")}
          </motion.span>
          <motion.h1
            variants={{
              hidden: { y: 16, opacity: 0 },
              visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
            }}
            className="mt-5 font-display text-4xl font-bold uppercase leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.3rem]"
          >
            {dataSite.subtitle}
          </motion.h1>
          <motion.p
            variants={{
              hidden: { y: 16, opacity: 0 },
              visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
            }}
            className="mt-6 max-w-md text-sm leading-7 text-primary-foreground/80"
          >
            {dataSite.description}
          </motion.p>

          <motion.div
            variants={{
              hidden: { y: 16, opacity: 0 },
              visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
            }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link
              href="#products"
              className="rounded-sm bg-accent px-6 py-3 text-sm font-bold uppercase tracking-[0.04em] text-accent-foreground transition-opacity hover:opacity-90"
            >
              {t("heroCta")}
            </Link>
            <Link
              href="#services"
              className="rounded-sm border border-primary-foreground/40 px-6 py-3 text-sm font-bold uppercase tracking-[0.04em] transition-colors hover:border-primary-foreground"
            >
              {t("heroSecondaryCta")}
            </Link>
          </motion.div>

          <motion.div
            variants={{
              hidden: { y: 16, opacity: 0 },
              visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
            }}
            className="mt-10 grid grid-cols-2 gap-3 border-t border-primary-foreground/20 pt-6"
          >
            <figure>
              <div className="aspect-square overflow-hidden rounded-sm">
                <img
                  src={dataSite.image_hero2}
                  alt="Cleaning product display"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-2 font-mono text-[10px] uppercase tracking-[0.08em] text-primary-foreground/60">
                {t("heroCaption")}
              </figcaption>
            </figure>
            <figure>
              <div className="aspect-square overflow-hidden rounded-sm">
                <img
                  src={dataSite.services[0]?.image}
                  alt={dataSite.services[0]?.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-2 font-mono text-[10px] uppercase tracking-[0.08em] text-primary-foreground/60">
                {language === "es" ? "Distribución" : "Distribution"}
              </figcaption>
            </figure>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
