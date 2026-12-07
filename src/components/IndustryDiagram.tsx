import { Fragment, type ReactNode } from "react"

/**
 * The "how it fits" figure on each industry page (NewIndustryTemplate): three numbered steps, top to bottom, joined by
 * one line. What the customer's app sends, what PiyAPI does with it, what the customer's model receives. It is kept
 * plain on purpose: the owner found the boxed version (cards inside a panel, icons, a glow, animated connectors and a
 * workflow strip) hard to read (7 Dec 2026).
 *
 * Data: the page's architecture block (src/data/industryPages.ts). The first three engine items are PiyAPI's steps;
 * the last is what the model receives. `core` and `loop` stay in the data, because the CMS editor writes them, but this
 * figure does not show them.
 */

type Item = { title: string; text: string }

const CSS = `
.ia {
  margin: 0;
  padding: clamp(22px, 3vw, 32px);
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.09);
  color: #fff;
}
.ia-steps { display: grid; margin: 0; padding: 0; list-style: none; }
.ia-step {
  position: relative;
  display: grid; grid-template-columns: 28px 1fr; column-gap: 16px;
  padding-bottom: 28px;
}
.ia-step:last-child { padding-bottom: 0; }
/* The line from one step's number to the next. */
.ia-step:not(:last-child)::before {
  content: ""; position: absolute; left: 13.5px; top: 34px; bottom: 6px; width: 1px;
  background: rgba(182, 168, 255, 0.3);
}
.ia-num {
  display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%;
  font-size: 12.5px; font-variant-numeric: tabular-nums; color: #b6a8ff;
  border: 1px solid rgba(182, 168, 255, 0.4);
}
.ia-step--piyapi .ia-num { background: #765dfb; border-color: #765dfb; color: #fff; }
.ia-label {
  margin: 5px 0 10px;
  font-size: 12px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase;
  color: rgba(255, 255, 255, 0.5);
}
.ia-step--piyapi .ia-label { color: #b6a8ff; }
.ia-list { display: grid; grid-template-columns: 92px 1fr; gap: 8px 14px; margin: 0; }
.ia-list dt { font-size: 14.5px; font-weight: 500; line-height: 1.5; }
.ia-list dd { margin: 0; font-size: 14.5px; line-height: 1.5; color: rgba(255, 255, 255, 0.64); }
.ia-result { margin: 0; font-size: 16px; line-height: 1.5; }
@media (max-width: 480px) {
  .ia-list { grid-template-columns: 1fr; gap: 0; }
  .ia-list dd { margin-bottom: 12px; }
  .ia-list dd:last-child { margin-bottom: 0; }
}
`

function Step({
	n,
	label,
	piyapi,
	children,
}: {
	n: number
	label: string
	piyapi?: boolean
	children: ReactNode
}) {
	return (
		<li className={piyapi ? "ia-step ia-step--piyapi" : "ia-step"}>
			<span className="ia-num" aria-hidden="true">
				{n}
			</span>
			<div>
				<p className="ia-label">{label}</p>
				{children}
			</div>
		</li>
	)
}

/** Title and text pairs; the titles share one column so the texts line up across steps. */
function List({ items }: { items: Item[] }) {
	return (
		<dl className="ia-list">
			{items.map((it) => (
				<Fragment key={it.title}>
					<dt>{it.title}</dt>
					<dd>{it.text}</dd>
				</Fragment>
			))}
		</dl>
	)
}

export default function IndustryDiagram({
	inputs,
	engine,
}: {
	inputs: { title: string; subtitle: string }[]
	core?: { eyebrow: string; title: string; ops: string }
	engine: Item[]
	loop?: string[]
}) {
	const sent = inputs
		.slice(0, 2)
		.map((i) => ({ title: i.title, text: i.subtitle }))
	const steps = engine.slice(0, 3)
	const result = engine[3]
	return (
		<figure
			className="ia"
			aria-label="How PiyAPI fits: what your app sends, what PiyAPI does with it, and what your model receives"
		>
			<style>{CSS}</style>
			<ol className="ia-steps">
				<Step n={1} label="Your app sends">
					<List items={sent} />
				</Step>
				<Step n={2} label="PiyAPI remembers" piyapi>
					<List items={steps} />
				</Step>
				{result && (
					<Step n={3} label="Your model gets">
						<p className="ia-result">{result.text}</p>
					</Step>
				)}
			</ol>
		</figure>
	)
}
