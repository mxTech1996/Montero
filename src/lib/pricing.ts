// Montero pricing rules (confirmed by the business owner, same pattern as
// Loyal/Auxida):
// - Raw `price` values on dataSite.products are literal MXN amounts (the
//   legacy site rendered them as `$ {price} MXN` — see src/components/
//   organisms/Products.js prior to this migration).
// - Spanish shows the MXN price as-is, with the "MXN" label visible.
// - English shows the USD equivalent (MXN / MXN_PER_USD), with "USD" visible.
// - The product/additional split is NOT price-based here: prices overlap
//   across physical goods and consulting services (799.99-4099.99 MXN), so
//   a cutoff would misclassify several items. Instead `isSubProduct` reads
//   the real-content `product_type` tag ("NORMAL" = physical cleaning
//   product, "ADDITIONAL" = a consulting/advisory service) assigned in
//   data.ts from the legacy copy itself — no price or description invented.
export const MXN_PER_USD = 20;

export type Currency = "MXN" | "USD";

export function getCurrencyForLanguage(language: "en" | "es"): Currency {
  return language === "en" ? "USD" : "MXN";
}

export function convertCurrencyAmount(
  amount: string | number,
  fromCurrency: Currency,
  toCurrency: Currency,
) {
  const numericAmount = Number(amount);

  if (fromCurrency === toCurrency) return numericAmount;

  return fromCurrency === "MXN"
    ? numericAmount / MXN_PER_USD
    : numericAmount * MXN_PER_USD;
}

export function formatCurrencyAmount(
  amount: string | number,
  currency: Currency,
  language: "en" | "es",
) {
  return new Intl.NumberFormat(language === "en" ? "en-US" : "es-MX", {
    style: "currency",
    currency,
    currencyDisplay: "code",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(amount));
}

export function getUsdPrice(price: string | number) {
  return convertCurrencyAmount(price, "MXN", "USD");
}

export function isSubProduct(product: { product_type?: string | null }) {
  return product.product_type === "ADDITIONAL";
}

export function formatProductPrice(
  price: string | number,
  language: "en" | "es",
) {
  const currency = getCurrencyForLanguage(language);
  const amount = convertCurrencyAmount(price, "MXN", currency);

  return formatCurrencyAmount(amount, currency, language);
}
