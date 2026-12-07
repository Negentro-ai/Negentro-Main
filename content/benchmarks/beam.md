# PiyAPI on BEAM: 84.1% at one million tokens, 80.5% at ten million

BEAM (Tavakoli et al., ICLR 2026) is the only public memory benchmark at one and ten million tokens of conversation:
700 questions over 35 one-million-token conversations and 200 over 10 ten-million-token ones, testing ten abilities.
Under mem0's published protocol, with no answer hints, PiyAPI with Claude Sonnet 5.5 answering:

| BEAM | PiyAPI | mem0 | PiyAPI's margin |
|---|---|---|---|
| BEAM-1M, questions passed | **84.1%** (589 of 700) | 70.1% | **+14.0 points** |
| BEAM-10M, questions passed | **80.5%** (161 of 200) | 50.5% | **+30.0 points** |
| BEAM-10M, mean score | **68.9** | 48.6 | **+20.3** |
| Pass rate lost from 1M to 10M tokens | **3.6 points** | 19.6 points | |
| Mean score lost from 1M to 10M tokens | **6.0 points** | 15.5 points (Mastra: 14.2) | |

PiyAPI is ahead of mem0 in 29 of 35 one-million-token conversations and in all 10 ten-million-token conversations.

## Ahead at ten million tokens, without answer hints

Several published BEAM scores pass the answer key's annotation fields (the ability tested, rubric items, dates) to the
answering model: past.dev's 85.0 runs Exabase's published prompt, which does, and so do Exabase M-1 (68.0) and
Hindsight (64.1). With the same reader and contexts, those fields alone raised our own BEAM-10M score from 45.9 to
75.4. Without them, PiyAPI's BEAM-10M mean score is **68.9**: above Exabase and Hindsight with their fields, and above
Mastra's Observational Memory (66.4, with Claude Opus 5.5 answering).

## The memory, not the model

With one answering model (Claude Haiku 5.5), one prompt and one judge for both, PiyAPI's memory passes **397 of 500**
BEAM-1M questions against **359** for the retrieval past.dev published, the retrieval behind the benchmark's top
published score ([PiyAPI vs past.dev](/compare/past-dev)). The lead is largest where many facts must be assembled: event ordering and summaries, 65 of 100
against 38 at the same context size.

## By ability, BEAM-1M

| Ability (70 questions each) | PiyAPI | mem0 |
|---|---|---|
| Instruction following | **68** | 62 |
| Contradiction resolution | **64** | 34 |
| Knowledge update | **63** | 46 |
| Event ordering | **61** | 42 |
| Information extraction | **59** | 53 |
| Abstention | **54** | 39 |
| Temporal reasoning | **51** | 47 |

## Check it

Every question, answer and verdict:
[2026-11-18_vendor_parity](https://github.com/Negentro-ai/piyapi-benchmarks/tree/main/2026-11-18_vendor_parity) and
[2026-10-24_beam_memory_vs_memory](https://github.com/Negentro-ai/piyapi-benchmarks/tree/main/2026-10-24_beam_memory_vs_memory).
Method: [benchmark report (PDF)](/reports/piyapi-benchmark-results-2026-11.pdf).
