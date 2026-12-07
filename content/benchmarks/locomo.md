# PiyAPI on LoCoMo: 96.0% on the correctly keyed questions

LoCoMo (Maharana et al., ACL 2024) asks 1,540 questions over ten long conversations. An independent audit found 99 of
its gold answers wrong, so we score both the 1,441 correctly keyed questions and the full key. Under mem0's judge
prompt, at retrieval depth 50:

| LoCoMo | PiyAPI | mem0 | PiyAPI's margin |
|---|---|---|---|
| Correctly keyed questions (1,441) | **96.0%** | 93.3% | **+2.6 points** |
| Full answer key (1,540) | **94.4%** | 91.6% | **+2.8 points** |
| Questions only one system answers | **68** | 30 | |

## By category, full key

| Category | PiyAPI | mem0 |
|---|---|---|
| Single-hop (841) | **815** | 776 |
| Temporal (321) | **305** | 298 |
| Multi-hop (282) | **265** | 263 |

## Check it

Every question, answer and verdict for both systems:
[2026-11-18_vendor_parity](https://github.com/Negentro-ai/piyapi-benchmarks/tree/main/2026-11-18_vendor_parity).
The audit: [locomo-audit](https://github.com/dial481/locomo-audit). Method:
[benchmark report (PDF)](/reports/piyapi-benchmark-results-2026-11.pdf).
