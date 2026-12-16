# Automated tests

Run all tests with `npm test` (Vitest).

| File | Test coverage |
|---|---|
| `tests/cost-engine.test.ts` | Current token cost; quality-tier filtering; caching math; batch math; sequential non-double-counting; non-negative savings; monthly/annual totals; zero-volume handling. |
| `tests/intake.test.ts` | Valid structured workload; invalid task; ratio bounds; negative volume rejection; empty intake rejection. |

There are 13 automated assertions: 8 cost-engine tests and 5 intake schema tests. The cost engine test explicitly verifies that savings levers apply to the remaining balance rather than each discount being independently applied to the original spend.

```bash
npm test
```

The GitHub Actions workflow also runs lint, type-check, and tests on pushes to `main` and pull requests. Add route-level integration tests for Supabase, Resend, abuse limits, and public PII stripping before production launch.
