/**
 * Crawlable copies of the pages the app builds from data: the ten industry pages (src/data/industryPages.ts) and the
 * blog articles published in the CMS (Supabase cms_records). staticPages.ts writes each into the app shell, as it does
 * for /pricing or /company, so a crawler that runs no JavaScript reads the page's own title, description and text.
 *
 * Articles are fetched from the CMS at build time with the site's public (publishable) key, the same request the blog
 * makes in the browser. Only articles with a body are written (src/lib/cmsArticles.ts); the rest stay off the site
 * until a body is written. An article published after a deployment opens from the blog list at once, but its own
 * address answers 404 until the next deployment.
 */
import { type IndustryPageData, industryPages } from "../src/data/industryPages"
import { articleFields, articleHasBody } from "../src/lib/cmsArticles"
import { DOCS, ORGANIZATION, SIGNUP, SITE, SOFTWARE } from "./sitePages"

export interface DataRoute {
	file: string
	url: string
	title: string
	description: string
	body: string
	jsonLd: object[]
	lastmod: string
}

const escapeHtml = (s: string) =>
	s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
const text = (v: unknown) => (typeof v === "string" ? v.trim() : "")

function breadcrumbs(trail: [string, string][]): object {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: trail.map(([name, u], i) => ({
			"@type": "ListItem",
			position: i + 1,
			name,
			item: `${SITE}${u}`,
		})),
	}
}

function faqLd(faqs: { question: string; answer: string }[]): object[] {
	if (!faqs.length) return []
	return [
		{
			"@context": "https://schema.org",
			"@type": "FAQPage",
			mainEntity: faqs.map((f) => ({
				"@type": "Question",
				name: f.question,
				acceptedAnswer: { "@type": "Answer", text: f.answer },
			})),
		},
	]
}

function industryBody(p: IndustryPageData): string {
	const e = escapeHtml
	const out: string[] = [
		`<p><a href="/use-cases">Use cases</a> / ${e(p.name)}</p>`,
		`<h1>${e(p.heroTitle)}</h1>`,
		`<p>${e(p.heroDescription)}</p>`,
	]
	if (p.facts?.length)
		out.push(
			`<ul>${p.facts.map((f) => `<li><strong>${e(f.label)}:</strong> ${e(f.value)}</li>`).join("")}</ul>`,
		)
	if (p.whyHeading || p.whyParagraphs?.length)
		out.push(
			`<h2>${e(p.whyHeading ?? `Why ${p.name} needs memory`)}</h2>`,
			...(p.whyParagraphs ?? []).map((x) => `<p>${e(x)}</p>`),
		)
	if (p.blocks?.length)
		out.push(
			`<h2>${e(p.blocksHeading ?? "What you can build")}</h2>`,
			`<ul>${p.blocks.map((b) => `<li><strong>${e(b.title)}:</strong> ${e(b.text)}</li>`).join("")}</ul>`,
		)
	if (p.infraList?.length)
		out.push(
			`<h2>${e(p.infraHeading ?? "The infrastructure underneath")}</h2>`,
			`<ul>${p.infraList.map((i) => `<li><strong>${e(i.title)}:</strong> ${e(i.description)}</li>`).join("")}</ul>`,
		)
	if (p.faqs?.length)
		out.push(
			`<h2>${e(p.faqHeading ?? "Questions")}</h2>`,
			...p.faqs.map((f) => `<h3>${e(f.question)}</h3>\n<p>${e(f.answer)}</p>`),
		)
	out.push(
		`<h2>${e(p.finalCtaTitle ?? "Give your product a memory")}</h2>`,
		p.finalCtaDescription ? `<p>${e(p.finalCtaDescription)}</p>` : "",
		`<p><a href="${SIGNUP}">Start for free</a> · <a href="${DOCS}">Read the docs</a> · <a href="/research">Benchmark results</a></p>`,
	)
	return out.filter(Boolean).join("\n")
}

/** One route per industry page. */
export function industryRoutes(contentDate: string): DataRoute[] {
	return industryPages.map((p) => {
		const url = `${SITE}/industries/${p.slug}`
		return {
			file: `industries/${p.slug}/index.html`,
			url,
			title: `PiyAPI for ${p.name}: ${p.heroTitle.replace(/\.$/, "")}`,
			description: p.heroDescription,
			body: industryBody(p),
			jsonLd: [
				SOFTWARE,
				breadcrumbs([
					["PiyAPI", "/"],
					["Use cases", "/use-cases"],
					[p.name, `/industries/${p.slug}`],
				]),
				...faqLd(p.faqs ?? []),
			],
			lastmod: contentDate,
		}
	})
}

// biome-ignore lint/suspicious/noExplicitAny: CMS rows are untyped JSON
type CmsRecord = any

/** The article's sections in the order the template shows them: s1 ... s9, each with its fields. */
function articleSections(f: Record<string, unknown>): string {
	const e = escapeHtml
	const out: string[] = []
	for (let n = 1; n <= 9; n++) {
		const k = (name: string) => f[`s${n}_${name}`]
		const title = text(k("title"))
		const paras: string[] = []
		for (let i = 1; i <= 9; i++) {
			const para = text(k(`p${i}`))
			if (para) paras.push(`<p>${e(para)}</p>`)
		}
		const bullets = Array.isArray(k("bullets"))
			? (k("bullets") as unknown[]).map(text).filter(Boolean)
			: []
		const quotes = [text(k("keyIdeaQuote")), text(k("quote"))].filter(Boolean)
		const code = text(k("code"))
		const rows = Array.isArray(k("table"))
			? (k("table") as { left?: unknown; right?: unknown }[])
			: []
		if (!title && !paras.length && !bullets.length && !code && !rows.length)
			continue
		if (title) out.push(`<h2>${e(title)}</h2>`)
		out.push(...paras)
		if (bullets.length)
			out.push(`<ul>${bullets.map((b) => `<li>${e(b)}</li>`).join("")}</ul>`)
		for (const q of quotes) out.push(`<blockquote>${e(q)}</blockquote>`)
		if (code) out.push(`<pre><code>${e(code)}</code></pre>`)
		if (rows.length) {
			const left = text(k("table_header_left"))
			const right = text(k("table_header_right"))
			out.push(
				`<table>${left || right ? `<thead><tr><th>${e(left)}</th><th>${e(right)}</th></tr></thead>` : ""}<tbody>${rows
					.map(
						(r) =>
							`<tr><td>${e(text(r.left))}</td><td>${e(text(r.right))}</td></tr>`,
					)
					.join("")}</tbody></table>`,
			)
		}
	}
	return out.join("\n")
}

const day = (iso: unknown) =>
	typeof iso === "string" && /^\d{4}-\d{2}-\d{2}/.test(iso)
		? iso.slice(0, 10)
		: undefined

/** One route per published article that has a body. */
export function articleRoutes(records: CmsRecord[]): DataRoute[] {
	return records.filter(articleHasBody).map((r) => {
		const f = articleFields(r)
		const slug = String(r.slug)
		const url = `${SITE}/blog/${slug}`
		const title = text(r.title) || text(f.title) || slug
		const summary = text(r.summary) || text(f.summary)
		const published = day(r.created_at)
		const modified = day(r.updated_at) ?? published
		const author = text(r.author) || text(f.author) || "Negentro Team"
		const meta = [
			published &&
				new Date(`${published}T00:00:00Z`).toLocaleDateString("en-US", {
					month: "short",
					day: "numeric",
					year: "numeric",
					timeZone: "UTC",
				}),
			text(r.category),
			author,
		].filter(Boolean)
		const body = [
			`<p><a href="/blog">Blog</a></p>`,
			`<h1>${escapeHtml(title)}</h1>`,
			summary ? `<p>${escapeHtml(summary)}</p>` : "",
			`<p>${escapeHtml(meta.join(" · "))}</p>`,
			articleSections(f),
		]
			.filter(Boolean)
			.join("\n")
		const image = text(r.image) || text(f.image)
		return {
			file: `blog/${slug}/index.html`,
			url,
			title: `${title} | Negentro blog`,
			description: summary || title,
			body,
			jsonLd: [
				{
					"@context": "https://schema.org",
					"@type": "BlogPosting",
					headline: title,
					description: summary || undefined,
					url,
					mainEntityOfPage: url,
					datePublished: published,
					dateModified: modified,
					image: image
						? image.startsWith("http")
							? image
							: `${SITE}${image}`
						: undefined,
					author: { "@type": "Organization", name: author, url: SITE },
					publisher: ORGANIZATION,
					about: { "@id": `${SITE}/#piyapi` },
				},
				breadcrumbs([
					["PiyAPI", "/"],
					["Blog", "/blog"],
					[title, `/blog/${slug}`],
				]),
			],
			lastmod: modified ?? new Date().toISOString().slice(0, 10),
		}
	})
}

/**
 * The CMS's published articles. Without the Supabase settings (a local build) there is nothing to fetch: returns null.
 * On Vercel, missing settings or a failed request fail the build, so the last good deployment stays live rather than
 * one whose articles all answer 404.
 */
export async function fetchPublishedArticles(
	env: Record<string, string | undefined>,
): Promise<CmsRecord[] | null> {
	const url = env.VITE_SUPABASE_URL
	const key = env.VITE_SUPABASE_ANON_KEY
	const onVercel = env.VERCEL === "1"
	if (!url || !key) {
		if (onVercel)
			throw new Error(
				"[static-pages] VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY are not set: blog articles cannot be pre-rendered",
			)
		console.warn(
			"[static-pages] no Supabase settings: blog articles are not pre-rendered in this build",
		)
		return null
	}
	const endpoint = `${url.replace(/\/$/, "")}/rest/v1/cms_records?kind=eq.articles&status=eq.Published&select=*&order=created_at.desc`
	let lastError = ""
	for (let attempt = 1; attempt <= 3; attempt++) {
		try {
			const res = await fetch(endpoint, { headers: { apikey: key } })
			if (res.ok) {
				const rows = await res.json()
				if (Array.isArray(rows)) return rows
				lastError = "the response is not a list"
			} else lastError = `HTTP ${res.status}`
		} catch (err) {
			lastError = err instanceof Error ? err.message : String(err)
		}
		await new Promise((r) => setTimeout(r, 1000 * attempt))
	}
	throw new Error(`[static-pages] CMS articles could not be read: ${lastError}`)
}
