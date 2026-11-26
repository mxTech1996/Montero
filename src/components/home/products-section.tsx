"use client";

import { useContext } from "react";
import { CartContext } from "ui-old-version";
import { motion } from "framer-motion";

import { dataSite } from "@/lib/data";
import { productSpanish, useLanguage } from "@/lib/language";
import { formatProductPrice, isSubProduct } from "@/lib/pricing";

// Of the 8 legacy products, 5 are real physical goods (see src/lib/data.ts
// / pricing.ts header comments); those render here.
export const products = dataSite.products.filter(
  (product) => !isSubProduct(product),
);

// Composition: a "spec card" grid — a reticle-framed square photo, then a
// shipping-label price plate directly beneath the photo (before the
// title, per the pricing-display rule), then title/description and a
// square toggle-style add-to-cart control. Distinct from a hover-tinted
// photo grid or a single showroom plate.
export function ProductsSection() {
  const { handleAddOrRemoveProduct, validateProductInCart } =
    useContext(CartContext);
  const { language, t } = useLanguage();

  if (products.length === 0) return null;

  return (
    <section id="products" className="w-full bg-background py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent">
            {t("productsEyebrow")}
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            {t("productsHeading")}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
            {t("productsParagraph")}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => {
            const localized =
              language === "es" ? productSpanish[product.id] : undefined;
            const isInCart = validateProductInCart(product.id);

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="flex flex-col overflow-hidden rounded-sm border border-border bg-card"
              >
                {product.image && (
                  <div className="reticle relative aspect-square w-full overflow-hidden">
                    <img
                      src={product.image}
                      alt={localized?.name ?? product.name}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                )}

                {/* Price plate: directly under the photo, before the title */}
                <div className="flex items-center justify-between border-b border-border bg-ticket px-4 py-2.5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-ticket-foreground">
                    {language === "en" ? "USD" : "MXN"} · {t("specLabel")} {product.id}
                  </span>
                  <span className="font-display text-base font-bold text-ticket-foreground">
                    {formatProductPrice(product.price, language)}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-base font-bold text-foreground">
                    {localized?.name ?? product.name}
                  </h3>
                  <p className="mt-2 line-clamp-3 flex-1 text-xs leading-5 text-muted-foreground">
                    {localized?.description ?? product.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleAddOrRemoveProduct(product.id)}
                    className={`mt-4 flex items-center justify-center gap-2 rounded-[2px] border px-4 py-2.5 text-xs font-bold uppercase tracking-[0.06em] transition-colors ${
                      isInCart
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-foreground text-foreground hover:bg-foreground hover:text-background"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-3.5 w-3.5 items-center justify-center border ${
                        isInCart ? "border-primary-foreground bg-primary-foreground/20" : "border-current"
                      }`}
                    >
                      {isInCart && "✓"}
                    </span>
                    {isInCart ? t("inCart") : t("addToCart")}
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
