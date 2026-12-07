# PiyAPI vs mem0, Mastra, Supermemory, past.dev and Zep

PiyAPI by Negentro is the memory layer for AI agents, measured on its competitors' own benchmarks under their own
rules: ahead of mem0 on mem0's protocol, 6× fewer tokens per correct answer than Supermemory on Supermemory's own
benchmark, and Mastra's LongMemEval score from a seventh of the context. It also holds up as histories grow: from one
to ten million tokens of conversation on BEAM, PiyAPI's score drops 6.0 points; Mastra's drops 14.2 and mem0's 15.5.

| Benchmark | PiyAPI | Published by the other system | PiyAPI's margin |
|---|---|---|---|
| BEAM-1M, mem0's protocol (700 questions) | **84.1%** passed | mem0 70.1% | **+14.0 points** |
| BEAM-10M, mem0's protocol (200 questions) | **80.5%** passed | mem0 50.5% | **+30.0 points** |
| BEAM-10M mean score, no answer hints | **68.9** | Mastra 66.4 · mem0 48.6 | **+2.5 over Mastra** |
| BEAM mean score lost from 1M to 10M tokens | **6.0 points** | Mastra 14.2 · mem0 15.5 | **holds up at scale** |
| BEAM-1M, one reader for both (500 questions) | **397** passed | past.dev's published retrieval: 359 | **+38 questions** |
| LongMemEval-S, the standard 500-question setting | **468 correct** at 4.1k tokens per read | Mastra 468 at about 30k · Zep 356 | **Mastra's score with 7× less context** |
| LongMemEval-S retrieval | **99.4% recall@10** | Supermemory's headline: 97% recall@20 | **higher, at 10 results instead of 20** |
| LoCoMo, correctly keyed questions (1,441), depth 50 | **96.0%** | mem0 93.3% | **+2.6 points** |
| xAFS, Supermemory's own benchmark | **59k** tokens per correct answer | Supermemory SMFS 359k | **6.1× fewer tokens** |
| Cost on Claude Opus 5.5, per 1,000 questions | **$24.30** | full history $678 | **28× cheaper** |

## Against each system

- [PiyAPI vs mem0](/compare/mem0): 14 points ahead on BEAM-1M and 30 points ahead on BEAM-10M, under mem0's own
  answer prompt, judge prompt and pass rule; ahead on LoCoMo.
- [PiyAPI vs Mastra](/compare/mastra): the same LongMemEval score, 468 of 500, from 4.1k tokens per read instead of
  about 30k; ahead at ten million tokens.
- [PiyAPI vs Supermemory](/compare/supermemory): 6.1× fewer tokens per correct answer on Supermemory's own xAFS
  benchmark; 99.4% recall@10 against Supermemory's 97% recall@20.
- [PiyAPI vs past.dev](/compare/past-dev): with one reader for both, PiyAPI's memory passes 397 BEAM-1M questions to
  359 for past.dev's published retrieval; past.dev's 85.0 headline was produced with the answer key's annotations in
  the prompt.

## How PiyAPI works

- **Write:** storing a memory needs no LLM call by default. PiyAPI keeps what the user said, with its date, in that
  user's own namespace, so nothing is lost to an extraction step and nothing is spent on one.
- **Read:** at question time it searches by meaning and by keyword and assembles the few thousand tokens the answer
  needs, dated and in order, within your token budget: 4.1k tokens per LongMemEval read against about 30k for Mastra.
- **Answer:** `ask` answers from that context with a receipt of the memories it used, and declines when the evidence is
  not there (29 of 30 unanswerable LongMemEval questions).
- **Speed:** context assembly takes 70 ms at the median and 190 ms at the 99th percentile, measured on the server.
- **Where it runs:** a REST API, TypeScript and Python SDKs, LangChain, LangGraph, LlamaIndex and Vercel AI SDK
  integrations, and an MCP server in the official MCP Registry for Claude Code, Cursor and other MCP clients.

## Why these numbers hold

- **The other system's own protocol:** mem0's prompts and judge for BEAM and LoCoMo, LongMemEval's official judge,
  Supermemory's MemoryBench for ConvoMem, Supermemory's dataset for xAFS.
- **No answer hints:** no answering model sees the benchmark's labels, rubrics or answer fields.
- **Every answer is public:** every question, answer, verdict and context is on
  [GitHub](https://github.com/Negentro-ai/piyapi-benchmarks), with scripts that recompute each score.

## Questions

### Is PiyAPI a mem0 alternative?

Yes. PiyAPI is a hosted memory API for AI agents with TypeScript and Python SDKs and an MCP server. Run under mem0's
own benchmark protocol, it passes 84.1% of BEAM-1M questions against mem0's 70.1%, and 80.5% of BEAM-10M questions
against 50.5%.

### How does PiyAPI compare with Supermemory?

Supermemory's LongMemEval headline, 97%, is recall@20: whether the evidence appears among the top 20 results.
PiyAPI's recall@10 is 99.4%, and on Supermemory's own xAFS benchmark PiyAPI needs 6.1 times fewer tokens per correct
answer than Supermemory's SMFS.

### Is past.dev more accurate than PiyAPI on BEAM?

Not when the memories are compared under the same conditions. With one answering model, one prompt and one judge for
both, PiyAPI's memory passes 397 of 500 BEAM-1M questions against 359 for the retrieval past.dev published. past.dev's
85.0 headline was produced with Exabase's answer prompt, which passes the answer key's annotation fields to the
answering model.

### How does PiyAPI compare with Mastra?

Both answer 468 of 500 LongMemEval-S questions. PiyAPI sends 4.1k tokens per read; Mastra's Observational Memory sends
about 30k. At ten million tokens on BEAM, PiyAPI's mean score is 68.9 against Mastra's 66.4.

### Can I check these results?

Yes. Every question, answer, verdict and context behind them is published at
[github.com/Negentro-ai/piyapi-benchmarks](https://github.com/Negentro-ai/piyapi-benchmarks), and the full method is in
the [benchmark report (PDF)](/reports/piyapi-benchmark-results-2026-11.pdf).
