# Pricing sources

All listed prices are USD per 1 million tokens unless otherwise stated. Snapshot checked 2026-12-16. Provider prices, model IDs, regions, long-context tiers, cache TTLs, and promotions change; verify the official pages before submission and before making purchasing decisions. The code uses list rates, not tax, FX, negotiated enterprise rates, or regional uplifts.

## OpenAI

- `gpt-6.3-astra`: input $8 / output $40; cached input $0.40 — https://developers.openai.com/api/docs/pricing — checked 2026-12-16.
- `gpt-6.2-sol`: input $2 / output $10; cached input $0.10 — https://developers.openai.com/api/docs/pricing — checked 2026-12-16.
- `gpt-6-luna`: input $0.10 / output $0.50; cached input $0.01 — https://developers.openai.com/api/docs/pricing — checked 2026-12-16.
- Batch: model-specific discounted rates are shown on the official pricing page; calculator uses 50% only where the catalog marks batch discount support — same URL — checked 2026-12-16.

## Anthropic

- `claude-fable-5-2`: input $8 / output $40; cache read $0.20; 5-minute cache write $10 — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-16.
- `claude-sonnet-5-5`: input $2 / output $10; cache read $0.10; 5-minute cache write $2.50 — same URL — checked 2026-12-16.
- `claude-haiku-5-5`: input from $0.10 / output from $0.50; prompt-size-specific rates apply — same URL — checked 2026-12-16.
- Batch processing: 50% discount on eligible model token rates — https://claude.com/platform/api — checked 2026-12-16.

## Google Gemini

- `gemini-3.1-pro`: input $3.60 / output $21.60 for the surfaced priority/global price tier; context-size and processing tier affect price — https://cloud.google.com/model-garden/pricing — checked 2026-12-16.
- `gemini-3.8-flash`: input $1.35 / output $8.10 in the promotional tier shown through 2026-12-31-2026; confirm post-promotion rates — same URL — checked 2026-12-16.
- `gemini-2.0-flash-lite`: input $0.075 / output $0.30; batch $0.0375 / $0.15 in the published table — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-16.
- Cached input and batch prices are model/endpoint specific; consult the official table rather than extrapolating across models.

## Mistral

- `mistral-large-4`: input $0.70 / output $2.10 — https://docs.mistral.ai/inference/pricing — checked 2026-12-16.
- `mistral-small-4`: input $0.15 / output $0.60; cached input $0.015 — same URL — checked 2026-12-16.
- `ministral-3-3b`: input $0.10 / output $0.10; cached input $0.01 — same URL — checked 2026-12-16.

## DeepSeek

- `deepseek-v4-pro`: off-peak input $0.66 / output $1.98; cache-hit input $0.022 — https://deepseek.ai/pricing — checked 2026-12-16.
- `deepseek-v4.1-flash`: off-peak input $0.15 / output $0.60; cache-hit input $0.003 — same URL — checked 2026-12-16.
- DeepSeek documents peak-hour pricing at double off-peak rates in its rate card. Current calculator values use off-peak rates and do not yet estimate time-of-day mix — same URL — checked 2026-12-16.

## Hosted open-weight models on Groq

- `openai/gpt-oss-120b`: input $0.33 / output $0.71 — https://console.groq.com/docs/models — checked 2026-12-16.
- `qwen/qwen3.8-27b`: input $0.80 / output $4.00 — same URL — checked 2026-12-16.
- `openai/gpt-oss-20b`: input $0.17 / output $0.36 — same URL — checked 2026-12-16.
- Groq batch pricing documentation describes a 50% discount for supported models and states batch does not stack with prompt caching — https://console.groq.com/docs/batch — checked 2026-12-16.

## Notes

The model catalog is intentionally an editable, dated snapshot in `lib/models.ts`. Some model pricing features vary by context length, region, batch eligibility, cache TTL, and provider plan. The current engine is a planning estimate rather than a provider invoice emulator. Do not treat every discount as universally available on every listed model.
