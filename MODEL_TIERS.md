# Model quality tiers by task type

These are first-pass routing heuristics, not objective quality equivalence claims. A tier is a candidate filter; it does not guarantee that two models produce equivalent outputs. Teams should run task-specific golden-set evaluations before production routing. Provider model documentation supports capability and positioning; final tier placement includes engineering judgment.

| Provider / model | Tier | Best-fit task types | Evidence / basis | Judgment note |
|---|---|---|---|---|
| OpenAI GPT-6.3 Astra | Frontier | Chat, code, RAG, agentic | https://developers.openai.com/api/docs/models | Flagship reasoning/capability tier; higher cost is treated as frontier. |
| OpenAI GPT-6.2 Sol | Balanced | Chat, code, RAG, summarization | https://developers.openai.com/api/docs/models | Mid-tier general model; validate on domain tasks. |
| OpenAI GPT-6 Luna | Economy | Classification, extraction, summarization, simple chat | https://developers.openai.com/api/docs/models | Lowest-cost model in this catalog; use only for constrained tasks after evals. |
| Claude Fable 5.2 | Frontier | Agentic, code, complex chat, RAG | https://platform.claude.com/docs/en/models/overview | Provider describes demanding reasoning and long-horizon agentic work. |
| Claude Sonnet 5.5 | Balanced | Code, chat, RAG, summarization | https://platform.claude.com/docs/en/models/overview | Provider positions it as high-performance everyday coding/agent model. |
| Claude Haiku 5.5 | Economy | Classification, extraction, summarization, simple chat | https://platform.claude.com/docs/en/models/overview | Provider positions it as fastest/cost-effective; verify task accuracy. |
| Gemini 3.1 Pro | Frontier | Complex chat, code, RAG, agentic | https://cloud.google.com/vertex-ai/generative-ai/docs/models | Pro family is treated as top reasoning tier; task benchmarks still required. |
| Gemini 3.8 Flash | Balanced | Chat, code, RAG, summarization | https://ai.google.dev/gemini-api/docs/models | Flash speed/cost position suggests balanced tier. |
| Gemini 2.0 Flash Lite | Economy | Classification, extraction, summarization | https://ai.google.dev/gemini-api/docs/models | Lite family is treated as low-cost tier; model lifecycle must be rechecked. |
| Mistral Large 4 | Frontier | Complex chat, code, RAG, agentic | https://docs.mistral.ai/models/ | Large family treated as higher-capability tier. |
| Mistral Small 4 | Balanced | Chat, code, RAG, summarization | https://docs.mistral.ai/models/ | Small family is lower-cost generalist. |
| Ministral 3 3B | Economy | Classification, extraction, summarization | https://docs.mistral.ai/models/ | Small parameter class used for narrow high-volume tasks. |
| DeepSeek V4-Pro | Frontier | Reasoning, code, agentic, complex RAG | https://deepseek.ai/pricing | Higher-priced Pro variant treated as top tier; validate benchmarks independently. |
| DeepSeek V4.1-Flash | Balanced | Chat, extraction, summarization, RAG | https://deepseek.ai/pricing | Flash positioned as high-volume workhorse; task fit remains workload-specific. |
| DeepSeek V4.1-Flash economy route | Economy | Classification, extraction, summarization | https://deepseek.ai/pricing | Same model ID as balanced tier, intentionally retained as a task-specific lowest tier. |
| Groq GPT-OSS 120B | Frontier | Complex chat, code, RAG, agentic | https://console.groq.com/docs/models | Hosted open-weight flagship size; benchmark locally before frontier substitution. |
| Groq Qwen 3.8 27B | Balanced | Chat, code, RAG, summarization | https://console.groq.com/docs/models | Mid-sized open model; judged balanced by size/capability. |
| Groq GPT-OSS 20B | Economy | Classification, extraction, summarization | https://console.groq.com/docs/models | Lower-cost/smaller sibling; use for simple tasks after evals. |

## Benchmarking plan

Before a real production switch, evaluate each task against a representative labelled dataset and compare exact-match/F1 for extraction/classification, factuality and citation accuracy for RAG, pass@k or unit-test pass rate for code, and human preference/task completion for chat and agentic work. Track latency and failure rate as well as quality. Public leaderboards such as https://lmarena.ai/ and https://artificialanalysis.ai/ can inform model selection, but do not replace workload-specific tests.
