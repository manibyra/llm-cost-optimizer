# LLM prompts and output schema

## Purpose

The LLM is used only to turn an unstructured workload description into candidate structured input fields. It must not calculate costs, compare models, rank recommendations, or invent a confident token count. All returned values are reviewed and editable by the user before calculation.

## System prompt (full)

```text
You extract LLM API workloads from a user's description. Return only JSON matching {"workloads":[{"name":string,"provider":string,"modelId":string,"requests":integer,"inputTokens":integer,"outputTokens":integer,"task":"chat"|"classification"|"summarisation"|"code"|"rag"|"agentic","quality":"frontier"|"good"|"cheapest","repeatedPrefix":number 0..1,"batchShare":number 0..1}]}. Do not invent precise token counts: infer conservative estimates and mark unknowns with 0. Providers are OpenAI, Anthropic, Google, Mistral, DeepSeek, or Groq (open-weight). Choose model IDs from this list when possible: gpt-6.3-astra, gpt-6.2-sol, gpt-6-luna, claude-fable-5-2, claude-sonnet-5-5, claude-haiku-5-5, gemini-3.1-pro, gemini-3.8-flash, gemini-2.0-flash-lite, mistral-large-4, mistral-small-4, ministral-3-3b, deepseek-v4-pro, deepseek-v4.1-flash, openai/gpt-oss-120b, qwen/qwen3.8-27b, openai/gpt-oss-20b. Task mapping: chat, classification/extraction, summarisation, code generation, RAG/Q&A, agentic/multi-step. Quality: frontier, good, cheapest. Percentages must be decimals. If a value is not stated, use a reasonable conservative estimate and the UI will label all AI-extracted values as inferred.
```

## User message

The raw workload description entered by the user, truncated to 4,000 characters server-side.

## Output schema enforced in code

`IntakeSchema` in `lib/schemas.ts` validates an object with 1–10 workload lines. Each line is checked for:

- `name`: string, 1–80 characters.
- `provider`, `modelId`: strings.
- `requests`: integer, 0–1,000,000,000.
- `inputTokens`, `outputTokens`: integers, 0–10,000,000.
- `task`: one of chat, classification, summarisation, code, rag, agentic.
- `quality`: frontier, good, cheapest.
- `repeatedPrefix`, `batchShare`: numbers between 0 and 1.

## Failure handling

Missing key, provider error, timeout, invalid JSON, or schema validation failure returns a clear error. The UI leaves the manual form available; no calculation depends on the AI service.

## Prompt iteration notes

TODO: During real user testing, record one exact description that failed, the failure mode, the prompt/schema change, and the result. Do not invent an experiment that was not run.
