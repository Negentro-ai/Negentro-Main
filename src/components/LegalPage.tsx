import { useEffect } from "react"
import privacyMd from "../../legal/privacy.md?raw"
import termsMd from "../../legal/terms.md?raw"
import { draftNotice, legalHtml } from "../lib/legalText"

/**
 * /privacy and /terms. The text is legal/privacy.md and legal/terms.md, rendered with the converter the build plugin
 * uses for the crawlable copy (plugins/staticPages.ts), so the app and the HTML that crawlers and app-directory
 * reviewers read are the same text.
 *
 * While a "[CONFIRM: …]" marker is left the page says it is a draft (lib/legalText.ts).
 */

export type LegalDoc = "privacy" | "terms"

const DOCS: Record<LegalDoc, { md: string; title: string }> = {
	privacy: { md: privacyMd, title: "Privacy Policy · PiyAPI by Negentro" },
	terms: { md: termsMd, title: "Terms of Service · PiyAPI by Negentro" },
}

const CSS = `
.lg {
  --ink: #00050e;
  --ink-2: #444759;
  --ink-3: #6b6e80;
  --rule: #e7e3f5;
  --tint: #f1eeff;
  --gayo: #765dfb;
  --font: "DM Sans", ui-sans-serif, system-ui, sans-serif;
  background: #ffffff;
  color: var(--ink);
  font-family: var(--font);
  -webkit-font-smoothing: antialiased;
}
.lg-wrap { max-width: 820px; margin: 0 auto; padding: 56px 24px 112px; }
.lg-draft {
  margin: 0 0 32px; padding: 14px 16px; border: 1px solid #f0c36d; border-radius: 10px;
  background: #fff8e6; color: #5b4300; font-size: 14px; line-height: 1.5;
}
.lg-body { font-size: 16px; line-height: 1.7; color: var(--ink-2); }
.lg-body h1 { font-size: clamp(30px, 4vw, 40px); line-height: 1.15; letter-spacing: -0.02em; color: var(--ink); margin: 0 0 24px; font-weight: 600; }
.lg-body h2 { font-size: 22px; line-height: 1.3; color: var(--ink); margin: 44px 0 12px; font-weight: 600; }
.lg-body h3 { font-size: 18px; color: var(--ink); margin: 28px 0 8px; font-weight: 600; }
.lg-body p { margin: 0 0 14px; }
.lg-body ul { margin: 0 0 16px; padding-left: 22px; list-style: disc; }
.lg-body li { margin: 4px 0; }
.lg-body strong { color: var(--ink); font-weight: 600; }
.lg-body a { color: var(--gayo); text-decoration: underline; text-underline-offset: 2px; }
.lg-body code { font-size: 0.9em; padding: 1px 5px; border-radius: 5px; background: var(--tint); color: var(--ink); }
.lg-body table { width: 100%; border-collapse: collapse; margin: 8px 0 20px; font-size: 14px; display: block; overflow-x: auto; }
.lg-body th, .lg-body td { text-align: left; vertical-align: top; padding: 10px 12px; border-bottom: 1px solid var(--rule); }
.lg-body th { color: var(--ink); font-weight: 600; background: #faf9ff; }
.lg-open { background: #ffe9a8; color: #5b4300; padding: 0 3px; border-radius: 4px; }
`

export default function LegalPage({ doc }: { doc: LegalDoc }) {
	const { md, title } = DOCS[doc]
	const notice = draftNotice(md)
	useEffect(() => {
		document.title = title
	}, [title])
	return (
		<div className="lg">
			<style>{CSS}</style>
			<div className="lg-wrap">
				{notice && (
					<p className="lg-draft" role="note">
						{notice}
					</p>
				)}
				{/* Our own markdown, HTML-escaped by markdownToHtml before any markup is added. */}
				<div
					className="lg-body"
					// biome-ignore lint/security/noDangerouslySetInnerHtml: trusted repository text, escaped by markdownToHtml
					dangerouslySetInnerHTML={{ __html: legalHtml(md) }}
				/>
			</div>
		</div>
	)
}
