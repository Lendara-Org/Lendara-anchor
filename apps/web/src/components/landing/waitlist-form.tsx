"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useEffect, useState } from "react";
import type { LandingCopy } from "@/content/landing/types";
import type { DocLang } from "@/lib/docs";
import { type WaitlistInterest, joinWaitlist } from "@/lib/waitlist-api";
import { ApiError } from "@/lib/widget-api";
import { Button, Field, Notice, errorProps, inputClass } from "../widget/ui";

const INTERESTS: WaitlistInterest[] = ["anchor", "shield", "tokenization", "all"];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Long enough to read the confirmation before going back to the landing.
const REDIRECT_MS = 3000;

type Errors = { name?: string; email?: string };

/** The waitlist form: a few fields, stored by POST /waitlist; then back to the landing. */
export function WaitlistForm({ lang, t }: { lang: DocLang; t: LandingCopy["waitlist"] }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [interest, setInterest] = useState<WaitlistInterest>("anchor");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error" | "limited">("idle");

  useEffect(() => {
    if (status !== "done") return;
    const timer = setTimeout(() => router.replace(`/${lang}`), REDIRECT_MS);
    return () => clearTimeout(timer);
  }, [status, lang, router]);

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
        <p className="mt-2 text-gray">{t.done.redirecting}</p>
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
            autoCapitalize="words"
            enterKeyHint="next"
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
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="next"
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
            enterKeyHint="done"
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
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
        <Button type="submit" loading={status === "sending"} className="min-h-14 w-full sm:w-auto">
          {t.submit}
        </Button>
        <p className="text-base leading-6 text-gray">{t.privacy}</p>
      </div>
    </form>
  );
}
