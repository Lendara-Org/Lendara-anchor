import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { StatusTone } from "@/lib/format";

/*
 * UI primitives: the same recipes as Lendara Shield
 * (lendara-shield apps/web/src/components/ui/primitives.tsx). Keep them in sync.
 */

const BUTTON = {
  primary: "bg-action-primary text-text-inverse enabled:hover:bg-action-primary-hover enabled:active:bg-action-primary-pressed",
  secondary:
    "border border-border-control bg-action-secondary text-ink enabled:hover:bg-action-secondary-hover enabled:active:bg-action-secondary-pressed",
};

export function Button({
  variant = "primary",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof BUTTON; loading?: boolean }) {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      aria-busy={loading}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-control px-5 py-3 text-lg font-semibold transition-colors disabled:cursor-not-allowed disabled:border-transparent disabled:bg-action-disabled disabled:text-action-disabled-text ${BUTTON[variant]} ${className}`}
    >
      {loading && <span aria-hidden className="size-3 animate-spin rounded-full border-2 border-current border-r-transparent" />}
      {children}
    </button>
  );
}

/** Back + primary action, pinned to the bottom of each step. */
export function StepActions({
  onBack,
  backLabel,
  children,
}: {
  onBack?: (() => void) | undefined;
  backLabel: string;
  children: ReactNode;
}) {
  return (
    <div className="mt-auto flex gap-3 pt-2">
      {onBack && (
        <Button type="button" variant="secondary" onClick={onBack}>
          {backLabel}
        </Button>
      )}
      <div className="flex flex-1 [&>button]:w-full">{children}</div>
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

export const inputClass =
  "min-h-12 w-full rounded-control border border-border-control bg-surface px-3 py-2.5 font-sans text-lg outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus:border-ink aria-invalid:border-error disabled:bg-action-disabled disabled:text-action-disabled-text read-only:bg-paper";

/** Label above, control, then the hint or the error below. */
export function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string | undefined;
  error?: string | null | undefined;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2 text-base">
      <label htmlFor={id} className="block font-medium">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-base leading-6 text-error">
          {error}
        </p>
      ) : (
        hint && <p className="text-base leading-6 text-gray">{hint}</p>
      )}
    </div>
  );
}

/** Props that tie an input to its Field error. */
export const errorProps = (id: string, error: string | null | undefined) =>
  error ? { "aria-invalid": true, "aria-describedby": `${id}-error` } : {};

const TONES = {
  info: "border-info-accent bg-surface text-info",
  warn: "border-warning-accent bg-surface text-warning",
  error: "border-error-accent bg-surface text-error",
  ok: "border-success-accent bg-surface text-success",
} as const;

export function Notice({ tone = "info", children }: { tone?: keyof typeof TONES; children: ReactNode }) {
  return (
    <div role={tone === "error" ? "alert" : "status"} className={`rounded-xl border px-5 py-4 text-base leading-7 ${TONES[tone]}`}>
      {children}
    </div>
  );
}

/** Label left, value right. Amounts with tabular figures; addresses and hashes pass `mono`. */
export function DetailRow({
  label,
  children,
  strong = false,
  mono = false,
}: {
  label: string;
  children: ReactNode;
  strong?: boolean;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-line py-3 last:border-b-0">
      <dt className="text-base text-gray">{label}</dt>
      <dd className={`text-right ${mono ? "font-mono text-sm" : `text-base tabular-nums ${strong ? "font-semibold" : ""}`}`}>{children}</dd>
    </div>
  );
}

// Status badges: the state colors of the design system, never the brand color.
const PILL: Record<StatusTone, string> = {
  processing: "bg-surface-code text-ink",
  completed: "bg-success-subtle text-success",
  failed: "bg-error-subtle text-error",
  expired: "bg-warning-subtle text-warning",
  trustline: "bg-info-subtle text-info",
};

/** Status is told by the label, never by color alone. */
export function StatusPill({ tone, children }: { tone: StatusTone; children: ReactNode }) {
  return (
    <span className={`inline-flex w-fit items-center gap-1.5 rounded-pill px-2.5 py-1 text-xs leading-4 font-medium ${PILL[tone]}`}>
      {tone === "processing" && <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-product-ramp" />}
      {children}
    </span>
  );
}

export function ErrorText({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="text-base leading-6 text-error">
      {children}
    </p>
  );
}
