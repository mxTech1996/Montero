"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Boxes,
  ClipboardCheck,
  SearchCheck,
  GraduationCap,
  Building2,
} from "lucide-react";

import { dataSite } from "@/lib/data";
import { serviceSpanish, useLanguage } from "@/lib/language";

const serviceIcons: { [key: string]: React.ElementType } = {
  "Cleaning Product Supply & Distribution": Boxes,
  "Cleaning & Hygiene Consulting": ClipboardCheck,
  "Hygiene Audit Services": SearchCheck,
  "Professional Training in Cleaning & Hygiene": GraduationCap,
  "Contract Cleaning Services": Building2,
};

// Composition: a draggable horizontal row of narrow "specimen slide"
// cards — a thin accent top bar + "SRV-0X" spec code, photo, then the
// title/description printed below the image in a fixed panel (never a
// hover-reveal caption), distinct from a bento mosaic or hover-overlay
// grid.
export function ServicesSection() {
  const { language, t } = useLanguage();
  const carouselRef = useRef<HTMLDivElement>(null);
  const [dragWidth, setDragWidth] = useState(0);

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    setDragWidth(el.scrollWidth - el.offsetWidth);
  }, []);

  return (
    <section id="services" className="w-full bg-background py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex [flex-direction:column] gap-4 sm:[flex-direction:row] sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent">
              {t("servicesEyebrow")}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              {t("servicesHeading")}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-muted-foreground">
            {t("servicesParagraph")}
          </p>
        </div>
      </div>

      <motion.div
        ref={carouselRef}
        className="mt-12 cursor-grab overflow-hidden"
        whileTap={{ cursor: "grabbing" }}
      >
        <motion.div
          className="flex gap-5 px-4 md:px-6"
          drag="x"
          dragConstraints={{ right: 0, left: -dragWidth }}
        >
          {dataSite.services.map((service, index) => {
            const localized =
              language === "es" ? serviceSpanish[service.id] : undefined;
            const Icon = serviceIcons[service.title] ?? Boxes;

            return (
              <div
                key={service.id}
                className="flex w-[78vw] flex-shrink-0 flex-col overflow-hidden rounded-sm border border-border bg-card sm:w-[42vw] md:w-[28vw] lg:w-[21vw]"
              >
                <div className="h-1 w-full bg-accent" />
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={service.image}
                    alt={localized?.title ?? service.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-[2px] bg-background/90 px-2 py-1 font-mono text-[10px] font-bold text-foreground">
                    SRV-{String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-base font-bold leading-snug text-foreground">
                    {localized?.title ?? service.title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">
                    {localized?.description ?? service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
