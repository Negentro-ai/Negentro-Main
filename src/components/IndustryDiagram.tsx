/**
 * The "how it fits" diagram on each industry page (NewIndustryTemplate). One story for every industry, read top to
 * bottom: what the customer's app sends (two inputs), what PiyAPI does with it (its steps, in one panel), what the
 * customer's model receives (the context), and the workflow it serves. The connectors join the tiers they belong to,
 * and the arrows say which way the data goes.
 *
 * Data: the page's architecture block (src/data/industryPages.ts). The first three engine items are PiyAPI's steps;
 * the last is what the model receives.
 */

type Item = { title: string; text: string }

const CSS = `
.ia {
  --ia-violet: #765dfb;
  --ia-violet-2: #b6a8ff;
  --ia-line: rgba(182, 168, 255, 0.55);
  --ia-card: rgba(255, 255, 255, 0.045);
  --ia-card-line: rgba(255, 255, 255, 0.1);
  --ia-muted: rgba(255, 255, 255, 0.62);
  --ia-faint: rgba(255, 255, 255, 0.45);
  margin: 0;
  display: grid;
  padding: clamp(20px, 3vw, 30px);
  border-radius: 24px;
  background:
    radial-gradient(120% 60% at 50% 0%, rgba(118, 93, 251, 0.1), transparent 60%),
    rgba(255, 255, 255, 0.025);
  border: 1px solid rgba(255, 255, 255, 0.09);
  color: #fff;
}
.ia-tier { display: grid; gap: 10px; }
.ia-label {
  display: flex; align-items: center; gap: 8px;
  font-size: 11px; letter-spacing: 0.09em; text-transform: uppercase; color: var(--ia-faint);
}
.ia-label i { font-style: normal; font-variant-numeric: tabular-nums; color: var(--ia-violet-2); }
.ia-label::after { content: ""; flex: 1; height: 1px; background: rgba(255, 255, 255, 0.07); }

.ia-inputs { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.ia-card {
  display: grid; grid-template-columns: 28px 1fr; column-gap: 12px; align-items: start;
  padding: 14px 16px; border-radius: 14px; background: var(--ia-card); border: 1px solid var(--ia-card-line);
}
.ia-card b { display: block; font-size: 14.5px; font-weight: 500; line-height: 1.3; }
.ia-card span { display: block; margin-top: 2px; font-size: 13px; line-height: 1.45; color: var(--ia-muted); }
.ia-icon {
  display: grid; place-items: center; width: 28px; height: 28px; border-radius: 8px;
  background: rgba(118, 93, 251, 0.14); color: var(--ia-violet-2);
}
.ia-icon svg { width: 15px; height: 15px; }

.ia-link { display: block; width: 100%; height: 40px; overflow: visible; }
.ia-link path { fill: none; stroke: var(--ia-line); stroke-width: 1.5; stroke-dasharray: 3 5; vector-effect: non-scaling-stroke; animation: ia-flow 1.6s linear infinite; }
.ia-head { display: block; width: 10px; height: 7px; margin: -3px auto 2px; color: var(--ia-violet-2); }
@keyframes ia-flow { to { stroke-dashoffset: -16; } }

.ia-core {
  position: relative; display: grid; gap: 14px; padding: 18px; border-radius: 18px;
  background: linear-gradient(180deg, rgba(118, 93, 251, 0.18), rgba(118, 93, 251, 0.06));
  border: 1px solid rgba(182, 168, 255, 0.34);
  box-shadow: 0 24px 60px -28px rgba(118, 93, 251, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.08);
}
.ia-core__head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 6px 16px; }
.ia-core__name { display: grid; gap: 2px; }
.ia-core__eyebrow { font-size: 12px; color: var(--ia-violet-2); }
.ia-core__name b { font-size: clamp(20px, 2.2vw, 24px); font-weight: 500; letter-spacing: -0.02em; line-height: 1.15; }
.ia-core__ops { font-size: 12.5px; color: var(--ia-muted); }
.ia-steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 0; padding: 0; list-style: none; }
.ia-step { padding: 12px 14px; border-radius: 12px; background: rgba(4, 5, 12, 0.45); border: 1px solid rgba(255, 255, 255, 0.08); }
.ia-step header { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; }
.ia-step header b { font-size: 14px; font-weight: 500; }
.ia-step header .ia-icon { width: 22px; height: 22px; border-radius: 6px; }
.ia-step header .ia-icon svg { width: 13px; height: 13px; }
.ia-step p { margin: 0; font-size: 12.5px; line-height: 1.45; color: var(--ia-muted); }

.ia-out {
  display: grid; grid-template-columns: 28px 1fr; column-gap: 12px; align-items: start;
  padding: 14px 16px; border-radius: 14px;
  background: rgba(118, 93, 251, 0.16); border: 1px solid rgba(182, 168, 255, 0.45);
}
.ia-out b { display: block; font-size: 14.5px; font-weight: 500; }
.ia-out span { display: block; margin-top: 2px; font-size: 13px; line-height: 1.45; color: rgba(255, 255, 255, 0.78); }
.ia-out .ia-icon { background: var(--ia-violet); color: #fff; }

.ia-loop { display: grid; gap: 12px; margin-top: 22px; padding-top: 18px; border-top: 1px solid rgba(255, 255, 255, 0.07); }
.ia-loop ol { position: relative; display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; margin: 0; padding: 0; list-style: none; }
.ia-loop ol::before { content: ""; position: absolute; left: 12.5%; right: 12.5%; top: 5px; height: 1px; background: linear-gradient(90deg, rgba(182, 168, 255, 0.25), var(--ia-line)); }
.ia-loop li { position: relative; display: grid; justify-items: center; gap: 8px; text-align: center; font-size: 12.5px; line-height: 1.3; color: var(--ia-muted); padding: 0 4px; }
.ia-loop li::before { content: ""; width: 11px; height: 11px; border-radius: 50%; background: #0b0c16; border: 1.5px solid var(--ia-line); }
.ia-loop li:last-child { color: #fff; }
.ia-loop li:last-child::before { background: var(--ia-violet); border-color: var(--ia-violet-2); box-shadow: 0 0 0 4px rgba(118, 93, 251, 0.2); }

@media (max-width: 640px) {
  .ia-steps { grid-template-columns: 1fr; }
  .ia-inputs { gap: 8px; }
  .ia-card { grid-template-columns: 1fr; row-gap: 8px; }
}
@media (prefers-reduced-motion: reduce) {
  .ia-link path { animation: none; }
}
`

/** 16px stroke icons, drawn for this diagram. */
const ICONS: Record<string, string> = {
	person: "M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-5 6c.6-2.6 2.6-4 5-4s4.4 1.4 5 4",
	stream: "M2 4h12M2 8h9M2 12h6",
	extract: "M3 3h6l4 4v6H3V3Zm6 0v4h4M5.5 10h5M5.5 12.5h3",
	search: "M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10Zm3.6-1.4L14 14",
	book: "M3 3.5C3 2.7 3.7 2 4.5 2H13v10H4.5C3.7 12 3 12.7 3 13.5m0-10v10m0 0c0 .8.7 1.5 1.5 1.5H13",
	context: "M2 8h8m0 0-3-3m3 3-3 3M11 3h3v10h-3",
}

function Icon({ name }: { name: string }) {
	return (
		<span className="ia-icon" aria-hidden="true">
			<svg
				aria-hidden="true"
				viewBox="0 0 16 16"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.5"
				strokeLinecap="round"
				strokeLinejoin="round"
			>
				<path d={ICONS[name]} />
			</svg>
		</span>
	)
}

/** A connector between tiers: from the two input cards into one point (merge), or straight down. */
function Link({ merge }: { merge?: boolean }) {
	return (
		<div aria-hidden="true">
			<svg
				aria-hidden="true"
				className="ia-link"
				viewBox="0 0 100 40"
				preserveAspectRatio="none"
			>
				{merge ? (
					<>
						<path d="M25 0 C25 22 50 18 50 40" />
						<path d="M75 0 C75 22 50 18 50 40" />
					</>
				) : (
					<path d="M50 0 L50 40" />
				)}
			</svg>
			<svg aria-hidden="true" className="ia-head" viewBox="0 0 10 7">
				<path
					d="M0 0 L5 6 L10 0"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.5"
					strokeLinejoin="round"
				/>
			</svg>
		</div>
	)
}

const STEP_ICONS = ["extract", "search", "book"]

export default function IndustryDiagram({
	inputs,
	core,
	engine,
	loop,
}: {
	inputs: { title: string; subtitle: string }[]
	core: { eyebrow: string; title: string; ops: string }
	engine: Item[]
	loop: string[]
}) {
	const steps = engine.slice(0, 3)
	const result = engine[3]
	return (
		<figure
			className="ia"
			aria-label="How PiyAPI fits: what your app sends, what PiyAPI does with it, and what your model receives"
		>
			<style>{CSS}</style>
			<div className="ia-tier">
				<span className="ia-label">
					<i>01</i> Your app sends
				</span>
				<div className="ia-inputs">
					{inputs.slice(0, 2).map((inp, i) => (
						<div className="ia-card" key={inp.title}>
							<Icon name={i === 0 ? "person" : "stream"} />
							<div>
								<b>{inp.title}</b>
								<span>{inp.subtitle}</span>
							</div>
						</div>
					))}
				</div>
			</div>

			<Link merge />

			<div className="ia-tier">
				<span className="ia-label">
					<i>02</i> PiyAPI remembers
				</span>
				<div className="ia-core">
					<div className="ia-core__head">
						<div className="ia-core__name">
							<span className="ia-core__eyebrow">{core.eyebrow}</span>
							<b>{core.title}</b>
						</div>
						<span className="ia-core__ops">{core.ops}</span>
					</div>
					<ul className="ia-steps">
						{steps.map((s, i) => (
							<li className="ia-step" key={s.title}>
								<header>
									<Icon name={STEP_ICONS[i] ?? "extract"} />
									<b>{s.title}</b>
								</header>
								<p>{s.text}</p>
							</li>
						))}
					</ul>
				</div>
			</div>

			{result && (
				<>
					<Link />
					<div className="ia-tier">
						<span className="ia-label">
							<i>03</i> Your model gets
						</span>
						<div className="ia-out">
							<Icon name="context" />
							<div>
								<b>{result.title}</b>
								<span>{result.text}</span>
							</div>
						</div>
					</div>
				</>
			)}

			<figcaption className="ia-loop">
				<span className="ia-label">Across the workflow</span>
				<ol>
					{loop.map((s) => (
						<li key={s}>{s}</li>
					))}
				</ol>
			</figcaption>
		</figure>
	)
}
