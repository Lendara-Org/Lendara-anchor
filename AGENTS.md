# AGENTS.md — Lendara Anchor (sandbox)

> Project context and rules for the team and their AI assistants (Claude Code, Cursor, Codex, Copilot…). Read it in
> full before any task.
>
> - **Language:** this file, code, names, comments, commits, PR titles and descriptions are in **English**. Talk to the
>   team in **Spanish**.
> - **Personal notes:** anyone can keep a `CLAUDE.local.md` at the root (it is in `.gitignore`). What applies to the
>   whole team goes here.
> - If you change a decision or a convention, or find a new pitfall, **update this file in the same PR**.

---

## 1. What Lendara Anchor is

Lendara Anchor is an **embeddable local currency → USDC on-ramp on Stellar** for **Costa Rica (CRC), Argentina (ARS)
and Chile (CLP)**. Positioning: **"the Stripe Checkout of Stellar"**.

This repo is the **sandbox**: a Lendara Anchor instance on **Stellar testnet** with **simulated fiat rails**. No real
money moves and no licenses are needed.

An integrator can:
1. Open the dashboard and create a project with its test API key.
2. Embed the widget in their app in a few lines.
3. Simulate a payment in CRC, ARS or CLP and see testnet USDC arrive in the user's wallet.
4. Force scenarios with **test cards** (approved, KYC rejected, payment not received, delayed), like Stripe.

**Team:** Anouk Rímola (Costa Rica), Elisa Araya and Karen Giannetto (Argentina).

### Out of scope

Real money, mainnet, licenses and real regulatory compliance, real KYC, real payment providers.

### Soroban: in scope (decided 2026-12-09)

The repo **has no Soroban contracts yet**: settlement is a classic Stellar payment that the worker signs with a single
key (the distribution account). Soroban is in scope for the sprint proposed to the Stellar Instaward (suggested start:
January 11, 2027), which adds:

1. **Soroban settlement contract** (new, built from scratch in `contracts/`): per-order USDC locking, fiat payment
   attestations with segregated roles, prevention of double settlement and of reused confirmations, permissionless
   recovery on expiry, limits, multisig administration and a 48 h timelock. With unit and property-based tests, deployed
   on testnet.
2. **SEP-45** in the API (keeping SEP-10) and worker integration with the contract, to settle to classic (`G…`) and
   contract (`C…`) accounts. SDK, widget and docs updates.

Everything stays on testnet with simulated fiat.

### Sandbox vs. production (matters for copy and docs)

- The sandbox **issues its own test asset called `USDC`** (issuer
  `GBVIQ7QVTTJ4NLFTYYFPEKWYJWAMKDAOFYSR52ZGWJFSGTSVOO5H47B5`, `status = "test"` in `stellar.toml`). It is not Circle's
  USDC and has no value. An account needs a trustline to **that exact issuer** (there are many "USDC" on testnet).
- In production Lendara Anchor **would not issue USDC** (only Circle does): it would receive local currency and deliver
  Circle's USDC from its inventory, charging a fee.
- Never claim anything unverifiable in public copy: no "built on Stellar Anchor Platform" (false, the anchor is our own
  Go code), no "the first colón anchor", no invented metrics, customers or partners, no naming competitors.

---

## 2. Two audiences, two faces of the API

| Audience | What it uses | Authentication |
|---|---|---|
| **Stellar wallets** | SEP endpoints: `stellar.toml` (SEP-1), SEP-10, SEP-24 | SEP-10 (JWT) |
| **Apps and dApps that are not wallets** | `/v1` API + `@lendara/ramp` (server) + `@lendara/widget` (browser) | Project API key |

**Both faces share the same transaction model and the same state machine. Do not duplicate logic.**

---

## 3. Monorepo architecture

```
lendara/
├── apps/
│   ├── api/       # Go: SEP-1/10/24, /v1, /widget-api, fiat simulator, Stellar payment worker
│   ├── web/       # Next.js: landing (/es, /en), /docs, /dashboard and /widget/[id]
│   └── demo/      # Next.js: sample app that integrates Lendara Anchor
├── packages/
│   ├── sdk/       # npm @lendara/ramp: server client for /v1 (types from openapi.yaml)
│   └── widget/    # npm @lendara/widget: loader that opens /widget in a modal (iframe) or popup
├── openapi.yaml   # API contract: SOURCE OF TRUTH
├── docker-compose.yml, Makefile, .env.example, README.md
```

- **Landing, docs, dashboard and widget are one Next.js app** (`apps/web`) with different routes.
- **The widget is not a separate app**: it is `/widget/[id]` in `apps/web`. `packages/widget` only opens it and
  forwards events.
- **`apps/api` (Go) is not in the pnpm workspace.** The workspace holds `apps/web`, `apps/demo` and `packages/*`. The
  root `Makefile` orchestrates everything.
- **`openapi.yaml` is written before implementing.** It generates the Go types and server (`oapi-codegen`, strict
  server) and the TS types (`openapi-typescript`). After changing it: `make codegen` (CI fails if generated code is
  stale).

### Live URLs

| What | URL |
|---|---|
| Web (landing, docs, dashboard, widget) | https://lendara-anchor.vercel.app |
| Demo | https://lendara-anchor-demo.vercel.app |
| API | https://lendaraweb-production.up.railway.app (the Railway service is called "lendara/web" but it is the API) |
| npm | `@lendara/ramp`, `@lendara/widget` (the `@lendara` scope also holds `@lendara/sdk`, from another product: **do not touch it**) |

---

## 4. Stack

### Backend (`apps/api`)
- **Go 1.27** with `net/http` and code generated by `oapi-codegen` (strict server). Own middleware: logging, CORS,
  recover, auth.
- **PostgreSQL 17** with `pgx` + **`sqlc`** (typed SQL, no ORM). Migrations with **`goose`**.
- **Stellar:** `github.com/stellar/go-stellar-sdk` v0.7.x (`github.com/stellar/go` is archived). Use the SDK helpers for
  SEP-10; **never hand-roll cryptography**.
- JWT with `github.com/golang-jwt/jwt/v5`. Logging with `log/slog`. Config from environment variables; fail fast if
  something required is missing.
- Go tools pinned in `apps/api/tools.mod` (goose, golangci-lint, govulncheck, oapi-codegen, sqlc), run with
  `go tool -modfile=tools.mod …`. Nothing to install globally.
- Horizon testnet: `https://horizon-testnet.stellar.org`. Passphrase: `Test SDF Network ; September 2015`.

### Frontend (`apps/web`, `apps/demo`)
- **Next.js 16** (App Router), **React 19**, **strict TypeScript**, **Tailwind CSS 4**.
- ⚠️ Next 16 changes APIs from earlier versions: read `apps/web/AGENTS.md` and the guide in
  `node_modules/next/dist/docs/` before writing Next code.
- ESLint 9 (the Next plugins do not support ESLint 10).
- Docs are hand-written TSX pages (no Fumadocs, to avoid adding dependencies).

### Packages (`packages/*`)
- TypeScript with no runtime dependencies, compiled with `tsc` to `dist/` (git-ignored).
- Inside the monorepo `exports` points to `src/*.ts`; `publishConfig.exports` points to `dist`. **Always publish with
  pnpm**: `pnpm --filter @lendara/ramp publish --no-git-checks` (bump the version first; npm rejects a repeated one).
- Tests with `node --test` (no test dependencies).

---

## 5. Working rules (people and AI assistants)

### 5.1 Git and PRs
- **Branches:** `<type>/<scope>-<short-description>` (e.g. `feat/api-sep10`, `docs/web-docs`).
- **Flow:** features → **`develop`** (squash). `develop` → `main` only for releases (merge commit). The default branch
  on GitHub is `develop`.
- **Conventional Commits** with a **required** scope: types `feat`, `fix`, `chore`, `docs`, `test`, `refactor`, `ci`;
  scopes `api`, `web`, `sdk`, `widget`, `demo`, `repo`. The commit hook (commitlint) and CI (PR title) enforce it.
  Example: `feat(api): add SEP-24 deposit interactive endpoint`.
- **One PR per feature**, with **commits split by layer** (api, web, demo, repo…). A PR may exceed 400 lines if it is a
  single coherent feature; do not mix unrelated topics.
- PR title and description **in English**. The description says what it does, why, and how it was tested.
- **AI assistants:** do not `commit`, `push`, `merge`, `rebase` or open PRs unless the person explicitly asks. By
  default, leave the changes in the working tree and provide the suggested commit commands.

### 5.2 Before starting a task
1. Summarize in a few lines what you will do and which files you will touch.
2. **Ask before adding a dependency** (library, service, tool) or making an open product decision.
3. If something in the plan looks wrong or there is a clearly better way, say so with reasons before deviating.

### 5.3 Before calling something done
- Run formatting, lint, typecheck, tests and build for what you touched, and **report the real result**. Do not say
  something works if you did not verify it.
- If you touched UI, test it in the browser (desktop and mobile, ~390 px, no horizontal scroll).
- If you touched `openapi.yaml` or SQL: `make codegen`.
- If you changed something this file describes, update it.

### 5.4 Security
- **Never** write Stellar secret keys (`S…`), real API keys or passwords in versioned files. Every secret goes in
  environment variables; keep `.env.example` with empty or fake values.
- **Testnet only.** Never use mainnet or its passphrase.
- `gitleaks` runs in CI with a rule for Stellar `S…` seeds.

### 5.5 SEPs
- Do not invent behavior: check the spec and cite the section.
  - SEP-1: https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0001.md
  - SEP-10: https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0010.md
  - SEP-24: https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0024.md
  - SEP-45 (planned, see section 1): https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0045.md

---

## 6. Functional design and backend decisions

### State machine (shared by SEP-24 and `/v1`)

```
incomplete → pending_user_transfer_start → pending_anchor → pending_stellar → completed
                          ↘ expired               ↘ pending_trust
any state → error (with `message`)
```

- Lives in `apps/api/internal/transaction`. **Transitions only go through `transaction.Store.Transition`**, which
  validates them and records them in `transaction_events`. An invalid transition is an error, never a silent no-op.
- `transaction.Store.Confirm` stores the quote and moves to `pending_user_transfer_start` in the same DB transaction.

### Sandbox scenarios (by test card)

| Card | `SandboxScenario` | Result |
|---|---|---|
| `4242 4242 4242 4242` | `approved` | `completed` |
| `4000 0000 0000 0002` | `kyc_rejected` | `error` |
| `4000 0000 0000 9995` | `payment_not_received` | `expired` |
| `4000 0000 0000 0077` | `delayed` | 30 s in `pending_anchor`, then `completed` |

- The widget maps the card to a scenario **in the browser** (`apps/web/src/lib/card.ts`: Luhn, Visa only, test cards
  only). **The card number is never sent**: `POST /widget-api/transaction/simulate-payment` receives
  `{"scenario": …}`. It is stored in `transactions.scenario`.
- `sandbox` package (`apps/api/internal/sandbox`): fake rates per 1 USDC **CRC 510, ARS 1000, CLP 950**, flat fee
  **0.50 USDC**, limits **1–10,000 USDC** after the fee. Computed with `big.Rat`, rounded down to 7 decimals. Fiat
  amounts: decimal string with ≤ 2 decimals. (The demo copies the rates in `apps/demo/src/lib/rates.ts` only to show an
  estimate: if they change, update both.)

### Payment worker (`internal/payment`)
- Goroutine inside the API process, every 2 s. Picks up `pending_anchor`/`pending_trust`/`pending_stellar` with an
  expired `next_attempt_at`.
- No trustline → `pending_trust` (checks every 15 s; after an hour → `error`). Stores the hash in `pending_stellar`
  before submitting, with its own `next_attempt_at` (10 s) as a safety net. Failure reading the account → retry.
- On submit: if Horizon returns *result codes* it is a real rejection → `error`. A timeout (504) or a network cut does
  not tell whether the payment landed: the transaction stays in `pending_stellar` and the hash check resolves it.
- If the process dies (or the submit gets no answer) between storing the hash and confirming the submit, the
  transaction stays `pending_stellar` and shows up again on the next cycle. The worker never resubmits blindly: it
  first asks Horizon for that hash (`TransactionDetail`). Already confirmed → `completed`. Not there yet and less than
  5 minutes passed (the original transaction's *time bound* has expired) → wait again. 5 minutes passed without it
  appearing → build and submit a new payment (`pending_stellar → pending_stellar`, the only self-loop in the state
  machine).
- Deadlines (1 h in `pending_trust`, 5 min in `pending_stellar`) are measured from `updated_at`, which only changes with
  the status: `Store.Reschedule` moves `next_attempt_at` without touching it.
- The move to `pending_stellar` uses `Store.TransitionFrom` with the row the worker read: if another worker changed it
  (another status or hash) it fails with `ErrStale` and nothing is sent. So two instances never pay twice.

### SEP-1 / SEP-10 / SEP-24
- `stellar.toml` is generated from config, with CORS `*`.
- **Home domain:** the testnet USDC issuer's is `lendara-anchor.vercel.app`, because Stellar caps an account's
  `home_domain` at 32 characters and the Railway domain has 36. The web rewrites `/.well-known/stellar.toml` to the
  API (`apps/web/next.config.ts`). `STELLAR_HOME_DOMAIN` is a comma-separated list that SEP-10 accepts in full; the
  first entry is the default and the one `setup-testnet` sets on the issuer. On Railway:
  `lendara-anchor.vercel.app,lendaraweb-production.up.railway.app`.
  ⚠️ The issuer is shared: in the local `.env` use `STELLAR_HOME_DOMAIN=lendara-anchor.vercel.app,localhost:8080` so
  `make setup-testnet` does not set `localhost:8080` on it again.
  If the web domain changes, update Vercel, `STELLAR_HOME_DOMAIN` and `WEB_BASE_URL` on Railway, `site.ts`, and run
  `make setup-testnet` to update the issuer's `home_domain` on the network.
- SEP-10: HS256 JWT with `SEP10_JWT_SECRET` (≥ 32 characters), 24 h TTL, `sub` = `G…`, `M…` or `G…:memo`.
  `client_domain` is not supported. Existing account → medium threshold; non-existent → master key signature.
- SEP-24 auth: middleware with a list of operationIDs (`internal/server/auth.go`); no valid JWT → 403
  `{"type":"authentication_required"}`. Handlers read the account with `sep10.SubjectFrom(ctx)`.
- SEP-24: deposits only. The wallet's `amount` (in USDC) is not stored. `more_info_url` = `/widget/<id>` without a
  token. Dates in UTC.
- The interactive URL carries a **single-use token** (hashed in the DB, 15 min), not the SEP-10 JWT. The widget
  exchanges it for a JWT session (`widgetauth`: issuer `<API>/widget-api`, audience `lendara-widget`, 30 min,
  `sub` = transaction id). No valid session → 401.

### `/v1` API for integrators
- `POST /v1/projects` (no auth) returns the project + API key **only once**. Dashboard without user accounts.
- API keys `lnd_test_<128 bits base32>`; the DB only stores the **SHA-256** (`api_keys.key_hash`) and a visible
  `key_prefix`. `Bearer` auth → 401 if missing or invalid. `project` package (`Store`, `project.WithID` /
  `project.IDFrom`).
- `POST /v1/sessions` creates an `incomplete` deposit for the project; the widget URL carries `fiat_currency` and
  `fiat_amount` to prefill the amount.
- `GET /v1/transactions` (cursor = id of the last transaction, `limit` 1–100) and `GET /v1/transactions/{id}` (another
  project → 404). They reuse the `Sep24Transaction` schema.
- JSON errors `{"error": "…"}`.
- **Rate limiting** (`internal/server/ratelimit.go`, in memory, fixed window): `POST /v1/projects` 10/h per IP,
  `POST /v1/sessions` 60/min per project, `POST /sep24/transactions/deposit/interactive` 30/min per SEP-10 account.
  Over the limit → 429 with `Retry-After`. The IP is the **last** `X-Forwarded-For` entry (the one Railway's proxy
  adds). With several instances each would count separately.

### Backend code
- `handlers.New(handlers.Config{...})` receives all dependencies; `server.New(logger, db, handlers, server.Auth{SEP10,
  Widget, APIKey})`.
- `sqlc` generates `internal/db` from `migrations/` + `internal/db/queries/*.sql` (uuid → `google/uuid`, timestamptz →
  `time.Time`, numeric → `*string`). Statuses as `text` + CHECK.
- Errors with context (`fmt.Errorf("…: %w", err)`).

---

## 7. Frontend: brand and conventions

- **Brand: the Lendara Shield design is the final one for all of Lendara.** Source of truth: the "Lendara" file in
  Penpot (page "Shield · Escritorio", board "Componentes · Lendara", and the "DS · …" token sets). Lendara Anchor
  screens live on the "Ramp · Escritorio" page (Penpot names still say Ramp), ordered like Shield's: landing (linked
  copy of the "Web / Ramp / 1440" component), dashboard, widget in your app and docs; below them, the demo and the
  widget states. Per product **only some colors change**; the design stays the same.
- Lendara Anchor's accent is **wine `#A61848`**, with Shield's soft recipe in the scenes (hero, app entry card, closing
  panel): light peach base `#FFE9D9` to `#F0D3DC` and mid wine `#D28CA3`, with translucent blobs of wine (50 %), apricot
  `#FFB36B` (50 %) and deep wine `#7A1035` (`product-ramp-deep`, 35 %). **Never solid wine as a background.** Wine
  (`product-ramp`, 7.4:1 on white) is also used for text and marks (product name, eyebrows, active underline, bars,
  arrows, lines); peach `#FFE9D9` (`product-ramp-soft`) and apricot only fill, because they lack contrast as text.
  Everything else matches Shield: white screens, same buttons, fields with the label on top, bordered cards, notices and
  step lists.
- In code, `apps/*/src/app/design-tokens.css` is a **literal copy** of Shield's (`apps/web/src/app/design-tokens.css` in
  `lendara-shield`) plus the Lendara Anchor accent block; `globals.css` maps the aliases (`ink`, `paper`, `gray`,
  `crimson`, `wine`, `surface`, `line`) like Shield, and `components/widget/ui.tsx` copies its primitives
  (`components/ui/primitives.tsx`). If Shield changes, update them here. No loose colors.
- Buttons and links: a single action color `#C21852`. Crimson `#E22366` only in the logomark. States use their tokens
  (`success`, `error`, `warning`, `info` + `-subtle`/`-accent`), never the brand color. Selection in ink.
- Fonts (`src/lib/fonts.ts`, same as Shield): **Sora 600** for headings, **Inter** for text and amounts (with
  `tabular-nums`), **Geist Mono** for addresses, hashes, cards, keys and code.
- **Product header** on everything that belongs to a product (landing, docs, dashboard, 404):
  `components/brand/site-header.tsx` with the product name (today "Lendara | Ramp" in code, see "Product name"), links
  in the middle and, on the right, "All products", the network badge, language and CTA. The Lendara header (Products
  menu, Resources, Contact) is only for the home page. "All products" is the only door to the other products: it is never hidden.
  Below `lg` (phones, tablets) the links, "All products", network, language and CTA move into a hamburger menu
  (`components/brand/mobile-menu.tsx`, closes on Escape and on following a link). The badge says **"Testnet"** in every product (it is the network);
  "sandbox" is used in copy for Lendara Anchor's simulated rails. One footer (`components/brand/site-footer.tsx`) for
  landing, docs, dashboard and 404.
- **Waitlist:** the header has no "Dashboard" link (the "Try the sandbox" CTA opens it); its "Waitlist" link opens
  its own page, `/<lang>/waitlist` (mobile first: it is shared at events and opened on phones). After signing up it
  goes back to the landing after 3 s. The product option says "Lendara Ramp" on purpose: people outside Stellar do
  not know what an anchor is. The form calls the public `POST /waitlist` (rate limited per IP), which upserts into
  `waitlist_entries` by email (case insensitive) and always answers 204. Read the contacts in the Railway Postgres
  (`SELECT * FROM waitlist_entries ORDER BY created_at DESC`).
- Each route has its own root layout (`app/[lang]`, `app/docs/[lang]`, `app/dashboard`, `app/widget`, `app/(root)`) so
  `<html lang>` matches the page language; unmatched URLs fall into `app/global-not-found.tsx`.
- The landing copies Shield's structure (hero with scene, two ways in, bordered sections, closing panel) with the
  `globals.css` classes; the scene only lives on the landing.
- Motion: a single animated moment when the hero loads; respect `prefers-reduced-motion`.
- **Product name: Lendara Anchor** (decided 2026-12-06, replaces "Lendara Ramp"). Like Shield, the app is plain and
  the brand shows only in minimal details (name in the header, eyebrows, active underline, bars and the "Processing"
  dot in wine). Copy says "Lendara Anchor" where the product does something; "Lendara" alone is only for the company
  (e.g. the home page header and the "Lendara" Penpot file). The demo is an integrator's app: its header only says
  "Demo".
  ⚠️ The code still says "Ramp" (header "Lendara | Ramp", widget footer "Processed by Lendara on Stellar testnet",
  landing copy, `product-ramp*` tokens, npm package `@lendara/ramp`). Renaming it in code and on npm is pending: new
  copy uses "Lendara Anchor".
- **Amounts:** one format across all products, with `formatAmount` and `NUMBER_LOCALE` (`apps/web/src/lib/format.ts`;
  the demo has a copy in `apps/demo/src/lib/format.ts`: if it changes, update both). Spanish `25.000,50` (locale
  `es-AR`; `es-ES` does not group 4-digit thousands), English `25,000.50`. Fiat with 2 decimals, USDC up to 7.
- **Accessibility:** fields show a focus ring (`focus-visible:ring-2 ring-focus-ring`), never just a border change.
  Small controls get `.hit-target` (44 px touch area without changing how they look).
- **Languages:** widget, demo, docs and landing are **es/en**. Spanish copy uses **tuteo** (informal "tú"). The
  dashboard is in English.
- **Widget** (`/widget/[id]`): modal-style checkout with 5 steps (Amount → Your details → Payment → Review → Status).
  Personal and card data only in browser memory; card inputs with `autoComplete="off"`. Notifies the parent with
  `postMessage({ transaction })` and `{ type: "lendara:close" }`. Parameters: `token`, `lang`, `fiat_currency`,
  `fiat_amount`.
- **Loader** (`@lendara/widget`): checks both `origin` **and** `source` of every message.
- The dashboard stores the API key in `localStorage` (`lendara:api-key`) and calls `/v1` from the browser (the key
  owner's browser).
- Web apps import workspace packages as TS source: `transpilePackages` in `next.config.ts` and
  `allowImportingTsExtensions` in `tsconfig`.

---

## 8. Commands and verification

```bash
cp .env.example .env && make install && make db-up && make migrate
make setup-testnet   # creates testnet accounts and issues test USDC (idempotent); paste the output into .env
make dev-api         # http://localhost:8080/health
make dev-web         # http://localhost:3000 (fixed port)
make dev-demo        # http://localhost:3001 (needs LENDARA_API_KEY from a project on the local API)
```

| Before delivering | Command |
|---|---|
| Backend | `make lint-api`, `make test-api` (needs Postgres up), `make build-api` |
| Frontend | `make lint-js`, `make typecheck`, `make test-js`, `make build-js` |
| API contract | `make lint-openapi`, `make codegen` |
| Everything | `make lint typecheck test build` |

---

## 9. Known pitfalls

- **pnpm 12** blocks packages published less than 1 day ago (`minimumReleaseAge`): use the previous version. **Do not**
  add exceptions in `pnpm-workspace.yaml`. Dependency builds are blocked (`allowBuilds`).
- `openapi-typescript` needs **TypeScript 5** (not 7).
- `make test-api` needs Postgres (`make db-up`); otherwise `TestHealthWithPostgres` fails. Integration tests leave
  transactions in the local DB: if you run the API, the worker moves them to `pending_trust`/`error` (expected).
- `make vuln-api` uses `apps/api/govulncheck.allow` (reviewed exception: GO-2026-4316, go-chi via the SDK). With an old
  local Go it may fail on stdlib vulnerabilities; update Go (CI uses the latest 1.27.x).
- `next dev` rewrites `next-env.d.ts` (`.next/dev/…` paths): do not commit it, discard that change. `apps/*/AGENTS.md`
  is generated by Next and is committed.
- The `Makefile` exports the `.env` variables (that is why `PORT=8080` does not clash with the web's port 3000).
- **Railway** sometimes does not deploy after a merge: use **"Deploy latest commit"** (not "Redeploy", which repeats the
  old commit) and check in the log that the expected migrations ran. Config lives in the UI (Config as Code is
  deprecated): Root `/apps/api`, Dockerfile `/apps/api/Dockerfile`, Pre-deploy `/app/goose up`, Healthcheck `/health`.
  Free plan: the API and Postgres sleep; the first request is slow.
- **Railway: Postgres switched off.** Symptoms: the API URL answers `404 "Application not found"`
  (`x-railway-fallback: true`) and the API deploy log fails at `goose up` with
  `lookup postgres.railway.internal ... no such host`. The private network does not wake a stopped Postgres, and
  without migrations the API deploy never becomes active. Fix: **Postgres → Data** and turn it on; then **"Deploy
  latest commit"** on the API. If the Postgres deploy fails with "Free plan deployments must be serverless", enable
  *Enable Serverless* in Postgres → Settings and Redeploy Postgres.
- **Vercel:** each project (web and demo) must have *Production Branch* = `develop` (Settings → Environments →
  Production). Otherwise `develop` only produces previews. The long `…-anoukrimolas-projects.vercel.app` URLs are
  login-protected previews.
- `NEXT_PUBLIC_*` is fixed at build time: redeploy after changing it.

---

## 10. Status (updated 2026-12-09)

**Done and deployed:** monorepo setup and CI; SEP-1, SEP-10, SEP-24 (deposit); fiat simulator with card scenarios;
payment worker with `pending_trust`; checkout-style widget (es/en); `/v1` API with projects and API keys;
`@lendara/ramp` and `@lendara/widget` published on npm; bilingual demo with test wallet and trustline guide; dashboard;
bilingual docs; bilingual landing; README.

**Validated (2026-10-12):** SDF anchor test suite (SEP-1 5/5, SEP-10 16/16, all 27 SEP-24 deposit tests; only the
withdrawal tests fail) and a full deposit from the SDF Demo Wallet. Results and hashes in the README "Validation"
table. Re-running the suite with the `pending_`/`completed` tests needs a `--sep-config` with a testnet account and two
of its deposits.

**Next:**
- **Sprint proposed to the Instaward (2026-12-09, pending approval):** Soroban settlement contract + SEP-45 + settlement
  to `G…` and `C…` accounts. See "Soroban: in scope" in section 1. No code yet.
- Extras, in order: integrator webhooks (HMAC) → SEP-24 withdrawals → SEP-12 (simulated KYC) → SEP-38 → SEP-31.

**Core story that is never cut:** a dev creates a project → integrates the widget → the user pays with a test card →
USDC arrives in their wallet.
