import type { TransactionStatus } from "./widget-api";

/**
 * One way to write amounts in every Lendara product (docs/design-audit.md P-3):
 * Spanish "25.000,50" (dot for thousands, comma for decimals, the same in Costa Rica,
 * Argentina and Chile), English "25,000.50". es-AR is only the Intl locale that
 * produces that format; es-ES leaves 4-digit numbers ungrouped ("1000").
 * apps/demo/src/lib/format.ts is a copy: change both.
 */
export const NUMBER_LOCALE = { es: "es-AR", en: "en-US" } as const;

/** Fiat with 2 decimals, USDC with up to 7 (pass maxDecimals = 7); whole numbers with 0. */
export function formatAmount(value: string | number, locale: string, maxDecimals = 2): string {
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: Math.min(2, maxDecimals),
    maximumFractionDigits: maxDecimals,
  }).format(Number(value));
}

/** GAO7…NMNT5 */
export function shorten(value: string, head = 4, tail = 5): string {
  return value.length > head + tail + 1 ? `${value.slice(0, head)}…${value.slice(-tail)}` : value;
}

export const explorerTxUrl = (hash: string) => `https://stellar.expert/explorer/testnet/tx/${hash}`;

export type StatusTone = "processing" | "completed" | "failed" | "expired" | "trustline";

const TERMINAL: readonly TransactionStatus[] = [
  "completed",
  "refunded",
  "expired",
  "error",
  "no_market",
  "too_small",
  "too_large",
];

export const isTerminal = (status: TransactionStatus) => TERMINAL.includes(status);

export function statusTone(status: TransactionStatus): StatusTone {
  switch (status) {
    case "completed":
      return "completed";
    case "expired":
      return "expired";
    case "pending_trust":
      return "trustline";
    case "error":
    case "refunded":
    case "no_market":
    case "too_small":
    case "too_large":
      return "failed";
    default:
      return "processing";
  }
}
