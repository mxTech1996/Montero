"use client";

import Link from "next/link";

import { Logo } from "@/components/logo";
import { dataSite, footerData } from "@/lib/data";
import { useLanguage } from "@/lib/language";

// Composition: a full-width brand/address band on top, then three even
// columns (no vertical rule divider, arrow-bullet links) below it, closing
// with a thin accent rule and a compact bottom bar — distinct from
// Homelon2's brand+divider+three-note-block layout and Loyal's ledger grid.
export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="w-full bg-primary text-primary-foreground">
      <div className="container mx-auto flex [flex-direction:column] gap-6 border-b border-primary-foreground/15 px-4 py-10 md:[flex-direction:row] md:items-end md:justify-between md:px-6">
        <div className="flex items-center gap-3">
          <Logo className="h-9 w-9 text-primary-foreground" />
          <div>
            <span className="font-display text-xl font-bold uppercase tracking-[0.04em]">
              Montero
            </span>
            <p className="mt-1 max-w-md text-sm leading-6 text-primary-foreground/70">
              {t("footerDescription")}
            </p>
          </div>
        </div>
        <p className="font-mono text-xs leading-5 text-primary-foreground/60">
          {dataSite.address}
        </p>
      </div>

      <div className="container mx-auto px-4 py-10 md:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div>
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
              {t("quickLinks")}
            </h3>
            <nav className="mt-4 flex flex-col gap-2.5 text-sm text-primary-foreground/80">
              <Link href="/#about" className="flex items-center gap-2 transition-colors hover:text-primary-foreground">
                <span className="text-accent">›</span> {t("aboutUs")}
              </Link>
              <Link href="/#services" className="flex items-center gap-2 transition-colors hover:text-primary-foreground">
                <span className="text-accent">›</span> {t("navServices")}
              </Link>
              <Link href="/#products" className="flex items-center gap-2 transition-colors hover:text-primary-foreground">
                <span className="text-accent">›</span> {t("navProducts")}
              </Link>
              <Link href="/contact" className="flex items-center gap-2 transition-colors hover:text-primary-foreground">
                <span className="text-accent">›</span> {t("navContact")}
              </Link>
            </nav>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
              {t("navContact")}
            </h3>
            <div className="mt-4 flex flex-col gap-2.5 text-sm text-primary-foreground/80">
              {dataSite.telephone && (
                <a
                  href={`tel:+52${dataSite.telephone}`}
                  className="transition-colors hover:text-primary-foreground"
                >
                  +52 {dataSite.telephone}
                </a>
              )}
              {dataSite.email && (
                <a
                  href={`mailto:${dataSite.email}`}
                  className="break-all transition-colors hover:text-primary-foreground"
                >
                  {dataSite.email}
                </a>
              )}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
              {t("paymentMethods")}
            </h3>
            <div className="mt-4 flex items-center gap-2">
              <img
                src="/images/visaMaster.png"
                alt="Visa and MasterCard"
                className="h-7 w-auto rounded-sm bg-primary-foreground/95 p-1"
              />
              <img
                src="/images/openpay.jpg"
                alt="Openpay"
                className="h-7 w-auto rounded-sm bg-primary-foreground/95 p-1"
              />
            </div>
            <div className="mt-4 flex items-center gap-2 text-sm text-primary-foreground/75">
              {footerData.map((item, index) => (
                <span key={item.href} className="flex items-center gap-2">
                  {index > 0 && <span className="text-primary-foreground/40">·</span>}
                  <Link
                    target="_blank"
                    href={item.href}
                    className="transition-colors hover:text-primary-foreground hover:underline"
                  >
                    {item.label === "Privacy" ? t("privacyPolicy") : t("termsOfService")}
                  </Link>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="h-[3px] w-full bg-accent" />
      <div className="bg-background py-4 text-center font-mono text-[11px] text-muted-foreground">
        © {new Date().getFullYear()} Montero. {t("allRightsReserved")}
      </div>
    </footer>
  );
}
