import { useState, lazy, Suspense, useEffect, useRef } from "react"
import Lenis from "lenis"
import "lenis/dist/lenis.css"
import { LanguageProvider } from "./lib/i18n"
import { Navbar } from "./components/Navbar"
import { Hero } from "./components/Hero"
import { FluidBackground } from "./components/FluidBackground"
import { PartnerLogos } from "./components/PartnerLogos"
// Lazy loaded non-initial routes, below-the-fold sections and interactive modals
const WaitPage = lazy(() =>
	import("./components/WaitPage").then((m) => ({ default: m.WaitPage })),
)
const TryPiyApiModal = lazy(() =>
	import("./components/TryPiyApiModal").then((m) => ({
		default: m.TryPiyApiModal,
	})),
)
const MemoryParadigmSection = lazy(() =>
	import("./components/MemoryParadigmSection").then((m) => ({
		default: m.MemoryParadigmSection,
	})),
)
const DifferentApproachSection = lazy(() =>
	import("./components/DifferentApproachSection").then((m) => ({
		default: m.DifferentApproachSection,
	})),
)
const WorkflowsSection = lazy(() =>
	import("./components/WorkflowsSection").then((m) => ({
		default: m.WorkflowsSection,
	})),
)
const CodeIntegrationSection = lazy(() =>
	import("./components/CodeIntegrationSection").then((m) => ({
		default: m.CodeIntegrationSection,
	})),
)
const SecurityComplianceSection = lazy(() =>
	import("./components/SecurityComplianceSection").then((m) => ({
		default: m.SecurityComplianceSection,
	})),
)
const ResearchPapersSection = lazy(() =>
	import("./components/ResearchPapersSection").then((m) => ({
		default: m.ResearchPapersSection,
	})),
)
const CtaSection = lazy(() =>
	import("./components/CtaSection").then((m) => ({
		default: m.CtaSection,
	})),
)
const Footer = lazy(() =>
	import("./components/Footer").then((m) => ({
		default: m.Footer,
	})),
)
const PricingPage = lazy(() =>
	import("./components/PricingPage").then((m) => ({
		default: m.PricingPage,
	})),
)
const UseCasesPage = lazy(() =>
	import("./components/UseCasesPage").then((m) => ({
		default: m.UseCasesPage,
	})),
)
const BlogPage = lazy(() =>
	import("./components/BlogPage").then((m) => ({
		default: m.BlogPage,
	})),
)
const BlogArticlePage = lazy(() =>
	import("./components/BlogArticlePage").then((m) => ({
		default: m.BlogArticlePage,
	})),
)
const ResearchArticlePage = lazy(() =>
	import("./components/ResearchArticlePage").then((m) => ({
		default: m.default,
	})),
)
const IndustryPage = lazy(() =>
	import("./components/IndustryPage").then((m) => ({
		default: m.IndustryPage,
	})),
)
const CompanyPage = lazy(() => import("./components/CompanyPage").then((m) => ({ default: m.default })));
const LegalPage = lazy(() => import("./components/LegalPage"))

export function App() {
	const [activeTab, setActiveTab] = useState<string>(() => {
		const path = window.location.pathname
		if (path.startsWith("/industries/"))
			return `industry:${path.replace("/industries/", "")}`
		if (path === "/pricing") return "pricing"
		if (path === "/research") return "research"
		if (path === "/use-cases") return "use-cases"
		if (path === "/blog") return "blog"
		if (path === "/company") return "company"
		if (path === "/privacy") return "privacy"
		if (path === "/terms") return "terms"
		if (path.startsWith("/blog/"))
			return `blog-article:${path.replace("/blog/", "")}`
		return "overview"
	})

	useEffect(() => {
		const handlePopState = (e: PopStateEvent) => {
			if (e.state && e.state.tab) {
				setActiveTab(e.state.tab)
			}
		}
		window.addEventListener("popstate", handlePopState)
		return () => window.removeEventListener("popstate", handlePopState)
	}, [])

	useEffect(() => {
		window.scrollTo({ top: 0, behavior: "smooth" })
		if (!window.history.state || !window.history.state.tab) {
			window.history.replaceState(
				{ tab: activeTab },
				"",
				// keep the hash so deep links such as /research#tokens still land on their section
				window.location.pathname + window.location.hash,
			)
		} else if (window.history.state.tab !== activeTab) {
			let path = "/"
			if (activeTab === "pricing") path = "/pricing"
			else if (activeTab === "research") path = "/research"
			else if (activeTab === "use-cases") path = "/use-cases"
			else if (activeTab === "blog") path = "/blog"
			else if (activeTab === "company") path = "/company"
			else if (activeTab === "privacy") path = "/privacy"
			else if (activeTab === "terms") path = "/terms"
			else if (activeTab.startsWith("industry:"))
				path = `/industries/${activeTab.split(":")[1]}`
			else if (activeTab.startsWith("blog-article:"))
				path = `/blog/${activeTab.split(":")[1]}`

			window.history.pushState({ tab: activeTab }, "", path)
		}
	}, [activeTab])
	const [isConsoleOpen, setIsConsoleOpen] = useState<boolean>(false)
	const isOverview = activeTab === "overview"
	const isPricing = activeTab === "pricing"
	const isResearch = activeTab === "research"
	const isUseCases = activeTab === "use-cases"
	const isBlog = activeTab === "blog"
	const isCompany = activeTab === "company"
	const legalDoc = activeTab === "privacy" || activeTab === "terms" ? activeTab : null
	const blogArticleId = activeTab.startsWith("blog-article:")
		? activeTab.slice("blog-article:".length)
		: ""
	const industrySlug = activeTab.startsWith("industry:")
		? activeTab.slice("industry:".length)
		: ""

	const lenisRef = useRef<Lenis | null>(null)

	useEffect(() => {
		const lenis = new Lenis({
			autoRaf: true,
			// In-page links such as the hero's "#benchmarks" scroll smoothly
			anchors: true,
		})
		lenisRef.current = lenis

		return () => {
			lenis.destroy()
			lenisRef.current = null
		}
	}, [])

	useEffect(() => {
		// On tab/route change, instantly scroll to top without animation
		if (lenisRef.current) {
			lenisRef.current.scrollTo(0, { immediate: true })
		} else {
			window.scrollTo({ top: 0, left: 0, behavior: "instant" })
		}
	}, [activeTab])

	return (
		<LanguageProvider>
			{isOverview ? (
				<div className="w-full bg-[#04050c] font-sans antialiased selection:bg-[#765DFB] selection:text-white">
					{/* Hero Section with Interactive Fluid Simulation */}
					<section className="relative w-full h-screen min-h-screen flex flex-col justify-between overflow-hidden">
						<FluidBackground />

						<div className="relative z-20 w-full">
							<Navbar
								activeTab={activeTab}
								setActiveTab={setActiveTab}
								onTryPiyApi={() => setIsConsoleOpen(true)}
							/>
						</div>

						<main className="flex-1 w-full flex flex-col items-center justify-center relative z-10 my-auto">
							<Hero
								onOpenConsole={() => setIsConsoleOpen(true)}
								onOpenResearch={() => setActiveTab("research")}
							/>
						</main>
					</section>

					{/* Partner Logos */}
					<section className="w-full bg-white pt-6 pb-12 sm:pb-16 lg:pb-20 relative z-20 border-t border-neutral-100/80">
						<PartnerLogos />
					</section>

					{/* Landing Page Content Sections */}
					<Suspense fallback={null}>
						<MemoryParadigmSection
							onOpenConsole={() => setIsConsoleOpen(true)}
						/>
						<DifferentApproachSection
							onOpenResearch={() => setActiveTab("research")}
						/>
						<WorkflowsSection />
						<CodeIntegrationSection />
						<SecurityComplianceSection />
						<ResearchPapersSection />
						<CtaSection onOpenConsole={() => setIsConsoleOpen(true)} />
						<Footer onOpenConsole={() => setIsConsoleOpen(true)} />
					</Suspense>
				</div>
			) : isPricing ? (
				<div className="min-h-screen bg-white text-neutral-900 flex flex-col selection:bg-neutral-900 selection:text-white font-sans antialiased">
					<Navbar
						activeTab={activeTab}
						setActiveTab={setActiveTab}
						onTryPiyApi={() => setIsConsoleOpen(true)}
					/>

					<main className="flex-1">
						<Suspense
							fallback={
								<div className="flex items-center justify-center min-h-[50vh]">
									<div className="w-8 h-8 rounded-full border-2 border-[#765DFB] border-t-transparent animate-spin" />
								</div>
							}
						>
							<PricingPage onOpenConsole={() => setIsConsoleOpen(true)} />
						</Suspense>
					</main>
				</div>
			) : isResearch ? (
				<div className="min-h-screen bg-white text-neutral-900 flex flex-col selection:bg-neutral-900 selection:text-white font-sans antialiased">
					<Navbar
						activeTab={activeTab}
						setActiveTab={setActiveTab}
						onTryPiyApi={() => setIsConsoleOpen(true)}
					/>

					<main className="flex-1">
						<Suspense
							fallback={
								<div className="flex items-center justify-center min-h-[50vh]">
									<div className="w-8 h-8 rounded-full border-2 border-[#765DFB] border-t-transparent animate-spin" />
								</div>
							}
						>
							<ResearchArticlePage
								onNavigateBlog={() => setActiveTab("blog")}
								onOpenConsole={() => setIsConsoleOpen(true)}
							/>
						</Suspense>
					</main>
					<Suspense fallback={null}>
						<Footer onOpenConsole={() => setIsConsoleOpen(true)} />
					</Suspense>
				</div>
			) : isUseCases ? (
				<div className="min-h-screen bg-white text-neutral-900 flex flex-col selection:bg-neutral-900 selection:text-white font-sans antialiased">
					<Navbar
						activeTab={activeTab}
						setActiveTab={setActiveTab}
						onTryPiyApi={() => setIsConsoleOpen(true)}
					/>

					<main className="flex-1">
						<Suspense
							fallback={
								<div className="flex items-center justify-center min-h-[50vh]">
									<div className="w-8 h-8 rounded-full border-2 border-[#765DFB] border-t-transparent animate-spin" />
								</div>
							}
						>
							<UseCasesPage />
						</Suspense>
					</main>
				</div>
			) : isBlog ? (
				<div className="min-h-screen bg-white text-neutral-900 flex flex-col selection:bg-neutral-900 selection:text-white font-sans antialiased">
					<Navbar
						activeTab={activeTab}
						setActiveTab={setActiveTab}
						onTryPiyApi={() => setIsConsoleOpen(true)}
					/>

					<main className="flex-1">
						<Suspense
							fallback={
								<div className="flex items-center justify-center min-h-[50vh]">
									<div className="w-8 h-8 rounded-full border-2 border-[#765DFB] border-t-transparent animate-spin" />
								</div>
							}
						>
							<BlogPage onNavigate={(route) => setActiveTab(route)} />
						</Suspense>
					</main>
					<Suspense fallback={null}>
						<Footer onOpenConsole={() => setIsConsoleOpen(true)} />
					</Suspense>
				</div>
			) : blogArticleId ? (
				<div className="min-h-screen bg-[#f8fafc] text-neutral-900 flex flex-col selection:bg-neutral-900 selection:text-white font-sans antialiased">
					<Navbar
						activeTab={activeTab}
						setActiveTab={setActiveTab}
						onTryPiyApi={() => setIsConsoleOpen(true)}
					/>

					<main className="flex-1">
						<Suspense
							fallback={
								<div className="flex items-center justify-center min-h-[50vh]">
									<div className="w-8 h-8 rounded-full border-2 border-[#765DFB] border-t-transparent animate-spin" />
								</div>
							}
						>
							<BlogArticlePage
								articleId={blogArticleId}
								onNavigate={(route) => setActiveTab(route)}
							/>
						</Suspense>
					</main>
					<Suspense fallback={null}>
						<Footer onOpenConsole={() => setIsConsoleOpen(true)} />
					</Suspense>
				</div>
			) : isCompany ? (
				<div className="min-h-screen bg-white text-neutral-900 flex flex-col selection:bg-neutral-900 selection:text-white font-sans antialiased">
					<Navbar
						activeTab={activeTab}
						setActiveTab={setActiveTab}
						onTryPiyApi={() => setIsConsoleOpen(true)}
					/>

					<div className="flex-1">
						<Suspense
							fallback={
								<div className="flex items-center justify-center min-h-[50vh]">
									<div className="w-8 h-8 rounded-full border-2 border-[#765DFB] border-t-transparent animate-spin" />
								</div>
							}
						>
							<CompanyPage />
						</Suspense>
					</div>
					<Suspense fallback={null}>
						<Footer onOpenConsole={() => setIsConsoleOpen(true)} />
					</Suspense>
				</div>
			) : legalDoc ? (
				<div className="min-h-screen bg-white text-neutral-900 flex flex-col selection:bg-neutral-900 selection:text-white font-sans antialiased">
					<Navbar
						activeTab={activeTab}
						setActiveTab={setActiveTab}
						onTryPiyApi={() => setIsConsoleOpen(true)}
					/>

					<main className="flex-1">
						<Suspense
							fallback={
								<div className="flex items-center justify-center min-h-[50vh]">
									<div className="w-8 h-8 rounded-full border-2 border-[#765DFB] border-t-transparent animate-spin" />
								</div>
							}
						>
							<LegalPage doc={legalDoc} />
						</Suspense>
					</main>
					<Suspense fallback={null}>
						<Footer onOpenConsole={() => setIsConsoleOpen(true)} />
					</Suspense>
				</div>
			) : industrySlug ? (
				<div className="min-h-screen bg-white text-neutral-900 flex flex-col selection:bg-neutral-900 selection:text-white font-sans antialiased">
					<Navbar
						activeTab={activeTab}
						setActiveTab={setActiveTab}
						onTryPiyApi={() => setIsConsoleOpen(true)}
					/>

					<main className="flex-1">
						<Suspense
							fallback={
								<div className="flex items-center justify-center min-h-[50vh]">
									<div className="w-8 h-8 rounded-full border-2 border-[#765DFB] border-t-transparent animate-spin" />
								</div>
							}
						>
							<IndustryPage
								industrySlug={industrySlug}
								onNavigate={(slug) => {
									window.history.pushState(
										{ tab: `industry:${slug}` },
										"",
										`/industries/${slug}`,
									)
									setActiveTab(`industry:${slug}`)
									window.scrollTo(0, 0)
								}}
								onTryPiyApi={() => setIsConsoleOpen(true)}
							/>
						</Suspense>
					</main>
					<Suspense fallback={null}>
						<Footer onOpenConsole={() => setIsConsoleOpen(true)} />
					</Suspense>
				</div>
			) : (
				<div className="min-h-screen bg-white text-neutral-900 flex flex-col justify-between selection:bg-neutral-900 selection:text-white font-sans antialiased">
					<Navbar
						activeTab={activeTab}
						setActiveTab={setActiveTab}
						onTryPiyApi={() => setIsConsoleOpen(true)}
					/>

					<main className="flex-1 flex flex-col items-center justify-center">
						<Suspense
							fallback={
								<div className="flex items-center justify-center min-h-[50vh]">
									<div className="w-8 h-8 rounded-full border-2 border-[#765DFB] border-t-transparent animate-spin" />
								</div>
							}
						>
							<WaitPage pageName={activeTab} />
						</Suspense>
					</main>
					<Suspense fallback={null}>
						<Footer onOpenConsole={() => setIsConsoleOpen(true)} />
					</Suspense>
				</div>
			)}

			{/* Interactive Live Console Modal */}
			{isConsoleOpen && (
				<Suspense fallback={null}>
					<TryPiyApiModal
						isOpen={isConsoleOpen}
						onClose={() => setIsConsoleOpen(false)}
					/>
				</Suspense>
			)}
		</LanguageProvider>
	)
}

export default App
