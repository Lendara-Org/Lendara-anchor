import Link from "next/link";
import type { LandingCopy } from "@/content/landing/types";
import type { DocLang } from "@/lib/docs";
import { TEST_CARDS, formatCardNumber } from "@/lib/card";
import type { StatusTone } from "@/lib/format";
import { API_URL, DEMO_URL } from "@/lib/site";
import type { SandboxScenario } from "@/lib/widget-api";
import { SiteFooter } from "../brand/site-footer";
import { SiteHeader } from "../brand/site-header";
import { StatusPill } from "../widget/ui";
import { TransferCard } from "./transfer-card";
import { WaitlistForm } from "./waitlist-form";

/*
 * Shield's recipes (white page, hero with a scene, bordered sections, the developer
 * banner), with Ramp's own order (docs/design-audit.md H-R2): what happens, how to
 * plug in, the test cards only Ramp has, what your app receives, status and the banner.
 * Only the accent is Ramp's own (vino instead of Shield's crimson).
 */

// The widget's test-card dots and the status each card ends in (card-step.tsx).
const CARD_DOT: Record<SandboxScenario, string> = {
  approved: "bg-success-accent",
  kyc_rejected: "bg-error-accent",
  payment_not_received: "bg-warning-accent",
  delayed: "bg-info-accent",
};
const CARD_TONE: Record<SandboxScenario, StatusTone> = {
  approved: "completed",
  kyc_rejected: "failed",
  payment_not_received: "expired",
  delayed: "processing",
};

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
              {/* The demo is the best proof: a real deposit on testnet. */}
              <a href={DEMO_URL} target="_blank" rel="noreferrer" className="inline-flex min-h-14 items-center px-3 text-lg font-semibold text-action-primary hover:text-action-primary-hover">
                {t.hero.tertiary} ↗
              </a>
            </div>
          </div>
          <div className="payment-hero-visual">
            <div aria-hidden className="payment-mesh" />
            <TransferCard t={t.transfer} />
          </div>
        </section>

        {/* First the flow, then how to plug in: each step says who does it. */}
        <section aria-labelledby="how" className="space-y-8 border-t border-line pt-12 lg:pt-16">
          <h2 id="how" className={SECTION_TITLE}>
            {t.how.title}
          </h2>
          {/* Shield's step marks (components/deposit/intent-progress.tsx). */}
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {t.how.steps.map((step, i) => (
              <li key={step.who} className="flex gap-3">
                <span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-full border border-line text-sm text-gray">
                  {i + 1}
                </span>
                <div className="space-y-1">
                  <p className="text-base font-semibold text-product-ramp">{step.who}</p>
                  <p className="text-lg leading-8">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Two ways to plug in: an app or a wallet. */}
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

        {/* Only Ramp has this: the test cards that force each ending (AGENTS.md §6). */}
        <section aria-labelledby="cards" className="space-y-8 border-t border-line pt-12 lg:pt-16">
          <div className="space-y-3">
            <h2 id="cards" className={SECTION_TITLE}>
              {t.cards.title}
            </h2>
            <p className="max-w-[880px] text-lg leading-8 text-gray">{t.cards.lead}</p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:gap-6 xl:grid-cols-4">
            {TEST_CARDS.map(({ number, scenario }) => (
              <li key={number} className="flex flex-col gap-4 rounded-3xl border border-line bg-surface p-6">
                <div className="flex items-center justify-between gap-3">
                  <span aria-hidden className={`size-2.5 shrink-0 rounded-full ${CARD_DOT[scenario]}`} />
                  <StatusPill tone={CARD_TONE[scenario]}>{t.cards.pills[scenario]}</StatusPill>
                </div>
                <p className="font-mono text-lg tracking-wide whitespace-nowrap">{formatCardNumber(number)}</p>
                <p className="text-base leading-7 text-gray">{t.cards.outcomes[scenario]}</p>
              </li>
            ))}
          </ul>
          <Link href={`${docs}/test-cards`} className="inline-flex min-h-11 items-center text-lg font-semibold text-action-primary hover:text-action-primary-hover">
            {t.cards.more} →
          </Link>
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
              {/* Same tones as the widget and the dashboard: yellow is only "expired". */}
              <StatusPill tone="processing">{t.transfer.states.pending}</StatusPill>
              <StatusPill tone="processing">{t.transfer.states.processing}</StatusPill>
              <StatusPill tone="completed">{t.transfer.states.completed}</StatusPill>
              <StatusPill tone="expired">{t.transfer.states.expired}</StatusPill>
              <StatusPill tone="failed">{t.transfer.states.error}</StatusPill>
            </div>
          </div>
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

        {/* The header's "Waitlist" link lands here (/<lang>#waitlist). */}
        <section aria-labelledby="waitlist" className="scroll-mt-8 border-t border-line pt-12 lg:pt-16">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
            <div className="space-y-3">
              <p className="text-base font-medium text-product-ramp lg:text-lg">{t.waitlist.eyebrow}</p>
              <h2 id="waitlist" className={SECTION_TITLE}>
                {t.waitlist.title}
              </h2>
              <p className="text-lg leading-8 text-gray">{t.waitlist.lead}</p>
            </div>
            <div className="rounded-3xl border border-line bg-surface p-6 lg:p-8">
              <WaitlistForm lang={lang} t={t.waitlist} />
            </div>
          </div>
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
