/**
 * Copy of apps/web/src/lib/format.ts (keep both in sync): one way to write amounts in
 * every Lendara product. Spanish "25.000,50", English "25,000.50".
 */
export const NUMBER_LOCALE = { es: "es-AR", en: "en-US" } as const;

/** Fiat with 2 decimals, USDC with up to 7 (pass maxDecimals = 7); whole numbers with 0. */
export function formatAmount(value: string | number, locale: string, maxDecimals = 2): string {
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: Math.min(2, maxDecimals),
    maximumFractionDigits: maxDecimals,
  }).format(Number(value));
}
