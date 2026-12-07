# PiyAPI vs past.dev

past.dev publishes the items its memory retrieved for every BEAM question: the retrieval behind the benchmark's top
published score. That lets us hold everything else fixed and compare the memories alone, with one answering model
(Claude Haiku 5.5), one prompt and one judge for both. PiyAPI's memory passes 38 more of 500 questions.

| BEAM-1M, conversations 3–27, one reader for both | PiyAPI | past.dev's published retrieval |
|---|---|---|
| Questions passed (of 500) | **397** | 359 |
| Mean rubric score | **70.3** | 64.7 |
| Event ordering and summaries, at the same context size (of 100) | **65** | 38 |
| Margin | **+38 questions; +5.7 rubric points (95% CI 3.1 to 8.1)** | |

## How the headline scores were produced

past.dev's 85.0 on BEAM-10M runs Exabase's published answer prompt unchanged. That prompt passes the answer key's
annotation fields to the answering model: the ability being tested, the rubric items, the points in time, why a question
is unanswerable ([exabase_prompts.py](https://github.com/pastdotdev/benchmarks/blob/main/beam/exabase_prompts.py)). One
model, gpt-5.6-luna, both answers and judges. The fields are worth a great deal: with the same reader and contexts, they
alone raised our own BEAM-10M score from 45.9 to 75.4.

PiyAPI's BEAM results use no annotation fields: 84.1% of BEAM-1M and 80.5% of BEAM-10M questions passed under mem0's
protocol, and a BEAM-10M mean score of 68.9.

## Check it

Both systems' answers and verdicts, and a script that recounts 397 and 359:
[2026-10-24_beam_memory_vs_memory](https://github.com/Negentro-ai/piyapi-benchmarks/tree/main/2026-10-24_beam_memory_vs_memory).
Method: [benchmark report (PDF)](/reports/piyapi-benchmark-results-2026-11.pdf).
