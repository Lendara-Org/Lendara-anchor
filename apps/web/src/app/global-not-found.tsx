import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { RootDocument, rootViewport, type SiteLang } from "@/components/brand/root-document";
import { SiteFooter } from "@/components/brand/site-footer";
import { SiteHeader } from "@/components/brand/site-header";

// 404 for URLs that match no route. It bypasses every root layout, so it renders its
// own <html>. The URL says nothing reliable about the visitor's language, so the
// header follows the browser's and the message is in both (Spanish first).
const COPY = {
  es: { title: "Esta página no existe o cambió de lugar.", home: "Ir al inicio" },
  en: { title: "This page doesn't exist or has moved.", home: "Go to the home page" },
} satisfies Record<SiteLang, Record<string, string>>;

export const metadata: Metadata = { title: "404 · Lendara Ramp" };
export const viewport = rootViewport;

export default async function GlobalNotFound() {
  const accept = (await headers()).get("accept-language") ?? "";
  const lang: SiteLang = accept.toLowerCase().startsWith("es") ? "es" : "en";
  const order: SiteLang[] = lang === "es" ? ["es", "en"] : ["en", "es"];
  return (
    <RootDocument lang={lang}>
      <div className="flex min-h-dvh flex-col bg-surface text-ink">
        <SiteHeader lang={lang} />
        <main className="mx-auto w-full max-w-[1440px] flex-1 space-y-10 px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <p className="font-mono text-sm text-product-ramp">404</p>
          {order.map((l) => (
            <section key={l} lang={l} className="space-y-4">
              <h1 className="font-display text-[32px] leading-[40px] font-semibold tracking-[-0.035em] sm:text-[48px] sm:leading-[56px]">
                {COPY[l].title}
              </h1>
              <Link href={`/${l}`} className="inline-flex min-h-11 items-center font-semibold text-action-primary hover:text-action-primary-hover">
                {COPY[l].home} →
              </Link>
            </section>
          ))}
        </main>
        <SiteFooter lang={lang} />
      </div>
    </RootDocument>
  );
}
