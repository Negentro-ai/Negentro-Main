/**
 * Crawlable HTML for the single-page app.
 *
 * negentro.tech is a client-rendered React app: without this step every route serves the same shell, and a crawler
 * that does not run JavaScript (OpenAI's, Anthropic's and Perplexity's do not) reads 11 characters, "Negentro AI".
 * At build time this plugin writes, for each route below, an HTML file whose #root holds the page's real text after
 * the loading skeleton, with the route's own title, description, canonical URL and structured data. React's
 * createRoot replaces #root on load, so visitors see the app exactly as before; crawlers read the text.
 *
 * The research text is rendered from benchmark.md (repository root), the same file the READMEs and the docs page
 * carry, so the crawlable copy and the published results cannot drift apart.
 */
import fs from "node:fs"
import path from "node:path"
import type { Plugin, ResolvedConfig } from "vite"

const SITE = "https://www.negentro.tech"
const REPORT_PDF = "/reports/piyapi-benchmark-results-2026-11.pdf"
const DATA_REPO = "https://github.com/Negentro-ai/piyapi-benchmarks"
const DOCS = "https://docs.negentro.tech"
const SIGNUP = "https://piyapi.cloud"

const escape = (s: string) =>
	s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
const attr = (s: string) => escape(s).replace(/"/g, "&quot;")

/** Inline markdown: code, links, bold, italics. Input is already HTML-escaped. */
function inline(s: string): string {
	return s
		.replace(/`([^`]+)`/g, "<code>$1</code>")
		.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, text, href) => {
			const url = href.startsWith("public/") ? `/${href.slice(7)}` : href
			return `<a href="${url}">${text}</a>`
		})
		.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
		.replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,;:]|$)/g, "$1<em>$2</em>")
		.replace(/\\@/g, "@")
}

/** The subset of markdown benchmark.md uses: headings, paragraphs, pipe tables and bullet lists. */
export function markdownToHtml(md: string): string {
	const lines = md.replace(/\r\n/g, "\n").split("\n")
	const out: string[] = []
	let i = 0
	while (i < lines.length) {
		const line = lines[i]
		if (!line.trim()) {
			i++
			continue
		}
		const h = /^(#{1,4})\s+(.*)$/.exec(line)
		if (h) {
			const level = h[1].length
			out.push(`<h${level}>${inline(escape(h[2]))}</h${level}>`)
			i++
			continue
		}
		if (line.startsWith("|")) {
			const rows: string[][] = []
			while (i < lines.length && lines[i].startsWith("|")) {
				const cells = lines[i]
					.trim()
					.replace(/^\||\|$/g, "")
					.split("|")
					.map((c) => c.trim())
				if (!cells.every((c) => /^:?-{3,}:?$/.test(c))) rows.push(cells)
				i++
			}
			const [head, ...body] = rows
			out.push(
				`<table><thead><tr>${head.map((c) => `<th>${inline(escape(c))}</th>`).join("")}</tr></thead><tbody>${body
					.map(
						(r) =>
							`<tr>${r.map((c) => `<td>${inline(escape(c))}</td>`).join("")}</tr>`,
					)
					.join("")}</tbody></table>`,
			)
			continue
		}
		if (/^[-*]\s+/.test(line)) {
			const items: string[] = []
			while (i < lines.length && /^\s*([-*]\s+|\s{2,}\S)/.test(lines[i])) {
				if (/^[-*]\s+/.test(lines[i])) items.push(lines[i].replace(/^[-*]\s+/, ""))
				else items[items.length - 1] += ` ${lines[i].trim()}`
				i++
			}
			out.push(`<ul>${items.map((it) => `<li>${inline(escape(it))}</li>`).join("")}</ul>`)
			continue
		}
		const para: string[] = []
		while (
			i < lines.length &&
			lines[i].trim() &&
			!/^(#{1,4}\s|\||[-*]\s)/.test(lines[i])
		) {
			para.push(lines[i].trim())
			i++
		}
		out.push(`<p>${inline(escape(para.join(" ")))}</p>`)
	}
	return out.join("\n")
}

interface Route {
	/** Output file inside the build directory. */
	file: string
	url: string
	title: string
	description: string
	body: string
	jsonLd: object[]
}

const ORGANIZATION = {
	"@type": "Organization",
	name: "Negentro",
	url: SITE,
}

const SOFTWARE = {
	"@context": "https://schema.org",
	"@type": "SoftwareApplication",
	name: "PiyAPI",
	alternateName: "PiyAPI by Negentro",
	applicationCategory: "DeveloperApplication",
	operatingSystem: "Any",
	url: SITE,
	description:
		"The memory layer for AI agents: PiyAPI remembers every user across sessions and sends the model only what each answer needs. 84.1% on BEAM-1M, 93.6% on LongMemEval-S, 99.4% recall@10 and 97% fewer tokens than the full history, with every answer published.",
	offers: { "@type": "Offer", price: "0", priceCurrency: "USD", description: "Free Explore plan" },
	publisher: ORGANIZATION,
	sameAs: [
		"https://github.com/Negentro-ai/Piyapi",
		DATA_REPO,
		"https://www.npmjs.com/package/@piyapi/sdk",
		"https://www.npmjs.com/package/@piyapi/mcp-server",
		"https://pypi.org/project/piyapi-memory/",
	],
}

function homeBody(results: string): string {
	return `<header>
<h1>PiyAPI by Negentro: the memory layer for AI agents</h1>
<p>PiyAPI remembers every user across sessions and sends your model only what each answer needs. Store memories over a REST API, the TypeScript and Python SDKs or the Model Context Protocol, and ask questions answered from them, each with a receipt of the memories it used.</p>
<p><a href="${SIGNUP}">Start for free</a> · <a href="${DOCS}">Read the docs</a> · <a href="/research">Benchmark results</a> · <a href="${REPORT_PDF}">Report (PDF)</a> · <a href="${DATA_REPO}">Every answer, on GitHub</a></p>
</header>
<section>
<h2>Install</h2>
<pre><code>npm install @piyapi/sdk
pip install piyapi-memory
npx -y @piyapi/mcp-server install cursor --api-key YOUR_KEY</code></pre>
</section>
<section>
<h2>Benchmarks (November 2026)</h2>
${results}
</section>`
}

function routes(md: string): Route[] {
	const research = markdownToHtml(md)
	// The summary (headline line, paragraph, table and footnote): from the bold headline line to the first section.
	const intro = md.split("\n## ")[0]
	const summaryMd = intro.slice(intro.indexOf("\n**") + 1)
	const summary = markdownToHtml(summaryMd)
	return [
		{
			file: "index.html",
			url: `${SITE}/`,
			title: "PiyAPI by Negentro: the memory layer for AI agents",
			description:
				"PiyAPI remembers every user across sessions and sends your model only what each answer needs: 84.1% on BEAM-1M, 93.6% on LongMemEval and 97% fewer tokens than the full history. Every answer is published.",
			body: homeBody(summary),
			jsonLd: [SOFTWARE],
		},
		{
			file: "research/index.html",
			url: `${SITE}/research`,
			title: "PiyAPI benchmark results: BEAM, LongMemEval, LoCoMo, ConvoMem, xAFS",
			description:
				"PiyAPI on five long-term memory benchmarks under each competitor's own protocol: 80.5% on BEAM-10M against mem0's 50.5%, 468 of 500 on LongMemEval-S at 4.1k tokens per read, 99.4% recall@10, 96.0% on LoCoMo. Every answer and verdict is published.",
			body: research,
			jsonLd: [
				{
					"@context": "https://schema.org",
					"@type": "Report",
					name: "PiyAPI benchmark results",
					headline:
						"PiyAPI benchmark results: five long-term memory benchmarks, measured without answer hints",
					datePublished: "2026-11-29",
					author: { "@type": "Organization", name: "PiyAPI Research, Negentro", url: SITE },
					url: `${SITE}${REPORT_PDF}`,
					encodingFormat: "application/pdf",
					about: ["AI agent memory", "BEAM", "LongMemEval", "LoCoMo", "ConvoMem", "xAFS"],
				},
				{
					"@context": "https://schema.org",
					"@type": "Dataset",
					name: "PiyAPI benchmark results, question by question",
					description:
						"Every question, answer, verdict and context behind PiyAPI's results on BEAM, LongMemEval-S, LoCoMo, ConvoMem and xAFS, with checksums and scripts that recompute every score without calling a model.",
					url: DATA_REPO,
					creator: ORGANIZATION,
					keywords: ["agent memory", "LLM memory", "benchmark", "BEAM", "LongMemEval", "LoCoMo"],
					isAccessibleForFree: true,
					distribution: {
						"@type": "DataDownload",
						encodingFormat: "application/zip",
						contentUrl: `${DATA_REPO}/archive/refs/heads/main.zip`,
					},
				},
			],
		},
	]
}

const ARTICLE_STYLE =
	"max-width:880px;margin:0 auto;padding:48px 24px 96px;color:#d6d9e4;font:16px/1.6 system-ui,-apple-system,sans-serif"

/** Index just past the element that closes the div opened at `start`. */
function closingDivEnd(html: string, start: number): number {
	const tag = /<\/?div\b[^>]*>/g
	tag.lastIndex = start
	let depth = 0
	for (let m = tag.exec(html); m; m = tag.exec(html)) {
		depth += m[0].startsWith("</") ? -1 : 1
		if (depth === 0) return m.index
	}
	throw new Error("staticPages: #root is not closed")
}

function render(shell: string, route: Route): string {
	let html = shell
		.replace(/<title>[^<]*<\/title>/, `<title>${escape(route.title)}</title>`)
		.replace(
			/(<meta\s+name="description"\s+content=")[^"]*(")/,
			`$1${attr(route.description)}$2`,
		)
		.replace(
			/(<meta property="og:description" content=")[^"]*(")/,
			`$1${attr(route.description)}$2`,
		)
		.replace(
			/(<meta name="twitter:description" content=")[^"]*(")/,
			`$1${attr(route.description)}$2`,
		)
		.replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${attr(route.title)}$2`)
		.replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${attr(route.title)}$2`)
		.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${route.url}$2`)
		.replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${route.url}$2`)
	const ld = route.jsonLd
		.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`)
		.join("\n")
	html = html.replace("</head>", `${ld}\n</head>`)
	const rootStart = html.indexOf('<div id="root">')
	if (rootStart < 0) throw new Error("staticPages: no #root in the built index.html")
	const end = closingDivEnd(html, rootStart)
	const article = `<article id="static-content" style="${ARTICLE_STYLE}">\n${route.body}\n</article>\n`
	return html.slice(0, end) + article + html.slice(end)
}

export function staticPages(): Plugin {
	let config: ResolvedConfig
	return {
		name: "negentro-static-pages",
		apply: "build",
		configResolved(resolved) {
			config = resolved
		},
		closeBundle() {
			const outDir = path.resolve(config.root, config.build.outDir)
			const shellPath = path.join(outDir, "index.html")
			const shell = fs.readFileSync(shellPath, "utf8")
			const md = fs.readFileSync(path.resolve(config.root, "benchmark.md"), "utf8")
			for (const route of routes(md)) {
				const file = path.join(outDir, route.file)
				fs.mkdirSync(path.dirname(file), { recursive: true })
				fs.writeFileSync(file, render(shell, route))
			}
		},
	}
}
