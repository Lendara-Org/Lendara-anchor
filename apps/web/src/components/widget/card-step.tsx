"use client";

import { useState } from "react";
import { cardNumberError, cvcValid, digitsOnly, expiryValid, formatCardNumber, formatExpiry, TEST_CARDS } from "@/lib/card";
import type { StepProps } from "./draft";
import type { SandboxScenario } from "@/lib/widget-api";
import { Button, errorProps, Field, inputClass, StepActions } from "./ui";

// Each test card is dotted with the color of the outcome it forces (Penpot "Estados del pago").
const DOT: Record<SandboxScenario, string> = {
  approved: "bg-success-accent",
  kyc_rejected: "bg-error-accent",
  payment_not_received: "bg-warning-accent",
  delayed: "bg-info-accent",
};

export function CardStep({ t, draft, onChange, onNext, onBack }: StepProps) {
  const [submitted, setSubmitted] = useState(false);
  const numberError = cardNumberError(draft.cardNumber);
  const errors = {
    number: numberError && t.card.errors[numberError],
    expiry: expiryValid(draft.expiry) ? null : t.card.errors.expiry,
    cvc: cvcValid(draft.cvc) ? null : t.card.errors.cvc,
    holder: draft.holder.trim().length < 2 ? t.card.errors.holder : null,
  };
  const show = (error: string | null) => (submitted ? error : null);
  // A complete real-looking card is flagged right away, not only on submit.
  const numberShown = submitted || numberError === "notTestCard" ? errors.number : null;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    if (Object.values(errors).some(Boolean)) return;
    onNext();
  }

  return (
    // autoComplete="off": the browser must not offer to fill in a real card.
    <form onSubmit={submit} noValidate autoComplete="off" className="flex flex-1 flex-col gap-6">
      <section aria-labelledby="test-cards" className="space-y-3">
        <div className="space-y-1">
          <h2 id="test-cards" className="text-xl leading-7 font-semibold">
            {t.card.testCards}
          </h2>
          <p className="text-base text-gray">{t.card.testCardsHelp}</p>
        </div>
        <ul className="grid gap-2 sm:grid-cols-2">
          {TEST_CARDS.map((card) => {
            const selected = digitsOnly(draft.cardNumber) === card.number;
            return (
              <li key={card.number}>
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onChange({ cardNumber: formatCardNumber(card.number) })}
                  className="flex min-h-12 w-full flex-col items-start gap-0.5 rounded-xl border border-line bg-surface px-4 py-2.5 text-left transition-colors hover:border-border-control aria-pressed:border-ink aria-pressed:ring-1 aria-pressed:ring-ink"
                >
                  <span className="flex items-center gap-2 text-base font-medium">
                    <span aria-hidden className={`size-2 rounded-full ${DOT[card.scenario]}`} />
                    {t.card.scenarios[card.scenario]}
                  </span>
                  <span className="font-mono text-sm text-gray">{formatCardNumber(card.number)}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <Field id="card-number" label={t.card.number} error={numberShown}>
        <input
          id="card-number"
          inputMode="numeric"
          autoComplete="off"
          placeholder="4242 4242 4242 4242"
          value={draft.cardNumber}
          onChange={(e) => onChange({ cardNumber: formatCardNumber(e.target.value) })}
          className={`${inputClass} font-mono`}
          {...errorProps("card-number", numberShown)}
        />
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field id="expiry" label={t.card.expiry} error={show(errors.expiry)}>
          <input
            id="expiry"
            inputMode="numeric"
            autoComplete="off"
            placeholder="12/29"
            value={draft.expiry}
            onChange={(e) => onChange({ expiry: formatExpiry(e.target.value) })}
            className={`${inputClass} font-mono`}
            {...errorProps("expiry", show(errors.expiry))}
          />
        </Field>
        <Field id="cvc" label={t.card.cvc} error={show(errors.cvc)}>
          <input
            id="cvc"
            inputMode="numeric"
            autoComplete="off"
            placeholder="123"
            maxLength={3}
            value={draft.cvc}
            onChange={(e) => onChange({ cvc: digitsOnly(e.target.value).slice(0, 3) })}
            className={`${inputClass} font-mono`}
            {...errorProps("cvc", show(errors.cvc))}
          />
        </Field>
      </div>

      <Field id="holder" label={t.card.holder} error={show(errors.holder)}>
        <input
          id="holder"
          autoComplete="off"
          value={draft.holder}
          onChange={(e) => onChange({ holder: e.target.value })}
          className={inputClass}
          {...errorProps("holder", show(errors.holder))}
        />
      </Field>

      <p className="text-base text-gray">{t.card.note}</p>

      <StepActions onBack={onBack} backLabel={t.back}>
        <Button type="submit">{t.continue}</Button>
      </StepActions>
    </form>
  );
}
