"use client";

import { useEffect, useState } from "react";
import type { LandingCopy } from "@/content/landing/types";
import { explorerTxUrl, shorten } from "@/lib/format";
import { Isotipo } from "../brand/isotipo";
import { formatAmount } from "@/lib/format";

// A real deposit made from the demo on Stellar testnet.
const EXAMPLE = {
  amountIn: 25000,
  currency: "CRC",
  amountOut: 48.5196078,
  destination: "GD44TCPKUPFVDHQQX6B62GBCPX6JRAHZXA6DWPXZPFDTQ4MZDRJU3ZEY",
  hash: "5ecead5705afc23cf4b4878932ab11169047b17c82faa196242a7b69580eecde",
};

type Step = "pending" | "processing" | "sending" | "completed";
const STEPS: Step[] = ["pending", "processing", "sending", "completed"];
const STEP_MS = 900;

/** "Transferencia verificable": plays the deposit once on load, then rests on completed. */
export function TransferCard({ t, initial = "pending" }: { t: LandingCopy["transfer"]; initial?: Step }) {
  const [step, setStep] = useState<Step>(initial);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = setTimeout(() => setStep("completed"), 0);
      return () => clearTimeout(id);
    }
    const timers = STEPS.slice(1).map((s, i) => setTimeout(() => setStep(s), (i + 1) * STEP_MS));
    return () => timers.forEach(clearTimeout);
  }, []);

  const done = step === "completed";
  const fmt = (n: number, digits: number) => formatAmount(n, t.locale, digits);

  return (
    <figure className="payment-illustration">
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 font-display text-xl font-semibold">
          <Isotipo className="h-6 w-auto text-crimson" /> Lendara
        </span>
        <span aria-live="polite" className={`inline-flex items-center gap-1.5 rounded-pill px-2.5 py-1 text-xs leading-4 font-medium ${done ? "bg-success-subtle text-success" : "bg-surface-code text-ink"}`}>
          {!done && <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-product-ramp" />}
          {t.states[step]}
        </span>
      </div>

      <p className="pt-7 text-sm text-gray">{t.label}</p>
      <p className="mt-1 font-display text-[26px] leading-[34px] font-semibold tabular-nums">
        {fmt(EXAMPLE.amountOut, 7)} USDC
      </p>
      <p className="mt-1 text-base text-gray">
        {t.paid} <span className="text-ink tabular-nums">{fmt(EXAMPLE.amountIn, 2)} {EXAMPLE.currency}</span>
      </p>

      <ol aria-hidden className="mt-6 grid grid-cols-4 gap-1.5">
        {STEPS.map((s, i) => (
          <li key={s} className={`h-1 rounded-full transition-colors duration-500 ${i <= STEPS.indexOf(step) || done ? "bg-product-ramp" : "bg-line"}`} />
        ))}
      </ol>

      <dl className="mt-5 text-base">
        <Row label={t.network}>Stellar testnet</Row>
        <Row label={t.destination}>
          <span className="font-mono text-sm">{shorten(EXAMPLE.destination)}</span>
        </Row>
        <Row label={t.hash}>
          <a
            href={explorerTxUrl(EXAMPLE.hash)}
            target="_blank"
            rel="noreferrer"
            aria-disabled={!done}
            title={t.explorer}
            className={`hit-target inline-block font-mono text-sm underline decoration-line underline-offset-4 transition-opacity duration-500 hover:decoration-ink ${done ? "" : "pointer-events-none opacity-30"}`}
          >
            {shorten(EXAMPLE.hash, 6, 6)} ↗
          </a>
        </Row>
      </dl>
      <figcaption className="mt-5 flex items-center gap-2 text-sm text-product-ramp">{t.caption}</figcaption>
    </figure>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-line py-3.5 last:border-b-0">
      <dt className="text-gray">{label}</dt>
      <dd className="text-ink">{children}</dd>
    </div>
  );
}
