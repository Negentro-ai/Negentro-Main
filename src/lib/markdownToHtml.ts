/**
 * The subset of markdown the site renders itself (benchmark.md, legal/privacy.md, legal/terms.md): headings,
 * paragraphs, pipe tables and bullet lists, with code, links, bold and italics inside them. Pure: the build plugin
 * (plugins/staticPages.ts) uses it for the crawlable HTML and the app uses it for the same pages, so both show one text.
 * Everything is HTML-escaped before markup is added.
 */

const escapeHtml = (s: string) =>
	s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")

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
