// @ts-nocheck
import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import {
	BEAM,
	BEAM_MVM,
	CONVOMEM,
	LME_RECALL,
	LOCOMO,
	LONGMEMEVAL,
	REPORT_PAGES,
	REPORT_PDF,
	TOKENS,
	XAFS,
} from "@/data/benchmarks"
import { BENCHMARKS_REPO_URL } from "@/lib/links"

/*
 * /research: PiyAPI's benchmark results, November 2026 (report version 1.1).
 *
 * Every figure is quoted from the report served at REPORT_PDF ("PiyAPI benchmark results")
 * or from the per-benchmark reports it cites; headline figures come from
 * src/data/benchmarks.ts. Where a comparison system used another reader or judge, the
 * text says so beside the number, as the report does.
 */

const C = {
	white: 0xffffff,
	aura: 0xf9f8ff,
	lavender: 0xeccdf5,
	gayo: 0x765dfb,
	indigo: 0x4846ac,
}

const pctText = (v) => `${v.toFixed(1)}%`
/** PiyAPI's margin in percentage points, e.g. "+14.0 points". */
const lead = (ours, theirs) => `+${(ours - theirs).toFixed(1)} points`
/** How many times fewer tokens, e.g. "13×". */
const times = (theirs, ours) => `${Math.round(theirs / ours)}×`

/* Results at a glance: the report's opening table, row for row. */
const GLANCE = [
	{
		name: "BEAM-1M",
		questions: "700",
		ours: pctText(BEAM.piyapi.m1),
		oursNote: `pass rate, Claude Sonnet 5.5 reader; ${pctText(BEAM.piyapiWithin4096.m1)} within mem0's 4,096-token budget`,
		lead: `${lead(BEAM.piyapi.m1, BEAM.mem0.m1)} over mem0`,
		theirs: `mem0 ${pctText(BEAM.mem0.m1)}`,
		theirsNote: "gpt-5 reader",
		basis:
			"mem0's prompt, judge prompt and pass rule; no hints on either side; readers and judge models differ",
	},
	{
		name: "BEAM-10M",
		questions: "200",
		ours: pctText(BEAM.piyapi.m10),
		oursNote: `pass rate; ${pctText(BEAM.piyapiWithin4096.m10)} within the budget; mean rubric ${BEAM.hintFreeMeanM10}`,
		lead: `${lead(BEAM.piyapi.m10, BEAM.mem0.m10)} over mem0`,
		theirs: `mem0 ${pctText(BEAM.mem0.m10)}`,
		theirsNote: `mean 48.6; Exabase ${BEAM.hintAssistedMeanM10.exabase.toFixed(1)} and Hindsight ${BEAM.hintAssistedMeanM10.hindsight} mean, with hints`,
		basis: "as above; Exabase and Hindsight used other readers and judges",
	},
	{
		name: "LongMemEval-S",
		questions: "500",
		ours: pctText(LONGMEMEVAL.pct),
		oursNote: `${LONGMEMEVAL.correct} correct; two gpt-5-mini reads, gpt-5 on the ${LONGMEMEVAL.escalated} where they differ; 4.1k tokens per read`,
		lead: `Mastra's score from ${LONGMEMEVAL.lessContextThanMastra}× less context`,
		theirs: `Mastra ${pctText(LONGMEMEVAL.mastraPct)}`,
		theirsNote: `${LONGMEMEVAL.mastraCorrect} correct; gpt-5-mini, about 30k tokens`,
		basis: `the official judge for both: the same score from ${LONGMEMEVAL.lessContextThanMastra}× less context per read`,
	},
	{
		name: "LongMemEval-S retrieval",
		questions: `${LME_RECALL.answerable} answerable`,
		ours: pctText(LME_RECALL.sessionAt10),
		oursNote: `recall@10, LongMemEval's own retrieval metric; ${pctText(LME_RECALL.sessionAt5)} at 5; evidence in the 3.8k-token context for ${pctText(LME_RECALL.evidenceInContextPct)}`,
		lead: `${lead(LME_RECALL.at5, LME_RECALL.naiveAt5)} on the exact turn, top 5`,
		theirs: `Naive vector ${pctText(LME_RECALL.naiveSessionAt10)}`,
		theirsNote: "the same memories and embedder, ranked by cosine similarity",
		basis:
			"retrieval recall, not answer accuracy; other vendors' recall figures count their own items",
	},
	{
		name: "LoCoMo, correctly keyed",
		questions: "1,441",
		ours: pctText(LOCOMO.auditedDepth50Pct),
		oursNote: `retrieval depth 50; ${pctText(LOCOMO.auditedPct)} at the default depth`,
		lead: `+${(((LOCOMO.depth50OnlyPiyapi - LOCOMO.depth50OnlyMem0) / LOCOMO.auditedQuestions) * 100).toFixed(1)} points over mem0`,
		theirs: `mem0 ${pctText(LOCOMO.mem0AuditedPct)}`,
		theirsNote: "mem0's own answers",
		basis:
			"mem0's judge prompt; judge models differ; depth 50 was chosen on these questions",
	},
	{
		name: "ConvoMem",
		questions: "2,843",
		ours: pctText(CONVOMEM.pct),
		oursNote: "as judged",
		lead: `${pctText(CONVOMEM.factsPct)} of facts recalled`,
		theirs: "None",
		theirsNote: "no vendor has published under this protocol",
		basis: "short histories: a test of the answer pipeline, not of search",
	},
	{
		name: "xAFS",
		questions: "102 of 110",
		ours: "59k",
		oursNote: `tokens per correct answer at ${pctText(XAFS.oneCallPct)} (one call); ${pctText(XAFS.pipelinePct)} at 205k (pipeline)`,
		lead: `${XAFS.fewerTokensThanSmfs}× fewer tokens than SMFS`,
		theirs: "SMFS 359k",
		theirsNote: `${pctText(XAFS.smfsPct)}; filesystem tools ${pctText(XAFS.fsToolsPct)} at 766k (Supermemory's own report)`,
		basis:
			"Supermemory's benchmark, whose headline metric is tokens per correct answer; accuracy within about ±6 points",
	},
]

/*
 * Deep dives. `cats` rows are [name, PiyAPI correct, comparison correct or null, out of].
 * BEAM rows are the report's per-ability counts (Sonnet 5.5 vs mem0's published file);
 * LoCoMo rows are on the full answer key; ConvoMem rows have no comparison system.
 */
const DIVES = [
	{
		id: "beam-1m",
		name: "BEAM-1M",
		tab: pctText(BEAM.piyapi.m1),
		meta: "700 questions · 35 conversations of about one million tokens · median context 5.4k tokens",
		desc: "The only public memory benchmark at this scale, and PiyAPI's widest lead: ahead of mem0 in 29 of 35 conversations. Ten abilities, two questions each per conversation, graded with mem0's own rubric judge prompt and pass rule.",
		kpis: [
			["PiyAPI · Claude Sonnet 5.5", pctText(BEAM.piyapi.m1)],
			["mem0 · gpt-5, published run", pctText(BEAM.mem0.m1)],
			["Lead over mem0", lead(BEAM.piyapi.m1, BEAM.mem0.m1)],
		],
		compare: {
			caption: "Questions passed, by ability (70 each)",
			ours: "PiyAPI",
			theirs: "mem0",
		},
		cats: [
			["Instruction following", 68, 62, 70],
			["Preference following", 67, 68, 70],
			["Contradiction resolution", 64, 34, 70],
			["Knowledge update", 63, 46, 70],
			["Event ordering", 61, 42, 70],
			["Information extraction", 59, 53, 70],
			["Abstention", 54, 39, 70],
			["Multi-session reasoning", 53, 52, 70],
			["Temporal reasoning", 51, 47, 70],
			["Summarization", 49, 48, 70],
		],
		note: "Ahead in 29 of 35 conversations (4 tied, 2 behind); 137 questions only PiyAPI passes against 39 only mem0. Counting answers longer than mem0's 4,096-token budget as failed: 81.1%. Two query rules written on the development split act on contradiction and ordering questions, which carry half of the lead; conversations 3–35, the closest to held out, score 84.7%.",
	},
	{
		id: "beam-10m",
		name: "BEAM-10M",
		tab: pctText(BEAM.piyapi.m10),
		meta: "200 questions · 10 conversations of about ten million tokens",
		desc: "Ten times the history, and the lead widens: from one to ten million tokens PiyAPI drops 3.6 points and mem0 drops 19.6. PiyAPI is ahead in all 10 conversations.",
		kpis: [
			["PiyAPI · Claude Sonnet 5.5", pctText(BEAM.piyapi.m10)],
			["mem0 · gpt-5, published run", pctText(BEAM.mem0.m10)],
			["Lead over mem0", lead(BEAM.piyapi.m10, BEAM.mem0.m10)],
		],
		compare: {
			caption: "Questions passed, by ability (20 each)",
			ours: "PiyAPI",
			theirs: "mem0",
		},
		cats: [
			["Instruction following", 20, 18, 20],
			["Knowledge update", 20, 16, 20],
			["Preference following", 18, 19, 20],
			["Contradiction resolution", 18, 5, 20],
			["Event ordering", 18, 3, 20],
			["Summarization", 18, 11, 20],
			["Information extraction", 15, 11, 20],
			["Abstention", 15, 8, 20],
			["Temporal reasoning", 12, 4, 20],
			["Multi-session reasoning", 7, 6, 20],
		],
		note: "Within mem0's 4,096-token budget: 76.5%. The mean rubric score without hints, 68.9, is above Exabase's 68.0 and Hindsight's 64.1, both produced with BEAM's annotation fields in the prompt. BEAM-10M was part of PiyAPI's development set.",
	},
	{
		id: "longmemeval",
		name: "LongMemEval-S",
		tab: pctText(LONGMEMEVAL.pct),
		meta: "500 questions · histories of about 104k tokens · official judge",
		desc: `Questions about facts, preferences, updates and dates spread across long chat histories. gpt-5-mini reads the context /ask returns twice; gpt-5 re-reads the ${LONGMEMEVAL.escalated} questions where the two answers differ.`,
		kpis: [
			["PiyAPI · routed reads", pctText(LONGMEMEVAL.pct)],
			["Mastra · gpt-5-mini, same judge", pctText(LONGMEMEVAL.mastraPct)],
			["Context per read", "4.1k vs 30k"],
		],
		compare: {
			caption: "Correct by category, 500 questions",
			ours: "PiyAPI",
			theirs: "Mastra",
		},
		cats: LONGMEMEVAL.categories,
		bars: {
			caption:
				"Context sent to the reader per question (tokens; shorter is better)",
			rows: [
				[
					"PiyAPI",
					LONGMEMEVAL.tokensPerRead,
					"4.1k",
					true,
					`${LONGMEMEVAL.correct} of 500 correct`,
				],
				[
					"Mastra Observational Memory",
					LONGMEMEVAL.mastraTokens,
					"about 30k",
					false,
					`${LONGMEMEVAL.mastraCorrect} of 500 correct`,
				],
				[
					"The whole history",
					LONGMEMEVAL.fullHistoryTokens,
					"104k",
					false,
					"average LongMemEval-S history",
				],
			],
		},
		note: "The same 468 of 500 as Mastra's Observational Memory, from a seventh of the context per read: ahead on user facts, assistant recall and multi-session synthesis, level on knowledge updates, behind on preferences and dates, and 29 of 30 unanswerable questions correctly declined. The score is replayed from recorded answers; the same routing ships as an opt-in /ask setting, and the report also gives the one-read result. Re-judging identical answers moves a score by 1 to 3 questions. Every question was examined during development, so these scores count as tuned.",
	},
	{
		id: "longmemeval-recall",
		name: "LongMemEval-S recall",
		tab: pctText(LME_RECALL.sessionAt10),
		meta: `${LME_RECALL.answerable} answerable questions · LongMemEval's retrieval metric · the same memories and embedder on both sides`,
		desc: "Accuracy also depends on the model that reads. Recall measures the memory alone: does the evidence reach the model?",
		kpis: [
			["Recall@10", pctText(LME_RECALL.sessionAt10)],
			["Recall@5", pctText(LME_RECALL.sessionAt5)],
			[
				"Evidence in the 3.8k-token context",
				pctText(LME_RECALL.evidenceInContextPct),
			],
		],
		compare: {
			caption: "Share of answerable questions (%)",
			ours: "PiyAPI",
			theirs: "Naive vector search",
			percent: true,
		},
		cats: [
			["Recall@1", LME_RECALL.sessionAt1, LME_RECALL.naiveSessionAt1, 100],
			["Recall@3", LME_RECALL.sessionAt3, LME_RECALL.naiveSessionAt3, 100],
			["Recall@5", LME_RECALL.sessionAt5, LME_RECALL.naiveSessionAt5, 100],
			["Recall@10", LME_RECALL.sessionAt10, LME_RECALL.naiveSessionAt10, 100],
			[
				"Exact evidence turn in the top 5",
				LME_RECALL.at5,
				LME_RECALL.naiveAt5,
				100,
			],
			[
				"Exact evidence turn in the top 20",
				LME_RECALL.at20,
				LME_RECALL.naiveAt20,
				100,
			],
			[
				"Every evidence turn in 3.5k tokens",
				LME_RECALL.allIn3500Tokens,
				LME_RECALL.naiveAllIn3500Tokens,
				100,
			],
		],
		note: "Recall@K is LongMemEval's own retrieval metric: an evidence session among the first K results. The exact-turn rows ask for the turn that holds the answer, where PiyAPI's lead is widest. Naive vector search ranks the same stored memories with the same embedder by cosine similarity; at the same 3.5k-token size, the context /ask packs holds every evidence turn more than twice as often (94.9% against 43.6%). On knowledge updates the newest value reaches the context 72 of 72 times. Supermemory's earlier 97% headline was recall at 20; items and definitions differ between systems, so recall figures are not like-for-like.",
	},
	{
		id: "locomo",
		name: "LoCoMo",
		tab: pctText(LOCOMO.auditedDepth50Pct),
		meta: "1,441 correctly keyed questions · 10 conversations",
		desc: `Scored on the 1,441 questions an independent audit found correctly keyed: 99 of LoCoMo's 1,540 gold answers are wrong. Where only one system answers correctly, it is PiyAPI ${LOCOMO.depth50OnlyPiyapi} times and mem0 ${LOCOMO.depth50OnlyMem0}.`,
		kpis: [
			["PiyAPI · depth 50", pctText(LOCOMO.auditedDepth50Pct)],
			["mem0's own answers", pctText(LOCOMO.mem0AuditedPct)],
			[
				"Only one system right",
				`${LOCOMO.depth50OnlyPiyapi} vs ${LOCOMO.depth50OnlyMem0}`,
			],
		],
		compare: {
			caption:
				"Correct by category at depth 50, full answer key (1,540 questions)",
			ours: "PiyAPI",
			theirs: "mem0",
		},
		cats: [
			["Single-hop", 815, 776, 841],
			["Temporal", 305, 298, 321],
			["Multi-hop", 265, 263, 282],
			["Open-domain", 69, 73, 96],
		],
		note: "Question by question the depth-50 lead is +2.6 points (exact McNemar p = 0.0002; +1.2 to +4.1 when whole conversations are resampled). At the default depth PiyAPI scores 95.0%. On the full key, wrong answers included, PiyAPI scores 94.4% at depth 50 and 93.2% at the default depth, against 91.6% in mem0's own file. Depth 50 was chosen on these questions, and mem0 leads on open-domain inference. PiyAPI was read and judged by Claude Haiku 5.5, mem0 by gpt-5, both under mem0's judge prompt.",
	},
	{
		id: "convomem",
		name: "ConvoMem",
		tab: pctText(CONVOMEM.pct),
		meta: "2,843 questions · Supermemory's MemoryBench protocol",
		desc: "No memory vendor has published a result under this protocol. PiyAPI recalls 99.4% of the facts asked about and keeps changing facts current in 751 of 759 questions. Graded with MemoryBench's type-specific judge prompts, checked word for word against its source.",
		kpis: [
			["PiyAPI · Claude Haiku 5.5", pctText(CONVOMEM.pct)],
			["Facts recalled", pctText(CONVOMEM.factsPct)],
			["Changing facts kept current", "751 of 759"],
		],
		single: { caption: "Correct by category, as judged" },
		cats: [
			["User facts", 412, null, 413],
			["Assistant facts", 539, null, 541],
			["Changing facts", 751, null, 759],
			["Implicit connections", 310, null, 319],
			["Preferences", 249, null, 269],
			["Abstention", 456, null, 542],
		],
		note: "Every one of the 126 misses was read: 94 are judge errors (85 of them correct abstentions), 8 reader errors, 6 artefacts of synthetic dates, 18 borderline and none a retrieval miss. A model did that audit, so 95.6% stands as the result. The histories are short (median 1,465 tokens): this tests the answer pipeline, not search. 95.6% is 2,717 of 2,843 as judged.",
	},
	{
		id: "xafs",
		name: "xAFS",
		tab: "59k",
		meta: "102 of 110 questions over personal file systems · Supermemory's benchmark",
		desc: `Supermemory's own benchmark, on its own headline metric, tokens per correct answer: one PiyAPI context call needs ${XAFS.fewerTokensThanSmfs}× fewer than Supermemory's SMFS and ${times(XAFS.fsToolsTokensPerCorrect, XAFS.oneCallTokensPerCorrect)} fewer than filesystem tools. One call answers 83.3% of questions; merged with two agents on PiyAPI's file API, 89.2%.`,
		kpis: [
			["PiyAPI, one call", "59k"],
			["Supermemory SMFS", "359k"],
			["Fewer tokens than SMFS", `${XAFS.fewerTokensThanSmfs}×`],
		],
		bars: {
			caption: "Tokens per correct answer (shorter is better)",
			rows: [
				[
					"PiyAPI, one call",
					XAFS.oneCallTokensPerCorrect,
					"59k",
					true,
					`${pctText(XAFS.oneCallPct)} correct`,
				],
				[
					"PiyAPI, pipeline",
					XAFS.pipelineTokensPerCorrect,
					"205k",
					true,
					`${pctText(XAFS.pipelinePct)} correct, mean of two runs`,
				],
				[
					"Supermemory SMFS",
					XAFS.smfsTokensPerCorrect,
					"359k",
					false,
					`${pctText(XAFS.smfsPct)} correct`,
				],
				[
					"Filesystem tools",
					XAFS.fsToolsTokensPerCorrect,
					"766k",
					false,
					`${pctText(XAFS.fsToolsPct)} correct`,
				],
			],
		},
		note: "Supermemory wrote the benchmark and gave its own system alone a path-scoped hint. Its figures were graded by Gemini 2.5 Pro, PiyAPI's by Claude Opus 5.5 (strict), on 102 of the 110 questions; with about 100 questions, accuracy differences within about ±6 points are noise.",
	},
]

const MEASURE = [
	{
		title: "No answer hints",
		figure: "45.9 → 75.4",
		figureNote:
			"what BEAM's annotation fields alone add to our own BEAM-10M score",
		body: "No reader sees a benchmark's ability labels, rubrics or answer fields, and every released reader prompt was checked for leaks. Some published BEAM scores pass those fields to the answering model; with the same reader and contexts they lift our own score by about 30 points, which is why we never use them.",
	},
	{
		title: "The competitor's own protocol",
		figure: "mem0 · MemoryBench",
		figureNote: "prompts, judges and pass rules, unchanged",
		body: "Against mem0 we run mem0's own answer prompt, judge prompt and pass rule from its public repository (commit 4b61c5d). ConvoMem uses Supermemory's MemoryBench prompts word for word, and LongMemEval the benchmark's official judge.",
	},
	{
		title: "Readers and judges named",
		figure: "Every number",
		figureNote: "carries its reader, judge and caveat",
		body: "Where our reader or judge differs from a competitor's, we say so beside the number. On BEAM, PiyAPI's answers were read by Claude Sonnet 5.5 and mem0's by gpt-5; a run of gpt-5 reading PiyAPI's released contexts under mem0's budget is under way.",
	},
	{
		title: "Recomputed by audit",
		figure: "0 model calls",
		figureNote: "to recompute every result",
		body: "A validity audit on 29 November recomputed every result from the per-question files, checked the counts against checksums and mem0's numbers against mem0's own files, and confirmed the judge prompts are the competitors' own. It found one error in a finished report, which was corrected.",
	},
]

const STEPS = [
	{
		n: "01",
		title: "Store every turn as written",
		body: "Conversations are stored turn by turn with their dates. On BEAM and LongMemEval no model ran at write time and embeddings were computed locally, so nothing was summarised away.",
	},
	{
		n: "02",
		title: "Search three ways at once",
		body: "Vector search over single turns and over whole memories runs beside keyword search, and the three are fused into one ranking.",
	},
	{
		n: "03",
		title: "Build a short, dated context",
		body: "The memories that matter reach the reader with their dates, oldest first, with standing instructions and a timeline where a question needs them: a median of 5.4k tokens on BEAM-1M and an average of 3.8k on LongMemEval-S.",
	},
	{
		n: "04",
		title: "Let any model answer",
		body: "One /ask call returns the context and the prompt, and any model can read it. These benchmarks used gpt-5-mini, Claude Haiku 5.5 and Claude Sonnet 5.5.",
	},
]

/* The report's own section titles. */
const TOC = [
	"Results at a glance",
	"Why published memory scores cannot be compared",
	"BEAM: the largest lead, at one and ten million tokens",
	"LongMemEval-S: Mastra's score from a seventh of the context",
	"LoCoMo: ahead of mem0 on the correctly keyed questions",
	"ConvoMem: 95.6%, and 99.4% of facts recalled",
	"xAFS: 6.1 times fewer tokens per correct answer than Supermemory",
	"Tokens and cost on Claude",
	"What is still being measured",
	"How these results were checked, and what changed",
]

const FAQ = [
	[
		"Which benchmark matters most for long-term memory?",
		"No single one. BEAM is the only public benchmark at one and ten million tokens of conversation, so it tests memory at the scale long-running agents reach. LongMemEval-S and LoCoMo test recall over shorter histories, ConvoMem tests the answer pipeline on short histories, and xAFS asks questions over personal files.",
	],
	[
		"How does PiyAPI score on BEAM?",
		"Under mem0's published protocol, PiyAPI with Claude Sonnet 5.5 as reader passes 84.1% of BEAM-1M and 80.5% of BEAM-10M questions; mem0 reports 70.1% and 50.5% with gpt-5. Counting answers longer than mem0's 4,096-token budget as failed, PiyAPI passes 81.1% and 76.5%.",
	],
	[
		"Is the BEAM lead the memory or the model?",
		"We tested it. past.dev published the items its memory retrieved for every BEAM question, the retrieval behind the benchmark's top published score (85.0). With Claude Haiku 5.5 reading and judging both sides and the prompt held equal, PiyAPI's memory passed 397 of 500 held-out BEAM-1M questions against 359 (rubric +5.7 points, 95% CI +3.1 to +8.1). Against mem0 the readers still differ, Claude for PiyAPI and gpt-5 for mem0; a run with gpt-5 reading PiyAPI's released contexts is under way.",
	],
	[
		"How many tokens does PiyAPI save?",
		"On 120 LongMemEval-S questions a full history is 167,947 Claude tokens and PiyAPI's context 4,513: 97.3% fewer, never less than 96.1%. Without a warm prompt cache the model bill per 1,000 questions falls from $678 to $24.30 on Claude Opus 5.5, from $338 to $11.30 on Sonnet 5.5 and from $85.30 to $0.69 on Haiku 5.5. Caching narrows the gap to 5–28× at ten questions per cached history, and PiyAPI's own running costs are not included.",
	],
	[
		"Which models read and judged the answers?",
		"On BEAM, Claude Sonnet 5.5 and Claude Haiku 5.5 read PiyAPI's context and Claude Haiku 5.5 judged with mem0's prompts; mem0's published run used gpt-5 for both. Even the smaller Haiku passes more questions than mem0 with gpt-5 (78.9% and 74.0%). A run with gpt-5 reading PiyAPI's released contexts is under way, so the two memories can also be compared with one reader. LongMemEval used gpt-5-mini, gpt-5 on the 64 questions where two reads differ, and the official judge; xAFS was judged strictly by Claude Opus 5.5.",
	],
	[
		"How accurate is PiyAPI on LongMemEval?",
		"468 of 500 (93.6%) on LongMemEval-S, graded by the official judge. gpt-5-mini reads a 4.1k-token context twice, and gpt-5 re-reads the 64 questions where the two answers differ. Mastra's Observational Memory also answers 468, from about 30k tokens. Retrieval is close to complete: recall@10 is 99.4% on LongMemEval's own metric, and evidence reaches the model's context for 99.6% of answerable questions.",
	],
	[
		"Is recall the same as accuracy?",
		"No. Recall asks whether the right memory was retrieved; accuracy asks whether the final answer was right, which also depends on the reading model and the judge. Some memory products headline recall: Supermemory's earlier 97% on LongMemEval was recall at 20. On LongMemEval's own retrieval metric PiyAPI's recall is 98.5% at 5 and 99.4% at 10; the exact evidence turn is in the top 20 search results for 98.5% of questions, evidence reaches the model's context for 99.6%, and answer accuracy is 93.6%. Items and definitions differ between systems, so recall figures are not like-for-like.",
	],
	[
		"Why score LoCoMo on 1,441 questions?",
		"An independent audit found 99 of LoCoMo's 1,540 gold answers wrong, which caps a truthful system near 93.6%. On the 1,441 questions with correct answers, PiyAPI answers 96.0% at retrieval depth 50 and 95.0% at the default depth; mem0's own answers score 93.3%. On the full key PiyAPI scores 93.2% and 94.4% against 91.6%.",
	],
	[
		"Do these results use answer hints?",
		"No. No reader sees BEAM's ability labels, rubrics or answer fields. Some published BEAM scores pass those fields to the answering model; with the same reader and contexts, they alone raised our own BEAM-10M score from 45.9 to 75.4.",
	],
	[
		"What is still being measured?",
		"One reader for both systems on BEAM, one judge from a third model family for both systems on LoCoMo and BEAM, repeated runs with no-memory and full-history baselines, and latency on hosted servers. Section 7 of the report has the details.",
	],
	[
		"Where can I read the full method?",
		"In the report: every number with its basis, the practices that make published memory scores hard to compare, and what is still being measured. Every question, answer, verdict and context behind the results is on GitHub at Negentro-ai/piyapi-benchmarks, with scripts that recompute each score without calling a model.",
	],
]

/* =================================================================== */
/*  Hooks                                                              */
/* =================================================================== */
const prefersReduced = () =>
	typeof window !== "undefined" &&
	window.matchMedia("(prefers-reduced-motion: reduce)").matches

function useInView(threshold = 0.3) {
	const ref = useRef(null)
	const [seen, setSeen] = useState(false)
	useEffect(() => {
		const el = ref.current
		if (!el) return
		const io = new IntersectionObserver(
			([e]) => e.isIntersecting && setSeen(true),
			{ threshold },
		)
		io.observe(el)
		return () => io.disconnect()
	}, [threshold])
	return [ref, seen]
}

// Seeded random so the 3D forms are identical on every load
function rng(seed) {
	let state = seed
	return () => {
		state = (state * 16807) % 2147483647
		return (state - 1) / 2147483646
	}
}

/**
 * Mounts a three.js scene into a div; pauses when off-screen.
 * setup(scene, camera) -> update(time, mouse, camera)
 */
function useThree(setup) {
	const ref = useRef(null)
	useEffect(() => {
		const el = ref.current
		if (!el) return
		let renderer: THREE.WebGLRenderer
		try {
			renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
		} catch {
			return // no WebGL: section still reads fine without it
		}
		renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
		renderer.outputColorSpace = THREE.SRGBColorSpace
		el.appendChild(renderer.domElement)

		const scene = new THREE.Scene()
		const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100)
		const update = setup(scene, camera)
		const mouse = { x: 0, y: 0 }
		const reduced = prefersReduced()

		const resize = () => {
			const { width, height } = el.getBoundingClientRect()
			renderer.setSize(width, height, false)
			camera.aspect = width / Math.max(height, 1)
			camera.updateProjectionMatrix()
			if (reduced) frame(1e4)
		}
		const onMove = (e) => {
			mouse.x = (e.clientX / window.innerWidth) * 2 - 1
			mouse.y = (e.clientY / window.innerHeight) * 2 - 1
		}

		let raf = 0
		let visible = true
		let t0 = null
		const frame = (now) => {
			if (t0 === null) t0 = now
			update(reduced ? 1e4 : (now - t0) / 1000, mouse, camera)
			renderer.render(scene, camera)
		}
		const loop = (now) => {
			frame(now)
			if (visible && !reduced) raf = requestAnimationFrame(loop)
		}

		const ro = new ResizeObserver(resize)
		ro.observe(el)
		const io = new IntersectionObserver(([e]) => {
			visible = e.isIntersecting
			cancelAnimationFrame(raf)
			if (visible && !reduced) raf = requestAnimationFrame(loop)
		})
		io.observe(el)
		window.addEventListener("pointermove", onMove, { passive: true })
		resize()
		raf = requestAnimationFrame(loop)

		return () => {
			cancelAnimationFrame(raf)
			ro.disconnect()
			io.disconnect()
			window.removeEventListener("pointermove", onMove)
			scene.traverse((o) => {
				o.geometry?.dispose()
				o.material?.dispose?.()
			})
			renderer.dispose()
			renderer.domElement.remove()
		}
	}, [setup])
	return ref
}

/* =================================================================== */
/*  3D hero                                                            */
/* =================================================================== */
const easeOut = (x) => 1 - (1 - x) ** 3

// Negentro logomark, traced from the brand guide.
// One row per dash: [x0, x1, y, halfThickness], normalized so the mark's radius is 1 (y points down).
const LOGOMARK = [
	[-0.3317, 0.5346, -0.8079, 0.0453],
	[-0.6587, -0.2076, -0.6897, 0.0465],
	[-0.0549, 0.7637, -0.5752, 0.0465],
	[-0.8687, 0.0095, -0.4618, 0.0453],
	[0.0859, 0.9308, -0.3425, 0.0453],
	[-0.9761, -0.1098, -0.2279, 0.0453],
	[0.1456, 1.0, -0.1158, 0.0453],
	[-1.0, -0.1384, 0.0, 0.0489],
	[0.1456, 1.0, 0.1169, 0.0465],
	[-0.9761, -0.1098, 0.2303, 0.0453],
	[0.0859, 0.9308, 0.3437, 0.0465],
	[-0.8687, 0.0095, 0.4642, 0.0453],
	[-0.0549, 0.7637, 0.5764, 0.0453],
	[-0.6587, -0.2053, 0.6897, 0.0442],
	[-0.3317, 0.5346, 0.8055, 0.0477],
]

// Hero: the logomark as a real globe. Every dash is a tube bent along a latitude of a sphere,
// so the front view matches the logo exactly; the back hemisphere carries a mirrored copy.
class LatitudeArc extends THREE.Curve {
	constructor(r, y, a0, a1) {
		super()
		this.r = r
		this.y = y
		this.a0 = a0
		this.a1 = a1
	}
	getPoint(t, target = new THREE.Vector3()) {
		const a = this.a0 + (this.a1 - this.a0) * t
		return target.set(Math.sin(a) * this.r, this.y, Math.cos(a) * this.r)
	}
}

function heroScene(scene, camera) {
	camera.position.set(0, 0, 9.8)
	scene.add(new THREE.HemisphereLight(0xffffff, 0xd9d3ff, 1.4))
	const key = new THREE.DirectionalLight(0xffffff, 2.8)
	key.position.set(3, 5, 6)
	scene.add(key)
	const rim = new THREE.DirectionalLight(C.lavender, 1.6)
	rim.position.set(-6, -1, -4)
	scene.add(rim)

	const S = 2.2 // globe radius
	// depth fog in the hero's background: the far side of the globe fades cleanly into white
	scene.fog = new THREE.Fog(0xffffff, 8.2, 13.2)
	const top = new THREE.Color(C.lavender)
	const mid = new THREE.Color(C.gayo)
	const bot = new THREE.Color(C.indigo)
	const rand = rng(7)
	const globe = new THREE.Group()
	scene.add(globe)
	const capGeo = new THREE.SphereGeometry(1, 16, 12)

	const dashes = []
	;[0, Math.PI].forEach((turn, back) => {
		LOGOMARK.forEach(([x0, x1, yn, hn], i) => {
			const y = -yn * S
			const r = Math.sqrt(Math.max(1 - yn * yn, 0.0001)) * S // ring radius at this latitude
			const thick = hn * S
			// front-view x -> angle on the ring (clamped at the silhouette)
			const ang = (x) => Math.asin(Math.max(-1, Math.min(1, (x * S) / r)))
			const a0 = ang(x0 + hn)
			const a1 = ang(x1 - hn)
			const k = (yn + 1) / 2
			const color =
				k < 0.5
					? top.clone().lerp(mid, k * 2)
					: mid.clone().lerp(bot, (k - 0.5) * 2)
			const mat = new THREE.MeshStandardMaterial({
				color,
				roughness: 0.3,
				metalness: 0.08,
			})
			const arc = new LatitudeArc(r, y, a0, a1)
			const g = new THREE.Group()
			g.add(
				new THREE.Mesh(new THREE.TubeGeometry(arc, 48, thick, 16, false), mat),
			)
			for (const t of [0, 1]) {
				const cap = new THREE.Mesh(capGeo, mat)
				cap.scale.setScalar(thick)
				arc.getPoint(t, cap.position)
				g.add(cap)
			}
			const holder = new THREE.Group() // rotates the back copy to the far side
			holder.rotation.y = turn
			holder.add(g)
			globe.add(holder)
			const side = (x0 + x1) / 2 < 0 ? -1 : 1
			const from = new THREE.Vector3(
				side * (7 + rand() * 4) * (back ? -1 : 1),
				(rand() - 0.5) * 0.8,
				0,
			)
			g.position.copy(from)
			g.visible = false
			dashes.push({
				g,
				from,
				delay: 0.15 + i * 0.05 + back * 0.35 + (side > 0 ? 0.06 : 0),
			})
		})
	})

	const tilt = { x: 0, y: 0 }
	const zero = new THREE.Vector3()

	return (t, mouse, cam) => {
		const wide = cam.aspect > 0.9
		globe.position.x = wide ? Math.min(0.35 * cam.aspect, 0.9) : 0
		globe.scale.setScalar(wide ? 1 : 0.92)

		for (const d of dashes) {
			const k = Math.min(Math.max((t - d.delay) / 1.2, 0), 1)
			const v = easeOut(k)
			d.g.visible = k > 0
			d.g.position.lerpVectors(d.from, zero, v)
		}

		// starts facing front so the logo reads, then turns slowly as a globe
		const spin = Math.max(t - 2.2, 0) * 0.28
		tilt.x += (mouse.y * 0.2 - tilt.x) * 0.04
		tilt.y += (mouse.x * 0.4 - tilt.y) * 0.04
		globe.rotation.x = 0.08 + tilt.x
		globe.rotation.y = spin + tilt.y
	}
}

/* =================================================================== */
/*  Small pieces                                                       */
/* =================================================================== */
const Arrow = () => (
	<svg
		className="rp-btn__dash"
		viewBox="0 0 24 24"
		width="16"
		height="16"
		fill="none"
		stroke="currentColor"
		strokeWidth="2"
		strokeLinecap="round"
		strokeLinejoin="round"
		aria-hidden="true"
	>
		<path d="M4 12h15M13 6l6 6-6 6" />
	</svg>
)

/** A link, or a button when `onClick` is given without `href`. */
function Btn({ kind = "primary", children, href, onClick, ...rest }) {
	if (onClick && !href) {
		return (
			<button
				type="button"
				className={`rp-btn rp-btn--${kind}`}
				onClick={onClick}
				{...rest}
			>
				{children}
				<Arrow />
			</button>
		)
	}
	return (
		<a
			className={`rp-btn rp-btn--${kind}`}
			href={href}
			onClick={onClick}
			{...rest}
		>
			{children}
			<Arrow />
		</a>
	)
}

const reportLink = { href: REPORT_PDF, target: "_blank", rel: "noopener" }
const dataLink = {
	href: BENCHMARKS_REPO_URL,
	target: "_blank",
	rel: "noopener",
}

/** A score drawn as a row of capsule dashes. */
function DashMeter({ value, max = 100, count = 50, run = true, delay = 0 }) {
	const filled = Math.round((value / max) * count)
	return (
		<div className="rp-meter" aria-hidden="true">
			{Array.from({ length: count }, (_, i) => (
				<i
					// biome-ignore lint/suspicious/noArrayIndexKey: a fixed row of identical dashes
					key={i}
					className={run && i < filled ? "is-on" : ""}
					style={{ transitionDelay: run ? `${delay + i * 14}ms` : "0ms" }}
				/>
			))}
		</div>
	)
}

/** Ability rows: PiyAPI's meter, with the comparison system as a tick on the same scale. */
function CategoryRows({ dive, run }) {
	const cmp = dive.compare
	return (
		<div className="rp-dd__cats">
			<div className="rp-cats__head">
				<span>{cmp ? cmp.caption : dive.single.caption}</span>
				{cmp && (
					<span className="rp-cats__keys" aria-hidden="true">
						<span>
							<i className="rp-key rp-key--ours" />
							{cmp.ours}
						</span>
						<span>
							<i className="rp-key rp-key--theirs" />
							{cmp.theirs}
						</span>
					</span>
				)}
			</div>
			{dive.cats.map(([name, ours, theirs, of], i) => {
				const o = (ours / of) * 100
				const t = theirs == null ? null : (theirs / of) * 100
				const label =
					t == null
						? `${name}: ${ours} of ${of}, ${o.toFixed(1)}%`
						: cmp.percent
							? `${name}: ${cmp.ours} ${o.toFixed(1)}%, ${cmp.theirs} ${t.toFixed(1)}%`
							: `${name}: ${cmp.ours} ${ours} of ${of} (${o.toFixed(1)}%), ${cmp.theirs} ${theirs} of ${of} (${t.toFixed(1)}%)`
				return (
					<div
						className={`rp-cat ${t == null ? "" : "rp-cat--cmp"}`}
						key={name}
						role="img"
						aria-label={label}
					>
						<span className="rp-cat__name">{name}</span>
						<div className="rp-meterwrap">
							<DashMeter value={o} count={40} run={run} delay={i * 70} />
							{t != null && <i className="rp-tick" style={{ left: `${t}%` }} />}
						</div>
						<span className="rp-num rp-cat__ours">{o.toFixed(1)}</span>
						{t != null && (
							<span className="rp-num rp-cat__theirs">{t.toFixed(1)}</span>
						)}
					</div>
				)
			})}
		</div>
	)
}

/** Token comparison: horizontal bars from one baseline, PiyAPI in the accent color. */
function TokenBars({ bars, run }) {
	const max = Math.max(...bars.rows.map((r) => r[1]))
	return (
		<div className="rp-bars">
			<p className="rp-cats__head">
				<span>{bars.caption}</span>
			</p>
			{bars.rows.map(([label, value, shown, ours, sub], i) => (
				<div
					className={`rp-bar ${ours ? "is-ours" : ""}`}
					key={label}
					role="img"
					aria-label={`${label}: ${shown} tokens, ${sub}`}
				>
					<div className="rp-bar__head">
						<span>{label}</span>
						<span className="rp-num">{shown}</span>
					</div>
					<div className="rp-bar__track">
						<div
							className="rp-bar__fill"
							style={{
								width: run ? `${Math.max((value / max) * 100, 1.2)}%` : "0%",
								transitionDelay: `${120 + i * 110}ms`,
							}}
						/>
					</div>
					<p className="rp-bar__sub">{sub}</p>
				</div>
			))}
		</div>
	)
}

/* The report's cover: the logomark with four headline figures. */
function ReportCover() {
	const rows = 11
	const figures = [
		[BEAM.piyapi.m1.toFixed(1), "BEAM-1M"],
		[BEAM.piyapi.m10.toFixed(1), "BEAM-10M"],
		[LOCOMO.auditedDepth50Pct.toFixed(1), "LoCoMo, correct key"],
		[CONVOMEM.pct.toFixed(1), "ConvoMem"],
	]
	return (
		<svg
			viewBox="0 0 640 360"
			className="rp-cover rp-cover--gayo"
			aria-hidden="true"
		>
			{Array.from({ length: rows }, (_, i) => {
				const y = 60 + i * 22
				const half =
					Math.sqrt(
						Math.max(
							1 - ((i - (rows - 1) / 2) / ((rows - 1) / 2 + 0.6)) ** 2,
							0,
						),
					) * 120
				const seam = Math.sin(i * 0.7) * 22
				return (
					// biome-ignore lint/suspicious/noArrayIndexKey: fixed rows of the logomark
					<g key={i}>
						<rect
							x={200 - half}
							y={y}
							width={Math.max(half + seam - 14, 10)}
							height="10"
							rx="5"
							className="c-w"
						/>
						<rect
							x={200 + seam + 6}
							y={y}
							width={Math.max(half - seam - 6, 10)}
							height="10"
							rx="5"
							className="c-w2"
						/>
					</g>
				)
			})}
			{figures.map(([value, name], i) => (
				<g key={name} transform={`translate(400 ${78 + i * 58})`}>
					<text className="c-big">{value}</text>
					<text y="20" className="c-small">
						{name}
					</text>
				</g>
			))}
		</svg>
	)
}

/* =================================================================== */
/*  Sections                                                           */
/* =================================================================== */
function Hero() {
	const canvas = useThree(heroScene)
	return (
		<section className="rp-hero">
			<div className="rp-hero__canvas" ref={canvas} aria-hidden="true" />
			<div className="rp-wrap rp-hero__grid">
				<div className="rp-hero__copy">
					<p className="rp-crumb">
						<span>Research</span>
						<span aria-hidden="true">·</span>
						<span>November 2026</span>
					</p>
					<h1 className="rp-display">PiyAPI benchmark results</h1>
					<p className="rp-lede">
						Five long-term memory benchmarks, measured without answer hints and
						under each competitor's own protocol. 30 points ahead of mem0 at ten
						million tokens, Mastra's LongMemEval score from a seventh of the
						context, 99.4% recall@10, and 6× fewer tokens per correct answer
						than Supermemory on its own benchmark.
					</p>
					<div className="rp-actions">
						<Btn {...reportLink}>Read the full report</Btn>
						<Btn kind="quiet" href="#results">
							See the results
						</Btn>
						<Btn kind="quiet" {...dataLink}>
							Every answer, on GitHub
						</Btn>
					</div>
					<p className="rp-compare">
						Compared one by one: <a href="/compare/mem0">PiyAPI vs mem0</a> ·{" "}
						<a href="/compare/mastra">vs Mastra</a> ·{" "}
						<a href="/compare/supermemory">vs Supermemory</a>
					</p>
				</div>
			</div>
			<div className="rp-wrap">
				<Ledger />
			</div>
		</section>
	)
}

function Ledger() {
	const [ref, seen] = useInView(0.3)
	const scores = [
		["BEAM-1M", BEAM.piyapi.m1],
		["BEAM-10M", BEAM.piyapi.m10],
		["LongMemEval-S", LONGMEMEVAL.pct],
		["LongMemEval-S recall@10", LME_RECALL.sessionAt10],
		["LoCoMo, correct key", LOCOMO.auditedDepth50Pct],
		["ConvoMem", CONVOMEM.pct],
	]
	const tokens = [
		["PiyAPI", LONGMEMEVAL.tokensPerRead, "4.1k", true],
		["Mastra", LONGMEMEVAL.mastraTokens, "about 30k", false],
		["The whole history", LONGMEMEVAL.fullHistoryTokens, "104k", false],
	]
	return (
		<div className="rp-ledger" ref={ref}>
			<div className="rp-ledger__scores">
				<p className="rp-ledger__title">PiyAPI's scores (%), no answer hints</p>
				{scores.map(([name, v], i) => (
					<div
						className="rp-ledger__row"
						key={name}
						role="img"
						aria-label={`${name}: ${v.toFixed(1)}%`}
					>
						<span className="rp-ledger__name">{name}</span>
						<DashMeter value={v} count={50} run={seen} delay={i * 110} />
						<span className="rp-num rp-ledger__val">{v.toFixed(1)}</span>
					</div>
				))}
			</div>
			<div className="rp-ledger__tokens">
				<p className="rp-ledger__title">
					Context per read on LongMemEval-S, same judge
				</p>
				{tokens.map(([name, v, shown, ours], i) => (
					<div
						className={`rp-tok ${ours ? "is-ours" : ""}`}
						key={name}
						role="img"
						aria-label={`${name}: ${shown} tokens`}
					>
						<div className="rp-tok__head">
							<span>{name}</span>
							<span className="rp-num">{shown}</span>
						</div>
						<div className="rp-tok__track">
							<div
								className="rp-tok__line"
								style={{
									width: seen
										? `${Math.max((v / LONGMEMEVAL.fullHistoryTokens) * 100, 3)}%`
										: "0%",
									transitionDelay: `${300 + i * 150}ms`,
								}}
							/>
						</div>
					</div>
				))}
				<p className="rp-ledger__foot">
					{LONGMEMEVAL.correct} of 500 correct for PiyAPI and{" "}
					{LONGMEMEVAL.mastraCorrect} for Mastra.
				</p>
			</div>
		</div>
	)
}

function Glance() {
	return (
		<section className="rp-section" id="results" aria-labelledby="glance-title">
			<div className="rp-wrap">
				<header className="rp-head rp-head--split">
					<h2 id="glance-title" className="rp-h2">
						Results at a glance
					</h2>
					<p className="rp-sub">
						Each number with what it is compared against and on what basis, as
						in the report.
					</p>
				</header>
				<div className="rp-glance">
					<table>
						<thead>
							<tr>
								<th scope="col">Benchmark</th>
								<th scope="col">PiyAPI</th>
								<th scope="col">Comparison</th>
								<th scope="col">Basis of the comparison</th>
							</tr>
						</thead>
						<tbody>
							{GLANCE.map((r) => (
								<tr key={r.name}>
									<th scope="row">
										<span className="rp-glance__name">{r.name}</span>
										<span className="rp-glance__q">
											{r.questions} questions
										</span>
									</th>
									<td>
										<span className="rp-num rp-glance__ours">{r.ours}</span>
										{r.lead && (
											<span className="rp-glance__lead">{r.lead}</span>
										)}
										<span className="rp-glance__note">{r.oursNote}</span>
									</td>
									<td>
										<span className="rp-glance__theirs">{r.theirs}</span>
										<span className="rp-glance__note">{r.theirsNote}</span>
									</td>
									<td className="rp-glance__basis">{r.basis}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>
		</section>
	)
}

function DeepDives() {
	const [idx, setIdx] = useState(0)
	const [ref, seen] = useInView(0.2)
	const d = DIVES[idx]
	return (
		<section className="rp-section rp-section--aura" aria-labelledby="dd-title">
			<div className="rp-wrap">
				<header className="rp-head">
					<h2 id="dd-title" className="rp-h2">
						Benchmark deep dives
					</h2>
					<p className="rp-sub">
						Ability by ability where the benchmark reports it, with the
						comparison system on the same scale.
					</p>
				</header>

				<div className="rp-dd" ref={ref}>
					<div className="rp-dd__index" role="tablist" aria-label="Benchmarks">
						{DIVES.map((x, i) => (
							<button
								key={x.id}
								type="button"
								role="tab"
								id={`dd-tab-${x.id}`}
								aria-controls="dd-panel"
								aria-selected={i === idx}
								tabIndex={i === idx ? 0 : -1}
								className={i === idx ? "is-active" : ""}
								onClick={() => setIdx(i)}
								onKeyDown={(e) => {
									const step =
										e.key === "ArrowDown" || e.key === "ArrowRight"
											? 1
											: e.key === "ArrowUp" || e.key === "ArrowLeft"
												? -1
												: 0
									if (!step) return
									e.preventDefault()
									const next = (i + step + DIVES.length) % DIVES.length
									setIdx(next)
									document.getElementById(`dd-tab-${DIVES[next].id}`)?.focus()
								}}
							>
								<span>{x.name}</span>
								<span className="rp-num">{x.tab}</span>
							</button>
						))}
					</div>

					<div
						className="rp-dd__panel"
						id="dd-panel"
						role="tabpanel"
						aria-labelledby={`dd-tab-${d.id}`}
						key={d.id}
					>
						<div className="rp-dd__top">
							<div>
								<h3 className="rp-h3">{d.name}</h3>
								<p className="rp-dd__meta">{d.meta}</p>
								<p className="rp-dd__desc">{d.desc}</p>
							</div>
							<dl className="rp-dd__kpis">
								{d.kpis.map(([label, value]) => (
									<div key={label}>
										<dt>{label}</dt>
										<dd className="rp-num">{value}</dd>
									</div>
								))}
							</dl>
						</div>

						{d.cats && <CategoryRows dive={d} run={seen} />}
						{d.bars && <TokenBars bars={d.bars} run={seen} />}

						<div className="rp-dd__foot">
							<p className="rp-dd__note">{d.note}</p>
							<Btn
								{...reportLink}
								aria-label={`Read the full report, including ${d.name}`}
							>
								Read the full report
							</Btn>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

/* Memory against memory: BEAM v2.0 held-out comparison (src/data/benchmarks.ts BEAM_MVM). */
const MVM_ROWS = {
	compare: {
		caption: "Questions passed, BEAM-1M conversations 3–27",
		ours: "PiyAPI",
		theirs: "past.dev",
	},
	cats: [
		[
			"All 500 questions",
			BEAM_MVM.piyapi,
			BEAM_MVM.pastdev,
			BEAM_MVM.questions,
		],
		[
			"Ordering and summaries, both at about 7.2k tokens",
			BEAM_MVM.listingSameTokens.piyapi,
			BEAM_MVM.listingSameTokens.pastdev,
			BEAM_MVM.listingSameTokens.of,
		],
		[
			"The other eight abilities",
			BEAM_MVM.otherEight.piyapi,
			BEAM_MVM.otherEight.pastdev,
			BEAM_MVM.otherEight.of,
		],
	],
}

function MemoryVsMemory() {
	const [ref, seen] = useInView(0.25)
	return (
		<section
			className="rp-section"
			id="memory-vs-memory"
			aria-labelledby="mvm-title"
		>
			<div className="rp-wrap">
				<header className="rp-head rp-head--split">
					<h2 id="mvm-title" className="rp-h2">
						Memory against memory
					</h2>
					<p className="rp-sub">
						Is a lead the memory or the model? On BEAM we held the model fixed
						and swapped only the memory.
					</p>
				</header>
				<div className="rp-dd__panel" ref={ref}>
					<div className="rp-dd__top">
						<div>
							<h3 className="rp-h3">PiyAPI against past.dev on BEAM-1M</h3>
							<p className="rp-dd__meta">
								500 held-out questions · Claude Haiku 5.5 reads and judges both
								sides
							</p>
							<p className="rp-dd__desc">
								past.dev published the exact items its memory retrieved for
								every BEAM question, the retrieval behind the benchmark's top
								published score ({BEAM_MVM.pastdevPublished.toFixed(1)}). That
								allows a test the leaderboard cannot run: the reader, the prompt
								and its per-question rules, the judge and the reading date all
								held equal, so only what each memory retrieved differs.
							</p>
						</div>
						<dl className="rp-dd__kpis">
							<div>
								<dt>PiyAPI passed</dt>
								<dd className="rp-num">{BEAM_MVM.piyapi}</dd>
							</div>
							<div>
								<dt>past.dev passed</dt>
								<dd className="rp-num">{BEAM_MVM.pastdev}</dd>
							</div>
							<div>
								<dt>Rubric lead, 95% CI</dt>
								<dd className="rp-num">
									+{BEAM_MVM.rubricDiff}{" "}
									<span className="rp-kpi__ci">
										+{BEAM_MVM.ciLow} to +{BEAM_MVM.ciHigh}
									</span>
								</dd>
							</div>
						</dl>
					</div>
					<CategoryRows dive={MVM_ROWS} run={seen} />
					<div className="rp-dd__foot">
						<p className="rp-dd__note">
							The gain is retrieval, not context length: held to past.dev's
							context size, PiyAPI still passes 65 of 100 ordering and summary
							questions against 38. On the other eight abilities the two are
							level. Under the annotation protocol behind past.dev's 85.0 the
							two are level at best: {BEAM_MVM.annotationProtocol.exactPrompt}{" "}
							with past.dev's exact prompt,{" "}
							{BEAM_MVM.annotationProtocol.tunedPrompt} with one we tuned. One
							run per cell, on conversations neither side's retrieval was
							developed on in this work (study version 2.0, 27 October 2026).
						</p>
					</div>
				</div>
			</div>
		</section>
	)
}

/* Token savings: the 21 October 2026 token study (src/data/benchmarks.ts TOKENS). */
const TOKEN_BARS = {
	caption: "Input tokens per question, exact Claude counts (shorter is better)",
	rows: [
		[
			"PiyAPI context",
			TOKENS.piyapi,
			"4.5k",
			true,
			`${TOKENS.fewerPct}% fewer, and never less than ${TOKENS.minFewerPct}% on any question`,
		],
		[
			"Full history",
			TOKENS.fullHistory,
			"168k",
			false,
			"every session of the user's history, sent whole",
		],
	],
}

const COSTS = [
	["Claude Opus 5.5", TOKENS.costCold.opus],
	["Claude Sonnet 5.5", TOKENS.costCold.sonnet],
	["Claude Haiku 5.5", TOKENS.costCold.haiku],
]

const usd = (v) =>
	`$${v < 1 ? v.toFixed(2) : v >= 100 ? v.toFixed(0) : v.toFixed(2)}`

function TokenSavings() {
	const [ref, seen] = useInView(0.25)
	const lowCorrect = Math.min(TOKENS.correct.haiku, TOKENS.correct.sonnet)
	const highCorrect = Math.max(TOKENS.correct.opus, TOKENS.correct.sonnet)
	return (
		<section
			className="rp-section rp-section--aura"
			id="tokens"
			aria-labelledby="tokens-title"
		>
			<div className="rp-wrap">
				<header className="rp-head rp-head--split">
					<h2 id="tokens-title" className="rp-h2">
						Remember everything. <span className="rp-accent">Send 3%.</span>
					</h2>
					<p className="rp-sub">
						Exact Claude token counts on {TOKENS.questions} LongMemEval-S
						questions, with Claude Haiku, Sonnet and Opus 5.5 reading PiyAPI's
						context.
					</p>
				</header>
				<div className="rp-dd__panel" ref={ref}>
					<dl className="rp-dd__kpis">
						<div>
							<dt>Fewer input tokens</dt>
							<dd className="rp-num">{TOKENS.fewerPct}%</dd>
						</div>
						<div>
							<dt>Lower model bill, no cache</dt>
							<dd className="rp-num">
								{TOKENS.costCold.opus.times}–{TOKENS.costCold.haiku.times}×
							</dd>
						</div>
						<div>
							<dt>Answered from PiyAPI's context</dt>
							<dd className="rp-num">
								{Math.round((lowCorrect / TOKENS.questions) * 100)}–
								{Math.round((highCorrect / TOKENS.questions) * 100)}%
							</dd>
						</div>
					</dl>
					<TokenBars bars={TOKEN_BARS} run={seen} />
					<div className="rp-cost">
						<p className="rp-cats__head">
							<span>
								Model bill per 1,000 questions, list prices, no warm prompt
								cache
							</span>
						</p>
						<table>
							<thead>
								<tr>
									<th scope="col">Reader</th>
									<th scope="col">Full history</th>
									<th scope="col">PiyAPI</th>
									<th scope="col">Saving</th>
								</tr>
							</thead>
							<tbody>
								{COSTS.map(([model, c]) => (
									<tr key={model}>
										<th scope="row">{model}</th>
										<td className="rp-num">{usd(c.full)}</td>
										<td className="rp-num rp-cost__ours">{usd(c.piyapi)}</td>
										<td>
											<span className="rp-tag">{c.times}× less</span>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
					<div className="rp-dd__foot">
						<p className="rp-dd__note">
							Token study of 21 October 2026, with a 4,000-unit context ceiling;
							model bill only, PiyAPI's own running costs not included. On 30
							paired questions Claude Haiku 5.5 answered {TOKENS.paired.piyapi}{" "}
							from PiyAPI's context and {TOKENS.paired.full} from the full
							history, a difference inside the study's margin. Prompt caching
							narrows the saving: at ten questions per cached history it is{" "}
							{TOKENS.tenPerCachedHistory.opus.toFixed(1)}× on Opus,{" "}
							{TOKENS.tenPerCachedHistory.sonnet}× on Sonnet and{" "}
							{TOKENS.tenPerCachedHistory.haiku}× on Haiku. In a small check,
							Haiku answered in {TOKENS.latency.piyapi} s from PiyAPI's context
							against {TOKENS.latency.full} s from the full history. On all 500
							LongMemEval-S questions, PiyAPI answers {LONGMEMEVAL.pct}% from
							4.1k tokens per read, graded by the official judge.
						</p>
					</div>
				</div>
			</div>
		</section>
	)
}

function HowWeMeasure() {
	return (
		<section className="rp-section" aria-labelledby="measure-title">
			<div className="rp-wrap">
				<header className="rp-head rp-head--split">
					<h2 id="measure-title" className="rp-h2">
						How we measure
					</h2>
					<p className="rp-sub">
						Published memory scores are rarely comparable. These four rules are
						why ours are.
					</p>
				</header>
				<div className="rp-why">
					{MEASURE.map((w) => (
						<article className="rp-why__row" key={w.title}>
							<h3 className="rp-why__title">{w.title}</h3>
							<div className="rp-why__fig">
								<span className="rp-num">{w.figure}</span>
								<span>{w.figureNote}</span>
							</div>
							<p className="rp-why__body">{w.body}</p>
						</article>
					))}
				</div>
			</div>
		</section>
	)
}

function HowItWorks() {
	return (
		<section
			className="rp-section rp-section--aura"
			aria-labelledby="how-title"
		>
			<div className="rp-wrap">
				<header className="rp-head">
					<h2 id="how-title" className="rp-h2">
						How PiyAPI answered
					</h2>
					<p className="rp-sub">
						The same path for every benchmark: store, search, build a short
						dated context, answer.
					</p>
				</header>
				<ol className="rp-steps">
					{STEPS.map((s) => (
						<li className="rp-step" key={s.n}>
							<span className="rp-num rp-step__n">{s.n}</span>
							<h3 className="rp-step__title">{s.title}</h3>
							<p className="rp-step__body">{s.body}</p>
						</li>
					))}
				</ol>
			</div>
		</section>
	)
}

function Report() {
	return (
		<section className="rp-section" aria-labelledby="report-title">
			<div className="rp-wrap">
				<header className="rp-head rp-head--split">
					<h2 id="report-title" className="rp-h2">
						Read the report
					</h2>
					<a className="rp-link" {...reportLink}>
						Open the PDF
					</a>
				</header>
				<div className="rp-lib">
					<a className="rp-post rp-post--lead" {...reportLink}>
						<ReportCover />
						<div className="rp-post__text">
							<span className="rp-tag">
								Report · PDF · {REPORT_PAGES} pages
							</span>
							<h3>PiyAPI benchmark results</h3>
							<p className="rp-post__sub">
								Five long-term memory benchmarks, measured without answer hints.
							</p>
							<time dateTime="2026-11">November 2026 · version 1.1</time>
							<span className="rp-link">Read more</span>
						</div>
					</a>
					<div className="rp-toc">
						<p className="rp-toc__title">Inside the report</p>
						<ol>
							{TOC.map((s, i) => (
								<li key={s}>
									<span className="rp-num">
										{i === 0 ? "—" : String(i).padStart(2, "0")}
									</span>
									<span>{s}</span>
								</li>
							))}
						</ol>
					</div>
				</div>
			</div>
		</section>
	)
}

function Faq() {
	const [open, setOpen] = useState(0)
	return (
		<section
			className="rp-section rp-section--aura"
			aria-labelledby="faq-title"
		>
			<div className="rp-wrap rp-faq">
				<h2 id="faq-title" className="rp-h2 rp-faq__title">
					Frequently asked questions
				</h2>
				<div className="rp-faq__list">
					{FAQ.map(([q, a], i) => {
						const isOpen = open === i
						return (
							<div
								className={`rp-faq__item ${isOpen ? "is-open" : ""}`}
								key={q}
							>
								<h3>
									<button
										type="button"
										aria-expanded={isOpen}
										aria-controls={`faq-${i}`}
										onClick={() => setOpen(isOpen ? -1 : i)}
									>
										<span>{q}</span>
										<span className="rp-faq__sign" aria-hidden="true" />
									</button>
								</h3>
								<section className="rp-faq__a" id={`faq-${i}`} aria-label={q}>
									<p>{a}</p>
								</section>
							</div>
						)
					})}
				</div>
			</div>
		</section>
	)
}

function Cta({ onOpenConsole }) {
	return (
		<section className="rp-cta" aria-labelledby="cta-title">
			<div className="rp-wrap rp-cta__in">
				<h2 id="cta-title" className="rp-cta__title">
					Give your AI memory that holds{" "}
					<span className="rp-striped">at scale</span>
				</h2>
				<div className="rp-actions">
					{onOpenConsole ? (
						<Btn onClick={onOpenConsole}>Try PiyAPI</Btn>
					) : (
						<Btn href="/">Try PiyAPI</Btn>
					)}
					<Btn kind="ink" href="/pricing">
						See pricing
					</Btn>
				</div>
			</div>
		</section>
	)
}

/* =================================================================== */
export default function ResearchPage({
	onOpenConsole,
}: {
	onOpenConsole?: () => void
	onNavigateBlog?: () => void
}) {
	// Deep links from the homepage cards (/research#tokens, /research#memory-vs-memory)
	useEffect(() => {
		const id = window.location.hash.slice(1)
		if (!id) return
		const timer = setTimeout(
			() => document.getElementById(id)?.scrollIntoView({ block: "start" }),
			400,
		)
		return () => clearTimeout(timer)
	}, [])

	return (
		<div className="rp">
			<style>{CSS}</style>
			<main>
				<Hero />
				<Glance />
				<DeepDives />
				<MemoryVsMemory />
				<TokenSavings />
				<HowWeMeasure />
				<HowItWorks />
				<Report />
				<Faq />
				<Cta onOpenConsole={onOpenConsole} />
			</main>
		</div>
	)
}

/* =================================================================== */
/*  Styles (kept in this file, injected by <style> above)              */
/* =================================================================== */
const CSS = `
/* ---------------------------------------------------------------------
   Research page — Negentro theme, white mode
--------------------------------------------------------------------- */

.rp {
  /* palette */
  --white: #ffffff;
  --aura: #ffffff;
  --surface: #faf9fd;
  --lavender: #eccdf5;
  --gayo: #765dfb;
  --indigo: #4846ac;
  --ink: #00050e;

  /* derived */
  --ink-2: #4a4d5e;           /* body text on white, 8.7:1 */
  --ink-3: #6b6e80;           /* secondary, 5.1:1 */
  --rule: #e6e2f6;
  --track: #ebe6fb;           /* empty dash */
  --gayo-tint: #f1eeff;
  --other: #7c8096;           /* comparison systems: 3.9:1 on white, 3.2:1 on the track */

  /* type */
  --display: "DM Sans", ui-sans-serif, system-ui, sans-serif;
  --text: "DM Sans", ui-sans-serif, system-ui, sans-serif;
  --mono: "DM Mono", "JetBrains Mono", monospace;

  /* scale: 1.333 */
  --t-12: 0.75rem;
  --t-14: 0.875rem;
  --t-16: 1rem;
  --t-18: 1.125rem;
  --t-21: 1.333rem;
  --t-28: 1.777rem;
  --t-37: 2.369rem;
  --t-50: 3.157rem;

  --ease: cubic-bezier(0.2, 0.75, 0.2, 1);

  background: var(--white);
  color: var(--ink);
  font-family: var(--text);
  font-size: var(--t-16);
  line-height: 1.6;
  font-weight: 300;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
  overflow-x: clip;
}
.rp *, .rp *::before, .rp *::after { box-sizing: border-box; }
:where(.rp) :where(a) { color: inherit; text-decoration: none; }
:where(.rp) :where(button) { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; text-align: inherit; }
:where(.rp) :where(h1, h2, h3, h4, p, ul, ol, dl, dd) { margin: 0; padding: 0; }
:where(.rp) :where(ul, ol) { list-style: none; }
.rp :focus-visible { outline: 2px solid var(--gayo); outline-offset: 3px; border-radius: 6px; }
.rp ::selection { background: var(--lavender); color: var(--ink); }

.rp-wrap {
  width: 100%;
  max-width: 1456px;
  margin-left: auto;
  margin-right: auto;
  padding-left: 1rem;
  padding-right: 1rem;
}
@media (min-width: 640px) { .rp-wrap { padding-left: 1.5rem; padding-right: 1.5rem; } }
@media (min-width: 768px) { .rp-wrap { padding-left: 2rem; padding-right: 2rem; } }
@media (min-width: 1024px) { .rp-wrap { padding-left: 3rem; padding-right: 3rem; } }
@media (min-width: 1280px) { .rp-wrap { padding-left: 4rem; padding-right: 4rem; } }
@media (min-width: 1536px) { .rp-wrap { padding-left: 4.5rem; padding-right: 4.5rem; } }
.rp-num { font-family: var(--mono); font-feature-settings: "tnum"; letter-spacing: -0.01em; }

/* ---------- type ---------- */
.rp-display {
  font-family: var(--display);
  font-weight: 400;
  font-size: clamp(2.6rem, 6.4vw, 5.6rem);
  line-height: 0.98;
  letter-spacing: -0.045em;
  max-width: 11ch;
  text-wrap: balance;
}
.rp-h2 {
  font-family: var(--display);
  font-weight: 400;
  font-size: clamp(2rem, 4vw, var(--t-50));
  line-height: 1.04;
  letter-spacing: -0.035em;
  text-wrap: balance;
}
.rp-h3 {
  font-family: var(--display);
  font-weight: 400;
  font-size: var(--t-37);
  line-height: 1.05;
  letter-spacing: -0.03em;
}
.rp-sub { color: var(--ink-3); max-width: 52ch; font-size: var(--t-16); }
.rp-lede { color: var(--ink-2); font-size: var(--t-18); line-height: 1.6; max-width: 46ch; }

/* ---------- buttons ---------- */
.rp-btn {
  --bg: var(--gayo); --fg: #fff; --dash: rgba(255,255,255,.75);
  display: inline-flex; align-items: center; gap: 12px;
  height: 48px; padding: 0 22px;
  border-radius: 8px;
  background: var(--bg); color: var(--fg) !important;
  font-family: var(--text); font-weight: 400; font-size: var(--t-14);
  white-space: nowrap;
  transition: background .2s, color .2s, box-shadow .2s;
}
.rp-btn__dash { flex: none; width: 16px; height: 16px; color: var(--dash); transition: transform .25s var(--ease); }
.rp-btn:hover .rp-btn__dash { transform: translateX(3px); }
.rp-btn--primary:hover { --bg: var(--indigo); }
.rp-btn--quiet { --bg: transparent; --fg: var(--gayo); --dash: var(--gayo); box-shadow: inset 0 0 0 1px var(--rule); }
.rp-btn--quiet:hover { box-shadow: inset 0 0 0 1px var(--gayo); }
.rp-btn--ink { --bg: var(--ink); }
.rp-btn--ink:hover { --bg: #1d2030; }
.rp-actions { display: flex; flex-wrap: wrap; gap: 10px; }
.rp-compare { margin-top: 18px; font-size: var(--t-14); color: var(--ink-3); }
.rp-compare a { color: var(--gayo); }

.rp-link { display: inline-flex; align-items: center; gap: 10px; color: var(--gayo) !important; font-size: var(--t-14); font-weight: 400; }
.rp-link::after { content: ""; width: 16px; height: 16px; background: currentColor; -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 12h15M13 6l6 6-6 6'/%3E%3C/svg%3E") center / contain no-repeat; mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 12h15M13 6l6 6-6 6'/%3E%3C/svg%3E") center / contain no-repeat; transition: transform .25s var(--ease); }
.rp-link:hover::after { transform: translateX(3px); }

/* ---------- hero ---------- */
.rp-hero { position: relative; background: var(--white); padding-bottom: 72px; }
.rp-hero__canvas { position: absolute; top: 0; right: 0; width: 58%; height: 720px; }
.rp-hero__canvas canvas { display: block; width: 100% !important; height: 100% !important; }
.rp-hero__grid { position: relative; min-height: 640px; display: flex; align-items: center; padding-top: 48px; padding-bottom: 40px; pointer-events: none; }
.rp-hero__copy { pointer-events: auto; display: grid; gap: 28px; }
.rp-crumb { display: flex; gap: 10px; font-size: var(--t-14); color: var(--ink-3); font-weight: 400; }

/* score ledger */
.rp-ledger {
  position: relative;
  display: grid; grid-template-columns: 1.35fr 1fr; gap: 0;
  background: var(--white);
  border: 1px solid var(--rule);
  border-radius: 28px;
}
.rp-ledger__scores { padding: 28px 32px; display: grid; gap: 14px; align-content: start; }
.rp-ledger__row { display: grid; grid-template-columns: 150px 1fr 56px; align-items: center; gap: 20px; }
.rp-ledger__name { font-size: var(--t-14); font-weight: 400; color: var(--ink-2); }
.rp-ledger__val { font-size: var(--t-28); color: var(--gayo); text-align: right; line-height: 1; }
.rp-ledger__tokens { padding: 28px 32px; border-left: 1px solid var(--rule); display: grid; align-content: center; gap: 18px; }
.rp-ledger__title { font-family: var(--text); font-size: var(--t-14); font-weight: 400; color: var(--ink-3); }
.rp-ledger__foot { font-size: var(--t-12); color: var(--ink-3); }
.rp-tok__head { display: flex; justify-content: space-between; font-size: var(--t-14); font-weight: 400; margin-bottom: 8px; }
.rp-tok__head .rp-num { font-size: var(--t-18); }
.rp-tok__track { height: 8px; }
.rp-tok__line {
  height: 8px; border-radius: 8px;
  background: repeating-linear-gradient(90deg, var(--ink-3) 0 18px, transparent 18px 23px);
  opacity: .45;
  transition: width 1.4s var(--ease);
}
.rp-tok.is-ours .rp-tok__line { background: var(--gayo); opacity: 1; }
.rp-tok.is-ours .rp-tok__head .rp-num { color: var(--gayo); }

/* dash meter: one capsule per 2 or 2.5 points */
.rp-meter { display: flex; gap: 3px; align-items: center; min-width: 0; }
.rp-meter i { flex: 1 1 0; min-width: 2px; height: 8px; border-radius: 8px; background: var(--track); transition: background .25s; }
.rp-meter i.is-on { background: var(--gayo); }

/* ---------- sections ---------- */
.rp-section { scroll-margin-top: 100px; padding: clamp(80px, 11vw, 140px) 0; }
.rp-section--aura { background: var(--surface); }
.rp-head { display: grid; gap: 16px; margin-bottom: clamp(40px, 5vw, 64px); max-width: 760px; }
.rp-head--split { max-width: none; grid-template-columns: 1fr auto; align-items: end; gap: 24px 64px; }
.rp-head--split .rp-h2 { max-width: 16ch; }
.rp-head--split .rp-sub { max-width: 40ch; }

/* ---------- results at a glance ---------- */
.rp-glance { overflow-x: auto; border: 1px solid var(--rule); border-radius: 28px; background: var(--white); }
.rp-glance table { width: 100%; min-width: 860px; border-collapse: collapse; text-align: left; }
.rp-glance thead th { padding: 18px 24px; font-size: var(--t-12); font-weight: 400; color: var(--ink-3); text-transform: uppercase; letter-spacing: 0.08em; border-bottom: 1px solid var(--rule); }
.rp-glance tbody tr + tr > * { border-top: 1px solid var(--rule); }
.rp-glance tbody th, .rp-glance tbody td { padding: 20px 24px; vertical-align: top; font-weight: 300; }
.rp-glance__name { display: block; font-size: var(--t-16); font-weight: 400; color: var(--ink); }
.rp-glance__q { display: block; margin-top: 2px; font-size: var(--t-12); color: var(--ink-3); }
.rp-glance__ours { display: block; font-size: var(--t-28); line-height: 1.1; color: var(--gayo); }
.rp-glance__lead { display: inline-block; margin-top: 8px; padding: 3px 10px; border-radius: 999px; font-size: var(--t-12); line-height: 1.4; font-weight: 400; color: var(--gayo); background: rgba(118, 93, 251, 0.08); border: 1px solid rgba(118, 93, 251, 0.24); }
.rp-glance__theirs { display: block; font-size: var(--t-16); line-height: 1.5; color: var(--ink); font-weight: 400; }
.rp-glance__note { display: block; margin-top: 4px; font-size: var(--t-14); line-height: 1.5; color: var(--ink-2); max-width: 34ch; }
.rp-glance__basis { font-size: var(--t-14); line-height: 1.55; color: var(--ink-3); max-width: 38ch; }

/* ---------- deep dives ---------- */
.rp-dd { display: grid; grid-template-columns: 300px 1fr; gap: 24px; align-items: start; }
.rp-dd__index { display: grid; gap: 4px; position: sticky; top: 92px; }
.rp-dd__index > button {
  display: flex; justify-content: space-between; align-items: baseline;
  padding: 16px 18px; border-radius: 16px;
  font-family: var(--display); font-size: var(--t-21); letter-spacing: -0.02em; font-weight: 400;
  color: var(--ink-3);
  transition: background .2s, color .2s;
}
.rp-dd__index > button .rp-num { font-size: var(--t-14); }
.rp-dd__index > button:hover { color: var(--ink); }
.rp-dd__index > button.is-active { background: var(--white); color: var(--ink); box-shadow: inset 0 0 0 1px var(--rule); }
.rp-dd__index > button.is-active .rp-num { color: var(--gayo); }

.rp-dd__panel {
  background: var(--white); border: 1px solid var(--rule); border-radius: 28px;
  padding: clamp(24px, 4vw, 48px);
  display: grid; gap: 36px;
  animation: rp-in .4s var(--ease);
}
@keyframes rp-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
.rp-dd__top { display: grid; grid-template-columns: 1fr; gap: 28px; align-items: start; }
.rp-dd__meta { margin-top: 10px; color: var(--gayo); font-size: var(--t-14); font-weight: 400; }
.rp-dd__desc { margin-top: 12px; color: var(--ink-2); max-width: 64ch; }
.rp-dd__kpis { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.rp-dd__kpis > div { padding: 16px 20px; border-radius: 18px; background: var(--surface); border: 1px solid var(--rule); min-width: 0; }
.rp-dd__kpis dt { font-size: var(--t-12); color: var(--ink-3); font-weight: 400; }
.rp-dd__kpis dd { font-size: var(--t-28); line-height: 1.15; letter-spacing: -0.03em; margin-top: 4px; }
.rp-dd__kpis > div:first-child dd { color: var(--gayo); }
.rp-dd__cats { display: grid; gap: 14px; }
.rp-cats__head { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px 24px; font-size: var(--t-12); color: var(--ink-3); text-transform: uppercase; letter-spacing: 0.08em; padding-bottom: 6px; border-bottom: 1px solid var(--rule); }
.rp-cats__keys { display: inline-flex; gap: 18px; }
.rp-cats__keys > span { display: inline-flex; align-items: center; gap: 8px; }
.rp-key { display: inline-block; flex: none; }
.rp-key--ours { width: 16px; height: 8px; border-radius: 8px; background: var(--gayo); }
.rp-key--theirs { width: 2px; height: 14px; border-radius: 1px; background: var(--other); }
.rp-cat { display: grid; grid-template-columns: 200px 1fr 52px; gap: 20px; align-items: center; font-size: var(--t-14); font-weight: 400; }
.rp-cat--cmp { grid-template-columns: 200px 1fr 52px 52px; }
.rp-meterwrap { position: relative; min-width: 0; }
.rp-tick { position: absolute; top: 50%; width: 2px; height: 18px; margin: -9px 0 0 -1px; border-radius: 1px; background: var(--other); box-shadow: 0 0 0 2px var(--white); }
.rp-cat__ours { text-align: right; color: var(--gayo); font-size: var(--t-16); }
.rp-cat__theirs { text-align: right; color: var(--ink-3); font-size: var(--t-14); }
.rp-dd__foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px 24px; padding-top: 20px; border-top: 1px solid var(--rule); }
.rp-dd__note { flex: 1 1 320px; color: var(--ink-3); font-size: var(--t-14); }
.rp-dd__foot .rp-btn { flex: none; }

.rp-accent { color: var(--gayo); }
.rp-kpi__ci { font-size: var(--t-14); color: var(--ink-3); letter-spacing: 0; }

/* cost table (token savings) */
.rp-cost { display: grid; gap: 6px; }
.rp-cost table { width: 100%; border-collapse: collapse; text-align: left; font-size: var(--t-16); }
.rp-cost th, .rp-cost td { padding: 14px 12px 14px 0; border-bottom: 1px solid var(--rule); font-weight: 300; }
.rp-cost thead th { font-size: var(--t-12); color: var(--ink-3); text-transform: uppercase; letter-spacing: 0.08em; font-weight: 400; padding-top: 4px; }
.rp-cost tbody th { font-weight: 400; color: var(--ink); }
.rp-cost td.rp-num { color: var(--ink-3); }
.rp-cost td.rp-cost__ours { color: var(--gayo); font-size: var(--t-18); }
.rp-cost tbody tr:last-child > * { border-bottom: 0; }

/* token bars: one baseline, square there, 4px rounded at the data end */
.rp-bars { display: grid; gap: 18px; }
.rp-bar__head { display: flex; justify-content: space-between; gap: 16px; font-size: var(--t-14); font-weight: 400; margin-bottom: 8px; }
.rp-bar__head .rp-num { font-size: var(--t-18); color: var(--ink-2); }
.rp-bar.is-ours .rp-bar__head .rp-num { color: var(--gayo); }
.rp-bar__track { height: 12px; background: var(--surface); border-radius: 0 4px 4px 0; }
.rp-bar__fill { height: 12px; border-radius: 0 4px 4px 0; background: var(--other); transition: width 1.2s var(--ease); }
.rp-bar.is-ours .rp-bar__fill { background: var(--gayo); }
.rp-bar__sub { margin-top: 6px; font-size: var(--t-12); color: var(--ink-3); }

/* ---------- how we measure ---------- */
.rp-why { border-top: 1px solid var(--rule); }
.rp-why__row {
  display: grid; grid-template-columns: 1fr 1fr 1.5fr; gap: 24px 48px;
  padding: 36px 0; border-bottom: 1px solid var(--rule);
  align-items: start;
}
.rp-why__title { font-family: var(--display); font-weight: 400; font-size: var(--t-28); letter-spacing: -0.03em; line-height: 1.1; }
.rp-why__fig { display: grid; gap: 6px; }
.rp-why__fig .rp-num { font-size: var(--t-28); line-height: 1.1; color: var(--gayo); letter-spacing: -0.03em; }
.rp-why__fig span:last-child { font-size: var(--t-14); color: var(--ink-3); max-width: 30ch; }
.rp-why__body { color: var(--ink-2); max-width: 54ch; }

/* ---------- how PiyAPI answered ---------- */
.rp-steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; counter-reset: none; }
.rp-step { position: relative; display: grid; gap: 12px; align-content: start; padding: 28px 26px 30px; border-radius: 24px; background: var(--white); border: 1px solid var(--rule); }
.rp-step + .rp-step::before { content: ""; position: absolute; left: -17px; top: 44px; width: 16px; height: 2px; background: var(--rule); }
.rp-step__n { font-size: var(--t-14); color: var(--gayo); }
.rp-step__title { font-family: var(--display); font-weight: 400; font-size: var(--t-21); letter-spacing: -0.02em; line-height: 1.2; }
.rp-step__body { color: var(--ink-2); font-size: var(--t-14); line-height: 1.65; }

/* ---------- report ---------- */
.rp-lib { display: grid; grid-template-columns: 1.25fr 1fr; gap: 32px; }
.rp-post { display: grid; gap: 18px; }
.rp-cover { display: block; width: 100%; height: auto; border-radius: 20px; transition: transform .5s var(--ease); }
.rp-post:hover .rp-cover { transform: scale(1.015); }
.rp-post__text { display: grid; gap: 8px; justify-items: start; }
.rp-post h3 { font-family: var(--display); font-weight: 400; letter-spacing: -0.025em; line-height: 1.15; transition: color .2s; }
.rp-post:hover h3 { color: var(--gayo); }
.rp-post__sub { color: var(--ink-2); }
.rp-post time { font-size: var(--t-14); color: var(--ink-3); }
.rp-tag { font-size: var(--t-12); font-weight: 400; color: var(--gayo); padding: 3px 10px; border-radius: 99px; background: var(--gayo-tint); }
.rp-post--lead h3 { font-size: var(--t-37); max-width: 18ch; }
.rp-cover--gayo { background: radial-gradient(120% 120% at 0% 100%, var(--lavender) 0%, var(--gayo) 45%, var(--indigo) 100%); }
.rp-cover .c-w { fill: #fff; }
.rp-cover .c-w2 { fill: rgba(255,255,255,.72); }
.rp-cover .c-big { fill: #fff; font-family: var(--mono); font-size: 34px; letter-spacing: -1px; }
.rp-cover .c-small { fill: rgba(255,255,255,.85); font-family: var(--text); font-size: 13px; }
.rp-toc { align-self: start; border-radius: 28px; border: 1px solid var(--rule); padding: 28px 32px; background: var(--white); }
.rp-toc__title { font-size: var(--t-12); color: var(--ink-3); text-transform: uppercase; letter-spacing: 0.08em; padding-bottom: 14px; border-bottom: 1px solid var(--rule); }
.rp-toc li { display: grid; grid-template-columns: 40px 1fr; gap: 12px; padding: 13px 0; border-bottom: 1px solid var(--rule); font-size: var(--t-16); line-height: 1.45; color: var(--ink-2); }
.rp-toc li:last-child { border-bottom: 0; padding-bottom: 0; }
.rp-toc li .rp-num { color: var(--gayo); font-size: var(--t-14); }

/* ---------- faq ---------- */
.rp-faq { display: grid; grid-template-columns: 1fr 1.6fr; gap: 48px; align-items: start; }
.rp-faq__title { position: sticky; top: 100px; max-width: 10ch; }
.rp-faq__list { border-top: 1px solid var(--rule); }
.rp-faq__item { border-bottom: 1px solid var(--rule); }
.rp-faq__item h3 { font: inherit; }
.rp-faq__item button { width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 24px; padding: 24px 0; font-size: var(--t-18); font-weight: 400; transition: color .2s; }
.rp-faq__item button:hover, .rp-faq__item.is-open button { color: var(--gayo); }
.rp-faq__sign { position: relative; flex: none; width: 22px; height: 22px; }
.rp-faq__sign::before, .rp-faq__sign::after { content: ""; position: absolute; left: 3px; right: 3px; top: 50%; height: 3px; margin-top: -1.5px; border-radius: 3px; background: var(--gayo); transition: transform .3s var(--ease); }
.rp-faq__sign::after { transform: rotate(90deg); }
.rp-faq__item.is-open .rp-faq__sign::after { transform: rotate(0); }
.rp-faq__a { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .35s var(--ease); }
.rp-faq__a p { overflow: hidden; color: var(--ink-2); max-width: 62ch; }
.rp-faq__item.is-open .rp-faq__a { grid-template-rows: 1fr; }
.rp-faq__item.is-open .rp-faq__a p { padding-bottom: 26px; }

/* ---------- cta ---------- */
.rp-cta { padding: clamp(80px, 12vw, 160px) 0; }
.rp-cta__in { display: grid; gap: 36px; justify-items: start; }
.rp-cta__title {
  font-family: var(--display); font-weight: 400;
  font-size: clamp(2.6rem, 7vw, 6.2rem); line-height: 1; letter-spacing: -0.045em;
  max-width: 14ch;
}
.rp-striped {
  color: transparent;
  background: repeating-linear-gradient(180deg, var(--gayo) 0 0.07em, transparent 0.07em 0.12em);
  -webkit-background-clip: text; background-clip: text;
  -webkit-text-stroke: 1px var(--gayo);
}

/* ---------- responsive ---------- */
@media (max-width: 1100px) {
  .rp-dd { grid-template-columns: 240px 1fr; }
  .rp-steps { grid-template-columns: repeat(2, 1fr); }
  .rp-step + .rp-step::before { display: none; }
}
@media (max-width: 900px) {
  .rp-hero__canvas { position: relative; width: 100%; height: 360px; }
  .rp-hero__grid { min-height: 0; padding-top: 0; }
  .rp-hero__copy { gap: 22px; }
  .rp-ledger { grid-template-columns: 1fr; }
  .rp-ledger__tokens { border-left: 0; border-top: 1px solid var(--rule); }
  .rp-head--split { grid-template-columns: 1fr; }
  .rp-dd { grid-template-columns: 1fr; }
  .rp-dd__index { position: static; grid-template-columns: repeat(2, 1fr); }
  .rp-why__row { grid-template-columns: 1fr; gap: 14px; }
  .rp-lib { grid-template-columns: 1fr; }
  .rp-faq { grid-template-columns: 1fr; gap: 24px; }
  .rp-faq__title { position: static; max-width: none; }
}
@media (max-width: 640px) {
  .rp-dd__kpis { grid-template-columns: 1fr; }
  .rp-steps { grid-template-columns: 1fr; }
}
@media (max-width: 560px) {
  .rp-hero__canvas { height: 300px; }
  .rp-ledger__scores, .rp-ledger__tokens { padding: 22px 18px; }
  .rp-ledger__row { grid-template-columns: 1fr auto; gap: 8px 12px; }
  .rp-ledger__row .rp-meter { grid-column: 1 / -1; grid-row: 2; }
  .rp-ledger__val { font-size: var(--t-21); }
  .rp-meter { gap: 2px; }
  .rp-cat { grid-template-columns: 1fr auto; gap: 8px 12px; }
  .rp-cat--cmp { grid-template-columns: 1fr auto auto; }
  .rp-cat .rp-meterwrap { grid-column: 1 / -1; grid-row: 2; }
  .rp-dd__index { grid-template-columns: 1fr; }
  .rp-faq__item button { font-size: var(--t-16); }
  .rp-toc { padding: 22px 20px; }
  .rp-post--lead h3 { font-size: var(--t-28); }
}
@media (prefers-reduced-motion: reduce) {
  .rp *, .rp *::before, .rp *::after { transition-duration: 0s !important; animation: none !important; }
}
`
