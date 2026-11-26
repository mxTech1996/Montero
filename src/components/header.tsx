"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useContext, useState } from "react";
import { CartContext } from "ui-old-version";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Logo } from "@/components/logo";
import { dataSite } from "@/lib/data";
import { useLanguage } from "@/lib/language";
import { cn } from "@/lib/utils";

// Composition: a single bar with a thin lime "pass line" baseline (an
// inspection-strip motif, not a two-row swatch/utility header like the
// sibling sites). Nav items read as terminal tabs with an underline tick
// that lights up on the active route; the language control is a vertical
// EN/ES rocker instead of a horizontal pill, and the cart count renders as
// a square unit-count chip rather than a circular badge.
export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { products } = useContext(CartContext);
  const { language, setLanguage, t } = useLanguage();
  const isHome = pathname === "/";

  const navLinks = [
    { href: "#about", label: t("navAbout") },
    { href: "#why-us", label: t("navWhyUs") },
    { href: "#services", label: t("navServices") },
    { href: "#products", label: t("navProducts") },
    { href: "#testimonials", label: t("navTestimonials") },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/90">
      <div className="container flex h-[72px] items-center justify-between gap-4 px-4 md:h-20 md:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <Logo className="h-7 w-7 md:h-8 md:w-8" />
          <span className="font-display text-lg font-bold uppercase tracking-[0.04em] text-foreground md:text-xl">
            Montero
          </span>
        </Link>

        {isHome && (
          <nav className="[display:none] items-center gap-6 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group relative py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
                <span className="absolute inset-x-0 -bottom-[1px] h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-200 group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2">
          <div
            className="[display:none] flex-col overflow-hidden rounded-sm border border-border text-[10px] font-bold uppercase tracking-[0.06em] md:flex"
            aria-label="Language selector"
          >
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={cn(
                "px-2.5 py-1 transition-colors",
                language === "en"
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage("es")}
              className={cn(
                "border-t border-border px-2.5 py-1 transition-colors",
                language === "es"
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              ES
            </button>
          </div>

          <button
            type="button"
            onClick={() => router.push("/my-cart")}
            className="relative flex h-10 items-center gap-1.5 rounded-sm border border-border px-2.5 text-xs font-bold text-foreground transition-colors hover:border-accent"
            aria-label={t("shoppingCart")}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M3 4h2l2.4 12.4a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20 8H6" />
              <circle cx="9" cy="20" r="1" />
              <circle cx="17" cy="20" r="1" />
            </svg>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-[2px] bg-accent px-1 font-mono text-[11px] text-accent-foreground">
              {String(products.length).padStart(2, "0")}
            </span>
          </button>

          <Button
            asChild
            size="sm"
            className="[display:none] rounded-sm bg-primary text-primary-foreground hover:bg-primary/90 sm:inline-flex"
          >
            <Link href="/contact">{t("navContact")}</Link>
          </Button>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon">
                <Menu />
                <span className="sr-only">{t("openMenu")}</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full">
              <SheetHeader>
                <div className="flex items-center justify-between">
                  <Link
                    href="/"
                    className="flex items-center gap-2"
                    onClick={() => setIsOpen(false)}
                  >
                    <Logo />
                    <span className="font-display text-lg font-bold uppercase">
                      Montero
                    </span>
                  </Link>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsOpen(false)}
                  >
                    <X />
                    <span className="sr-only">{t("closeMenu")}</span>
                  </Button>
                </div>
              </SheetHeader>
              <div className="mt-8 flex flex-col space-y-5">
                <div className="flex items-center gap-2 rounded-sm border border-border text-xs font-bold uppercase tracking-[0.06em]">
                  <button
                    type="button"
                    onClick={() => setLanguage("en")}
                    className={cn(
                      "flex-1 px-3 py-2",
                      language === "en" && "bg-primary text-primary-foreground",
                    )}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setLanguage("es")}
                    className={cn(
                      "flex-1 border-l border-border px-3 py-2",
                      language === "es" && "bg-primary text-primary-foreground",
                    )}
                  >
                    ES
                  </button>
                </div>
                {isHome &&
                  navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="font-mono text-sm font-semibold uppercase tracking-[0.1em] text-foreground/80 transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  ))}
                <Button
                  onClick={() => {
                    setIsOpen(false);
                    router.push("/contact");
                  }}
                  className="w-full rounded-sm"
                >
                  {t("navContact")}
                </Button>
                {dataSite.telephone && (
                  <a
                    href={`tel:+52${dataSite.telephone}`}
                    className="font-mono text-xs text-muted-foreground"
                  >
                    +52 {dataSite.telephone}
                  </a>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <div className="h-[3px] w-full bg-accent" aria-hidden="true" />
    </header>
  );
}
