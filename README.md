# Meterline — LLM Cost Optimizer

A free cost-optimization workspace for engineering teams: describe one or more LLM workloads, review AI-extracted inputs, compare published model prices, and estimate savings from model selection, prompt caching, batch processing, routing, and committed capacity.

## What is included

- Multi-line workload input for OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, and hosted open-weight models on Groq.
- Plain-English intake through a server-side OpenAI-compatible LLM endpoint, with Zod validation and a manual fallback.
- Deterministic cost engine. AI is not used for price calculations or recommendations.
- Results dashboard, model options, per-lever chart, annualized savings, and transparent assumptions.
- Public report URLs with dynamic Open Graph/Twitter preview image. Public API responses strip email/company fields.
- Optional lead capture and transactional report email through Supabase and Resend.
- Per-IP throttling and a daily AI budget reservation (Supabase RPC in production; process-local fallback for local development).
- Responsive accessible form controls, persistent browser form state, CI workflow, and automated tests.

## Screenshots and demo

- Screenshot 1 — landing page and workload form: `docs/screenshots/landing.png` (capture after running locally).
- Screenshot 2 — optimization results and savings chart: `docs/screenshots/results.png` (capture with a sample workload).
- Screenshot 3 — shareable public report: `docs/screenshots/share-report.png` (capture after saving a report).
- Demo video: TODO — add an unlisted walkthrough URL after recording the working deployed application.

Do not submit placeholder screenshots or a fabricated demo link. Add three real screenshots and a real demo video before submitting the assignment.

## Quick start

Requirements: Node.js 20.9+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The manual calculator works without credentials. AI intake needs `LLM_API_KEY`; Supabase and Resend are needed for durable production storage and email delivery.

## Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_APP_URL` | Production | Canonical public origin used in report links |
| `NEXT_PUBLIC_SUPABASE_URL` | Production | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Production | Server-only Supabase service role key; never expose to browser |
| `LLM_API_KEY` | AI intake only | API key for an OpenAI-compatible chat completions endpoint |
| `LLM_BASE_URL` | AI intake only | Endpoint base URL; default is Groq-compatible |
| `LLM_MODEL` | AI intake only | Model identifier supporting JSON mode |
| `DAILY_LLM_BUDGET_USD` | Recommended | Daily AI budget ceiling; defaults to $5 |
| `RESEND_API_KEY` | Email delivery | Resend API key |
| `EMAIL_FROM` | Email delivery | Verified sender identity in Resend |

Never commit `.env.local`. API keys are read only by server routes.

## Database setup

1. Create a Supabase project.
2. Run the complete `supabase-schema.sql` in the Supabase SQL editor.
3. Add the project URL and service-role key to deployment environment variables.
4. The application stores reports in `reports` and lead details/price-alert opt-ins in `leads`. The `request_limits` and `ai_daily_budget` tables back atomic per-IP throttling and daily budget reservations.
5. Keep the service-role key server-side. Do not create a client-side Supabase client with this key.

Without Supabase, local development stores reports/leads in ignored `.local-*.json` files. This is not durable on serverless hosting.

## AI intake setup

Configure a server-side OpenAI-compatible API key and model. The endpoint must support `/chat/completions` and JSON object response format. The route truncates input to 4,000 characters, limits requests per IP, applies a $0.02 estimated reservation per call against the configured daily cap, uses a 15-second timeout, validates the response against Zod, and returns a clear fallback message on failure. This is a conservative reservation estimate, not provider-reconciled billing; set it above the worst-case expected cost per call and monitor provider usage. A configured Supabase budget RPC fails closed if unavailable.

## Email setup

1. Verify a sending domain in Resend.
2. Set `RESEND_API_KEY` and `EMAIL_FROM`.
3. The user sees results first, then optionally submits email/company/role/spend band. A transactional email links to the public report. Public report payloads do not expose the lead's email or company.
4. If email is not configured, the report still saves and the UI provides the share URL with an explicit notice.

## Run checks

```bash
npm run lint
npm run type-check
npm test
npm run build
```

## Deploy

Deploy to Vercel (or another Next.js host). Set all production environment variables, run the Supabase SQL, and configure the verified Resend sender. Set `NEXT_PUBLIC_APP_URL` to the deployed HTTPS origin. After deployment, test the report link in a private browser, verify the OG preview, send a test email, and run Lighthouse mobile audits. The assignment targets are Performance ≥85, Accessibility ≥90, Best Practices ≥90; verify the actual deployed build rather than assuming a score.

## Decisions

1. **Next.js + TypeScript:** server routes keep secrets off the client and typed domain objects make the cost logic easier to review.
2. **Deterministic cost engine:** the LLM only extracts workload inputs; all arithmetic and ranking stay reproducible and testable.
3. **Sequential savings waterfall:** downgrade first, then caching on the chosen model, batch on the remaining eligible spend, routing on the remainder, and committed capacity last. This prevents adding independent percentage discounts to the same original bill.
4. **Manual-first resilience:** if AI is unconfigured, times out, or returns invalid JSON, the calculator still works.
5. **No login:** results are shown before email is requested; lead capture is optional and public reports omit contact details.

## Important limitations to review before launch

- Price cards are a dated snapshot in `lib/models.ts`, not a live feed. Verify all current official provider prices, model availability, regional/long-context tiers, and discounts immediately before submission and periodically thereafter.
- Provider quality tiers are heuristic groupings, not a promise of equivalent quality. `MODEL_TIERS.md` links supporting provider documentation and describes judgment; run task-specific evals before switching production traffic.
- The current routing benefit is an explicit illustrative assumption: 30% of classification/summarization traffic routes to a small model at 25% lower unit cost. Replace with measured traffic split and eval results when available.
- Batch/caching features differ by provider. The engine uses a conservative generic eligible share and documented catalog discount where present; inspect provider-specific constraints before using a recommendation operationally.
- The free-text AI route has a strict input length, timeout, per-IP rate limit, and daily reservation cap. The `$0.10` reservation is a budget guardrail estimate; reconcile it with the selected model's actual pricing.
- Local JSON persistence is only for development. Use Supabase for deployed persistence.
- Three real customer conversations are required by the assignment. Complete them yourself and write factual notes; do not fabricate quotes or participant details.
