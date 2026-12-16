"use client";

import { type FormEvent, useState } from "react";
import type { LandingCopy } from "@/content/landing/types";
import type { DocLang } from "@/lib/docs";
import { type WaitlistInterest, joinWaitlist } from "@/lib/waitlist-api";
import { ApiError } from "@/lib/widget-api";
import { Button, Field, Notice, errorProps, inputClass } from "../widget/ui";

const INTERESTS: WaitlistInterest[] = ["anchor", "shield", "tokenization", "all"];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Errors = { name?: string; email?: string };

/** The landing's waitlist form: a few fields, stored by POST /waitlist. */
export function WaitlistForm({ lang, t }: { lang: DocLang; t: LandingCopy["waitlist"] }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [interest, setInterest] = useState<WaitlistInterest>("anchor");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error" | "limited">("idle");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next: Errors = {};
    if (!name.trim()) next.name = t.errors.name;
    if (!EMAIL.test(email.trim())) next.email = t.errors.email;
    setErrors(next);
    if (next.name || next.email) return;

    setStatus("sending");
    try {
      await joinWaitlist({
        name: name.trim(),
        email: email.trim(),
        ...(company.trim() && { company: company.trim() }),
        interest,
        lang,
      });
      setStatus("done");
    } catch (err) {
      setStatus(err instanceof ApiError && err.status === 429 ? "limited" : "error");
    }
  }

  if (status === "done") {
    return (
      <Notice tone="ok">
        <p className="font-semibold">{t.done.title}</p>
        <p>{t.done.body}</p>
      </Notice>
    );
  }

  return (
    <form noValidate onSubmit={submit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="waitlist-name" label={t.fields.name} error={errors.name}>
          <input
            id="waitlist-name"
            autoComplete="name"
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
            {...errorProps("waitlist-name", errors.name)}
          />
        </Field>
        <Field id="waitlist-email" label={t.fields.email} error={errors.email}>
          <input
            id="waitlist-email"
            type="email"
            autoComplete="email"
            maxLength={254}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
            {...errorProps("waitlist-email", errors.email)}
          />
        </Field>
        <Field id="waitlist-company" label={t.fields.company}>
          <input
            id="waitlist-company"
            autoComplete="organization"
            maxLength={100}
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field id="waitlist-interest" label={t.fields.interest}>
          <select
            id="waitlist-interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value as WaitlistInterest)}
            className={inputClass}
          >
            {INTERESTS.map((i) => (
              <option key={i} value={i}>
                {t.interests[i]}
              </option>
            ))}
          </select>
        </Field>
      </div>
      {(status === "error" || status === "limited") && (
        <Notice tone="error">{status === "limited" ? t.errors.limited : t.errors.failed}</Notice>
      )}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button type="submit" loading={status === "sending"}>
          {t.submit}
        </Button>
        <p className="text-base leading-6 text-gray">{t.privacy}</p>
      </div>
    </form>
  );
}
