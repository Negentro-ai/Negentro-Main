/**
 * Benchmark results shown on negentro.tech.
 *
 * Every figure is quoted from "PiyAPI benchmark results" (version 1.1, 1 December 2026), the report
 * served at REPORT_PDF, or from the per-benchmark reports it cites. Change a figure only
 * together with the report. Sentences in src/lib/i18n.tsx (benchmarks, differentApproach,
 * pricing reason3/reason4) and README.md repeat some of these figures in prose; update
 * them in the same change.
 *
 * Readers differ between systems and are named wherever a comparison is shown:
 * PiyAPI's BEAM answers were read by Claude Sonnet 5.5, mem0's by gpt-5 (mem0's own
 * published run). The report's section 2 explains why that matters.
 */

export const REPORT_PDF = "/reports/piyapi-benchmark-results-2026-11.pdf"
export const REPORT_PAGES = 6

/** BEAM pass rates (%) under mem0's published protocol: its answer prompt, judge prompt and pass rule. */
export const BEAM = {
	/** Claude Sonnet 5.5 reads PiyAPI's context. */
	piyapi: { m1: 84.1, m10: 80.5 },
	/** Claude Haiku 5.5, a smaller reader, on the same contexts. */
	piyapiHaiku: { m1: 78.9, m10: 74.0 },
	/** Sonnet, counting as failed every answer longer than mem0's 4,096-token budget. */
	piyapiWithin4096: { m1: 81.1, m10: 76.5 },
	/** mem0's published run: gpt-5 reads and judges. */
	mem0: { m1: 70.1, m10: 50.5 },
	conversationsAhead: {
		m1: { ahead: 29, of: 35 },
		m10: { ahead: 10, of: 10 },
	},
	/** Mean rubric score at ten million tokens, with no annotation field in any prompt. */
	hintFreeMeanM10: 68.9,
	/** Published mean rubric scores produced with BEAM's annotation fields in the prompt. */
	hintAssistedMeanM10: { exabase: 68.0, hindsight: 64.1 },
	/** Median tokens PiyAPI sends per BEAM-1M question. */
	medianTokensM1: 5400,
	questions: { m1: 700, m10: 200 },
} as const

/**
 * LongMemEval-S, all 500 questions, the benchmark's official judge (LongMemEval blueprint report v2,
 * PiyAPI-Route-2): two gpt-5-mini reads of the /ask context, gpt-5 re-reading the 64 questions on which
 * the two final answers differ. Replayed from recorded answers; the same routing ships as an opt-in
 * /ask setting (ASK_ESCALATION_TRIGGER=disagree). The report also gives the one-read result.
 */
export const LONGMEMEVAL = {
	correct: 468,
	of: 500,
	pct: 93.6,
	/** Questions gpt-5 re-read because the two gpt-5-mini answers differed. */
	escalated: 64,
	/** Context per read (o200k tokens). */
	tokensPerRead: 4086,
	/** Mastra's Observational Memory, gpt-5-mini reader, same judge. */
	mastraCorrect: 468,
	mastraPct: 93.6,
	mastraTokens: 30000,
	/** Average length of one LongMemEval-S history (o200k tokens). */
	fullHistoryTokens: 103888,
	/** 30k / 4.1k, rounded down: how much less context per read PiyAPI sends than Mastra. */
	lessContextThanMastra: 7,
	/** Correct by category: [name, PiyAPI, Mastra as published, questions]. */
	categories: [
		["User facts", 69, 67, 70],
		["Assistant recall", 56, 53, 56],
		["Preferences", 27, 30, 30],
		["Multi-session synthesis", 117, 116, 133],
		["Knowledge updates", 75, 75, 78],
		["Temporal reasoning", 124, 127, 133],
	],
} as const

/**
 * LongMemEval-S retrieval, the 470 answerable questions (same report, section 3.2; endpoint runs of 28 Nov).
 * "Naive" ranks the same stored memories with the same embedder by whole-memory cosine similarity.
 */
export const LME_RECALL = {
	answerable: 470,
	/** At least one evidence session in the 3.8k-token context /ask sends: 468 of 470. */
	evidenceInContextPct: 99.6,
	contextTokens: 3818,
	/** An evidence turn among the top 20 /search results (memory level). */
	at20: 98.5,
	naiveAt20: 94.5,
	at10: 97.2,
	naiveAt10: 91.3,
	at5: 94.7,
	naiveAt5: 81.5,
	/** Every evidence turn among the top 20. */
	allAt20: 92.8,
	naiveAllAt20: 82.8,
	/** Every evidence turn in a ~3.5k-token context: /ask packed, against naive ranking cut at the same size. */
	allIn3500Tokens: 94.9,
	naiveAllIn3500Tokens: 43.6,
	/**
	 * Recall@K, LongMemEval's own retrieval metric (evaluate_retrieval_turn2session, recall_any): an evidence
	 * session among the first K distinct sessions of the /search ranking.
	 */
	sessionAt1: 93.2,
	naiveSessionAt1: 86.4,
	sessionAt3: 97.4,
	naiveSessionAt3: 95.1,
	sessionAt5: 98.5,
	naiveSessionAt5: 96.8,
	sessionAt10: 99.4,
	naiveSessionAt10: 98.1,
	/** Knowledge updates on which the newest value reached the context. */
	newestValue: 72,
	newestValueOf: 72,
} as const

/** LoCoMo under mem0's judge prompt. "Audited" = the 1,441 questions an independent audit found correctly keyed. */
export const LOCOMO = {
	auditedQuestions: 1441,
	auditedPct: 95.0,
	auditedDepth50Pct: 96.0,
	mem0AuditedPct: 93.3,
	/** Audited key, depth 50 against mem0: questions only one system answers correctly (exact McNemar p = 0.0002). */
	depth50OnlyPiyapi: 68,
	depth50OnlyMem0: 30,
	fullKeyPct: 93.2,
	fullKeyDepth50Pct: 94.4,
	mem0FullKeyPct: 91.6,
} as const

/** ConvoMem, the 2,843 questions MemoryBench loads, MemoryBench's judge prompts. */
export const CONVOMEM = {
	correct: 2717,
	of: 2843,
	pct: 95.6,
	factsRecalled: 1702,
	factsTotal: 1713,
	/** 1,702 / 1,713. */
	factsPct: 99.4,
} as const

/** xAFS, Supermemory's file-system benchmark; its headline metric is tokens per correct answer. */
export const XAFS = {
	oneCallTokensPerCorrect: 59000,
	oneCallPct: 83.3,
	pipelineTokensPerCorrect: 205000,
	pipelinePct: 89.2,
	smfsTokensPerCorrect: 359000,
	smfsPct: 91.4,
	fsToolsTokensPerCorrect: 766000,
	fsToolsPct: 92.7,
	/** 359k / 59k, as the report states it. */
	fewerTokensThanSmfs: 6.1,
} as const

/**
 * BEAM, memory against memory: PiyAPI's retrieval against past.dev's published retrieval (the retrieval
 * behind BEAM-10M's top published score, 85.0), with the reader, prompt and per-question rules, judge and
 * reading date held equal (Claude Haiku 5.5 reads and judges both). 500 questions from BEAM-1M
 * conversations 3–27, used by neither side's development in this work. Source: "Memory against memory on
 * BEAM", version 2.0 draft, 27 October 2026 (reports/2026-10-24_BEAM_MEMORY_VS_MEMORY_PUBLICATION_DRAFT.md).
 * Version 1.0's 10M figures (118 vs 83, "contradiction 16 vs 0") are superseded and must not be used.
 */
export const BEAM_MVM = {
	questions: 500,
	piyapi: 397,
	piyapiRubric: 70.3,
	pastdev: 359,
	pastdevRubric: 64.7,
	/** Rubric-point difference with its 95% CI; p < 0.001. */
	rubricDiff: 5.7,
	ciLow: 3.1,
	ciHigh: 8.1,
	/** Event ordering and summaries, both systems held to about 7.2k tokens. */
	listingSameTokens: { piyapi: 65, pastdev: 38, of: 100 },
	/** The other eight abilities: level. */
	otherEight: { piyapi: 322, pastdev: 321, of: 400 },
	pastdevPublished: 85.0,
	/** Under the annotation protocol behind 85.0: past.dev's exact prompt / a prompt tuned on the 200 questions. */
	annotationProtocol: { exactPrompt: 81.4, tunedPrompt: 86.3 },
} as const

/**
 * Token study: exact Claude token counts (count_tokens) on 120 LongMemEval-S questions with a 4,000-unit
 * context ceiling, Claude 5.5 readers, list prices of 21 October 2026, model bill only. Source:
 * "Retrieved context versus full history on Claude", report v1.2, 21 October 2026
 * (reports/2026-10-21_RETRIEVED_CONTEXT_VS_FULL_HISTORY_ON_CLAUDE.docx).
 */
export const TOKENS = {
	questions: 120,
	fullHistory: 167947,
	piyapi: 4513,
	fewerPct: 97.3,
	/** The smallest reduction on any question. */
	minFewerPct: 96.1,
	/** USD per 1,000 questions without a warm prompt cache: [full history, PiyAPI], and the ratio. */
	costCold: {
		opus: { full: 678, piyapi: 24.3, times: 28 },
		sonnet: { full: 338, piyapi: 11.3, times: 30 },
		haiku: { full: 85.3, piyapi: 0.69, times: 123 },
	},
	/** The saving when ten questions share one cached history, and in the all-cached limit. */
	tenPerCachedHistory: { opus: 5.0, sonnet: 5.2, haiku: 28 },
	steadyState: { opus: 1.6, sonnet: 1.7, haiku: 14 },
	/** Correct of 120 from PiyAPI's context (Claude Haiku 5.5 judge). */
	correct: { haiku: 103, sonnet: 103, opus: 107 },
	/** Claude Haiku 5.5, 30 paired questions: full history vs PiyAPI's context. */
	paired: { full: 27, piyapi: 25, of: 30, ciLow: -5.9, ciHigh: 20.7 },
	/** Model response time, Claude Haiku 5.5, median of four pairs (indicative). */
	latency: { piyapi: 4.4, full: 10.1 },
} as const

/** "84.1%" in English, "84,1 %" in German or French. */
export function pct(value: number, lang: string, digits = 1): string {
	return new Intl.NumberFormat(lang, {
		style: "percent",
		minimumFractionDigits: digits,
		maximumFractionDigits: digits,
	}).format(value / 100)
}

/** Locale-formatted number: "1,441" in English, "1.441" in German. */
export function num(value: number, lang: string, digits = 0): string {
	return new Intl.NumberFormat(lang, {
		minimumFractionDigits: digits,
		maximumFractionDigits: digits,
	}).format(value)
}

/** A signed difference in points with a true minus sign: "−3.6", "+14.0". */
export function points(value: number, lang: string, digits = 1): string {
	const sign = value < 0 ? "−" : "+"
	return `${sign}${num(Math.abs(value), lang, digits)}`
}

/** Replaces {name} placeholders in a translated sentence. */
export function fill(template: string, values: Record<string, string>): string {
	return template.replace(
		/\{(\w+)\}/g,
		(match, key: string) => values[key] ?? match,
	)
}
