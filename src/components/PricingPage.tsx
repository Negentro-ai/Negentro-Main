import { useState, Fragment } from "react"
import type React from "react"
import {
	Check,
	X,
	ArrowRight,
	ArrowDown,
	Database,
	Search,
	Server,
	Headphones,
	Shield,
	LineChart,
	Users,
} from "lucide-react"
import { Footer } from "./Footer"
import { type Language, useLanguage } from "@/lib/i18n"

/* ─────────────────────── types ─────────────────────── */
type BillingCycle = "monthly" | "annual"
type PlanId = "free" | "starter" | "pro" | "team" | "enterprise"
type Translations = ReturnType<typeof useLanguage>["t"]

/* ─────────────────────── plan limits ─────────────────────── */
// The prices and limits PiyAPI's billing enforces: src/config/plans.ts and
// src/config/planFeatures.ts in the PiyAPI repository, served live at
// https://api.piyapi.cloud/api/v1/billing/plans. Change them there first, then
// here. -1 means unlimited; storage is in decimal megabytes, as billing counts it.
const PLAN_LIMITS: Record<
	PlanId,
	{
		monthly: number | null
		annualTotal: number | null
		memories: number
		searches: number
		storageMB: number
		documents: number
		fileMB: number
		memoryChars: number
		perMinute: number
		perDay: number
	}
> = {
	free: {
		monthly: 0,
		annualTotal: 0,
		memories: 1_000,
		searches: 1_000,
		storageMB: 100,
		documents: 50,
		fileMB: 5,
		memoryChars: 10_000,
		perMinute: 60,
		perDay: 1_000,
	},
	starter: {
		monthly: 18,
		annualTotal: 168,
		memories: 25_000,
		searches: 50_000,
		storageMB: 2_000,
		documents: 500,
		fileMB: 10,
		memoryChars: 20_000,
		perMinute: 300,
		perDay: 10_000,
	},
	pro: {
		monthly: 58,
		annualTotal: 576,
		memories: 100_000,
		searches: 200_000,
		storageMB: 10_000,
		documents: 2_000,
		fileMB: 25,
		memoryChars: 50_000,
		perMinute: 1_000,
		perDay: 100_000,
	},
	team: {
		monthly: 158,
		annualTotal: 1_584,
		memories: 500_000,
		searches: -1,
		storageMB: 50_000,
		documents: 10_000,
		fileMB: 50,
		memoryChars: 100_000,
		perMinute: 2_000,
		perDay: -1,
	},
	enterprise: {
		monthly: null,
		annualTotal: null,
		memories: -1,
		searches: -1,
		storageMB: -1,
		documents: -1,
		fileMB: 100,
		memoryChars: 250_000,
		perMinute: 5_000,
		perDay: -1,
	},
}

// The plans on cards and in the calculator, smallest first; Enterprise has its own band.
const SELF_SERVE_PLANS = ["free", "starter", "pro", "team"] as const
const TABLE_COLUMNS: PlanId[] = ["free", "starter", "pro", "team", "enterprise"]

function planName(t: Translations, id: PlanId): string {
	return {
		free: t.pricing.planFreeName,
		starter: t.pricing.planStarterName,
		pro: t.pricing.planProName,
		team: t.pricing.planTeamName,
		enterprise: t.pricing.planEnterpriseName,
	}[id]
}

/* ─────────────────────── plan values in the reader's language ─────────────────────── */
// The plan data below writes a few values in English ("Free", "Unlimited").
// These maps show them in the selected language; the English strings stay the keys.
const VALUE_TEXT: Record<Exclude<Language, "en">, Record<string, string>> = {
	es: {
		Free: "Gratis",
		Custom: "Personalizado",
		// The big price label on the plan card: short words that can wrap.
		"Custom price": "A medida",
		"/month": "/mes",
		"/mo": "/mes",
		memories: "memorias",
		Unlimited: "Ilimitado",
		"By agreement": "Según contrato",
		"Full deployment control": "Control total del despliegue",
		"Custom infrastructure": "Infraestructura personalizada",
		"Bring your own providers": "Tus propios proveedores de modelos",
		"Data control": "Control de los datos",
		"Custom scaling": "Escalado personalizado",
	},
	fr: {
		Free: "Gratuit",
		Custom: "Personnalisé",
		// The big price label on the plan card: short words that can wrap.
		"Custom price": "Sur mesure",
		"/month": "/mois",
		"/mo": "/mois",
		memories: "mémoires",
		Unlimited: "Illimité",
		"By agreement": "Selon contrat",
		"Full deployment control": "Contrôle total du déploiement",
		"Custom infrastructure": "Infrastructure personnalisée",
		"Bring your own providers": "Vos propres fournisseurs de modèles",
		"Data control": "Contrôle des données",
		"Custom scaling": "Mise à l'échelle personnalisée",
	},
	de: {
		Free: "Kostenlos",
		Custom: "Individuell",
		// The big price label on the plan card: short words that can wrap.
		"Custom price": "Auf Anfrage",
		"/month": "/Monat",
		"/mo": "/Monat",
		memories: "Erinnerungen",
		Unlimited: "Unbegrenzt",
		"By agreement": "Nach Vereinbarung",
		"Full deployment control": "Volle Kontrolle über die Bereitstellung",
		"Custom infrastructure": "Eigene Infrastruktur",
		"Bring your own providers": "Eigene Modellanbieter",
		"Data control": "Kontrolle über die Daten",
		"Custom scaling": "Individuelle Skalierung",
	},
	ru: {
		Free: "Бесплатно",
		Custom: "Индивидуально",
		// The big price label on the plan card: short words that can wrap.
		"Custom price": "По запросу",
		"/month": "/мес",
		"/mo": "/мес",
		memories: "воспоминаний",
		Unlimited: "Без ограничений",
		"By agreement": "По договорённости",
		"Full deployment control": "Полный контроль развёртывания",
		"Custom infrastructure": "Своя инфраструктура",
		"Bring your own providers": "Свои поставщики моделей",
		"Data control": "Контроль над данными",
		"Custom scaling": "Индивидуальное масштабирование",
	},
}

const NUMBER_LOCALE: Record<Language, string> = {
	en: "en-US",
	es: "es-ES",
	fr: "fr-FR",
	de: "de-DE",
	ru: "ru-RU",
}

const SIZE_UNITS: Record<Language, { mb: string; gb: string }> = {
	en: { mb: "MB", gb: "GB" },
	es: { mb: "MB", gb: "GB" },
	fr: { mb: "Mo", gb: "Go" },
	de: { mb: "MB", gb: "GB" },
	ru: { mb: "МБ", gb: "ГБ" },
}

function localizePrice(language: Language, value: string): string {
	if (language === "en") return value
	return (
		VALUE_TEXT[language][`${value} price`] ?? localizeValue(language, value)
	)
}

function localizeValue(language: Language, value: string): string {
	if (language === "en") return value
	const map = VALUE_TEXT[language]
	if (map[value]) return map[value]
	// "$58/mo": translate the unit, keep the number.
	if (value.endsWith("/mo")) return `${value.slice(0, -3)}${map["/mo"]}`
	return value
}

function formatCount(language: Language, value: number): string {
	return new Intl.NumberFormat(NUMBER_LOCALE[language]).format(value)
}

function formatCompact(language: Language, value: number): string {
	return new Intl.NumberFormat(NUMBER_LOCALE[language], {
		notation: "compact",
		maximumFractionDigits: 1,
	}).format(value)
}

function formatSize(language: Language, megabytes: number): string {
	const units = SIZE_UNITS[language]
	return megabytes >= 1_000
		? `${formatCount(language, megabytes / 1_000)} ${units.gb}`
		: `${formatCount(language, megabytes)} ${units.mb}`
}

function formatLimit(language: Language, value: number): string {
	return value === -1
		? localizeValue(language, "Unlimited")
		: formatCount(language, value)
}

/* ─────────────────────── comparison cells ─────────────────────── */
// A cell is a check or a cross, a count, a size, or one of three words.
type Cell = boolean | number | { mb: number } | "unlimited" | "agreement"

const CELL_WORDS = {
	unlimited: "Unlimited",
	agreement: "By agreement",
} as const

function cellText(language: Language, cell: Exclude<Cell, boolean>): string {
	if (typeof cell === "number") return formatCount(language, cell)
	if (typeof cell === "object") return formatSize(language, cell.mb)
	return localizeValue(language, CELL_WORDS[cell])
}

const CellValue: React.FC<{ cell: Cell; language: Language }> = ({
	cell,
	language,
}) => {
	if (typeof cell === "boolean") {
		return cell ? (
			<Check className="w-4.5 h-4.5 text-[#765DFB]" />
		) : (
			<X className="w-4 h-4 text-neutral-300" />
		)
	}
	return (
		<span className="text-neutral-600 text-[13px]">
			{cellText(language, cell)}
		</span>
	)
}

/* ─────────────────────── data builders (use t) ─────────────────────── */
function buildPlans(t: Translations) {
	return [
		{
			id: "free" as const,
			badge: null,
			description: t.pricing.planFreeDesc,
			cta: t.pricing.planFreeCta,
			ctaStyle: "outline" as const,
			capacityLevel: 1,
			features: [
				t.pricing.planFreeF1,
				t.pricing.planFreeF2,
				t.pricing.planFreeF3,
				t.pricing.planFreeF4,
				t.pricing.planFreeF5,
			],
		},
		{
			id: "starter" as const,
			badge: t.pricing.recommendedLabel,
			description: t.pricing.planStarterDesc,
			cta: t.pricing.planPaidCta,
			ctaStyle: "filled" as const,
			capacityLevel: 2,
			features: [
				t.pricing.planStarterF1,
				t.pricing.planStarterF2,
				t.pricing.planStarterF3,
				t.pricing.planStarterF4,
				t.pricing.planStarterF5,
			],
		},
		{
			id: "pro" as const,
			badge: null,
			description: t.pricing.planProDesc,
			cta: t.pricing.planPaidCta,
			ctaStyle: "dark" as const,
			capacityLevel: 3,
			features: [
				t.pricing.planProF1,
				t.pricing.planProF2,
				t.pricing.planProF3,
				t.pricing.planProF4,
				t.pricing.planProF5,
			],
		},
		{
			id: "team" as const,
			badge: null,
			description: t.pricing.planTeamDesc,
			cta: t.pricing.planPaidCta,
			ctaStyle: "outline" as const,
			capacityLevel: 4,
			features: [
				t.pricing.planTeamF1,
				t.pricing.planTeamF2,
				t.pricing.planTeamF3,
				t.pricing.planTeamF4,
				t.pricing.planTeamF5,
			],
		},
	]
}

function buildCoverageFeatures(t: Translations) {
	return [
		{
			icon: Database,
			title: t.pricing.coverage1Title,
			description: t.pricing.coverage1Desc,
			example: t.pricing.coverage1Example,
		},
		{
			icon: Search,
			title: t.pricing.coverage2Title,
			description: t.pricing.coverage2Desc,
			example: t.pricing.coverage2Example,
		},
		{
			icon: Server,
			title: t.pricing.coverage3Title,
			description: t.pricing.coverage3Desc,
			example: t.pricing.coverage3Example,
		},
		{
			icon: Headphones,
			title: t.pricing.coverage4Title,
			description: t.pricing.coverage4Desc,
			example: t.pricing.coverage4Example,
		},
	]
}

function buildComparisonData(t: Translations) {
	const byPlan = (cell: (id: PlanId) => Cell) =>
		Object.fromEntries(TABLE_COLUMNS.map((id) => [id, cell(id)])) as Record<
			PlanId,
			Cell
		>
	const limit = (value: number): Cell => (value === -1 ? "unlimited" : value)
	// A feature that billing gates: included from this plan up (src/config/planFeatures.ts).
	const from = (minPlan: PlanId) =>
		byPlan((id) => TABLE_COLUMNS.indexOf(id) >= TABLE_COLUMNS.indexOf(minPlan))
	const everyPlan = from("free")

	return [
		{
			category: t.pricing.catUsage,
			rows: [
				{
					name: t.pricing.rowMemories,
					cells: byPlan((id) => limit(PLAN_LIMITS[id].memories)),
				},
				{
					name: t.pricing.rowSearches,
					cells: byPlan((id) => limit(PLAN_LIMITS[id].searches)),
				},
				{
					name: t.pricing.rowRequestsPerMinute,
					cells: byPlan((id) => limit(PLAN_LIMITS[id].perMinute)),
				},
				{
					name: t.pricing.rowRequestsPerDay,
					cells: byPlan((id) => limit(PLAN_LIMITS[id].perDay)),
				},
			],
		},
		{
			category: t.pricing.catStorage,
			rows: [
				{
					name: t.pricing.storageLabel,
					cells: byPlan((id) =>
						PLAN_LIMITS[id].storageMB === -1
							? "unlimited"
							: { mb: PLAN_LIMITS[id].storageMB },
					),
				},
				{
					name: t.pricing.rowDocuments,
					cells: byPlan((id) => limit(PLAN_LIMITS[id].documents)),
				},
				{
					name: t.pricing.rowFileSize,
					cells: byPlan((id) => ({ mb: PLAN_LIMITS[id].fileMB })),
				},
				{
					name: t.pricing.rowMemorySize,
					cells: byPlan((id) => PLAN_LIMITS[id].memoryChars),
				},
			],
		},
		{
			category: t.pricing.catRetrieval,
			rows: [
				{ name: t.pricing.rowHybridRetrieval, cells: everyPlan },
				{ name: t.pricing.rowAsk, cells: everyPlan },
				{ name: t.pricing.rowContext, cells: everyPlan },
				{ name: t.pricing.rowMcpSdks, cells: everyPlan },
			],
		},
		{
			category: t.pricing.catPlatform,
			rows: [
				{ name: t.pricing.rowApiKeys, cells: everyPlan },
				{ name: t.pricing.rowMemoryExport, cells: everyPlan },
				{ name: t.pricing.rowAuditLogs, cells: everyPlan },
				{ name: t.pricing.rowWebhooks, cells: from("starter") },
				{ name: t.pricing.rowProfiles, cells: from("starter") },
				{ name: t.pricing.rowBatch, cells: from("pro") },
				{ name: t.pricing.rowPhi, cells: from("pro") },
			],
		},
		{
			category: t.pricing.catInfrastructure,
			rows: [
				{ name: t.pricing.rowManagedInfra, cells: everyPlan },
				{ name: t.pricing.rowSelfHosted, cells: from("enterprise") },
				{ name: t.pricing.rowDedicatedResources, cells: from("enterprise") },
			],
		},
		{
			category: t.pricing.catSupport,
			rows: [
				{ name: t.pricing.rowCommunitySupport, cells: everyPlan },
				{ name: t.pricing.rowEmailSupport, cells: from("starter") },
				{ name: t.pricing.rowPrioritySupport, cells: from("pro") },
				{ name: t.pricing.rowDedicatedSupport, cells: from("enterprise") },
				{
					name: t.pricing.rowSla,
					cells: { ...from("enterprise"), enterprise: "agreement" as const },
				},
			],
		},
	]
}

function buildFaqs(t: Translations) {
	return [
		{ q: t.pricing.faq1Q, a: t.pricing.faq1A },
		{ q: t.pricing.faq2Q, a: t.pricing.faq2A },
		{ q: t.pricing.faq3Q, a: t.pricing.faq3A },
		{ q: t.pricing.faq4Q, a: t.pricing.faq4A },
		{ q: t.pricing.faq5Q, a: t.pricing.faq5A },
		{ q: t.pricing.faq6Q, a: t.pricing.faq6A },
		{ q: t.pricing.faq7Q, a: t.pricing.faq7A },
		{ q: t.pricing.faq8Q, a: t.pricing.faq8A },
		{ q: t.pricing.faq9Q, a: t.pricing.faq9A },
		{ q: t.pricing.faq10Q, a: t.pricing.faq10A },
		{ q: t.pricing.faq11Q, a: t.pricing.faq11A },
	]
}

const CriticalSystemsSection: React.FC<{ onOpenConsole?: () => void }> = ({
	onOpenConsole,
}) => {
	const { t } = useLanguage()
	const cards = [
		{
			icon: Shield,
			title: t.pricing.criticalCard1Title,
			description: t.pricing.criticalCard1Desc,
		},
		{
			icon: LineChart,
			title: t.pricing.criticalCard2Title,
			description: t.pricing.criticalCard2Desc,
		},
		{
			icon: Users,
			title: t.pricing.criticalCard3Title,
			description: t.pricing.criticalCard3Desc,
		},
	]

	return (
		<section className="py-16 sm:py-20 lg:py-24 border-t border-neutral-100 bg-white">
			<div className="container-universal max-w-270 mx-auto">
				<div className="text-center mb-12 sm:mb-16">
					<h2 className="text-[26px] sm:text-[32px] md:text-[38px] font-semibold tracking-tight leading-tight text-neutral-950 mb-3">
						{t.pricing.criticalHeadline}
					</h2>
					<p className="text-[14px] sm:text-[15px] text-neutral-500 max-w-2xl mx-auto font-normal">
						{t.pricing.criticalSubline}
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
					{cards.map((card) => {
						const Icon = card.icon
						return (
							<div
								key={card.title}
								className="rounded-xl border border-neutral-200 p-8 shadow-[0_1px_2px_rgba(0,0,0,0.02)] hover:shadow-md hover:border-neutral-300 transition-all bg-white flex flex-col items-start text-left"
							>
								<Icon className="w-5 h-5 text-[#765DFB] mb-5" />
								<h3 className="text-[16px] font-semibold text-neutral-950 mb-2">
									{card.title}
								</h3>
								<p className="text-[13px] text-neutral-500 leading-[1.6]">
									{card.description}
								</p>
							</div>
						)
					})}
				</div>

				<div className="flex justify-center">
					<button
						type="button"
						onClick={onOpenConsole}
						className="bg-neutral-950 hover:bg-neutral-800 text-white font-medium text-[13px] px-8 py-3 rounded-lg transition-colors shadow-sm cursor-pointer"
					>
						{t.pricing.criticalCta}
					</button>
				</div>
			</div>
		</section>
	)
}

const SelfHostSection: React.FC = () => {
	const { t, language } = useLanguage()
	const features = [
		"Full deployment control",
		"Custom infrastructure",
		"Bring your own providers",
		"Data control",
		"Custom scaling",
	].map((feature) => localizeValue(language, feature))

	return (
		<section className="py-16 sm:py-20 lg:py-24 border-t border-neutral-100">
			<div className="container-universal max-w-270 mx-auto">
				<div className="text-center mb-12 sm:mb-16">
					<h2 className="text-[26px] sm:text-[32px] md:text-[38px] font-semibold tracking-tight leading-tight text-neutral-950 mb-3">
						{t.pricing.selfHostHeadline}
					</h2>
					<p className="text-[14px] sm:text-[15px] text-neutral-500 max-w-2xl mx-auto font-normal">
						{t.pricing.selfHostSubline}
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center max-w-4xl mx-auto">
					{/* Left Column: Stack */}
					<div className="flex flex-col items-center justify-center space-y-3">
						<div className="w-full max-w-70 rounded-[10px] border border-neutral-200 py-4 text-center bg-white shadow-sm">
							<span className="text-[14px] font-semibold text-neutral-950">
								{t.pricing.selfHostYourApp}
							</span>
						</div>

						<ArrowDown className="w-5 h-5 text-neutral-300" strokeWidth={2} />

						<div className="w-full max-w-70 rounded-[10px] border border-[#efeafc] py-4 text-center bg-[#f5f3ff] shadow-sm">
							<span className="text-[14px] font-semibold text-[#765DFB]">
								Negentro
							</span>
						</div>

						<ArrowDown className="w-5 h-5 text-neutral-300" strokeWidth={2} />

						<div className="w-full max-w-70 rounded-[10px] border border-neutral-200 py-4 text-center bg-white shadow-sm">
							<span className="text-[14px] font-semibold text-neutral-950">
								{t.pricing.selfHostYourInfra}
							</span>
						</div>
					</div>

					{/* Right Column: Features */}
					<div className="flex flex-col justify-center max-w-xs mx-auto md:mx-0">
						<ul className="space-y-4 mb-8">
							{features.map((feat) => (
								<li key={feat} className="flex items-center gap-3">
									<Check className="w-4 h-4 text-[#765DFB]" strokeWidth={2.5} />
									<span className="text-[14px] text-neutral-600">{feat}</span>
								</li>
							))}
						</ul>
						<div>
							<a
								href="https://github.com/Negentro-ai/piyapi-sdks"
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#765DFB] hover:text-[#6348e8] transition-colors group"
							>
								{t.pricing.selfHostExplore}
								<ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
							</a>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

const SLIDER_CLASS =
	"w-full h-1 appearance-none rounded-full outline-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#765DFB]"

function sliderFill(value: number, max: number) {
	const percent = (value / max) * 100
	return {
		background: `linear-gradient(to right, #765DFB ${percent}%, #e5e5e5 ${percent}%)`,
	}
}

const PricingCalculator: React.FC<{ onOpenConsole?: () => void }> = ({
	onOpenConsole,
}) => {
	const { t, language } = useLanguage()
	const [mau, setMau] = useState(2500)
	const [memoriesPerUser, setMemoriesPerUser] = useState(40)
	const [searches, setSearches] = useState(180000)

	// Stored memories and monthly /ask searches are the two limits that pick a
	// plan; the smallest plan that covers both is the suggestion.
	const memories = mau * memoriesPerUser
	const fits = (limit: number, need: number) => limit === -1 || need <= limit
	const suggested: PlanId =
		SELF_SERVE_PLANS.find(
			(id) =>
				fits(PLAN_LIMITS[id].memories, memories) &&
				fits(PLAN_LIMITS[id].searches, searches),
		) ?? "enterprise"
	const monthly = PLAN_LIMITS[suggested].monthly
	const estPrice =
		monthly === null ? "Custom" : monthly === 0 ? "Free" : `$${monthly}/mo`

	return (
		<section className="py-16 sm:py-20 lg:py-24 border-t border-neutral-100">
			<div className="container-universal max-w-270 mx-auto">
				<div className="text-center mb-12 sm:mb-16">
					<h2 className="text-[26px] sm:text-[32px] md:text-[38px] font-semibold tracking-tight leading-tight text-neutral-950 mb-3">
						{t.pricing.calculatorHeadline}
					</h2>
					<p className="text-[14px] sm:text-[15px] text-neutral-500 max-w-2xl mx-auto font-normal">
						{t.pricing.calculatorSubline}
					</p>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-5xl mx-auto">
					{/* Sliders */}
					<div className="space-y-10">
						{/* MAU */}
						<div>
							<div className="flex justify-between items-center mb-4">
								<span className="text-[11px] font-semibold text-neutral-500 uppercase tracking-widest">
									{t.pricing.mauLabel}
								</span>
								<span className="text-[13px] font-semibold text-[#765DFB]">
									{formatCount(language, mau)}
								</span>
							</div>
							<input
								type="range"
								min="0"
								max="10000"
								step="100"
								value={mau}
								aria-label={t.pricing.mauLabel}
								onChange={(e) => setMau(Number(e.target.value))}
								className={SLIDER_CLASS}
								style={sliderFill(mau, 10000)}
							/>
						</div>

						{/* Memories per user */}
						<div>
							<div className="flex justify-between items-center mb-4">
								<span className="text-[11px] font-semibold text-neutral-500 uppercase tracking-widest">
									{t.pricing.memoriesPerUserLabel}
								</span>
								<span className="text-[13px] font-semibold text-[#765DFB]">
									{memoriesPerUser}
								</span>
							</div>
							<input
								type="range"
								min="0"
								max="100"
								step="1"
								value={memoriesPerUser}
								aria-label={t.pricing.memoriesPerUserLabel}
								onChange={(e) => setMemoriesPerUser(Number(e.target.value))}
								className={SLIDER_CLASS}
								style={sliderFill(memoriesPerUser, 100)}
							/>
						</div>

						{/* Monthly /ask searches */}
						<div>
							<div className="flex justify-between items-center mb-4">
								<span className="text-[11px] font-semibold text-neutral-500 uppercase tracking-widest">
									{t.pricing.searchesPerMonthLabel}
								</span>
								<span className="text-[13px] font-semibold text-[#765DFB]">
									{formatCompact(language, searches)}
								</span>
							</div>
							<input
								type="range"
								min="0"
								max="500000"
								step="10000"
								value={searches}
								aria-label={t.pricing.searchesPerMonthLabel}
								onChange={(e) => setSearches(Number(e.target.value))}
								className={SLIDER_CLASS}
								style={sliderFill(searches, 500000)}
							/>
						</div>
					</div>

					{/* Right Card */}
					<div className="rounded-2xl border border-neutral-200 p-8 shadow-sm bg-white">
						<div className="mb-10">
							<p className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest mb-3">
								{t.pricing.estimatedUsageLabel}
							</p>
							<div className="flex items-baseline gap-2">
								<span className="text-[28px] sm:text-[34px] font-bold text-neutral-950 tracking-tight leading-none">
									~{formatCompact(language, memories)}
								</span>
								<span className="text-[14px] text-neutral-500">
									{t.pricing.memoriesUnit}
								</span>
							</div>
							<p className="text-[13px] text-neutral-500 mt-3">
								~{formatCompact(language, searches)} {t.pricing.searchesUnit}
							</p>
						</div>

						<div className="border-t border-neutral-100 pt-6 mb-8 flex justify-between items-end">
							<div>
								<p className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest mb-2">
									{t.pricing.suggestedPlanLabel}
								</p>
								<p className="text-[18px] font-bold text-[#765DFB]">
									{planName(t, suggested)}
								</p>
							</div>
							<div className="text-right">
								<p className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest mb-2">
									{t.pricing.estimatedPriceLabel}
								</p>
								<p className="text-[18px] font-bold text-neutral-950">
									{localizeValue(language, estPrice)}
								</p>
							</div>
						</div>

						<button
							type="button"
							onClick={onOpenConsole}
							className="w-full bg-[#765DFB] hover:bg-[#6348e8] text-white font-semibold text-[13px] py-3 rounded-lg transition-colors mb-5 shadow-sm cursor-pointer"
						>
							{t.pricing.calculatorCta}
						</button>

						<p className="text-[11px] text-neutral-400 leading-[1.6]">
							{t.pricing.calculatorDisclaimer}
						</p>
					</div>
				</div>
			</div>
		</section>
	)
}

/* ─────────────────────── component ─────────────────────── */
export const PricingPage: React.FC<{ onOpenConsole?: () => void }> = ({
	onOpenConsole,
}) => {
	const { t, language } = useLanguage()

	const plans = buildPlans(t)
	const coverageFeatures = buildCoverageFeatures(t)
	const comparisonData = buildComparisonData(t)
	const faqs = buildFaqs(t)
	const enterpriseFeatures = [
		t.pricing.planEnterpriseF1,
		t.pricing.planEnterpriseF2,
		t.pricing.planEnterpriseF3,
		t.pricing.planEnterpriseF4,
		t.pricing.planEnterpriseF5,
	]

	const [billing, setBilling] = useState<BillingCycle>("monthly")
	const [openFaq, setOpenFaq] = useState<number | null>(null)

	return (
		<div className="w-full bg-white text-neutral-900 font-sans antialiased selection:bg-neutral-900 selection:text-white">
			{/* ────────── Section 1: Hero + Pricing Cards ────────── */}
			<section className="pt-12 sm:pt-16 lg:pt-24 pb-16 sm:pb-20 lg:pb-24">
				<div className="container-universal text-center">
					<p className="text-[11px] sm:text-xs font-semibold tracking-[0.08em] text-[#765DFB] uppercase mb-4 sm:mb-5 select-none">
						{t.pricing.tag}
					</p>
					<h1 className="text-[32px] sm:text-[40px] md:text-[48px] lg:text-[56px] font-semibold tracking-[-0.035em] leading-[1.08] text-neutral-950 mb-5">
						{t.pricing.heroHeadline}
					</h1>
					<p className="text-[15px] sm:text-base lg:text-lg text-neutral-500 max-w-175 mx-auto leading-relaxed mb-10 sm:mb-12 font-normal">
						{t.pricing.heroSubline}
					</p>

					{/* Billing toggle */}
					<div className="flex flex-col items-center mb-12 sm:mb-14">
						<p className="text-[10px] font-semibold tracking-widest text-neutral-400 uppercase mb-3 select-none">
							{t.pricing.billingLabel}
						</p>
						<div className="inline-flex items-center rounded-[10px] bg-white ring-1 ring-neutral-200 p-1 shadow-sm">
							<button
								type="button"
								onClick={() => setBilling("monthly")}
								className={`px-5 py-1.5 rounded-lg text-[13px] font-medium transition-all duration-200 cursor-pointer ${
									billing === "monthly"
										? "bg-neutral-950 text-white shadow-sm"
										: "bg-transparent text-neutral-500 hover:text-neutral-700"
								}`}
							>
								{t.pricing.billingMonthly}
							</button>
							<button
								type="button"
								onClick={() => setBilling("annual")}
								className={`pl-5 pr-3 py-1.5 rounded-lg text-[13px] font-medium transition-all duration-200 cursor-pointer flex items-center gap-2 ${
									billing === "annual"
										? "bg-neutral-950 text-white shadow-sm"
										: "bg-transparent text-neutral-500 hover:text-neutral-700"
								}`}
							>
								{t.pricing.billingYearly}
								<span className="text-[10px] font-bold text-[#be185d] bg-[#fce7f3] px-2 py-1 rounded-md leading-none whitespace-nowrap">
									{t.pricing.billingSave}
								</span>
							</button>
						</div>
					</div>

					{/* Pricing cards */}
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 w-full mt-4">
						{plans.map((plan) => {
							const isHighlighted = !!plan.badge
							const limits = PLAN_LIMITS[plan.id]
							const monthly = limits.monthly ?? 0
							const annualTotal = limits.annualTotal ?? 0
							const isFree = monthly === 0
							const billingText = isFree
								? t.pricing.planFreeBillingText
								: billing === "monthly"
									? t.pricing.planBilledMonthly
									: t.pricing.planBilledYearly.replace(
											"{amount}",
											`$${formatCount(language, annualTotal)}`,
										)
							return (
								<div
									key={plan.id}
									className={`relative bg-white rounded-2xl p-6 sm:p-7 text-left flex flex-col transition-all duration-300 ring-1 ${
										isHighlighted
											? "ring-2 ring-[#765DFB] shadow-xl shadow-[#765DFB]/10 z-10"
											: "ring-neutral-200 hover:ring-[#765DFB] shadow-sm hover:shadow-md"
									}`}
								>
									{/* Badge */}
									{plan.badge && (
										<span className="absolute -top-2.75 left-8 bg-[#765DFB] text-white text-[10px] font-bold px-3 py-1 rounded-full whitespace-nowrap tracking-wide uppercase z-20">
											{plan.badge}
										</span>
									)}

									{/* Plan name */}
									<h3 className="text-[20px] font-bold text-neutral-950 mb-1">
										{planName(t, plan.id)}
									</h3>
									<p className="text-[12px] text-neutral-500 mb-5 min-h-9">
										{plan.description}
									</p>

									{/* Price */}
									<div className="flex items-baseline gap-1 mb-1">
										{!isFree ? (
											<>
												<span className="text-[32px] sm:text-[38px] font-bold text-neutral-950 tracking-tight leading-none">
													$
													{billing === "monthly"
														? monthly
														: formatCount(language, annualTotal / 12)}
												</span>
												<span className="text-[13px] text-neutral-500 font-medium ml-1">
													{localizeValue(language, "/month")}
												</span>
											</>
										) : (
											<span
												className={`${
													localizePrice(language, "Free").length > 7
														? "text-[28px] sm:text-[32px] lg:text-[26px] xl:text-[30px] leading-tight"
														: "text-[32px] sm:text-[38px] leading-none"
												} font-bold text-neutral-950 tracking-tight`}
											>
												{localizePrice(language, "Free")}
											</span>
										)}
									</div>
									<p className="text-[11.5px] text-neutral-400 mb-6 h-4.5">
										{billingText}
									</p>

									{/* CTA */}
									<button
										type="button"
										onClick={onOpenConsole}
										className={`w-full py-2.5 rounded-lg text-[13px] font-semibold transition-all duration-200 cursor-pointer mb-8 ${
											plan.ctaStyle === "filled"
												? "bg-[#765DFB] text-white hover:bg-[#6348e8] shadow-sm"
												: plan.ctaStyle === "dark"
													? "bg-neutral-950 text-white hover:bg-neutral-800 shadow-sm"
													: "bg-white text-neutral-950 ring-1 ring-neutral-200 hover:bg-neutral-50 shadow-sm"
										}`}
									>
										{plan.cta}
									</button>

									{/* Context Capacity */}
									<div className="mb-6">
										<p className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest mb-3">
											{t.pricing.contextCapacityLabel}
										</p>
										{/* Capacity Bars */}
										<div className="flex gap-1 mb-3">
											{[1, 2, 3, 4].map((level) => (
												<div
													key={level}
													className={`h-1 flex-1 rounded-full ${level <= plan.capacityLevel ? "bg-[#765DFB]" : "bg-neutral-200"}`}
												/>
											))}
										</div>
										<p className="text-[13px] font-semibold text-neutral-950 mb-3 border-b border-neutral-100 pb-3">
											{formatCount(language, limits.memories)}{" "}
											{localizeValue(language, "memories")}
										</p>
										<div className="flex justify-between items-center text-[12px] text-neutral-500 mb-2">
											<span>{t.pricing.searchesLabel}</span>
											<span className="text-neutral-950">
												{formatLimit(language, limits.searches)}
											</span>
										</div>
										<div className="flex justify-between items-center text-[12px] text-neutral-500 mb-1 border-b border-neutral-100 pb-3">
											<span>{t.pricing.storageLabel}</span>
											<span className="text-neutral-950">
												{formatSize(language, limits.storageMB)}
											</span>
										</div>
									</div>

									{/* Features */}
									<p className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest mb-4">
										{t.pricing.includedLabel}
									</p>
									<ul className="space-y-3.5 flex-1">
										{plan.features.map((feature) => (
											<li
												key={feature}
												className="flex items-start gap-2.5 text-[12.5px] text-neutral-600"
											>
												<Check
													className="w-3.5 h-3.5 mt-0.75 shrink-0 text-[#765DFB]"
													strokeWidth={2.5}
												/>
												<span className="leading-snug">{feature}</span>
											</li>
										))}
									</ul>
								</div>
							)
						})}
					</div>

					{/* Enterprise: the fifth plan, priced by agreement */}
					<div className="mt-6 bg-white rounded-2xl p-6 sm:p-7 text-left flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10 transition-all duration-300 ring-1 ring-neutral-200 hover:ring-[#765DFB] shadow-sm hover:shadow-md">
						<div className="lg:w-[24%] shrink-0">
							<h3 className="text-[20px] font-bold text-neutral-950 mb-1">
								{t.pricing.planEnterpriseName}
							</h3>
							<p className="text-[12px] text-neutral-500 mb-4">
								{t.pricing.planEnterpriseDesc}
							</p>
							<p className="text-[26px] font-bold text-neutral-950 tracking-tight leading-none mb-1">
								{localizePrice(language, "Custom")}
							</p>
							<p className="text-[11.5px] text-neutral-400">
								{t.pricing.planEnterpriseBillingText}
							</p>
						</div>
						<ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 flex-1">
							{enterpriseFeatures.map((feature) => (
								<li
									key={feature}
									className="flex items-start gap-2.5 text-[12.5px] text-neutral-600"
								>
									<Check
										className="w-3.5 h-3.5 mt-0.75 shrink-0 text-[#765DFB]"
										strokeWidth={2.5}
									/>
									<span className="leading-snug">{feature}</span>
								</li>
							))}
						</ul>
						<a
							href={`mailto:${t.footer.contactEmail}?subject=${encodeURIComponent("PiyAPI Enterprise")}`}
							className="lg:w-48 shrink-0 inline-flex items-center justify-center py-2.5 px-6 rounded-lg text-[13px] font-semibold bg-neutral-950 text-white hover:bg-neutral-800 shadow-sm transition-all duration-200"
						>
							{t.pricing.planEnterpriseCta}
						</a>
					</div>
				</div>
			</section>

			{/* ────────── Section 1.5: What your plan actually covers ────────── */}
			<section className="py-16 sm:py-20 lg:py-24 border-t border-neutral-100">
				<div className="container-universal">
					<div className="text-center mb-12 sm:mb-16">
						<h2 className="text-[26px] sm:text-[32px] md:text-[38px] font-semibold tracking-tight leading-tight text-neutral-950 mb-4">
							{t.pricing.coverageHeadline}
						</h2>
						<p className="text-[15px] sm:text-base text-neutral-500 max-w-lg mx-auto leading-relaxed font-normal">
							{t.pricing.coverageSubline}
						</p>
					</div>
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-270 mx-auto">
						{coverageFeatures.map((feat) => {
							const Icon = feat.icon
							return (
								<div
									key={feat.title}
									className="rounded-xl border border-neutral-150 p-6 text-left hover:border-neutral-300 transition-colors flex flex-col"
									style={{
										borderColor: "#e8e8ec",
									}}
								>
									<div className="w-9 h-9 rounded-lg bg-[#765DFB]/10 flex items-center justify-center mb-4">
										<Icon
											className="w-4 h-4 text-[#765DFB]"
											strokeWidth={2.5}
										/>
									</div>
									<h3 className="text-[15px] font-semibold text-neutral-950 mb-1.5">
										{feat.title}
									</h3>
									<p className="text-[13px] text-neutral-500 leading-relaxed mb-4 grow">
										{feat.description}
									</p>
									<p className="text-[11px] text-neutral-400 mt-auto">
										{feat.example}
									</p>
								</div>
							)
						})}
					</div>
				</div>
			</section>

			{/* ────────── Section 3: Feature comparison table ────────── */}
			<section className="py-16 sm:py-20 lg:py-24 border-t border-neutral-100">
				<div className="container-universal">
					<div className="text-center mb-12 sm:mb-16">
						<h2 className="text-[26px] sm:text-[32px] md:text-[38px] font-semibold tracking-tight leading-tight text-neutral-950 mb-3">
							{t.pricing.compareHeadline}
						</h2>
						<p className="text-[14px] sm:text-[15px] text-neutral-500 max-w-lg mx-auto font-normal">
							{t.pricing.compareSubline}
						</p>
					</div>

					<div className="max-w-270 mx-auto overflow-x-auto rounded-xl border border-neutral-200">
						<table className="w-full min-w-190 text-sm border-collapse">
							<thead>
								<tr className="border-b border-neutral-200">
									<th className="text-left py-5 px-6 font-semibold text-neutral-400 text-[10px] uppercase tracking-wider w-[25%] bg-white">
										{t.pricing.capabilityLabel}
									</th>
									{TABLE_COLUMNS.map((id) =>
										id === "starter" ? (
											<th
												key={id}
												className="text-left py-3 px-4 text-[14px] w-[15%] bg-[#f5f3ff] relative"
											>
												<div className="text-[#765DFB] text-[8px] font-bold uppercase tracking-wider mb-1">
													{t.pricing.recommendedLabel}
												</div>
												<div className="font-semibold text-neutral-950">
													{planName(t, id)}
												</div>
											</th>
										) : (
											<th
												key={id}
												className="text-left py-5 px-4 font-semibold text-neutral-950 text-[14px] w-[15%] bg-white"
											>
												{planName(t, id)}
											</th>
										),
									)}
								</tr>
							</thead>
							<tbody>
								{comparisonData.map((cat) => (
									<Fragment key={`cat-${cat.category}`}>
										<tr>
											<td
												colSpan={TABLE_COLUMNS.length + 1}
												className="pt-8 pb-3 px-6 text-[10px] font-bold text-neutral-400 uppercase tracking-widest bg-white"
											>
												{cat.category}
											</td>
										</tr>
										{cat.rows.map((row) => (
											<tr
												key={`row-${row.name}`}
												className="border-b border-neutral-100 last:border-0 transition-colors"
											>
												<td className="py-4 px-6 text-neutral-600 font-normal text-[13px] bg-white">
													{row.name}
												</td>
												{TABLE_COLUMNS.map((id) => (
													<td
														key={id}
														className={`py-4 px-4 text-left ${id === "starter" ? "bg-[#f5f3ff]" : "bg-white"}`}
													>
														<CellValue
															cell={row.cells[id]}
															language={language}
														/>
													</td>
												))}
											</tr>
										))}
									</Fragment>
								))}
							</tbody>
						</table>
					</div>
				</div>
			</section>

			{/* ────────── Section 3.5: Pricing Calculator ────────── */}
			<PricingCalculator onOpenConsole={onOpenConsole} />

			{/* ────────── Section 3.6: Self Host ────────── */}
			<SelfHostSection />

			{/* ────────── Section 3.7: Critical Systems ────────── */}
			<CriticalSystemsSection onOpenConsole={onOpenConsole} />

			{/* ────────── Section 8: FAQ ────────── */}
			<section className="py-16 sm:py-20 lg:py-24">
				<div className="container-universal max-w-270 mx-auto">
					<div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
						{/* Left Column: Title */}
						<div className="lg:w-[40%] shrink-0">
							<h2 className="text-[28px] sm:text-[34px] md:text-[40px] font-semibold tracking-tight leading-tight text-neutral-950 sticky top-24">
								{t.pricing.faqHeadline}
							</h2>
						</div>

						{/* Right Column: Accordion */}
						<div className="lg:w-[60%] divide-y divide-neutral-100 border-t border-b border-neutral-100">
							{faqs.map((faq, idx) => {
								const isOpen = openFaq === idx
								return (
									<div key={faq.q}>
										<button
											type="button"
											onClick={() => setOpenFaq(isOpen ? null : idx)}
											className="w-full flex items-center justify-between py-6 text-left cursor-pointer group"
										>
											<span
												className={`text-[15px] font-medium pr-6 transition-colors ${isOpen ? "text-[#765DFB]" : "text-neutral-900 group-hover:text-neutral-600"}`}
											>
												{faq.q}
											</span>
											<span
												className={`text-[20px] font-light transition-colors ${isOpen ? "text-[#765DFB]" : "text-neutral-400"}`}
											>
												{isOpen ? "-" : "+"}
											</span>
										</button>
										<div
											className={`overflow-hidden transition-all duration-300 ease-out ${
												isOpen
													? "max-h-60 pb-6 opacity-100"
													: "max-h-0 opacity-0"
											}`}
										>
											<p className="text-[14px] text-neutral-500 leading-[1.6] pr-12">
												{faq.a}
											</p>
										</div>
									</div>
								)
							})}
						</div>
					</div>
				</div>
			</section>

			{/* ────────── Section 9: Final CTA ────────── */}
			<section className="py-20 sm:py-24 lg:py-32 bg-white">
				<div className="container-universal text-center">
					<h2 className="text-[32px] sm:text-[38px] md:text-[44px] font-bold tracking-[-0.02em] leading-tight text-neutral-950 mb-5">
						{t.pricing.finalCtaHeadline}
					</h2>
					<p className="text-[15px] sm:text-base text-neutral-500 max-w-lg mx-auto leading-relaxed font-normal mb-8">
						{t.pricing.finalCtaSubline}
					</p>
					<div className="flex items-center justify-center gap-4 flex-wrap">
						<a
							href="https://piyapi.cloud"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center justify-center bg-[#765DFB] text-white px-8 py-3.5 rounded-lg text-[14px] font-semibold hover:bg-[#6348e8] transition-all duration-200 shadow-sm cursor-pointer"
						>
							{t.pricing.finalCtaStart}
						</a>
						<a
							href="https://docs.negentro.tech/"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center justify-center bg-white text-neutral-900 border border-neutral-200 px-8 py-3.5 rounded-lg text-[14px] font-semibold hover:border-neutral-300 hover:bg-neutral-50 transition-all duration-200 cursor-pointer shadow-sm"
						>
							{t.pricing.finalCtaDocs}
						</a>
					</div>
				</div>
			</section>

			{/* ────────── Footer ────────── */}
			<Footer onOpenConsole={onOpenConsole} />
		</div>
	)
}
