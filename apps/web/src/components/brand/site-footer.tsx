import Link from "next/link";
import { DEMO_URL, REPO_URL, SHIELD_URL } from "@/lib/site";
import type { SiteLang } from "./root-document";

const COPY = {
  es: {
    status: "Lendara Ramp · Sandbox en Stellar testnet. No se mueve dinero real.",
    products: "Productos",
    resources: "Recursos",
    soon: "próximamente",
    docs: "Docs",
    dashboard: "Dashboard",
    demo: "Demo",
    source: "Código fuente",
  },
  en: {
    status: "Lendara Ramp · Sandbox on Stellar testnet. No real money moves.",
    products: "Products",
    resources: "Resources",
    soon: "coming soon",
    docs: "Docs",
    dashboard: "Dashboard",
    demo: "Demo",
    source: "Source code",
  },
} satisfies Record<SiteLang, Record<string, string>>;

// 44 px tall targets (docs/design-audit.md H-A2), padding rather than bigger text.
const LINK = "inline-flex min-h-11 items-center text-gray hover:text-ink";

/**
 * One footer for the landing, the docs and the dashboard: the sandbox notice first,
 * then the way out to the other Lendara products and the Ramp resources.
 */
export function SiteFooter({ lang }: { lang: SiteLang }) {
  const t = COPY[lang];
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-10 text-sm sm:px-8 lg:flex-row lg:justify-between lg:px-12">
        <p className="max-w-[420px] leading-6 text-gray">{t.status}</p>
        <div className="grid grid-cols-2 gap-8 sm:gap-16">
          <nav aria-label={t.products}>
            <h2 className="mb-1 font-semibold text-ink">{t.products}</h2>
            <ul>
              <li>
                <span className="inline-flex min-h-11 items-center text-ink">Lendara Ramp</span>
              </li>
              <li>
                <a href={`${SHIELD_URL}/${lang}`} className={LINK}>
                  Lendara Shield
                </a>
              </li>
              <li>
                <span className="inline-flex min-h-11 items-center text-gray">
                  Lendara Tokenización · {t.soon}
                </span>
              </li>
            </ul>
          </nav>
          <nav aria-label={t.resources}>
            <h2 className="mb-1 font-semibold text-ink">{t.resources}</h2>
            <ul>
              <li>
                <Link href={`/docs/${lang}`} className={LINK}>
                  {t.docs}
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className={LINK}>
                  {t.dashboard}
                </Link>
              </li>
              <li>
                <a href={DEMO_URL} target="_blank" rel="noreferrer" className={LINK}>
                  {t.demo}
                </a>
              </li>
              <li>
                <a href={REPO_URL} target="_blank" rel="noreferrer" className={LINK}>
                  {t.source}
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
