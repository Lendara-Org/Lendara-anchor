"use client";

import { type ReactNode, useEffect, useId, useState } from "react";

/**
 * The header's hamburger menu below lg. The panel content is rendered by the
 * (server) header and passed as children; this only opens and closes it.
 * Closes on Escape and when a link inside is followed.
 */
export function MobileMenu({ openLabel, closeLabel, children }: { openLabel: string; closeLabel: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen((o) => !o)}
        className="flex size-12 items-center justify-center rounded-control border border-line text-ink transition-colors hover:bg-paper focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:outline-none"
      >
        <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="size-6">
          {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      {open && (
        // Anchored to the header's <nav> (position: relative), full width under it.
        <div
          id={id}
          onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}
          className="absolute inset-x-0 top-full z-30 max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-line bg-surface px-5 pt-2 pb-6 shadow-[0_24px_64px_rgb(32_52_77/0.1)] sm:px-8"
        >
          {children}
        </div>
      )}
    </div>
  );
}
