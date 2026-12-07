# PiyAPI benchmark results

*November 2026. Every number below comes from the [PiyAPI benchmark results report (PDF)](public/reports/piyapi-benchmark-results-2026-11.pdf); the
[research page](https://www.negentro.tech/research) shows them benchmark by benchmark.*

**84.1% on BEAM-1M** · **93.6% on LongMemEval-S** · **99.4% recall@10** · **96.0% on LoCoMo** · **97% fewer tokens than the full history**

Five long-term memory benchmarks, run without answer hints and under each competitor's own protocol. PiyAPI leads
mem0 by 14 points on BEAM-1M and by 30 at ten million tokens, matches Mastra's LongMemEval score with a seventh of the
context, and needs 6× fewer tokens per correct answer than Supermemory on Supermemory's own benchmark.

| Benchmark (questions) | PiyAPI | Compared with | Margin | Basis |
|---|---|---|---|---|
| BEAM-1M (700) | **84.1%** passed | mem0 70.1% | **+14.0 points**; ahead in 29 of 35 conversations | mem0's answer prompt, judge prompt and pass rule; PiyAPI read by Claude Sonnet 5.5, mem0 by gpt-5 |
| BEAM-10M (200) | **80.5%** passed | mem0 50.5% | **+30.0 points**; ahead in all 10 conversations | as above; from 1M to 10M tokens PiyAPI drops 3.6 points, mem0 19.6 |
| BEAM-1M, memory against memory (500) | **397** passed | past.dev 359 | **+38 questions**; rubric +5.7 (95% CI 3.1 to 8.1) | one reader (Claude Haiku 5.5), one prompt and one judge for both; past.dev's published retrieval |
| LongMemEval-S (500) | **93.6%** correct, 4.1k tokens per read | Mastra 93.6%, about 30k tokens | **same score, 7× less context** | official judge; gpt-5-mini reads, gpt-5 on the 64 questions where two reads differ |
| LongMemEval-S retrieval (470) | **99.4%** recall@10, **98.5%** recall@5 | naive vector search 98.1%, 96.8% | **+13.2 points** on the exact evidence turn in the top 5 | LongMemEval's own retrieval metric; same memories and embedder |
| LoCoMo, correctly keyed (1,441) | **96.0%** at retrieval depth 50 | mem0 93.3% | **+2.6 points**; 68 questions only PiyAPI answers, 30 only mem0 | mem0's judge prompt; judge models differ |
| ConvoMem (2,843) | **95.6%**; 99.4% of facts recalled | no vendor result published | | Supermemory's MemoryBench protocol |
| xAFS (102) | **59k** tokens per correct answer | Supermemory SMFS 359k | **6.1× fewer tokens** | Supermemory's benchmark and its headline metric |
| Token cost on Claude (120) | **4.5k** tokens per question | full history 168k | **97.3% fewer**; $24.30 against $678 per 1,000 questions on Claude Opus 5.5 | exact Claude token counts; model bill without prompt caching |

Counting answers longer than mem0's 4,096-token budget as failed, BEAM is 81.1% and 76.5%. The LongMemEval score is
replayed from recorded answers, and the same two-read routing ships as an opt-in `/ask` setting. LoCoMo's depth 50 was
chosen on its own questions. Full method and every caveat:
[PiyAPI benchmark results (PDF)](public/reports/piyapi-benchmark-results-2026-11.pdf) · [negentro.tech/research](https://www.negentro.tech/research) · [every answer and verdict on GitHub](https://github.com/Negentro-ai/piyapi-benchmarks)

## BEAM: the largest lead at the largest scale

BEAM is the only public memory benchmark at a million and ten million tokens of conversation. Under mem0's own answer
prompt, judge prompt and pass rule, PiyAPI passes **84.1%** of 700 BEAM-1M questions against mem0's 70.1%, and
**80.5%** of 200 BEAM-10M questions against 50.5%. From one to ten million tokens PiyAPI loses 3.6 points; mem0 loses
19.6. PiyAPI is ahead in 29 of 35 one-million-token conversations and in all 10 ten-million-token ones.

**Is the lead the memory or the model?** We tested it. past.dev published the items its memory retrieved for every
BEAM question, the retrieval behind the benchmark's top published score. With one reader (Claude Haiku 5.5), one prompt
and one judge for both, PiyAPI's memory passes **397 of 500** held-out BEAM-1M questions against **359** (rubric +5.7
points, 95% CI 3.1 to 8.1).

No reader saw BEAM's ability labels, rubrics or answer fields. Some published BEAM scores pass those fields to the
answering model: past.dev's 85.0 runs Exabase's published prompt, which does. With the same reader and contexts, the
fields alone raised our own BEAM-10M score from 45.9 to 75.4.

## LongMemEval-S: Mastra's score with a seventh of the context

All 500 questions of the benchmark's standard setting, the one mem0, Mastra, Supermemory and Zep report, graded by
the benchmark's official judge. PiyAPI answers **468 (93.6%)**: gpt-5-mini reads the
context `/ask` returns twice, and gpt-5 re-reads the 64 questions where the two answers differ. Mastra's Observational
Memory also answers 468 with the same answering model, from about 30k tokens per question; PiyAPI sends **4.1k per
read**. By category PiyAPI leads on user facts (69 of 70 against 67), assistant recall (56 of 56 against 53) and
multi-session synthesis (117 against 116), and declines 29 of 30 unanswerable questions.

**Retrieval.** Recall@K is LongMemEval's own retrieval metric: an evidence session among the first K results.

| | PiyAPI | Naive vector search (same memories, same embedder) |
|---|---|---|
| recall@1 | **93.2%** | 86.4% |
| recall@5 | **98.5%** | 96.8% |
| recall@10 | **99.4%** | 98.1% |
| Exact evidence turn in the top 5 | **94.7%** | 81.5% |
| Exact evidence turn in the top 20 | **98.5%** | 94.5% |
| Every evidence turn within 3.5k tokens of context | **94.9%** | 43.6% |

Evidence reaches the model's context for 99.6% of answerable questions, and the newest value reaches it on all 72
knowledge updates. Recall is not accuracy: it asks whether the right memory was found, not whether the final answer
was right. Some vendors headline recall at 20; items and definitions differ between systems, so recall figures are not
like-for-like.

## LoCoMo: scored on the questions with correct answers

An independent audit found 99 of LoCoMo's 1,540 gold answers wrong. On the 1,441 correctly keyed questions PiyAPI
answers **96.0%** at retrieval depth 50 (95.0% at the default depth); mem0's own released answers score 93.3%. Where
only one system is right, it is PiyAPI 68 times and mem0 30 (+2.6 points, exact McNemar p = 0.0002). On the full key,
wrong answers included, PiyAPI scores 94.4% against 91.6% in mem0's own file.

## ConvoMem and xAFS: Supermemory's protocols

On ConvoMem's 2,843 questions under Supermemory's MemoryBench protocol, PiyAPI answers **95.6%**, recalls **99.4%** of
the facts asked about and keeps changing facts current in 751 of 759 questions. No memory vendor has published a
result under this protocol.

On xAFS, Supermemory's own benchmark, the headline metric is tokens per correct answer. One PiyAPI context call needs
**59k**, against 359k for Supermemory's SMFS and 766k for filesystem tools: **6.1× fewer** than SMFS. One call
answers 83.3% of questions; merged with two agents on PiyAPI's file API, 89.2%.

## Tokens and cost

On 120 LongMemEval-S questions, measured with exact Claude token counts, a full history is 167,947 tokens and PiyAPI's
context 4,513: **97.3% fewer**, never less than 96.1%. Without a warm prompt cache, the model bill per 1,000 questions
falls from $678 to $24.30 on Claude Opus 5.5, from $338 to $11.30 on Sonnet 5.5 and from $85.30 to $0.69 on Haiku 5.5.
Caching narrows the gap to 5 to 28 times at ten questions per cached history; PiyAPI's own running costs are not
included.

## How we measure

- Each competitor's own protocol: mem0's prompts and judge for BEAM and LoCoMo, the official judge for LongMemEval,
  Supermemory's MemoryBench for ConvoMem, Supermemory's dataset for xAFS.
- No answer hints: no reader sees benchmark labels, rubrics or answer fields.
- The model that reads PiyAPI's context is named beside every score, and so is the comparison system's.
- Every LongMemEval question was examined during development, so those scores count as tuned; BEAM-10M was part of
  the development set.

Every question, answer, verdict and context behind these results is published at
[github.com/Negentro-ai/piyapi-benchmarks](https://github.com/Negentro-ai/piyapi-benchmarks), with checksums and scripts that recompute every score without
calling a model. Read the full method, every caveat and what is still being measured in the
[report](public/reports/piyapi-benchmark-results-2026-11.pdf).
