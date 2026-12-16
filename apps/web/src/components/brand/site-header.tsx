import Link from "next/link";
import { DEMO_URL } from "@/lib/site";
import { MobileMenu } from "./mobile-menu";
import { LanguageSwitch, NetworkBadge, ProductMark, ProductsMenu } from "./product-bar";

type Lang = "es" | "en";
type Section = "docs" | "dashboard" | "waitlist";

const COPY = {
  es: {
    docs: "Docs",
    demo: "Demo",
    waitlist: "Waitlist",
    start: "Probar el sandbox",
    main: "Principal",
    open: "Abrir menú",
    close: "Cerrar menú",
  },
  en: {
    docs: "Docs",
    demo: "Demo",
    waitlist: "Waitlist",
    start: "Try the sandbox",
    main: "Main",
    open: "Open menu",
    close: "Close menu",
  },
} satisfies Record<Lang, Record<string, string>>;

const CTA =
  "min-h-12 items-center justify-center rounded-control bg-action-primary px-5 py-3 text-lg font-semibold whitespace-nowrap text-text-inverse transition-colors hover:bg-action-primary-hover active:bg-action-primary-pressed";

/**
 * The site header, Lendara Shield's recipe (lendara-shield components/site-header.tsx).
 * The current section is underlined in Ramp's accent where Shield uses crimson.
 * `hrefFor` builds the same page in the other language; without it there is no switch.
 * From lg the links sit in the bar; below lg (phones, tablets) they move into a hamburger menu.
 */
export function SiteHeader({
  lang,
  current,
  hrefFor,
}: {
  lang: Lang;
  current?: Section;
  hrefFor?: (l: Lang) => string;
}) {
  const t = COPY[lang];
  const links = [
    { key: "docs", href: `/docs/${lang}`, label: t.docs, external: false },
    { key: "demo", href: DEMO_URL, label: t.demo, external: true },
    // The dashboard has no link here: the "Try the sandbox" button opens it.
    { key: "waitlist", href: `/${lang}/waitlist`, label: t.waitlist, external: false },
  ] as const;
  const renderLink = (l: (typeof links)[number], className: string) =>
    l.external ? (
      <a href={l.href} target="_blank" rel="noreferrer" className={className}>
        {l.label}
      </a>
    ) : (
      <Link href={l.href} aria-current={current === l.key ? "page" : undefined} className={className}>
        {l.label}
      </Link>
    );

  const desktopLink =
    "inline-flex min-h-12 items-center border-b-2 border-transparent text-gray hover:text-ink aria-[current=page]:border-product-ramp aria-[current=page]:text-ink";
  const mobileLink =
    "flex min-h-14 items-center border-l-2 border-transparent pl-3 text-xl font-medium text-ink aria-[current=page]:border-product-ramp aria-[current=page]:text-product-ramp";

  return (
    <header className="border-b border-line bg-surface">
      <nav
        aria-label={t.main}
        className="relative mx-auto grid max-w-[1440px] grid-cols-[1fr_auto] items-center gap-x-6 gap-y-4 px-5 py-4 sm:px-8 lg:px-12 lg:py-5 xl:min-h-28 xl:grid-cols-[minmax(max-content,1fr)_auto_minmax(max-content,1fr)] xl:py-6"
      >
        <ProductMark href={`/${lang}`} />

        {/* lg and up: links in the bar. */}
        <ul className="col-span-2 row-start-2 hidden flex-wrap items-center justify-center gap-x-7 gap-y-1 text-lg lg:flex xl:col-span-1 xl:col-start-2 xl:row-start-1">
          {links.map((l) => (
            <li key={l.key}>{renderLink(l, desktopLink)}</li>
          ))}
        </ul>
        <div className="col-start-2 row-start-1 hidden flex-wrap items-center justify-end gap-3 lg:flex xl:col-start-3">
          <ProductsMenu lang={lang} />
          <NetworkBadge />
          {hrefFor && <LanguageSwitch lang={lang} hrefFor={hrefFor} />}
          {current !== "dashboard" && (
            <Link href="/dashboard" className={`inline-flex ${CTA}`}>
              {t.start}
            </Link>
          )}
        </div>

        {/* Below lg: everything in the hamburger menu, "All products" included (never hidden). */}
        <div className="col-start-2 row-start-1 justify-self-end lg:hidden">
          <MobileMenu openLabel={t.open} closeLabel={t.close}>
            <ul className="divide-y divide-line">
              {links.map((l) => (
                <li key={l.key}>{renderLink(l, mobileLink)}</li>
              ))}
            </ul>
            <div className="mt-4 border-t border-line pt-4">
              <ProductsMenu lang={lang} inline />
            </div>
            <div className="mt-5 flex items-center justify-between gap-3">
              <span className="font-mono text-sm text-gray">Testnet</span>
              {hrefFor && <LanguageSwitch lang={lang} hrefFor={hrefFor} />}
            </div>
            {current !== "dashboard" && (
              <Link href="/dashboard" className={`mt-5 flex w-full min-h-14 ${CTA}`}>
                {t.start}
              </Link>
            )}
          </MobileMenu>
        </div>
      </nav>
    </header>
  );
}
