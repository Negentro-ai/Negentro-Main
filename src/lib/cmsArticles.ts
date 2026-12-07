/**
 * Blog articles in the CMS (Supabase cms_records, kind "articles").
 *
 * An article's body is a JSON string in blocks[0].content holding the template's fields (s1_title, s1_p1, s2_bullets,
 * s4_code, ...). Records can be published with no body at all ({"blocks": []}); on 7 Dec 2026 nine of the ten published
 * articles had none, and the article template filled them with its own placeholder sections and a made-up code sample.
 * The site lists, opens and pre-renders an article only once it has a body, so writing one in the CMS is what puts
 * the article on the site.
 *
 * No imports: the build (plugins/staticPages.ts) uses this module too.
 */

// biome-ignore lint/suspicious/noExplicitAny: CMS rows are untyped JSON
type CmsRecord = any

/** The template fields of an article, or {} when it has none or they do not parse. */
export function articleFields(record: CmsRecord): Record<string, unknown> {
	const raw =
		record?.content?.blocks?.[0]?.content ??
		record?.blocks?.[0]?.content ??
		(Array.isArray(record?.content) ? record.content[0]?.content : undefined)
	if (typeof raw !== "string") return {}
	try {
		const parsed = JSON.parse(raw)
		return parsed && typeof parsed === "object" && !Array.isArray(parsed)
			? parsed
			: {}
	} catch {
		return {}
	}
}

/** True when the article has at least one section paragraph (s1_p1, s2_p1, ...). */
export function articleHasBody(record: CmsRecord): boolean {
	const fields = articleFields(record)
	return Object.entries(fields).some(
		([key, value]) =>
			/^s\d+_p\d+$/.test(key) &&
			typeof value === "string" &&
			value.trim().length > 0,
	)
}
