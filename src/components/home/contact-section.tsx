"use client";

import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { dataSite } from "@/lib/data";
import { useLanguage } from "@/lib/language";

// Composition: a single full-width band with a graph-paper grid-line
// background (a spec-sheet texture, not a two-tone split panel), heading
// and CTA stacked on the left, phone/email printed as monospace "readout"
// rows on the right, and the address running along the bottom as a
// coordinates line.
export function ContactSection() {
  const { t } = useLanguage();

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="w-full bg-primary text-primary-foreground"
      style={{
        backgroundImage:
          "linear-gradient(hsl(var(--primary-foreground) / 0.06) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary-foreground) / 0.06) 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }}
    >
      <div className="container mx-auto flex [flex-direction:column] gap-10 px-4 py-16 md:[flex-direction:row] md:items-center md:justify-between md:px-6 md:py-20">
        <div className="max-w-md">
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            {t("contactTitle")}
          </h2>
          <p className="mt-4 text-sm leading-7 text-primary-foreground/75">
            {t("contactDescription")}
          </p>
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="group mt-7 h-12 w-fit rounded-sm px-7"
          >
            <Link href="/contact">
              {t("discussSituation")}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>

        <div className="flex flex-col gap-3 border-l-2 border-accent pl-5 font-mono text-sm">
          <a
            href={`tel:+52${dataSite.telephone}`}
            className="flex items-center gap-2.5 text-primary-foreground/85 transition-colors hover:text-primary-foreground"
          >
            <Phone className="h-4 w-4 text-accent" />
            <span className="text-[10px] uppercase tracking-[0.1em] text-primary-foreground/50">
              {t("phoneLabel")}
            </span>{" "}
            +52 {dataSite.telephone}
          </a>
          <a
            href={`mailto:${dataSite.email}`}
            className="flex items-center gap-2.5 text-primary-foreground/85 transition-colors hover:text-primary-foreground"
          >
            <Mail className="h-4 w-4 text-accent" />
            <span className="text-[10px] uppercase tracking-[0.1em] text-primary-foreground/50">
              {t("emailLabel")}
            </span>{" "}
            {dataSite.email}
          </a>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15 py-3 text-center font-mono text-[10px] uppercase tracking-[0.08em] text-primary-foreground/50">
        {dataSite.address}
      </div>
    </motion.section>
  );
}
