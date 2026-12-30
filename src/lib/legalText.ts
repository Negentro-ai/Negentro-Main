import { markdownToHtml } from "./markdownToHtml"

/**
 * legal/privacy.md and legal/terms.md as HTML, for the app (components/LegalPage.tsx) and the crawlable copy
 * (plugins/staticPages.ts). A "[CONFIRM: …]" marker is a point the owner has still to settle: while one is left the
 * page says it is a draft and marks each one, and the crawlable copy asks search engines not to index it.
 */

/** Open points in a legal text: each "[CONFIRM …]" marker. */
export function openPoints(md: string): number {
	return (md.match(/\[CONFIRM\b/g) ?? []).length
}

/** The text's HTML, with each open point marked. */
export function legalHtml(md: string): string {
	return markdownToHtml(md).replace(
		/\[CONFIRM\b([^\]]*)\]/g,
		'<mark class="lg-open">[CONFIRM$1]</mark>',
	)
}

/** The draft notice shown above a text with open points, or "" when there are none. */
export function draftNotice(md: string): string {
	const open = openPoints(md)
	if (open === 0) return ""
	return `Draft for review: ${open} ${open === 1 ? "point is" : "points are"} still to confirm, marked below. Not yet in force.`
}
