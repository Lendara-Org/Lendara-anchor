import type { ReactNode } from "react";
import { SiteFooter } from "../brand/site-footer";
import { SiteHeader } from "../brand/site-header";

export function Shell({ children, actions }: { children: ReactNode; actions?: ReactNode }) {
  return (
    <div className="min-h-dvh bg-surface">
      <SiteHeader lang="en" current="dashboard" />
      {actions && <div className="mx-auto flex max-w-6xl justify-end px-4 pt-6">{actions}</div>}
      <main className="mx-auto max-w-6xl px-4 py-8 sm:py-10">{children}</main>
      <SiteFooter lang="en" />
    </div>
  );
}

export function Card({ title, children, className = "" }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl border border-line bg-surface p-5 sm:p-8 ${className}`}>
      {title && <h2 className="mb-6 text-2xl leading-8 font-semibold">{title}</h2>}
      {children}
    </section>
  );
}

export function CopyButton({ value, label = "Copy" }: { value: string; label?: string }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        const button = e.currentTarget;
        void navigator.clipboard.writeText(value).then(() => {
          button.textContent = "Copied";
          setTimeout(() => (button.textContent = label), 1500);
        });
      }}
      className="hit-target h-8 shrink-0 rounded-md border border-line px-3 text-xs text-ink transition hover:border-ink"
    >
      {label}
    </button>
  );
}
