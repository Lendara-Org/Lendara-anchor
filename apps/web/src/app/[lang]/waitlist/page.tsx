import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/brand/site-footer";
import { SiteHeader } from "@/components/brand/site-header";
import { WaitlistForm } from "@/components/landing/waitlist-form";
import { en } from "@/content/landing/en";
import { es } from "@/content/landing/es";
import { DOC_LANGS, isDocLang } from "@/lib/docs";

const COPY = { es: es.waitlist, en: en.waitlist };

type Props = { params: Promise<{ lang: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return DOC_LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isDocLang(lang)) return {};
  return {
    title: { absolute: COPY[lang].meta.title },
    description: COPY[lang].meta.description,
    alternates: { languages: { es: "/es/waitlist", en: "/en/waitlist" } },
  };
}

// Its own page (not a landing section), so it can be shared at events with a short link.
export default async function WaitlistPage({ params }: Props) {
  const { lang } = await params;
  if (!isDocLang(lang)) notFound();
  const t = COPY[lang];
  return (
    <div className="flex min-h-dvh flex-col bg-surface text-ink">
      <SiteHeader lang={lang} current="waitlist" hrefFor={(l) => `/${l}/waitlist`} />
      {/* Mobile first: people open it from their phones at events, so the form starts high. */}
      <main className="mx-auto w-full max-w-3xl flex-1 space-y-6 px-5 py-8 sm:space-y-8 sm:px-8 sm:py-20">
        <div className="space-y-2 sm:space-y-3">
          <p className="text-base font-medium text-product-ramp lg:text-lg">{t.eyebrow}</p>
          <h1 className="font-display text-[30px] leading-[38px] font-semibold tracking-[-0.035em] sm:text-[48px] sm:leading-[56px]">
            {t.title}
          </h1>
          <p className="text-base leading-7 text-gray sm:text-lg sm:leading-8">{t.lead}</p>
        </div>
        <div className="rounded-3xl border border-line bg-surface p-5 sm:p-6 lg:p-8">
          <WaitlistForm lang={lang} t={t} />
        </div>
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}
