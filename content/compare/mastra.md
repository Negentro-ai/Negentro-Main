# PiyAPI vs Mastra

Mastra's Observational Memory and PiyAPI reach the same LongMemEval score. PiyAPI gets there with a seventh of the
context, and it scores higher at ten million tokens.

| Measure | PiyAPI | Mastra Observational Memory |
|---|---|---|
| LongMemEval-S, correct of 500 (official judge) | **468** | 468 |
| Context per read | **4.1k tokens** | about 30k tokens |
| User facts (of 70) | **69** | 67 |
| Assistant recall (of 56) | **56** | 53 |
| Multi-session synthesis (of 133) | **117** | 116 |
| Knowledge updates (of 78) | 75 | 75 |
| BEAM-10M mean score, no answer hints | **68.9** (Claude Sonnet 5.5 answering) | 66.4 (Claude Opus 5.5 answering) |

## What a seventh of the context means

Every read of a 30k-token context is paid for in input tokens and in latency. PiyAPI sends the few thousand tokens an
answer needs, with their dates, so the same score costs a fraction of the model bill. Across LongMemEval-S PiyAPI's
retrieval reaches 99.4% recall@10, and evidence reaches the context for 99.6% of answerable questions.

## Works with any stack

PiyAPI is a hosted memory API: call it over REST, from the TypeScript and Python SDKs, or through its MCP server, from
any agent framework.

## Check it

Every LongMemEval answer and official label:
[2026-11-28_longmemeval_s_routed](https://github.com/Negentro-ai/piyapi-benchmarks/tree/main/2026-11-28_longmemeval_s_routed).
Mastra's figures: [LongMemEval](https://mastra.ai/research/observational-memory) ·
[BEAM](https://mastra.ai/research/observational-memory-beam). Method:
[benchmark report (PDF)](/reports/piyapi-benchmark-results-2026-11.pdf).
