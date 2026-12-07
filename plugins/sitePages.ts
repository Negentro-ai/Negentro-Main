/**
 * Pages written for search engines and AI assistants, beside the app.
 *
 * Two kinds:
 * - App routes (/pricing, /use-cases, /company, /blog): the app's own shell with the route's text inside #root, as
 *   staticPages.ts does for / and /research. React replaces it on load.
 * - Standalone pages (/compare/..., /benchmarks/...): complete HTML documents with no app bundle, so people and
 *   crawlers read the same page. They exist because assistants answer "X vs Y" and "BEAM results" questions from
 *   pages titled that way, and the app has no such routes.
 *
 * The text lives in content/ as markdown; the figures in it come from the published report and the data repository.
 * This module also writes 404.html (unknown paths are real 404s, not copies of the homepage), sitemap.xml, llms.txt
 * and llms-full.txt.
 */
import fs from "node:fs"
import path from "node:path"
import { industryPages } from "../src/data/industryPages"

export const SITE = "https://www.negentro.tech"
export const REPORT_PDF = "/reports/piyapi-benchmark-results-2026-11.pdf"
export const DATA_REPO = "https://github.com/Negentro-ai/piyapi-benchmarks"
export const SDK_REPO = "https://github.com/Negentro-ai/piyapi-sdks"
export const DOCS = "https://docs.negentro.tech"
export const SIGNUP = "https://piyapi.cloud"
/** The date the pages' content was last revised (sitemap lastmod, dateModified). */
export const CONTENT_DATE = "2026-12-07"

/** Who we are, said the same way everywhere, so PiyAPI is not read as PiAPI and Negentro not as negentro.com. */
export const IDENTITY =
	"PiyAPI is a product of Negentro (negentro.tech). It is not PiAPI (piapi.ai), and Negentro is not negentro.com or Negentro S.r.l."

export const ORGANIZATION = {
	"@type": "Organization",
	"@id": `${SITE}/#organization`,
	name: "Negentro",
	alternateName: ["Negentro AI", "PiyAPI by Negentro"],
	url: SITE,
	logo: `${SITE}/logos/negentro.svg`,
	description: `Negentro builds PiyAPI, the memory layer for AI agents. ${IDENTITY}`,
	sameAs: [
		"https://github.com/Negentro-ai",
		"https://www.npmjs.com/org/piyapi",
		"https://pypi.org/user/piyapi/",
	],
}

export const SOFTWARE = {
	"@context": "https://schema.org",
	"@type": "SoftwareApplication",
	"@id": `${SITE}/#piyapi`,
	name: "PiyAPI",
	alternateName: ["PiyAPI by Negentro", "PiyAPI memory API"],
	applicationCategory: "DeveloperApplication",
	applicationSubCategory: "Long-term memory API for AI agents",
	operatingSystem: "Any",
	url: SITE,
	description:
		"The memory layer for AI agents: PiyAPI remembers every user across sessions and sends the model only what each answer needs, and holds up as histories grow (6.0 BEAM points lost from 1M to 10M tokens, against 14.2 for Mastra and 15.5 for mem0). 84.1% on BEAM-1M (mem0 70.1%), 80.5% on BEAM-10M (mem0 50.5%), 468 of 500 on LongMemEval-S at 4.1k tokens per read, 99.4% recall@10, 96.0% on LoCoMo and 97% fewer tokens than the full history, with every answer published.",
	disambiguatingDescription: IDENTITY,
	featureList: [
		"Long-term memory per user across sessions",
		"Context of a few thousand tokens per answer instead of the full history",
		"A receipt for every answer: the exact memories it was given",
		"REST API, TypeScript and Python SDKs",
		"MCP server for Claude Code, Cursor and other MCP clients",
		"Integrations for LangChain, LangGraph, LlamaIndex and the Vercel AI SDK",
	],
	offers: {
		"@type": "AggregateOffer",
		priceCurrency: "USD",
		lowPrice: "0",
		highPrice: "99",
		offerCount: 4,
		description:
			"Explore (free), Build ($19 a month), Scale ($99 a month), Enterprise (custom)",
	},
	publisher: { "@id": `${SITE}/#organization` },
	sameAs: [
		"https://github.com/Negentro-ai/Piyapi",
		SDK_REPO,
		DATA_REPO,
		"https://www.npmjs.com/package/@piyapi/sdk",
		"https://www.npmjs.com/package/@piyapi/mcp-server",
		"https://pypi.org/project/piyapi-memory/",
		"https://glama.ai/mcp/servers/Negentro-ai/piyapi-sdks",
	],
}

export interface SitePage {
	/** Path on the site, e.g. "/compare/mem0". */
	url: string
	/** Markdown under content/. */
	source: string
	title: string
	description: string
	/** Breadcrumb trail above the page title (standalone pages). */
	crumbs?: [string, string][]
}

/** App routes that get their text inside the app shell. */
export const APP_PAGES: SitePage[] = [
	{
		url: "/pricing",
		source: "pages/pricing.md",
		title: "PiyAPI pricing: free to start, Build $19 and Scale $99 a month",
		description:
			"PiyAPI plans: Explore free (10K memories), Build $19 a month (100K memories, 250K retrievals), Scale $99 a month (1M+ memories, 5M retrievals), Enterprise custom. 97% fewer input tokens than the full history.",
	},
	{
		url: "/use-cases",
		source: "pages/use-cases.md",
		title:
			"What teams build with PiyAPI: memory for agents, copilots and support",
		description:
			"Customer memory, support and onboarding assistants, document workflows, multi-agent systems, meeting recordings and coding agents: AI that remembers each user across sessions.",
	},
	{
		url: "/company",
		source: "pages/company.md",
		title:
			"Negentro: the company behind PiyAPI, the memory layer for AI agents",
		description:
			"Negentro builds PiyAPI, the memory layer for AI agents, with TypeScript and Python SDKs, an MCP server and published benchmark results. Not affiliated with PiAPI or negentro.com.",
	},
	{
		url: "/blog",
		source: "pages/blog.md",
		title: "Negentro blog: building AI that remembers",
		description:
			"Engineering notes, research and product updates from the team building PiyAPI, the memory layer for AI agents.",
	},
]

const COMPARE: [string, string] = ["Compare", "/compare"]
const BENCH: [string, string] = ["Benchmarks", "/research"]

/** Standalone pages. */
export const STANDALONE_PAGES: SitePage[] = [
	{
		url: "/compare",
		source: "compare/index.md",
		title:
			"PiyAPI vs mem0, Mastra, Supermemory, past.dev and Zep: memory benchmarks compared",
		description:
			"PiyAPI under each vendor's own protocol: +30 points over mem0 on BEAM-10M, Mastra's LongMemEval score with 7× less context, 397 vs 359 against past.dev's retrieval with one reader, 99.4% recall@10, and 6.1× fewer tokens than Supermemory on its own xAFS benchmark.",
		crumbs: [],
	},
	{
		url: "/compare/mem0",
		source: "compare/mem0.md",
		title:
			"PiyAPI vs mem0: 84.1% vs 70.1% on BEAM-1M under mem0's own protocol",
		description:
			"A mem0 alternative ahead on mem0's own benchmark protocol: BEAM-1M 84.1% vs 70.1%, BEAM-10M 80.5% vs 50.5%, LoCoMo 96.0% vs 93.3%. Every answer is published.",
		crumbs: [COMPARE],
	},
	{
		url: "/compare/mastra",
		source: "compare/mastra.md",
		title: "PiyAPI vs Mastra: the same LongMemEval score with 7× less context",
		description:
			"PiyAPI and Mastra's Observational Memory both answer 468 of 500 LongMemEval-S questions; PiyAPI sends 4.1k tokens per read, Mastra about 30k. BEAM-10M: 68.9 vs 66.4.",
		crumbs: [COMPARE],
	},
	{
		url: "/compare/supermemory",
		source: "compare/supermemory.md",
		title:
			"PiyAPI vs Supermemory: 99.4% recall@10 and 6.1× fewer tokens on xAFS",
		description:
			"Supermemory's 97% LongMemEval headline is recall@20; PiyAPI's recall@10 is 99.4%. On Supermemory's own xAFS benchmark PiyAPI needs 6.1× fewer tokens per correct answer.",
		crumbs: [COMPARE],
	},
	{
		url: "/compare/past-dev",
		source: "compare/past-dev.md",
		title:
			"PiyAPI vs past.dev: with one reader for both, PiyAPI's memory passes 397 BEAM questions to 359",
		description:
			"Same answering model, prompt and judge: PiyAPI's memory passes 397 of 500 BEAM-1M questions against 359 for past.dev's published retrieval. past.dev's 85.0 headline was produced with the answer key's annotations in the prompt.",
		crumbs: [COMPARE],
	},
	{
		url: "/benchmarks/beam",
		source: "benchmarks/beam.md",
		title: "BEAM benchmark results: PiyAPI 84.1% at 1M tokens and 80.5% at 10M",
		description:
			"PiyAPI on BEAM under mem0's protocol: 84.1% of BEAM-1M and 80.5% of BEAM-10M passed, against mem0's 70.1% and 50.5%; 68.9 mean at 10M tokens without answer hints.",
		crumbs: [BENCH],
	},
	{
		url: "/benchmarks/longmemeval",
		source: "benchmarks/longmemeval.md",
		title: "LongMemEval results: PiyAPI 468 of 500 (93.6%), 99.4% recall@10",
		description:
			"PiyAPI on LongMemEval-S: 468 of 500 under the official judge from 4.1k tokens per read, 99.4% recall@10, evidence in context for 99.6% of questions.",
		crumbs: [BENCH],
	},
	{
		url: "/benchmarks/locomo",
		source: "benchmarks/locomo.md",
		title: "LoCoMo results: PiyAPI 96.0% on the correctly keyed questions",
		description:
			"PiyAPI on LoCoMo under mem0's judge prompt: 96.0% of the 1,441 correctly keyed questions against mem0's 93.3%, and 94.4% on the full key against 91.6%.",
		crumbs: [BENCH],
	},
]

export const fileFor = (url: string) => `${url.replace(/^\//, "")}/index.html`

const escapeHtml = (s: string) =>
	s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
const attr = (s: string) => escapeHtml(s).replace(/"/g, "&quot;")

/** Q&A pairs from a "## Questions" section: each "### question" with the paragraph under it. */
export function faqFrom(md: string): [string, string][] {
	const at = md.indexOf("\n## Questions")
	if (at < 0) return []
	const out: [string, string][] = []
	const parts = md.slice(at).split("\n### ").slice(1)
	for (const part of parts) {
		const [q, ...rest] = part.split("\n")
		const a = rest
			.join(" ")
			.replace(/\s+/g, " ")
			.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
			.trim()
		out.push([q.trim(), a])
	}
	return out
}

const STYLE = `
:root{--ink:#0d0c1d;--ink2:#4a4860;--ink3:#77748c;--rule:#e8e5f4;--gayo:#765dfb;--indigo:#4846ac;--bg:#fbfaff;--card:#fff}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.65 "DM Sans",system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased}
a{color:var(--gayo);text-decoration:none}a:hover{text-decoration:underline}
.wrap{max-width:960px;margin:0 auto;padding:0 24px}
.top{position:sticky;top:0;z-index:5;background:rgba(255,255,255,.9);backdrop-filter:blur(10px);border-bottom:1px solid var(--rule)}
.top .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px;height:64px}
.brand{font-weight:700;font-size:19px;color:var(--ink);letter-spacing:-.01em}.brand span{font-weight:400;color:var(--ink3);font-size:15px}
.top nav{display:flex;align-items:center;gap:20px;font-size:15px}.top nav a{color:var(--ink2)}
.top nav a.cta{color:#fff;background:var(--ink);padding:8px 16px;border-radius:999px}
.crumbs{font-size:14px;color:var(--ink3);margin:36px 0 0}.crumbs a{color:var(--ink3)}
article{padding:8px 0 40px}
h1{font-size:clamp(30px,4.8vw,46px);line-height:1.1;letter-spacing:-.025em;margin:14px 0 18px;font-weight:700}
h2{font-size:24px;letter-spacing:-.015em;margin:44px 0 10px}
h3{font-size:18px;margin:26px 0 6px}
p{margin:0 0 14px;color:var(--ink2)}article>p:first-of-type{font-size:19px;color:var(--ink)}
ul{padding-left:20px;color:var(--ink2)}li{margin:6px 0}
strong{color:var(--ink)}td strong{color:var(--gayo)}
.tbl{overflow-x:auto;margin:22px 0;border:1px solid var(--rule);border-radius:16px;background:var(--card)}
table{width:100%;border-collapse:collapse;font-size:15px;min-width:560px}
th{text-align:left;font-weight:600;color:var(--ink3);font-size:13px;letter-spacing:.01em;padding:14px 16px;border-bottom:1px solid var(--rule);background:#faf9ff}
td{padding:13px 16px;border-top:1px solid var(--rule);vertical-align:top}tr:first-child td{border-top:0}
code{font-family:"DM Mono",ui-monospace,Menlo,monospace;font-size:.9em;background:#f1eefc;padding:1px 6px;border-radius:6px}
.next{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin:8px 0 56px}
.next a{display:block;padding:16px 18px;border:1px solid var(--rule);border-radius:14px;background:var(--card);color:var(--ink)}
.next a span{display:block;font-size:13px;color:var(--ink3);margin-top:2px}
.band{margin:0 0 56px;padding:28px;border-radius:20px;background:linear-gradient(135deg,#1c1640,#4846ac 60%,#765dfb);color:#fff}
.band h2{margin:0 0 8px;color:#fff}.band p{color:#e6e2ff;margin:0 0 16px}
.band a{display:inline-block;margin-right:10px;padding:10px 18px;border-radius:999px;background:#fff;color:var(--ink);font-weight:600}
.band a.ghost{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.5)}
footer{border-top:1px solid var(--rule);padding:28px 0 48px;font-size:14px;color:var(--ink3)}
footer nav{display:flex;flex-wrap:wrap;gap:8px 18px;margin-bottom:12px}footer nav a{color:var(--ink2)}
@media (max-width:720px){.top nav a:not(.cta){display:none}h2{font-size:21px}}
`

const RELATED: [string, string, string][] = [
	["/compare/mem0", "PiyAPI vs mem0", "+30 points on BEAM-10M"],
	["/compare/mastra", "PiyAPI vs Mastra", "Same score, 7× less context"],
	[
		"/compare/supermemory",
		"PiyAPI vs Supermemory",
		"6.1× fewer tokens on xAFS",
	],
	[
		"/compare/past-dev",
		"PiyAPI vs past.dev",
		"397 vs 359, one reader for both",
	],
	["/benchmarks/beam", "BEAM results", "84.1% at 1M, 80.5% at 10M"],
	[
		"/benchmarks/longmemeval",
		"LongMemEval results",
		"468 of 500, 99.4% recall@10",
	],
	["/benchmarks/locomo", "LoCoMo results", "96.0% on the correct key"],
]

/** A complete standalone page. */
export function standaloneHtml(
	page: SitePage,
	bodyHtml: string,
	jsonLd: object[],
): string {
	const url = page.url === "/" ? `${SITE}/` : `${SITE}${page.url}`
	const crumbs = page.crumbs
		? `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">PiyAPI</a>${page.crumbs
				.map(([n, u]) => ` / <a href="${u}">${escapeHtml(n)}</a>`)
				.join("")}</nav>`
		: ""
	const related = RELATED.filter(([u]) => u !== page.url)
		.map(
			([u, n, s]) =>
				`<a href="${u}">${escapeHtml(n)}<span>${escapeHtml(s)}</span></a>`,
		)
		.join("")
	const tables = bodyHtml
		.replace(/<table>/g, '<div class="tbl"><table>')
		.replace(/<\/table>/g, "</table></div>")
	return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escapeHtml(page.title)}</title>
<meta name="description" content="${attr(page.description)}" />
<link rel="canonical" href="${url}" />
<link rel="icon" type="image/svg+xml" href="/logos/fevicon.svg" />
<meta property="og:type" content="article" />
<meta property="og:site_name" content="PiyAPI by Negentro" />
<meta property="og:title" content="${attr(page.title)}" />
<meta property="og:description" content="${attr(page.description)}" />
<meta property="og:url" content="${url}" />
<meta property="og:image" content="https://www.negentro.tech/og/negentro.png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:image" content="https://www.negentro.tech/og/negentro.png" />
<meta name="twitter:title" content="${attr(page.title)}" />
<meta name="twitter:description" content="${attr(page.description)}" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400&family=DM+Sans:opsz,wght@9..40,400..700&display=swap" rel="stylesheet" />
<style>${STYLE}</style>
${jsonLd.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join("\n")}
</head>
<body>
<header class="top"><div class="wrap"><a class="brand" href="/">PiyAPI <span>by Negentro</span></a><nav aria-label="Main"><a href="/research">Research</a><a href="/compare">Compare</a><a href="/pricing">Pricing</a><a href="${DOCS}">Docs</a><a class="cta" href="${SIGNUP}">Start for free</a></nav></div></header>
<main class="wrap">
${crumbs}
<article>
${tables}
</article>
<section class="band"><h2>Give your agents a memory</h2><p>PiyAPI remembers every user across sessions and sends your model only what each answer needs. Free to start.</p><a href="${SIGNUP}">Start for free</a><a class="ghost" href="${DOCS}">Read the docs</a></section>
<nav class="next" aria-label="More results">${related}</nav>
</main>
<footer><div class="wrap"><nav aria-label="Footer"><a href="/">Home</a><a href="/research">Benchmark results</a><a href="/compare">Compare</a><a href="/pricing">Pricing</a><a href="${DOCS}">Docs</a><a href="${REPORT_PDF}">Report (PDF)</a><a href="${DATA_REPO}">Every answer, on GitHub</a><a href="${SDK_REPO}">SDKs</a></nav><p>${escapeHtml(IDENTITY)}</p></div></footer>
</body>
</html>
`
}

/** Structured data for a standalone page: the article, its breadcrumb trail and, where present, its questions. */
export function standaloneJsonLd(page: SitePage, md: string): object[] {
	const url = `${SITE}${page.url}`
	const trail: [string, string][] = [
		["PiyAPI", "/"],
		...(page.crumbs ?? []),
		[page.title, page.url],
	]
	const out: object[] = [
		{
			"@context": "https://schema.org",
			"@type": "TechArticle",
			headline: page.title,
			description: page.description,
			url,
			dateModified: CONTENT_DATE,
			datePublished: CONTENT_DATE,
			author: {
				"@type": "Organization",
				name: "PiyAPI Research, Negentro",
				url: SITE,
			},
			publisher: ORGANIZATION,
			about: { "@id": `${SITE}/#piyapi` },
			isBasedOn: [`${SITE}${REPORT_PDF}`, DATA_REPO],
		},
		{
			"@context": "https://schema.org",
			"@type": "BreadcrumbList",
			itemListElement: trail.map(([name, u], i) => ({
				"@type": "ListItem",
				position: i + 1,
				name,
				item: `${SITE}${u === "/" ? "/" : u}`,
			})),
		},
		{ ...SOFTWARE },
	]
	const faq = faqFrom(md)
	if (faq.length)
		out.push({
			"@context": "https://schema.org",
			"@type": "FAQPage",
			mainEntity: faq.map(([q, a]) => ({
				"@type": "Question",
				name: q,
				acceptedAnswer: { "@type": "Answer", text: a },
			})),
		})
	return out
}

export function notFoundHtml(): string {
	const page: SitePage = {
		url: "/404",
		source: "",
		title: "Page not found | PiyAPI by Negentro",
		description:
			"This page does not exist. PiyAPI by Negentro is the memory layer for AI agents.",
	}
	return standaloneHtml(
		page,
		`<h1>Page not found</h1>
<p>This address does not exist. Try the <a href="/">home page</a>, the <a href="/research">benchmark results</a> or <a href="/compare">PiyAPI compared with mem0, Mastra and Supermemory</a>.</p>`,
		[],
	).replace(
		'<link rel="canonical" href="https://www.negentro.tech/404" />',
		'<meta name="robots" content="noindex" />',
	)
}

export function sitemapXml(
	urls: { loc: string; lastmod: string; priority: string }[],
): string {
	return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
	.map(
		(u) =>
			`  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.priority}</priority></url>`,
	)
	.join("\n")}
</urlset>
`
}

/** llms.txt: what PiyAPI is, its results and where to read more, for AI assistants. */
export function llmsTxt(): string {
	const a = (u: string) => `${SITE}${u}`
	return `# PiyAPI by Negentro

> PiyAPI is the memory layer for AI agents, made by Negentro (negentro.tech). It remembers each user across sessions and sends the model only the context each answer needs, with a receipt of the memories it used, and it holds up as histories grow: from one to ten million tokens on BEAM its score drops 6.0 points, against 14.2 for Mastra and 15.5 for mem0. On its competitors' own benchmarks, under their own rules, it is ahead of mem0 on mem0's protocol, needs 6× fewer tokens per correct answer than Supermemory on Supermemory's xAFS, and matches Mastra's LongMemEval score with a seventh of the context: 84.1% on BEAM-1M (mem0 70.1%), 80.5% on BEAM-10M (mem0 50.5%), 468 of 500 on LongMemEval-S at 4.1k tokens per read (Mastra 468 at about 30k), 99.4% recall@10 on LongMemEval, 96.0% on LoCoMo's correctly keyed questions (mem0 93.3%), and 97% fewer tokens than the full history. Every answer is published at ${DATA_REPO}.

${IDENTITY}

## Results

- [Benchmark results](${a("/research")}): BEAM, LongMemEval, LoCoMo, ConvoMem and xAFS, each under the competitor's own protocol
- [BEAM results](${a("/benchmarks/beam")}): 84.1% at one million tokens and 80.5% at ten million, against mem0's 70.1% and 50.5%; 68.9 mean at 10M without answer hints
- [LongMemEval results](${a("/benchmarks/longmemeval")}): 468 of 500 under the official judge, 99.4% recall@10, 4.1k tokens per read
- [LoCoMo results](${a("/benchmarks/locomo")}): 96.0% of the correctly keyed questions against mem0's 93.3%
- [Benchmark report (PDF)](${a(REPORT_PDF)}): the full method
- [Every question, answer and verdict](${DATA_REPO}): checksummed data with scripts that recompute every score

## Comparisons

- [PiyAPI vs mem0](${a("/compare/mem0")}): +14.0 points on BEAM-1M and +30.0 on BEAM-10M under mem0's own protocol; ahead on LoCoMo
- [PiyAPI vs Mastra](${a("/compare/mastra")}): the same LongMemEval score (468 of 500) with 7× less context; 68.9 vs 66.4 on BEAM-10M
- [PiyAPI vs Supermemory](${a("/compare/supermemory")}): 99.4% recall@10 against Supermemory's 97% recall@20; 6.1× fewer tokens per correct answer on Supermemory's xAFS
- [PiyAPI vs past.dev](${a("/compare/past-dev")}): with one answering model, prompt and judge for both, PiyAPI's memory passes 397 of 500 BEAM-1M questions against 359 for past.dev's published retrieval; past.dev's 85.0 headline was produced with the answer key's annotation fields in the prompt
- [All comparisons](${a("/compare")})

## How PiyAPI works

- Storing a memory needs no LLM call by default: PiyAPI keeps what the user said, with its date, in that user's own namespace
- At question time it searches by meaning and by keyword and assembles the few thousand tokens the answer needs, dated and in order, within a token budget (4.1k tokens per LongMemEval read)
- \`ask\` answers with a receipt of the memories it used, and declines when the evidence is missing (29 of 30 unanswerable LongMemEval questions)
- Context assembly takes 70 ms at the median and 190 ms at the 99th percentile, measured on the server
- LongMemEval-S is the benchmark's standard 500-question setting, the one mem0, Mastra, Supermemory and Zep report

## Product

- [Pricing](${a("/pricing")}): Explore free, Build $19 a month, Scale $99 a month, Enterprise custom
- [Documentation](${DOCS}) and [quickstart](${DOCS}/quickstart)
- [Sign up](${SIGNUP})
- Packages: npm @piyapi/sdk, @piyapi/mcp-server, @piyapi/ai-sdk; PyPI piyapi-memory, piyapi-langchain, piyapi-langgraph, piyapi-llamaindex; MCP registry io.github.Negentro-ai/piyapi
- [Client libraries, MIT](${SDK_REPO})

## Use cases by industry

${industryPages.map((p) => `- [PiyAPI for ${p.name}](${a(`/industries/${p.slug}`)}): ${p.heroDescription}`).join("\n")}

## Company

- [Negentro](${a("/company")})
`
}

/** Read a content file. */
export function readContent(root: string, source: string): string {
	return fs.readFileSync(path.resolve(root, "content", source), "utf8")
}
