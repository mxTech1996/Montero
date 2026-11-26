"use client";
import { MainProvider } from "ui-old-version";
import { products } from "../components/home/products-section";
import { additionals } from "../components/home/additionals-section";
import { LanguageProvider, useLanguage } from "../lib/language";
import { getUsdPrice } from "../lib/pricing";

// The generic cart engine (ui-old-version) works in a single currency.
// Montero's raw prices are MXN, so we convert to USD once here; the
// storefront then re-derives the MXN/USD display per language in
// src/lib/pricing.ts.
const cartProducts = products.concat(additionals).map((product) => ({
  ...product,
  price: String(getUsdPrice(product.price)),
}));

const LocalizedMainProvider = ({ children }) => {
  const { language } = useLanguage();

  return (
    <MainProvider
      products={cartProducts}
      locale={language}
      colorPrimary={"#0F414D"}
    >
      {children}
    </MainProvider>
  );
};

const Provider = ({ children }) => (
  <LanguageProvider>
    <LocalizedMainProvider>{children}</LocalizedMainProvider>
  </LanguageProvider>
);

export default Provider;
