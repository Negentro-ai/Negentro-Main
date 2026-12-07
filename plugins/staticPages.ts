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
import { type Plugin, type ResolvedConfig, loadEnv } from "vite"
import {
	articleRoutes,
	fetchPublishedArticles,
	industryRoutes,
} from "./dataPages"
import {
	APP_PAGES,
	CONTENT_DATE,
	DATA_REPO,
	DOCS,
	ORGANIZATION,
	REPORT_PDF,
	SIGNUP,
	SITE,
	SOFTWARE,
	STANDALONE_PAGES,
	fileFor,
	llmsTxt,
	notFoundHtml,
	readContent,
	sitemapXml,
	standaloneHtml,
	standaloneJsonLd,
} from "./sitePages"

const escapeHtml = (s: string) =>
	s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
const attr = (s: string) => escapeHtml(s).replace(/"/g, "&quot;")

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
			out.push(`<h${level}>${inline(escapeHtml(h[2]))}</h${level}>`)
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
				`<table><thead><tr>${head.map((c) => `<th>${inline(escapeHtml(c))}</th>`).join("")}</tr></thead><tbody>${body
					.map(
						(r) =>
							`<tr>${r.map((c) => `<td>${inline(escapeHtml(c))}</td>`).join("")}</tr>`,
					)
					.join("")}</tbody></table>`,
			)
			continue
		}
		if (/^[-*]\s+/.test(line)) {
			const items: string[] = []
			while (i < lines.length && /^\s*([-*]\s+|\s{2,}\S)/.test(lines[i])) {
				if (/^[-*]\s+/.test(lines[i]))
					items.push(lines[i].replace(/^[-*]\s+/, ""))
				else items[items.length - 1] += ` ${lines[i].trim()}`
				i++
			}
			out.push(
				`<ul>${items.map((it) => `<li>${inline(escapeHtml(it))}</li>`).join("")}</ul>`,
			)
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
		out.push(`<p>${inline(escapeHtml(para.join(" ")))}</p>`)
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

function homeBody(results: string): string {
	return `<header>
<h1>PiyAPI by Negentro: the memory layer for AI agents</h1>
<p>PiyAPI remembers every user across sessions and sends your model only what each answer needs. Store memories over a REST API, the TypeScript and Python SDKs or the Model Context Protocol, and ask questions answered from them, each with a receipt of the memories it used.</p>
<p><a href="${SIGNUP}">Start for free</a> · <a href="${DOCS}">Read the docs</a> · <a href="/research">Benchmark results</a> · <a href="/compare">PiyAPI vs mem0, Mastra and Supermemory</a> · <a href="${REPORT_PDF}">Report (PDF)</a> · <a href="${DATA_REPO}">Every answer, on GitHub</a></p>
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

function routes(md: string, contentRoot: string): Route[] {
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
			title:
				"PiyAPI benchmark results: BEAM, LongMemEval, LoCoMo, ConvoMem, xAFS",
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
					author: {
						"@type": "Organization",
						name: "PiyAPI Research, Negentro",
						url: SITE,
					},
					url: `${SITE}${REPORT_PDF}`,
					encodingFormat: "application/pdf",
					about: [
						"AI agent memory",
						"BEAM",
						"LongMemEval",
						"LoCoMo",
						"ConvoMem",
						"xAFS",
					],
				},
				{
					"@context": "https://schema.org",
					"@type": "Dataset",
					name: "PiyAPI benchmark results, question by question",
					description:
						"Every question, answer, verdict and context behind PiyAPI's results on BEAM, LongMemEval-S, LoCoMo, ConvoMem and xAFS, with checksums and scripts that recompute every score without calling a model.",
					url: DATA_REPO,
					creator: ORGANIZATION,
					keywords: [
						"agent memory",
						"LLM memory",
						"benchmark",
						"BEAM",
						"LongMemEval",
						"LoCoMo",
					],
					isAccessibleForFree: true,
					distribution: {
						"@type": "DataDownload",
						encodingFormat: "application/zip",
						contentUrl: `${DATA_REPO}/archive/refs/heads/main.zip`,
					},
				},
			],
		},
		...APP_PAGES.map((page) => ({
			file: fileFor(page.url),
			url: `${SITE}${page.url}`,
			title: page.title,
			description: page.description,
			body: markdownToHtml(readContent(contentRoot, page.source)),
			jsonLd: [SOFTWARE],
		})),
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
	// Function replacers: with a replacement string, the "$19" in "Build $19 a month" was read as capture group 1
	// followed by "9", which pasted the tag's own opening into /pricing's description (live until 7 Dec 2026).
	let html = shell
		.replace(
			/<title>[^<]*<\/title>/,
			() => `<title>${escapeHtml(route.title)}</title>`,
		)
		.replace(
			/(<meta\s+name="description"\s+content=")[^"]*(")/,
			(_m, a, b) => `${a}${attr(route.description)}${b}`,
		)
		.replace(
			/(<meta property="og:description" content=")[^"]*(")/,
			(_m, a, b) => `${a}${attr(route.description)}${b}`,
		)
		.replace(
			/(<meta name="twitter:description" content=")[^"]*(")/,
			(_m, a, b) => `${a}${attr(route.description)}${b}`,
		)
		.replace(
			/(<meta property="og:title" content=")[^"]*(")/,
			(_m, a, b) => `${a}${attr(route.title)}${b}`,
		)
		.replace(
			/(<meta name="twitter:title" content=")[^"]*(")/,
			(_m, a, b) => `${a}${attr(route.title)}${b}`,
		)
		.replace(
			/(<link rel="canonical" href=")[^"]*(")/,
			(_m, a, b) => `${a}${route.url}${b}`,
		)
		.replace(
			/(<meta property="og:url" content=")[^"]*(")/,
			(_m, a, b) => `${a}${route.url}${b}`,
		)
		.replace(
			/(<meta name="twitter:url" content=")[^"]*(")/,
			(_m, a, b) => `${a}${route.url}${b}`,
		)
	const ld = route.jsonLd
		.map(
			(o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`,
		)
		.join("\n")
	html = html.replace("</head>", () => `${ld}\n</head>`)
	const rootStart = html.indexOf('<div id="root">')
	if (rootStart < 0)
		throw new Error("staticPages: no #root in the built index.html")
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
		async closeBundle() {
			const outDir = path.resolve(config.root, config.build.outDir)
			const shellPath = path.join(outDir, "index.html")
			const shell = fs.readFileSync(shellPath, "utf8")
			const md = fs.readFileSync(
				path.resolve(config.root, "benchmark.md"),
				"utf8",
			)
			const write = (rel: string, text: string) => {
				const file = path.join(outDir, rel)
				fs.mkdirSync(path.dirname(file), { recursive: true })
				fs.writeFileSync(file, text)
			}
			const all = routes(md, config.root)
			for (const route of all) write(route.file, render(shell, route))
			// Standalone pages: comparisons and per-benchmark results, readable without the app.
			const full: string[] = [llmsTxt(), md]
			for (const page of STANDALONE_PAGES) {
				const text = readContent(config.root, page.source)
				write(
					fileFor(page.url),
					standaloneHtml(
						page,
						markdownToHtml(text),
						standaloneJsonLd(page, text),
					),
				)
				full.push(text)
			}
			full.push(readContent(config.root, "pages/pricing.md"))
			write("404.html", notFoundHtml())
			write("llms.txt", llmsTxt())
			// Links in the full text point at the site, so an assistant reading the file can cite them.
			write(
				"llms-full.txt",
				full
					.join("\n\n---\n\n")
					.replace(/\]\(\//g, `](${SITE}/`)
					.replace(/\]\(public\//g, `](${SITE}/`),
			)
			// Industry pages and CMS articles (dataPages.ts), in the app shell like the routes above.
			const env = { ...loadEnv(config.mode, config.root, ""), ...process.env }
			const articles = await fetchPublishedArticles(env)
			const dataRoutes = [
				...industryRoutes(CONTENT_DATE),
				...(articles ? articleRoutes(articles) : []),
			]
			for (const route of dataRoutes) write(route.file, render(shell, route))
			const pages = [
				...all.map((r) => ({
					loc: r.url,
					priority: r.url === `${SITE}/` ? "1.0" : "0.8",
					lastmod: CONTENT_DATE,
				})),
				...STANDALONE_PAGES.map((p) => ({
					loc: `${SITE}${p.url}`,
					priority: "0.9",
					lastmod: CONTENT_DATE,
				})),
				...dataRoutes.map((r) => ({
					loc: r.url,
					priority: "0.6",
					lastmod: r.lastmod,
				})),
				{ loc: `${SITE}${REPORT_PDF}`, priority: "0.7", lastmod: CONTENT_DATE },
			]
			write("sitemap.xml", sitemapXml(pages))
		},
	}
}
