import Link from "next/link";
import { DOC_SLUGS, docHref, type DocChrome, type DocLang, type DocPage, type DocSlug } from "@/lib/docs";
import { SiteFooter } from "../brand/site-footer";
import { SiteHeader } from "../brand/site-header";

type Props = {
  lang: DocLang;
  slug: DocSlug;
  page: DocPage;
  chrome: DocChrome;
  titles: Record<DocSlug, string>;
};

export function DocsLayout({ lang, slug, page, chrome, titles }: Props) {
  const index = DOC_SLUGS.indexOf(slug);
  const prev = index > 0 ? DOC_SLUGS[index - 1] : undefined;
  const next = index < DOC_SLUGS.length - 1 ? DOC_SLUGS[index + 1] : undefined;

  const nav = (
    <ul className="flex flex-col gap-0.5 text-sm">
      {DOC_SLUGS.map((s) => (
        <li key={s}>
          <Link
            href={docHref(lang, s)}
            aria-current={s === slug ? "page" : undefined}
            className={`block rounded-md px-3 py-1.5 transition ${
              s === slug ? "bg-paper font-semibold text-ink" : "text-gray hover:text-ink"
            }`}
          >
            {titles[s]}
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="min-h-dvh bg-surface">
      <SiteHeader lang={lang} current="docs" hrefFor={(l) => docHref(l, slug)} />

      {/* Same width and margins as the header, so the content lines up with the logo. */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-[minmax(0,1fr)] gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:px-12 lg:py-12">
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <details className="rounded-lg border border-line lg:hidden">
            <summary className="cursor-pointer px-4 py-3 text-sm font-medium">{chrome.menu}</summary>
            <div className="border-t border-line p-2">{nav}</div>
          </details>
          <nav aria-label={chrome.docs} className="hidden lg:block">
            {nav}
          </nav>
        </aside>

        <article className="min-w-0 max-w-3xl">
          <h1 className="text-3xl font-semibold tracking-tight text-ink">{page.title}</h1>
          <p className="mt-2 text-lg text-gray">{page.description}</p>
          <div className="mt-8">{page.body()}</div>

          <nav className="mt-16 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
            {prev !== undefined ? (
              <Link href={docHref(lang, prev)} className="rounded-lg border border-line p-4 transition hover:border-ink">
                <span className="text-xs text-gray">{chrome.previous}</span>
                <span className="mt-1 block font-medium text-ink">{titles[prev]}</span>
              </Link>
            ) : (
              <span />
            )}
            {next !== undefined && (
              <Link href={docHref(lang, next)} className="rounded-lg border border-line p-4 text-right transition hover:border-ink">
                <span className="text-xs text-gray">{chrome.next}</span>
                <span className="mt-1 block font-medium text-ink">{titles[next]}</span>
              </Link>
            )}
          </nav>
        </article>
      </div>

      <SiteFooter lang={lang} />
    </div>
  );
}
