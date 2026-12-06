import Link from "next/link";
import type { LandingCopy } from "@/content/landing/types";
import type { DocLang } from "@/lib/docs";
import { API_URL } from "@/lib/site";
import { SiteFooter } from "../brand/site-footer";
import { SiteHeader } from "../brand/site-header";
import { StatusPill } from "../widget/ui";
import { TransferCard } from "./transfer-card";

/*
 * Same structure and recipes as Lendara Shield's landing
 * (lendara-shield apps/web/src/app/[lang]/page.tsx): white page, hero with a
 * scene, bordered sections, the developer banner and a plain footer.
 * Only the accent is Ramp's own (vino instead of Shield's crimson).
 */

const PRIMARY =
  "inline-flex min-h-14 items-center justify-center rounded-full bg-action-primary px-7 py-4 text-lg font-semibold text-text-inverse transition-colors hover:bg-action-primary-hover active:bg-action-primary-pressed";
const SECONDARY =
  "inline-flex min-h-14 items-center justify-center rounded-full border border-border-control bg-surface px-7 py-4 text-lg font-semibold transition-colors hover:bg-action-secondary-hover active:bg-action-secondary-pressed";
const SECTION_TITLE = "text-[30px] leading-[38px] font-semibold lg:text-[40px] lg:leading-[48px]";

export function Landing({ lang, t }: { lang: DocLang; t: LandingCopy }) {
  const docs = `/docs/${lang}`;
  return (
    <div className="min-h-dvh overflow-x-hidden bg-surface text-ink">
      <SiteHeader lang={lang} hrefFor={(l) => `/${l}`} />

      <main className="mx-auto max-w-[1440px] space-y-16 px-5 py-12 sm:px-8 sm:py-20 lg:space-y-24 lg:px-12 lg:py-24">
        <section className="landing-visual-hero">
          <div className="min-w-0 space-y-6 lg:space-y-8">
            <p className="text-base font-medium text-product-ramp lg:text-lg">{t.hero.eyebrow}</p>
            <h1 className="font-display text-[40px] leading-[46px] font-semibold tracking-[-0.035em] sm:text-[64px] sm:leading-[72px] sm:tracking-[-0.045em] lg:leading-[70px]">
              {t.hero.title}
            </h1>
            <p className="max-w-[880px] text-lg leading-8 text-gray lg:text-[22px] lg:leading-[34px]">{t.hero.lead}</p>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/dashboard" className={PRIMARY}>
                {t.hero.primary}
              </Link>
              <Link href={docs} className={SECONDARY}>
                {t.hero.secondary}
              </Link>
            </div>
          </div>
          <div className="payment-hero-visual">
            <div aria-hidden className="payment-mesh" />
            <TransferCard t={t.transfer} />
          </div>
        </section>

        {/* "Two ways in", as in Shield: an app or a wallet. */}
        <section aria-labelledby="integrate" className="space-y-8 border-t border-line pt-12 lg:pt-16">
          <div className="space-y-3">
            <h2 id="integrate" className={SECTION_TITLE}>
              {t.integrate.title}
            </h2>
            <p className="text-lg leading-8 text-gray">{t.integrate.lead}</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:gap-8">
            <Link href={`${docs}/quickstart`} className="group min-w-0 overflow-hidden rounded-3xl border border-line bg-surface transition-colors hover:border-ink/40">
              <div className="entry-payment-visual entry-payment-visual--app" aria-hidden>
                <div className="entry-payment-window">
                  <div className="entry-window-bar"><i /><i /><i /></div>
                  <div className="entry-window-body">
                    <span className="entry-start">{t.integrate.apps.title}</span>
                    <p className="entry-currency">@lendara/ramp</p>
                    <div className="entry-chips"><span>CRC</span><span>ARS</span><span>CLP</span></div>
                    <div className="entry-route">
                      <span>{t.nav.dashboard}</span>
                      <span className="entry-route-arrow">→</span>
                      <span>USDC</span>
                    </div>
                    <div className="entry-note">@lendara/ramp · @lendara/widget</div>
                  </div>
                </div>
              </div>
              <div className="p-6 lg:p-10">
                <h3 className="mb-4 text-2xl leading-8 font-semibold">{t.integrate.apps.title}</h3>
                <p className="text-lg leading-8 text-gray">{t.integrate.apps.body}</p>
              </div>
            </Link>
            <Link href={`${docs}/wallets`} className="group min-w-0 overflow-hidden rounded-3xl border border-line bg-surface transition-colors hover:border-ink/40">
              <div className="entry-payment-visual entry-payment-visual--wallet" aria-hidden>
                <div className="entry-payment-window">
                  <div className="entry-window-bar"><i /><i /><i /></div>
                  <div className="entry-window-body">
                    <span className="entry-start">{t.integrate.wallets.title}</span>
                    <p className="entry-currency">SEP-1 · SEP-10 · SEP-24</p>
                    <div className="entry-route">
                      <span>Wallet</span>
                      <span className="entry-route-arrow">→</span>
                      <span>USDC</span>
                    </div>
                    <div className="entry-note">{API_URL}/.well-known/stellar.toml</div>
                  </div>
                </div>
              </div>
              <div className="p-6 lg:p-10">
                <h3 className="mb-4 text-2xl leading-8 font-semibold">{t.integrate.wallets.title}</h3>
                <p className="text-lg leading-8 text-gray">{t.integrate.wallets.body}</p>
              </div>
            </Link>
          </div>
        </section>

        <section aria-labelledby="verifiable" className="space-y-8 border-t border-line pt-12 lg:pt-16">
          <h2 id="verifiable" className={SECTION_TITLE}>
            {t.verifiable.title}
          </h2>
          <div className="grid gap-6 md:grid-cols-3 lg:gap-8">
            {t.verifiable.items.map((item) => (
              <div key={item.title} className="rounded-3xl border border-line bg-surface p-6 lg:p-8">
                <span aria-hidden className="block h-1 w-10 rounded-full bg-product-ramp" />
                <h3 className="mt-5 mb-3 text-2xl leading-8 font-semibold">{item.title}</h3>
                <p className="text-lg leading-8 text-gray">{item.body}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <p className="text-base text-gray">{t.verifiable.statesTitle}</p>
            <div className="flex flex-wrap gap-2">
              <StatusPill tone="expired">{t.transfer.states.pending}</StatusPill>
              <StatusPill tone="processing">{t.transfer.states.processing}</StatusPill>
              <StatusPill tone="completed">{t.transfer.states.completed}</StatusPill>
              <StatusPill tone="failed">{t.transfer.states.error}</StatusPill>
            </div>
          </div>
        </section>

        <section aria-labelledby="how" className="space-y-8 border-t border-line pt-12 lg:pt-16">
          <h2 id="how" className={SECTION_TITLE}>
            {t.how.title}
          </h2>
          {/* Shield's step marks (components/deposit/intent-progress.tsx). */}
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {t.how.steps.map((step, i) => (
              <li key={step} className="flex gap-3">
                <span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-full border border-line text-sm text-gray">
                  {i + 1}
                </span>
                <p className="text-lg leading-8">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="status" className="space-y-8 border-t border-line pt-12 lg:pt-16">
          <h2 id="status" className={SECTION_TITLE}>
            {t.status.title}
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
            <div className="rounded-3xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="mb-5 text-2xl leading-8 font-semibold">{t.status.doneLabel}</h3>
              <ul className="space-y-3">
                {t.status.done.map((item) => (
                  <li key={item} className="flex gap-3 text-lg leading-8">
                    <span aria-hidden className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full bg-success-subtle text-xs text-success">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="mb-5 text-2xl leading-8 font-semibold">{t.status.nextLabel}</h3>
              <ul className="space-y-3">
                {t.status.next.map((item) => (
                  <li key={item} className="flex gap-3 text-lg leading-8 text-gray">
                    <span aria-hidden className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full border border-line text-xs">
                      ○
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="max-w-[880px] text-base leading-7 text-gray">{t.status.note}</p>
        </section>

        <section aria-labelledby="final" className="developer-banner">
          <div className="developer-banner-panel">
            <p className="text-base font-medium text-product-ramp lg:text-lg">{t.final.eyebrow}</p>
            <h2 id="final" className="max-w-[880px] text-[32px] leading-[40px] font-semibold tracking-[-0.035em] sm:text-[48px] sm:leading-[56px] lg:text-[56px] lg:leading-[64px]">
              {t.final.title}
            </h2>
            <p className="max-w-[780px] text-lg leading-8 text-gray lg:text-xl">{t.final.body}</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/dashboard" className={PRIMARY}>
                {t.final.primary}
              </Link>
              <Link href={`${docs}/quickstart`} className={SECONDARY}>
                {t.final.secondary}
              </Link>
            </div>
            <span className="font-mono text-sm text-gray">SEP-1 / SEP-10 / SEP-24 · Stellar Testnet</span>
          </div>
        </section>
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}
