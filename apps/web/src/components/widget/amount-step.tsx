"use client";

import { useEffect, useState } from "react";
import { formatAmount } from "@/lib/format";
import { ApiError, FIAT_CURRENCIES, widgetApi, type Quote } from "@/lib/widget-api";
import { COUNTRY_BY_CURRENCY, type StepProps } from "./draft";
import { Button, DetailRow, errorProps, Field, inputClass, StepActions } from "./ui";

const AMOUNT = /^\d+(\.\d{1,2})?$/;

type Props = StepProps & { accessToken: string; onError: (err: unknown) => void };

export function AmountStep({ accessToken, t, draft, onChange, onNext, onError }: Props) {
  const { currency } = draft;
  // Each quote is kept with the request it answers, so a stale one is never shown.
  const [result, setResult] = useState<{ key: string; quote?: Quote; error?: string } | null>(null);

  // Accept "1.000,50"-style decimal commas: keep the last separator as the point.
  const amount = draft.amount.trim().replace(/[.,](?=.*[.,])/g, "").replace(",", ".");
  const valid = AMOUNT.test(amount) && Number(amount) > 0;
  const key = `${currency}:${amount}`;

  useEffect(() => {
    if (!valid) return;
    const controller = new AbortController();
    const timer = setTimeout(() => {
      widgetApi
        .getQuote(accessToken, currency, amount, controller.signal)
        .then((quote) => setResult({ key, quote }))
        .catch((err: unknown) => {
          if (controller.signal.aborted) return;
          if (err instanceof ApiError && err.status === 400) setResult({ key, error: err.message });
          else onError(err);
        });
    }, 300);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [accessToken, currency, amount, key, valid, onError]);

  const current = valid && result?.key === key ? (result.quote ?? null) : null;
  const quoteError = valid && result?.key === key ? result.error : undefined;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!current) return;
    onChange({ quote: current });
    onNext();
  }

  return (
    <form onSubmit={submit} className="flex flex-1 flex-col gap-6">
      {/* Shield's segmented control (deposit-flow.tsx). */}
      <div role="radiogroup" aria-label={t.amount.currency} className="inline-flex w-fit rounded-xl border border-line bg-surface p-1 text-base">
        {FIAT_CURRENCIES.map((c) => (
          <button
            key={c}
            type="button"
            role="radio"
            aria-checked={currency === c}
            onClick={() => onChange({ currency: c, country: COUNTRY_BY_CURRENCY[c] })}
            className="min-h-12 rounded-lg px-4 py-3 text-gray aria-checked:bg-ink aria-checked:text-paper"
          >
            {c}
          </button>
        ))}
      </div>

      <Field
        id="amount"
        label={t.amount.amount}
        error={draft.amount !== "" && !valid ? t.amount.invalid : quoteError}
      >
        <div className="relative">
          <input
            id="amount"
            inputMode="decimal"
            autoComplete="off"
            autoFocus
            placeholder="25000"
            value={draft.amount}
            onChange={(e) => onChange({ amount: e.target.value })}
            className={`${inputClass} pr-16 tabular-nums`}
            {...errorProps("amount", draft.amount !== "" && !valid ? t.amount.invalid : quoteError)}
          />
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-lg text-gray">{currency}</span>
        </div>
      </Field>

      <dl aria-live="polite">
        {current ? (
          <>
            <DetailRow label={t.amount.rate}>
              1 {current.asset_code} = {formatAmount(current.rate, t.locale)} {current.fiat_currency}
            </DetailRow>
            <DetailRow label={t.amount.fee}>
              {formatAmount(current.fee, t.locale, 7)} {current.asset_code}
            </DetailRow>
            <DetailRow label={t.amount.receive} strong>
              {formatAmount(current.amount_out, t.locale, 7)} {current.asset_code}
            </DetailRow>
          </>
        ) : (
          <p className="text-base text-gray">{t.amount.hint}</p>
        )}
      </dl>

      <StepActions backLabel={t.back}>
        <Button type="submit" disabled={!current}>
          {t.continue}
        </Button>
      </StepActions>
    </form>
  );
}
