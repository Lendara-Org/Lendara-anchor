import { explorerTxUrl, formatAmount, isTerminal, shorten, statusTone } from "@/lib/format";
import type { Messages } from "@/lib/i18n";
import type { SandboxScenario, TransactionStatus, WidgetTransaction } from "@/lib/widget-api";
import { DetailRow, Notice, StatusPill } from "./ui";

type StepState = "done" | "current" | "pending";

// Same marks as Lendara Shield's deposit timeline (components/deposit/intent-progress.tsx).
const MARK: Record<StepState, string> = {
  done: "bg-success-subtle text-success",
  current: "text-action-primary",
  pending: "border border-line text-gray",
};

/** How far along the timeline a status is: steps before it are done. */
function timelineStep(status: TransactionStatus): number | null {
  switch (status) {
    case "pending_anchor":
      return 1;
    case "pending_stellar":
    case "pending_trust":
      return 2;
    case "completed":
      return 3;
    default:
      return null;
  }
}

// The "verifiable transfer": status, amount, destination and the testnet hash.
export function StatusStep({ tx, t, scenario }: { tx: WidgetTransaction; t: Messages; scenario?: SandboxScenario | undefined }) {
  const { transaction } = tx;
  const tone = statusTone(transaction.status);
  const ended = tone === "failed" || tone === "expired";
  // The card's scenario names the outcome in the user's language; after a
  // reload only the status and the API message are left.
  const label = (scenario && t.status.outcomeLabels[scenario]) ?? t.status[tone];
  const title = (scenario && t.status.outcomeTitles[scenario]) ?? (tone === "expired" ? t.status.expiredTitle : undefined);
  const reason = (scenario && t.status.outcomes[scenario]) ?? transaction.message;
  const step = timelineStep(transaction.status);
  const hash = transaction.stellar_transaction_id;

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div aria-live="polite" className="space-y-4">
        <StatusPill tone={tone}>{label}</StatusPill>
        {tone === "trustline" && <Notice tone="info">{t.status.trustlineHelp}</Notice>}
        {ended && (
          <Notice tone={tone === "expired" ? "warn" : "error"}>
            {title && <p className="font-semibold">{title}</p>}
            {reason && <p>{reason}</p>}
            <p>{t.status.tryAgain}</p>
          </Notice>
        )}
      </div>

      {step !== null && (
        <ol className="space-y-5">
          {t.status.timeline.map((label, i) => {
            const state: StepState = i < step || transaction.status === "completed" ? "done" : i === step ? "current" : "pending";
            return (
              <li key={label} aria-current={state === "current" ? "step" : undefined} className="flex items-center gap-3">
                <span aria-hidden className={`relative flex size-8 shrink-0 items-center justify-center rounded-full text-sm ${MARK[state]}`}>
                  {state === "current" && (
                    <span className="absolute inset-0 animate-spin rounded-full border-2 border-action-primary border-r-transparent" />
                  )}
                  {state === "done" ? "✓" : i + 1}
                </span>
                <span className={`text-base ${state === "pending" ? "text-gray" : "font-medium"}`}>{label}</span>
              </li>
            );
          })}
        </ol>
      )}

      {!ended && (
        <dl className="rounded-2xl border border-line px-5">
          {tx.quote && (
            <DetailRow label={t.status.amount} strong>
              {formatAmount(tx.quote.amount_out, t.locale, 7)} {tx.quote.asset_code}
            </DetailRow>
          )}
          {transaction.to && (
            <DetailRow label={t.status.destination} mono>
              <span title={transaction.to}>{shorten(transaction.to)}</span>
            </DetailRow>
          )}
          <DetailRow label={t.status.network}>Stellar testnet</DetailRow>
          {hash && (
            <DetailRow label={t.status.transaction} mono>
              {/* Shield's TxLink: mono, underlined, opens the explorer. */}
              <a
                href={explorerTxUrl(hash)}
                target="_blank"
                rel="noopener noreferrer"
                title={`${hash} · ${t.status.explorer}`}
                className="underline decoration-line underline-offset-4 hover:decoration-ink"
              >
                {shorten(hash, 6, 6)} ↗
              </a>
            </DetailRow>
          )}
        </dl>
      )}
      {isTerminal(transaction.status) && <p className="mt-auto text-base text-gray">{t.status.done}</p>}
    </div>
  );
}
