# PiyAPI vs Supermemory

Supermemory's LongMemEval headline, 97%, is recall@20: whether the evidence appears somewhere in the top 20 results.
PiyAPI's recall@10 is 99.4%. On Supermemory's own benchmark, xAFS, PiyAPI needs 6.1 times fewer tokens per correct
answer.

| Measure | PiyAPI | Supermemory |
|---|---|---|
| LongMemEval-S retrieval | **99.4% recall@10** · 98.5% recall@5 | 97% recall@20 (its headline) |
| xAFS, tokens per correct answer (Supermemory's benchmark) | **59k** | SMFS 359k |
| ConvoMem, Supermemory's MemoryBench protocol (2,843 questions) | **95.6%** correct · 99.4% of facts recalled | not published |

## Recall is not the answer

Recall measures whether the right memory was found. Answer accuracy measures whether the user got the right answer.
PiyAPI reports both: 99.4% recall@10, and 468 of 500 LongMemEval-S questions answered correctly under the official
judge with gpt-5-mini, a small, inexpensive model, from 4.1k tokens of context per read.

## Fewer tokens for every answer

xAFS, which Supermemory released, scores memory systems by tokens per correct answer over personal file systems. One
PiyAPI context call needs 59k tokens per correct answer, against 359k for Supermemory's SMFS and 766k for plain
filesystem tools.

## Check it

Every xAFS and ConvoMem answer and verdict:
[2026-11-18_vendor_parity](https://github.com/Negentro-ai/piyapi-benchmarks/tree/main/2026-11-18_vendor_parity) ·
LongMemEval contexts, answers and evidence coverage:
[2026-10-26_longmemeval_s_full500](https://github.com/Negentro-ai/piyapi-benchmarks/tree/main/2026-10-26_longmemeval_s_full500).
Method: [benchmark report (PDF)](/reports/piyapi-benchmark-results-2026-11.pdf).
