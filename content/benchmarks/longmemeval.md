# PiyAPI on LongMemEval-S: 468 of 500, 99.4% recall@10, 4.1k tokens per read

LongMemEval (Wu et al., ICLR 2025) asks 500 questions about facts, preferences, updates and dates spread across chat
histories of about 104k tokens each. LongMemEval-S is the benchmark's standard setting: all 500 questions, the setting
mem0, Mastra, Supermemory and Zep report. Graded by the benchmark's official judge, PiyAPI answers **468 of 500
(93.6%)**: the same score as Mastra's Observational Memory, from 4.1k tokens of context per read instead of about 30k.

| Measure | PiyAPI |
|---|---|
| Correct answers, official judge | **468 of 500 (93.6%)** |
| Context per read | **4.1k tokens** (the full history averages 104k) |
| recall@10, LongMemEval's retrieval metric | **99.4%** |
| recall@5 | **98.5%** |
| Evidence in the context the model reads | **99.6%** of answerable questions |
| Newest value on knowledge updates | **72 of 72** |
| Unanswerable questions correctly declined | **29 of 30** |
| Model bill, per 1,000 questions | **$5.21** |

## By category

| Category | PiyAPI | Mastra |
|---|---|---|
| User facts (70) | **69** | 67 |
| Assistant recall (56) | **56** | 53 |
| Multi-session synthesis (133) | **117** | 116 |
| Knowledge updates (78) | 75 | 75 |

## Recall and accuracy

Some memory products headline recall, such as Supermemory's 97% recall@20: whether the evidence appears among the
top 20 results. PiyAPI's recall@10 is 99.4%. Its answer accuracy, 468 of 500, comes from gpt-5-mini, a small and
inexpensive model, reading the context PiyAPI returns.

## Check it

Every read, every re-read, every official label and a script that reproduces 468 from them:
[2026-11-28_longmemeval_s_routed](https://github.com/Negentro-ai/piyapi-benchmarks/tree/main/2026-11-28_longmemeval_s_routed).
The context PiyAPI returned for each question:
[2026-10-26_longmemeval_s_full500](https://github.com/Negentro-ai/piyapi-benchmarks/tree/main/2026-10-26_longmemeval_s_full500).
Method: [benchmark report (PDF)](/reports/piyapi-benchmark-results-2026-11.pdf).
