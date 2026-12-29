import type React from "react"
import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ArrowRight, Check, Copy } from "lucide-react"
import { useLanguage } from "@/lib/i18n"
import { AGENT_PROMPT, DOCS_URL, SIGNUP_URL } from "@/lib/links"

export interface HeroProps {
	onOpenConsole?: () => void
	/** Opens the research page in place; without it the proof line loads /research. */
	onOpenResearch?: () => void
}

export const Hero: React.FC<HeroProps> = ({ onOpenResearch }) => {
	const { t } = useLanguage()
	const containerRef = useRef<HTMLDivElement | null>(null)
	const proofRef = useRef<HTMLAnchorElement | null>(null)
	const headingRef = useRef<HTMLHeadingElement | null>(null)
	const sublineRef = useRef<HTMLParagraphElement | null>(null)
	const ctaRef = useRef<HTMLDivElement | null>(null)
	const promptRef = useRef<HTMLButtonElement | null>(null)
	const [copied, setCopied] = useState(false)

	const copyPrompt = async () => {
		try {
			await navigator.clipboard.writeText(AGENT_PROMPT)
			setCopied(true)
			window.setTimeout(() => setCopied(false), 6000)
		} catch {
			// No clipboard here: the page the prompt points to says the same.
			window.open("https://piyapi.cloud/setup.md", "_blank", "noopener")
		}
	}

	useEffect(() => {
		if (!headingRef.current || !sublineRef.current) return

		const tl = gsap.timeline({ defaults: { ease: "power3.out" } })

		// Heading reveal animation
		gsap.set(headingRef.current, {
			opacity: 0,
			y: 24,
			scale: 0.96,
			filter: "blur(8px)",
		})
		tl.to(
			headingRef.current,
			{
				opacity: 1,
				y: 0,
				scale: 1,
				filter: "blur(0px)",
				duration: 0.9,
				ease: "power2.out",
			},
			0.3,
		)

		// Subheading reveal
		gsap.set(sublineRef.current, { opacity: 0, y: 16, filter: "blur(6px)" })
		tl.to(
			sublineRef.current,
			{
				opacity: 1,
				y: 0,
				filter: "blur(0px)",
				duration: 0.8,
				ease: "power2.out",
			},
			0.65,
		)

		// Call-to-action reveal
		if (ctaRef.current) {
			gsap.set(ctaRef.current, { opacity: 0, y: 20, scale: 0.96 })
			tl.to(
				ctaRef.current,
				{
					opacity: 1,
					y: 0,
					scale: 1,
					duration: 0.85,
					ease: "back.out(1.15)",
				},
				0.95,
			)
		}

		// "Copy agent prompt" reveal
		if (promptRef.current) {
			gsap.set(promptRef.current, { opacity: 0, y: 8 })
			tl.to(promptRef.current, { opacity: 1, y: 0, duration: 0.7 }, 1.1)
		}

		// Proof line reveal (measured results, linked to /research)
		if (proofRef.current) {
			gsap.set(proofRef.current, { opacity: 0, y: 8 })
			tl.to(proofRef.current, { opacity: 1, y: 0, duration: 0.7 }, 1.25)
		}

		return () => {
			tl.kill()
		}
	}, [])

	return (
		<div
			ref={containerRef}
			className="w-full max-w-5xl mx-auto text-center px-6 sm:px-8 z-10"
		>
			<h1
				ref={headingRef}
				className="text-4xl sm:text-6xl md:text-[68px] lg:text-[76px] font-bold tracking-[-0.035em] text-[#eef0f6] max-w-5xl mx-auto leading-[1.12] pointer-events-none select-none whitespace-pre-line"
			>
				{t.hero.headlinePre}
				<span className="text-[#765DFB]">{t.hero.headlineMemory}</span>
			</h1>

			<p
				ref={sublineRef}
				className="text-base sm:text-xl md:text-[22px] text-[#b9becf] font-normal max-w-3xl mx-auto leading-relaxed mt-5 sm:mt-7 tracking-[-0.01em] pointer-events-none select-none"
			>
				{t.hero.subline}
			</p>

			{/* Calls to action: sign up free, or read the docs */}
			<div
				ref={ctaRef}
				className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full pointer-events-auto"
			>
				<a
					href={SIGNUP_URL}
					target="_blank"
					rel="noopener"
					className="group inline-flex items-center justify-center gap-2 h-12 sm:h-14 px-7 sm:px-8 w-full sm:w-auto rounded-full bg-white hover:bg-white/90 text-[#2f2f33] font-semibold text-base sm:text-lg shadow-[0_0_32px_rgba(193,106,255,0.25)] hover:shadow-[0_0_40px_rgba(193,106,255,0.4)] transition-all duration-250 ease-out hover:scale-[1.03] active:scale-[0.97] select-none"
				>
					{t.hero.ctaStart}
					<ArrowRight
						aria-hidden="true"
						className="h-4 w-4 sm:h-5 sm:w-5 transition-transform duration-200 group-hover:translate-x-0.5"
					/>
				</a>
				<a
					href={DOCS_URL}
					target="_blank"
					rel="noopener"
					className="inline-flex items-center justify-center h-12 sm:h-14 px-7 sm:px-8 w-full sm:w-auto rounded-full border border-white/15 bg-white/[0.08] hover:bg-white/[0.12] hover:border-white/30 backdrop-blur-xl text-[#eef0f6] font-medium text-base sm:text-lg transition-all duration-250 ease-out select-none"
				>
					{t.hero.ctaDocs}
				</a>
			</div>

			{/* For people who work with a coding agent: it does the setup, they approve one sign-in */}
			<button
				ref={promptRef}
				type="button"
				onClick={copyPrompt}
				className="pointer-events-auto mt-4 sm:mt-5 mx-auto flex w-fit items-center justify-center gap-2 text-sm sm:text-[15px] text-[#b9becf] transition-colors duration-200 hover:text-[#eef0f6]"
			>
				{copied ? (
					<Check aria-hidden="true" className="h-4 w-4" />
				) : (
					<Copy aria-hidden="true" className="h-4 w-4" />
				)}
				<span aria-live="polite">
					{copied ? t.hero.copiedPrompt : t.hero.copyPrompt}
				</span>
			</button>

			{/* Proof line: measured results, each one detailed on /research */}
			<a
				ref={proofRef}
				href="/research"
				onClick={(e) => {
					if (!onOpenResearch) return
					e.preventDefault()
					onOpenResearch()
				}}
				className="group pointer-events-auto mt-5 sm:mt-6 mx-auto flex w-fit max-w-full flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 text-[12.5px] sm:text-[13.5px] text-[#9aa0b4] transition-colors duration-200 hover:text-[#d6d9e4]"
			>
				{/* Stacked on phones; one dotted line from the sm breakpoint up */}
				{t.hero.proof.split(" · ").map((item, i, all) => (
					<span key={item} className="inline-flex items-center gap-2.5">
						{i > 0 && (
							<span
								aria-hidden="true"
								className="hidden sm:inline text-[#765DFB]"
							>
								·
							</span>
						)}
						{item}
						{i === all.length - 1 && (
							<ArrowRight
								aria-hidden="true"
								className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
							/>
						)}
					</span>
				))}
			</a>
		</div>
	)
}
