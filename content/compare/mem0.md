# PiyAPI vs mem0

mem0 publishes its benchmark protocol and its per-question results. We ran PiyAPI under that exact protocol, mem0's
answer prompt, judge prompt and pass rule, with no answer hints on either side. The lead grows with the size of the
history: 14 points at one million tokens, 30 points at ten million.

| Benchmark, mem0's protocol | PiyAPI | mem0 | PiyAPI's margin |
|---|---|---|---|
| BEAM-1M, 700 questions | **84.1%** passed | 70.1% | **+14.0 points** |
| BEAM-10M, 200 questions | **80.5%** passed | 50.5% | **+30.0 points** |
| BEAM-10M, mean score | **68.9** | 48.6 | **+20.3** |
| LoCoMo, 1,441 correctly keyed questions, retrieval depth 50 | **96.0%** | 93.3% | **+2.6 points** |
| LoCoMo, full answer key (1,540), depth 50 | **94.4%** | 91.6% | **+2.8 points** |

## Where the lead comes from

- **Scale:** from one to ten million tokens PiyAPI loses 3.6 points; mem0 loses 19.6.
- **Breadth:** PiyAPI passes more questions than mem0 in 29 of 35 BEAM-1M conversations and in all 10 BEAM-10M
  conversations.
- **Abilities:** on BEAM-1M, contradiction resolution 64 against 34, event ordering 61 against 42, knowledge updates 63
  against 46 and abstention 54 against 39 (of 70 each).
- **Question by question:** on LoCoMo's correctly keyed questions, 68 are answered only by PiyAPI and 30 only by mem0.
- **Lean context:** a median of 5.4k tokens per BEAM-1M question.

## The same memory with one reader

To show the lead is the memory and not the model, we also held the answering model fixed against past.dev, whose
retrieval is behind the top published BEAM score: with one reader, one prompt and one judge for both, PiyAPI's memory
passes 397 of 500 BEAM-1M questions against 359.

## Check it

Every question, mem0's answer, PiyAPI's answer and both verdicts:
[2026-11-18_vendor_parity](https://github.com/Negentro-ai/piyapi-benchmarks/tree/main/2026-11-18_vendor_parity).
Method: [benchmark report (PDF)](/reports/piyapi-benchmark-results-2026-11.pdf).
