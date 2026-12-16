import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { fontVariables } from "@/lib/fonts";
import "@/app/globals.css";

/*
 * Every route has its own root layout (app/[lang], app/docs/[lang], app/dashboard,
 * app/widget, app/(root)) so <html lang> is the page's language, as in Lendara Shield
 * (app/[lang]/layout.tsx). This is the <html> they all share.
 */

export type SiteLang = "es" | "en";

const DESCRIPTION: Record<SiteLang, string> = {
  es: "Sandbox de Lendara Ramp: moneda local a USDC en Stellar testnet, dentro de tu app.",
  en: "Lendara Ramp sandbox: local currency to USDC on Stellar testnet, inside your app.",
};

/** Default title, the "· Lendara Ramp" template and the description in each language. */
export function rootMetadata(lang: SiteLang): Metadata {
  return {
    title: { default: "Lendara Ramp", template: "%s · Lendara Ramp" },
    description: DESCRIPTION[lang],
  };
}

export const rootViewport: Viewport = { themeColor: "#FFFFFF" };

export function RootDocument({ lang, children }: { lang: SiteLang; children: ReactNode }) {
  return (
    <html lang={lang} className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
