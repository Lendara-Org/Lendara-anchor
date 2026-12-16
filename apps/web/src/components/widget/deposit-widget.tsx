"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { scenarioFor } from "@/lib/card";
import { isTerminal } from "@/lib/format";
import { getMessages } from "@/lib/i18n";
import { ApiError, widgetApi, type TransactionStatus, type WidgetTransaction } from "@/lib/widget-api";
import { clearSession, startSession } from "@/lib/widget-session";
import { ProductMark } from "../brand/product-bar";
import { AmountStep } from "./amount-step";
import { CardStep } from "./card-step";
import { DetailsStep } from "./details-step";
import { initialDraft, type Draft } from "./draft";
import { ReviewStep } from "./review-step";
import { StatusStep } from "./status-step";
import { Button, Notice } from "./ui";

const POLL_MS = 2000;
const STATUS_STEP = 4;

type Failure = { title: string; message: string; retry: boolean };

type State =
  | { phase: "loading" }
  | ({ phase: "error" } & Failure)
  | { phase: "ready"; accessToken: string; tx: WidgetTransaction };

type Props = {
  transactionId: string;
  token: string | null;
  lang: string | undefined;
  fiatCurrency?: string | undefined;
  fiatAmount?: string | undefined;
};

export function DepositWidget({ transactionId, token, lang, fiatCurrency, fiatAmount }: Props) {
  const { lang: code, t } = getMessages(lang);
  const [state, setState] = useState<State>({ phase: "loading" });
  const [attempt, setAttempt] = useState(0);
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<Draft>(() => initialDraft(fiatCurrency, fiatAmount));
  const embed = useEmbed();

  // app/widget/layout.tsx can't read ?lang=, so the page's language is set here.
  useEffect(() => {
    document.documentElement.lang = code;
  }, [code]);

  const fail = useCallback(
    (
      err: unknown,
      unauthorized: Failure = { title: t.errors.sessionExpiredTitle, message: t.errors.sessionExpired, retry: false },
    ) => {
      if (err instanceof ApiError && err.status === 401) {
        clearSession(transactionId);
        setState({ phase: "error", ...unauthorized });
      } else {
        setState({ phase: "error", title: t.errors.genericTitle, message: t.errors.generic, retry: true });
      }
    },
    [transactionId, t],
  );

  useEffect(() => {
    let cancelled = false;
    startSession(transactionId, token)
      .then(async (accessToken) => {
        // The one-time token is spent: keep it out of the address bar and history.
        const url = new URL(window.location.href);
        if (url.searchParams.has("token")) {
          url.searchParams.delete("token");
          window.history.replaceState(window.history.state, "", url);
        }
        const tx = await widgetApi.getTransaction(accessToken);
        if (cancelled) return;
        // The amount was confirmed in an earlier visit: it can't change anymore.
        if (tx.transaction.status === "pending_user_transfer_start" && tx.quote) {
          const quote = tx.quote;
          setDraft((d) => ({ ...d, quote, currency: quote.fiat_currency }));
          setStep((s) => Math.max(s, 1));
        }
        setState({ phase: "ready", accessToken, tx });
      })
      .catch((err: unknown) => {
        if (!cancelled) fail(err, { title: t.errors.invalidLinkTitle, message: t.errors.invalidLink, retry: false });
      });
    return () => {
      cancelled = true;
    };
  }, [transactionId, token, attempt, fail, t]);

  const ready = state.phase === "ready" ? state : null;
  const accessToken = ready?.accessToken;
  const status = ready?.tx.transaction.status;

  // Poll while the anchor is working on the deposit. Transient errors are retried.
  useEffect(() => {
    if (!accessToken || !status || !isProcessing(status)) return;
    const timer = setInterval(() => {
      widgetApi
        .getTransaction(accessToken)
        .then((tx) => setState((s) => (s.phase === "ready" ? { ...s, tx } : s)))
        .catch((err: unknown) => {
          if (err instanceof ApiError && err.status === 401) fail(err);
        });
    }, POLL_MS);
    return () => clearInterval(timer);
  }, [accessToken, status, fail]);

  usePostTransaction(ready?.tx);

  const update = useCallback((tx: WidgetTransaction) => setState((s) => (s.phase === "ready" ? { ...s, tx } : s)), []);
  const change = useCallback((patch: Partial<Draft>) => setDraft((d) => ({ ...d, ...patch })), []);

  /** Confirms the amount (once) and simulates the card payment. */
  async function pay() {
    const scenario = scenarioFor(draft.cardNumber);
    if (!ready || !draft.quote || !scenario) return;
    try {
      let tx = ready.tx;
      if (tx.transaction.status === "incomplete") {
        tx = await widgetApi.confirm(ready.accessToken, draft.quote.fiat_currency, draft.quote.amount_in);
        update(tx);
      }
      update(await widgetApi.simulatePayment(ready.accessToken, scenario));
    } catch (err) {
      fail(err);
    }
  }

  const inCheckout = status === "incomplete" || status === "pending_user_transfer_start";
  const current = ready && !inCheckout ? STATUS_STEP : step;
  const amountLocked = status === "pending_user_transfer_start";
  const next = () => setStep((s) => s + 1);
  const back = () => setStep((s) => s - 1);
  const stepProps = { t, draft, onChange: change, onNext: next };

  const shown = ready ? current : 0;
  return (
    <div lang={code} className="flex min-h-dvh flex-col bg-surface">
      <header className="border-b border-line">
        <div className="mx-auto flex w-full max-w-[560px] items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <ProductMark href={null} network />
          {embed && <CloseButton label={t.close} embed={embed} />}
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-[560px] flex-1 flex-col gap-6 px-5 py-6 sm:px-8 sm:py-8">
        <div className="space-y-4">
          {/* While loading or on an error there is no step to show. */}
          {ready && <Progress current={shown} total={t.steps.length} finished={isTerminal(ready.tx.transaction.status)} />}
          <div className="space-y-1">
            <h1 className="font-display text-[32px] leading-10 font-semibold">{t.title}</h1>
            {ready && (
              <p className="text-lg text-gray">
                {t.stepOf(shown + 1, t.steps.length)} · {t.steps[shown]}
              </p>
            )}
          </div>
        </div>

        <div key={ready ? current : state.phase} className="flex flex-1 animate-step-in flex-col">
          {state.phase === "loading" && (
            <p role="status" className="flex items-center gap-3 text-base text-gray">
              <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-action-primary border-r-transparent" />
              {t.loading}
            </p>
          )}

          {state.phase === "error" && (
            <div className="flex flex-1 flex-col gap-6">
              <Notice tone="error">
                <p className="font-semibold">{state.title}</p>
                <p>{state.message}</p>
              </Notice>
              {state.retry && (
                <Button
                  type="button"
                  className="mt-auto w-full"
                  onClick={() => {
                    setState({ phase: "loading" });
                    setAttempt((n) => n + 1);
                  }}
                >
                  {t.errors.retry}
                </Button>
              )}
            </div>
          )}

          {ready && current === 0 && (
            <AmountStep {...stepProps} accessToken={ready.accessToken} onError={fail} />
          )}
          {ready && current === 1 && <DetailsStep {...stepProps} onBack={amountLocked ? undefined : back} />}
          {ready && current === 2 && <CardStep {...stepProps} onBack={back} />}
          {ready && current === 3 && (
            <ReviewStep t={t} draft={draft} destination={ready.tx.transaction.to} onPay={pay} onBack={back} />
          )}
          {ready && current === STATUS_STEP && <StatusStep tx={ready.tx} t={t} scenario={scenarioFor(draft.cardNumber)} />}
        </div>
      </main>

      <footer className="border-t border-line">
        <p className="mx-auto w-full max-w-[560px] px-5 py-5 text-sm text-gray sm:px-8">
          {t.poweredBy}. {t.sandbox}
        </p>
      </footer>
    </div>
  );
}

function CloseButton({ label, embed }: { label: string; embed: Embed }) {
  return (
    <button
      type="button"
      onClick={() => close(embed)}
      aria-label={label}
      className="flex size-11 items-center justify-center rounded-control text-xl text-gray transition-colors hover:bg-paper hover:text-ink"
    >
      <span aria-hidden>✕</span>
    </button>
  );
}

const isProcessing = (status: TransactionStatus) =>
  status !== "incomplete" && status !== "pending_user_transfer_start" && !isTerminal(status);

/** One bar per step, in Ramp's accent (Shield draws its bars in crimson). */
function Progress({ current, total, finished }: { current: number; total: number; finished: boolean }) {
  return (
    <ol aria-hidden className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}>
      {Array.from({ length: total }, (_, i) => (
        <li
          key={i}
          className={`h-1 rounded-full transition-colors ${i <= current || finished ? "bg-product-ramp" : "bg-line"}`}
        />
      ))}
    </ol>
  );
}

type Embed = "popup" | "iframe";

/** How the widget was opened: by a wallet's popup, inside an iframe, or neither. */
function useEmbed(): Embed | null {
  return useSyncExternalStore(
    () => () => {},
    () => (window.opener ? "popup" : window.parent !== window ? "iframe" : null),
    () => null,
  );
}

function close(embed: Embed) {
  if (embed === "popup") window.close();
  else window.parent.postMessage({ type: "lendara:close" }, "*");
}

/**
 * SEP-24: tells the wallet that opened the widget (popup or iframe) about
 * each status change by posting `{ transaction }`.
 */
function usePostTransaction(tx: WidgetTransaction | undefined) {
  const last = useRef<string | null>(null);
  const transaction = tx?.transaction;
  useEffect(() => {
    if (!transaction) return;
    const key = `${transaction.status}:${transaction.stellar_transaction_id ?? ""}`;
    if (last.current === key) return;
    last.current = key;
    const target: Window | null = window.opener ?? (window.parent !== window ? window.parent : null);
    target?.postMessage({ transaction }, "*");
  }, [transaction]);
}
