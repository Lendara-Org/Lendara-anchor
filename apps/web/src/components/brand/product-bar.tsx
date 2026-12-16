import Link from "next/link";
import { LENDARA_HOME_URL, SHIELD_URL } from "@/lib/site";
import { Isotipo } from "./isotipo";

/*
 * Lendara's product header, as Lendara Shield draws it (Penpot "Shield · Escritorio"
 * → "Componentes · Lendara"): "Lendara | <product>" with the product name in its
 * accent, the network in mono gray, and the "All products" menu.
 * Per product only the accent changes: Shield crimson, Ramp vino.
 */

type Lang = "es" | "en";

const COPY = {
  es: {
    all: "Todos los productos",
    ramp: "Moneda local a USDC, dentro de tu app.",
    shield: "Pagos privados, con auditoría cuando hace falta.",
    token: "Abre tu negocio a inversores.",
    here: "Estás aquí",
    open: "Abrir",
    soon: "Próximamente",
    home: "Ir al inicio de Lendara",
    language: "Idioma",
  },
  en: {
    all: "All products",
    ramp: "Local currency to USDC, inside your app.",
    shield: "Private payments, with audit when needed.",
    token: "Open your business to investors.",
    here: "You are here",
    open: "Open",
    soon: "Coming soon",
    home: "Go to the Lendara home",
    language: "Language",
  },
} satisfies Record<Lang, Record<string, string>>;

function Icon({ d }: { d: string }) {
  return (
    <svg aria-hidden viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-[18px]">
      <path d={d} />
    </svg>
  );
}
const RAMP_ICON = "M3 6h10.5l-2.625-2.625M15 12H4.5l2.625 2.625";
const SHIELD_ICON = "M5 8V5.75a4 4 0 0 1 8 0V8M4.5 8h9a1 1 0 0 1 1 1v5.5a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z";
const TOKEN_ICON = "M2 6.5 9 3l7 3.5L9 10 2 6.5ZM2 11l7 3.5 7-3.5";

/**
 * "Lendara | Ramp". `href={null}` renders it without a link (inside the widget);
 * `network` adds the network badge (inside the widget, which has no site header).
 */
export function ProductMark({ href = "/", network = false }: { href?: string | null; network?: boolean }) {
  const mark = (
    <>
      <Isotipo className="h-8 w-auto text-crimson sm:h-10" />
      <span className="font-display text-xl font-semibold tracking-normal sm:text-2xl">Lendara</span>
      <span aria-hidden className="h-5 w-px bg-line" />
      <span className="text-base font-semibold text-product-ramp sm:text-lg">Ramp</span>
    </>
  );
  return (
    <div className="flex min-w-0 items-center gap-4">
      {href === null ? (
        <span className="flex items-center gap-3">{mark}</span>
      ) : (
        <Link href={href} className="flex items-center gap-3">
          {mark}
        </Link>
      )}
      {network && <NetworkBadge />}
    </div>
  );
}

/**
 * The network every Lendara product runs on, in mono gray. "Testnet" in all products
 * (docs/design-audit.md P-2): "sandbox" describes Ramp's simulated rails in the copy.
 */
export function NetworkBadge() {
  return <span className="hidden font-mono text-sm text-gray sm:inline">Testnet</span>;
}

/**
 * "All products" menu. A <details> element so it works without client JS.
 * `inline` opens the list in the flow (inside the mobile menu) instead of floating.
 */
export function ProductsMenu({ lang, inline = false }: { lang: Lang; inline?: boolean }) {
  const t = COPY[lang];
  const row = "flex items-center gap-3 rounded-xl p-2.5";
  const tile = "flex size-9 shrink-0 items-center justify-center rounded-control bg-paper text-action-primary";
  return (
    // Below lg the panel spans the header (the nearest positioned ancestor) so it
    // never runs off a 390 px screen.
    <details className="group lg:relative">
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 rounded-pill bg-paper px-3 text-[13px] font-medium text-ink transition-colors hover:bg-surface-code [&::-webkit-details-marker]:hidden">
        {t.all}
        <svg aria-hidden viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-3.5 text-action-primary transition-transform group-open:rotate-180">
          <path d="M4 5.5 7 8.5l3-3" />
        </svg>
      </summary>
      <div
        className={
          inline
            ? "mt-2 flex flex-col gap-1 rounded-2xl border border-line bg-surface p-2"
            : "absolute inset-x-5 z-20 mt-2 flex flex-col gap-1 rounded-2xl border border-line bg-surface p-2 shadow-[0_24px_64px_rgb(32_52_77/0.1)] sm:inset-x-8 lg:right-0 lg:left-auto lg:w-[380px]"
        }
      >
        <div className={`${row} bg-paper`}>
          <span className={`${tile} bg-surface`}>
            <Icon d={RAMP_ICON} />
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="text-sm font-semibold">Lendara Ramp</span>
            <span className="text-xs text-gray">{t.ramp}</span>
          </span>
          <span className="text-xs font-medium text-gray">{t.here}</span>
        </div>
        <a href={`${SHIELD_URL}/${lang}`} className={`${row} transition-colors hover:bg-paper`}>
          <span className={tile}>
            <Icon d={SHIELD_ICON} />
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="text-sm font-semibold">Lendara Shield</span>
            <span className="text-xs text-gray">{t.shield}</span>
          </span>
          <span className="text-[13px] font-semibold text-action-primary">{t.open} →</span>
        </a>
        <div className={row}>
          <span className={tile}>
            <Icon d={TOKEN_ICON} />
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="text-sm font-semibold">Lendara Tokenización</span>
            <span className="text-xs text-gray">{t.token}</span>
          </span>
          <span className="text-xs font-medium text-gray">{t.soon}</span>
        </div>
        {LENDARA_HOME_URL && (
          <a href={LENDARA_HOME_URL} className="mt-1 flex items-center justify-between border-t border-line px-2.5 pt-3 pb-1 text-[13px] font-semibold text-ink hover:text-action-primary">
            {t.home}
            <span aria-hidden>→</span>
          </a>
        )}
      </div>
    </details>
  );
}

/** EN | ES switch, Shield's recipe (components/site-header.tsx). */
export function LanguageSwitch({ lang, hrefFor }: { lang: Lang; hrefFor: (l: Lang) => string }) {
  return (
    <div role="group" aria-label={COPY[lang].language} className="flex rounded-md border border-line p-0.5 text-sm">
      {(["en", "es"] as const).map((l) => (
        <Link
          key={l}
          href={hrefFor(l)}
          hrefLang={l}
          aria-current={l === lang ? "true" : undefined}
          className={`hit-target rounded px-2 py-1.5 font-mono uppercase ${l === lang ? "bg-ink text-paper" : "text-gray hover:text-ink"}`}
        >
          {l}
        </Link>
      ))}
    </div>
  );
}
