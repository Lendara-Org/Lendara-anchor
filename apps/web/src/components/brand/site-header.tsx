import Link from "next/link";
import { DEMO_URL } from "@/lib/site";
import { LanguageSwitch, NetworkBadge, ProductMark, ProductsMenu } from "./product-bar";

type Lang = "es" | "en";
type Section = "docs" | "dashboard" | "waitlist";

const COPY = {
  es: { docs: "Docs", demo: "Demo", waitlist: "Waitlist", start: "Probar el sandbox", main: "Principal" },
  en: { docs: "Docs", demo: "Demo", waitlist: "Waitlist", start: "Try the sandbox", main: "Main" },
} satisfies Record<Lang, Record<string, string>>;

/**
 * The site header, Lendara Shield's recipe (lendara-shield components/site-header.tsx).
 * The current section is underlined in Ramp's accent where Shield uses crimson.
 * `hrefFor` builds the same page in the other language; without it there is no switch.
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
  const link =
    "inline-flex min-h-12 items-center border-b-2 border-transparent text-gray hover:text-ink aria-[current=page]:border-product-ramp aria-[current=page]:text-ink";
  return (
    <header className="border-b border-line bg-surface">
      <nav
        aria-label={t.main}
        className="relative mx-auto grid max-w-[1440px] grid-cols-[1fr_auto] items-center gap-x-6 gap-y-4 px-5 py-5 sm:px-8 lg:px-12 xl:min-h-28 xl:grid-cols-[minmax(max-content,1fr)_auto_minmax(max-content,1fr)] xl:py-6"
      >
        <ProductMark href={`/${lang}`} />
        <ul className="col-span-2 row-start-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-lg xl:col-span-1 xl:col-start-2 xl:row-start-1 xl:gap-x-7">
          <li>
            <Link href={`/docs/${lang}`} aria-current={current === "docs" ? "page" : undefined} className={link}>
              {t.docs}
            </Link>
          </li>
          <li>
            <a href={DEMO_URL} target="_blank" rel="noreferrer" className={link}>
              {t.demo}
            </a>
          </li>
          {/* The dashboard has no link here: the "Try the sandbox" button opens it. */}
          <li>
            <Link href={`/${lang}/waitlist`} aria-current={current === "waitlist" ? "page" : undefined} className={link}>
              {t.waitlist}
            </Link>
          </li>
          {/* Below lg the menu joins the links row: the only way to the other products. */}
          <li className="lg:hidden">
            <ProductsMenu lang={lang} />
          </li>
        </ul>
        <div className="col-start-2 row-start-1 flex flex-wrap items-center justify-end gap-3 xl:col-start-3">
          <div className="hidden lg:block">
            <ProductsMenu lang={lang} />
          </div>
          <NetworkBadge />
          {hrefFor && <LanguageSwitch lang={lang} hrefFor={hrefFor} />}
          {current !== "dashboard" && (
            <Link
              href="/dashboard"
              className="hidden min-h-12 items-center justify-center rounded-control bg-action-primary px-5 py-3 text-lg font-semibold whitespace-nowrap text-text-inverse transition-colors hover:bg-action-primary-hover active:bg-action-primary-pressed sm:inline-flex"
            >
              {t.start}
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
