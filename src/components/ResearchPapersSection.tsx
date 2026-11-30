import type React from "react"
import { ArrowUpRight, ChevronRight } from "lucide-react"
import { REPORT_PDF } from "@/data/benchmarks"
import { useLanguage } from "@/lib/i18n"

interface ResearchArticle {
	id: string
	overlayTag: string
	title: string
	status: string
	category: string
	image: string
	/** Set for published work; the card links to it. */
	href?: string
	/** Files such as the report PDF open in a new tab; pages of this site open in place. */
	newTab?: boolean
}

const ArticleCard: React.FC<{ article: ResearchArticle; readMore: string }> = ({
	article,
	readMore,
}) => (
	<article className="group flex h-full flex-col justify-between transition-all duration-300 hover:-translate-y-1">
		{/* Graphic Image Banner with 'Memory' Overlay */}
		<div className="relative w-full aspect-[315/169] rounded-[10px] overflow-hidden bg-neutral-900 shadow-sm transition-all duration-300 group-hover:shadow-md">
			<img
				src={article.image}
				alt={article.title}
				loading="lazy"
				decoding="async"
				width={315}
				height={169}
				className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
			/>
			{/* Subtle overlay gradient to ensure white text readability */}
			<div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />

			{/* 'Memory' Overlay Text in bottom-left */}
			<div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 z-10">
				<span className="text-white font-bold text-lg sm:text-[22px] tracking-tight drop-shadow-sm">
					{article.overlayTag}
				</span>
			</div>
		</div>

		{/* Article Metadata & Title */}
		<div className="pt-4 space-y-1.5">
			<h3 className="text-lg sm:text-[20px] font-bold text-[#000410] tracking-tight leading-snug group-hover:text-[#765DFB] transition-colors">
				{article.title}
			</h3>

			<p className="text-xs sm:text-[13.5px] text-[#888E94] font-normal">
				<span>{article.status}</span>
				<span className="mx-1.5">&middot;</span>
				<span>{article.category}</span>
			</p>

			{article.href && (
				<span className="inline-flex items-center gap-1 pt-1.5 text-[13.5px] sm:text-sm font-semibold text-[#765DFB]">
					{readMore}
					<ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
				</span>
			)}
		</div>
	</article>
)

export const ResearchPapersSection: React.FC = () => {
	const { t } = useLanguage()

	const articles: ResearchArticle[] = [
		{
			id: "01",
			overlayTag: t.research.paper1Overlay,
			title: t.research.paper1Title,
			status: t.research.paper1Status,
			category: t.research.paper1Category,
			image: "/assets/research-butterfly.webp",
			href: REPORT_PDF,
			newTab: true,
		},
		{
			id: "02",
			overlayTag: t.research.paper2Overlay,
			title: t.research.paper2Title,
			status: t.research.paper2Status,
			category: t.research.paper2Category,
			image: "/assets/research-image-2.webp",
			href: "/research#tokens",
		},
		{
			id: "03",
			overlayTag: t.research.paper3Overlay,
			title: t.research.paper3Title,
			status: t.research.paper3Status,
			category: t.research.paper3Category,
			image: "/assets/research-image-3.webp",
			href: "/research#memory-vs-memory",
		},
	]

	return (
		<section className="w-full bg-white pt-8 sm:pt-10 lg:pt-10 pb-12 sm:pb-16 lg:pb-20 font-['DM_Sans',sans-serif]">
			<div className="container-universal space-y-10 sm:space-y-12">
				{/* Top-Left Category Tag */}
				<div className="w-full flex items-center justify-start">
					<div className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold tracking-[0.08em] text-[#888E94] uppercase select-none">
						<ChevronRight className="w-3.5 h-3.5 text-[#765DFB] stroke-[3]" />
						<span>{t.research.tag}</span>
					</div>
				</div>

				{/* Centered Main Title */}
				<div className="text-center max-w-3xl mx-auto">
					<h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#000410] tracking-[-0.03em] leading-[1.12]">
						{t.research.headline}
					</h2>
				</div>

				{/* 3 Research Article Cards (3-Column Grid); published ones open in a new tab */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
					{articles.map((article) =>
						article.href ? (
							<a
								key={article.id}
								href={article.href}
								target={article.newTab ? "_blank" : undefined}
								rel={article.newTab ? "noopener" : undefined}
								className="block rounded-[12px] outline-none focus-visible:ring-2 focus-visible:ring-[#765DFB] focus-visible:ring-offset-4"
							>
								<ArticleCard article={article} readMore={t.research.readMore} />
							</a>
						) : (
							<div key={article.id}>
								<ArticleCard article={article} readMore={t.research.readMore} />
							</div>
						),
					)}
				</div>
			</div>
		</section>
	)
}
