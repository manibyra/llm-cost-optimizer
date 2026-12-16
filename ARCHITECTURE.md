# Architecture

## System diagram

```mermaid
flowchart TD
  A[Visitor] --> B[Next.js workload UI]
  B --> C[Browser localStorage draft]
  B --> D[/api/intake/]
  D --> E[IP limiter + daily budget]
  E --> F[LLM provider: JSON extraction]
  F --> G[Zod validation]
  G --> B
  B --> H[Deterministic cost engine]
  H --> I[Results + lever chart]
  I --> J[/api/reports/]
  J --> K[(Supabase reports)]
  I --> L[/api/leads/]
  L --> M[(Supabase leads)]
  L --> N[Resend transactional email]
  O[Public /report/:id] --> P[Public report API]
  P --> K
  O --> Q[Dynamic OG image]
```

## Data flow

1. The browser collects one or more typed workload lines or sends a plain-English description to `/api/intake`.
2. The server bounds input length, applies IP throttling and reserves estimated AI spend before calling the configured provider.
3. The provider returns JSON. The server validates every workload with Zod; invalid data, timeout, provider errors, or missing configuration produce a clear manual-entry fallback.
4. The user reviews/edits extracted fields. The UI labels extracted values as inferred.
5. `/api/reports` calculates a report using deterministic TypeScript only, then persists it. No LLM sees or controls the cost arithmetic.
6. Results show current spend, recommended model, alternatives, per-lever savings, monthly/annual totals, and assumptions.
7. Optional lead capture stores contact metadata and sends a Resend email with the report link.
8. Public report routes remove email/company and provide Open Graph/Twitter metadata plus a dynamically rendered image.

## Stack choices

- Next.js App Router + React + TypeScript: server routes for secrets and public share pages in one deployable app.
- Zod: runtime validation at the untrusted AI boundary and lead form.
- Supabase Postgres: durable reports/leads plus atomic RPC-based request throttling and budget reservations.
- Resend: transactional report delivery.
- Recharts: lever-contribution visualization.
- Vitest: deterministic unit tests for the cost engine and intake schemas.

## Cost and latency bounds

- AI is used only for plain-English extraction. Cost calculations and model ranking are local deterministic code.
- Description is capped at 4,000 characters; request rate is capped per IP; the call times out after 15 seconds.
- The server reserves an estimated $0.02 per intake call against a configurable $5/day cap by default. In Supabase deployments, the RPC serializes reservations. Configure the reservation to be at least the worst-case expected call cost and monitor actual provider usage.
- Manual entry is always available and no AI request is needed to calculate a report.
- Service credentials remain in server environment variables.

## Scaling to 10,000 reports/day

- Move report creation to a queue and generate report IDs before background work where appropriate.
- Add a CDN/cache layer for immutable public reports and OG images; use database indexes and retention policies.
- Replace process-local fallback throttling with the included Supabase atomic RPC or a dedicated distributed limiter; fail closed on limiter/budget service outages.
- Add observability for p50/p95 route latency, AI failures, budget reservations vs actual cost, email delivery, and report conversions.
- Add provider price ingestion with human-reviewed versioning and model catalog snapshots per report.
- Partition/archive high-volume event data and load test database connection pooling.
```
