"use client";

import { useContext } from "react";
import { CartContext } from "ui-old-version";
import { Plus, Check } from "lucide-react";
import { motion } from "framer-motion";

import { dataSite } from "@/lib/data";
import { productSpanish, useLanguage } from "@/lib/language";
import { formatProductPrice, isSubProduct } from "@/lib/pricing";

// The 3 legacy products that are consulting/advisory services rather than
// physical goods (see src/lib/data.ts / pricing.ts header comments).
export const additionals = dataSite.products.filter((product) =>
  isSubProduct(product),
);

// Composition: an invoice-style line-item list — a thumbnail, title and
// description in a row, the price plate and a square add button at the
// right, each row separated by a dashed "tear-off" rule. Distinct from
// the products-section's photo-forward card grid.
export function AdditionalsSection() {
  const { handleAddOrRemoveProduct, validateProductInCart } =
    useContext(CartContext);
  const { language, t } = useLanguage();

  if (additionals.length === 0) return null;

  return (
    <section id="additionals" className="w-full bg-secondary/40 py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent">
            {t("additionalsEyebrow")}
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("additionalsHeading")}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
            {t("additionalsParagraph")}
          </p>
        </div>

        <div className="mt-10 divide-y divide-dashed divide-border border-y border-dashed border-border">
          {additionals.map((product, index) => {
            const localized =
              language === "es" ? productSpanish[product.id] : undefined;
            const isInCart = validateProductInCart(product.id);

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="flex [flex-direction:column] [align-items:flex-start] gap-4 py-6 sm:[flex-direction:row] sm:[align-items:center]"
              >
                {product.image && (
                  <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-sm border border-border">
                    <img
                      src={product.image}
                      alt={localized?.name ?? product.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-base font-bold text-foreground">
                    {localized?.name ?? product.name}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground sm:max-w-xl">
                    {localized?.description ?? product.description}
                  </p>
                </div>
                <div className="flex [width:100%] items-center [justify-content:space-between] gap-4 sm:[width:auto] sm:justify-end">
                  <span className="font-mono text-sm font-bold text-foreground">
                    {formatProductPrice(product.price, language)}
                    <span className="ml-1 text-[10px] text-muted-foreground">
                      {language === "en" ? "USD" : "MXN"}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleAddOrRemoveProduct(product.id)}
                    className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[2px] border transition-colors ${
                      isInCart
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-foreground text-foreground hover:bg-foreground hover:text-background"
                    }`}
                    aria-label={isInCart ? t("inCart") : t("addToCart")}
                  >
                    {isInCart ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
