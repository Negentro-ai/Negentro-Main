import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

export type Language = "en" | "es" | "fr" | "de" | "ru"

export interface TranslationDictionary {
	nav: {
		overview: string
		research: string
		pricing: string
		initiatives: string
		resources: string
		company: string
		tryPiyApi: string
	}
	hero: {
		headlinePre: string
		headlineMemory: string
		subline: string
		emailPlaceholder: string
		joinWaitlist: string
		joining: string
		successMsg: string
		duplicateMsg: string
		invalidEmailMsg: string
		proof: string
		ctaStart: string
		ctaDocs: string
		copyPrompt: string
		copiedPrompt: string
	}
	partner: {
		supportedBy: string
	}
	problem: {
		tag: string
		headlinePre: string
		headlineMemory: string
		subline: string
		tab1Label: string
		tab1CardTitle: string
		tab1CardDesc: string
		tab2Label: string
		tab2CardTitle: string
		tab2CardDesc: string
		tab3Label: string
		tab3CardTitle: string
		tab3CardDesc: string
	}
	differentApproach: {
		tag: string
		titlePre: string
		titleHighlight: string
		sublinePre: string
		sublineHighlight: string
		sublinePost: string
		feat1Title: string
		feat1Desc: string
		feat2Title: string
		feat2Desc: string
		feat3Title: string
		feat3Desc: string
		feat4Title: string
		feat4Desc: string
		feat5Title: string
		feat5Desc: string
		feat6Title: string
		feat6Desc: string
		quotePre: string
		quoteHighlight: string
		quotePost: string
		sotaPre: string
		sotaHighlight: string
		sotaPost: string
		sotaBody: string
		metric1Sublabel: string
		metric1Line1: string
		metric1Line2: string
		metric2Sublabel: string
		metric2Line1: string
		metric2Line2: string
		metric3Sublabel: string
		metric3Line1: string
		metric3Line2: string
		reportLink: string
		resultsLink: string
		dataLink: string
		tableHeaderContext: string
		tableHeaderWrapper: string
		tableHeaderNative: string
		tableRow1: string
		tableRow2: string
		tableRow3: string
		tableRow4: string
	}
	workflows: {
		headlinePre: string
		headlineHighlight: string
		sublineLine1: string
		sublineLine2: string
		card1Id: string
		card1Title: string
		card1Desc: string
		card2Id: string
		card2Title: string
		card2Desc: string
		card3Id: string
		card3Title: string
		card3Desc: string
		card4Id: string
		card4Title: string
		card4Desc: string
		card5Id: string
		card5Title: string
		card5Desc: string
		card6Id: string
		card6Title: string
		card6Desc: string
	}
	code: {
		headline: string
		headlinePre: string
		headlineHighlight: string
		headlinePost: string
		subline: string
		tag01: string
		sdkTitle: string
		sdkSubtitle: string
		tag02: string
		agentsTitle: string
		agentsSubtitle: string
		tag03: string
		connectorsTitle: string
		connectorsSubtitle: string
		tag04: string
		mcpTitle: string
		mcpSubtitle: string
	}
	security: {
		tag: string
		headlineData: string
		headlineMemory: string
		headlineControl: string
		subline1: string
		subline2: string
		card1Title: string
		card1Desc: string
		card2Title: string
		card2Desc: string
		card3Title: string
		card3Desc: string
		card4Title: string
		card4Desc: string
		card5Title: string
		card5Desc: string
	}
	research: {
		tag: string
		headline: string
		paper1Overlay: string
		paper1Title: string
		paper1Status: string
		paper1Category: string
		paper2Overlay: string
		paper2Title: string
		paper2Status: string
		paper2Category: string
		paper3Overlay: string
		paper3Title: string
		paper3Status: string
		paper3Category: string
		readMore: string
	}
	cta: {
		headline: string
		subline: string
		talkButton: string
		marqueeItems: string[]
	}
	calendly: {
		title: string
		loading: string
		close: string
	}
	footer: {
		infrastructure: string
		moreAboutUs: string
		devTitle: string
		devDocs: string
		devApi: string
		devMcp: string
		devQuickstart: string
		prodTitle: string
		prodResearch: string
		prodBlog: string
		prodIntegrations: string
		prodReleaseNotes: string
		prodGithub: string
		compTitle: string
		compAbout: string
		compContact: string
		compCareers: string
		compPricing: string
		usecasesTitle: string
		encryption: string
		isolation: string
		dataControl: string
		securityTitle: string
		contactTitle: string
		contactEmail: string
		copyright: string
		rightsReserved: string
		privacyLink: string
		termsLink: string
		languagesLabel: string
	}
	pricing: {
		tag: string
		heroHeadline: string
		heroSubline: string
		billingLabel: string
		billingMonthly: string
		billingYearly: string
		billingSave: string
		includedLabel: string
		contextCapacityLabel: string
		searchesLabel: string
		storageLabel: string
		coverageHeadline: string
		coverageSubline: string
		compareHeadline: string
		compareSubline: string
		capabilityLabel: string
		recommendedLabel: string
		calculatorHeadline: string
		calculatorSubline: string
		mauLabel: string
		memoriesPerUserLabel: string
		searchesPerMonthLabel: string
		estimatedUsageLabel: string
		memoriesUnit: string
		searchesUnit: string
		suggestedPlanLabel: string
		estimatedPriceLabel: string
		calculatorCta: string
		calculatorDisclaimer: string
		selfHostHeadline: string
		selfHostSubline: string
		selfHostExplore: string
		criticalHeadline: string
		criticalSubline: string
		criticalCta: string
		faqHeadline: string
		finalCtaHeadline: string
		finalCtaSubline: string
		finalCtaStart: string
		finalCtaDocs: string
		planFreeName: string
		planStarterName: string
		planProName: string
		planTeamName: string
		planEnterpriseName: string
		planFreeDesc: string
		planFreeBillingText: string
		planFreeCta: string
		planFreeF1: string
		planFreeF2: string
		planFreeF3: string
		planFreeF4: string
		planFreeF5: string
		planStarterDesc: string
		planStarterF1: string
		planStarterF2: string
		planStarterF3: string
		planStarterF4: string
		planStarterF5: string
		planProDesc: string
		planProF1: string
		planProF2: string
		planProF3: string
		planProF4: string
		planProF5: string
		planTeamDesc: string
		planTeamF1: string
		planTeamF2: string
		planTeamF3: string
		planTeamF4: string
		planTeamF5: string
		planPaidCta: string
		planBilledMonthly: string
		planBilledYearly: string
		planEnterpriseDesc: string
		planEnterpriseBillingText: string
		planEnterpriseCta: string
		planEnterpriseF1: string
		planEnterpriseF2: string
		planEnterpriseF3: string
		planEnterpriseF4: string
		planEnterpriseF5: string
		coverage1Title: string
		coverage1Desc: string
		coverage1Example: string
		coverage2Title: string
		coverage2Desc: string
		coverage2Example: string
		coverage3Title: string
		coverage3Desc: string
		coverage3Example: string
		coverage4Title: string
		coverage4Desc: string
		coverage4Example: string
		catUsage: string
		catStorage: string
		catRetrieval: string
		catPlatform: string
		catInfrastructure: string
		catSupport: string
		rowMemories: string
		rowSearches: string
		rowRequestsPerMinute: string
		rowRequestsPerDay: string
		rowDocuments: string
		rowFileSize: string
		rowMemorySize: string
		rowHybridRetrieval: string
		rowAsk: string
		rowContext: string
		rowMcpSdks: string
		rowApiKeys: string
		rowMemoryExport: string
		rowAuditLogs: string
		rowWebhooks: string
		rowProfiles: string
		rowBatch: string
		rowPhi: string
		rowManagedInfra: string
		rowSelfHosted: string
		rowDedicatedResources: string
		rowCommunitySupport: string
		rowEmailSupport: string
		rowPrioritySupport: string
		rowDedicatedSupport: string
		rowSla: string
		criticalCard1Title: string
		criticalCard1Desc: string
		criticalCard2Title: string
		criticalCard2Desc: string
		criticalCard3Title: string
		criticalCard3Desc: string
		selfHostYourApp: string
		selfHostYourInfra: string
		faq1Q: string
		faq1A: string
		faq2Q: string
		faq2A: string
		faq3Q: string
		faq3A: string
		faq4Q: string
		faq4A: string
		faq5Q: string
		faq5A: string
		faq6Q: string
		faq6A: string
		faq7Q: string
		faq7A: string
		faq8Q: string
		faq8A: string
		faq9Q: string
		faq9A: string
		faq10Q: string
		faq10A: string
		faq11Q: string
		faq11A: string
	}
	waitPage: {
		loading: string
		sublinePre: string
		sublineHighlight: string
	}
	industryTemplate: {
		startBuilding: string
		readDocs: string
		talkToUs: string
		faqTitle: string
		exploreOther: string
		allIndustries: string
		blocksTitle: string
		infraTitle: string
		needsMemorySuffix: string
		sessionsHeading: string
		sessionsSub: string
	}
}

export const translations: Record<Language, TranslationDictionary> = {
	en: {
		nav: {
			overview: "Overview",
			research: "Research",
			pricing: "Pricing",
			initiatives: "Initiatives",
			resources: "Resources",
			company: "Company",
			tryPiyApi: "Try Piyapi",
		},
		hero: {
			headlinePre: "The Next Evolution Of\nSuper Intelligence Is ",
			headlineMemory: "Memory.",
			subline:
				"The memory layer for AI agents. PiyAPI remembers every user across sessions and sends your model only what each answer needs.",
			emailPlaceholder: "Enter your email",
			joinWaitlist: "Join Waitlist",
			joining: "Joining...",
			successMsg: "You're on the waitlist! We'll be in touch soon.",
			duplicateMsg: "You're already on the waitlist!",
			proof:
				"99.4% recall@10 on LongMemEval · 84.1% on BEAM-1M · 97% fewer tokens than full history",
			ctaStart: "Start for free",
			ctaDocs: "Read the docs",
			copyPrompt: "Copy agent prompt",
			copiedPrompt: "Copied. Paste it into your coding agent.",
			invalidEmailMsg: "Please enter a valid email address.",
		},
		partner: {
			supportedBy: "SUPPORTED BY GLOBAL STARTUP PROGRAMS",
		},
		problem: {
			tag: "PROBLEM",
			headlinePre: "AI Can Reason.\nIt Still Needs ",
			headlineMemory: "Memory.",
			subline:
				"AI can reason in the moment. But without memory, it struggles to carry knowledge, experience, and context forward.",
			tab1Label: "Context Stuffing",
			tab1CardTitle: "Context Stuffing",
			tab1CardDesc:
				"More context doesn't mean better memory. On Claude, an uncached question costs 28 to 123 times more when the model reads the user's full history instead of PiyAPI's context.",
			tab2Label: "AI Memory Wrappers",
			tab2CardTitle: "AI Memory Wrappers",
			tab2CardDesc:
				"Summarizing conversations reduces context size but can lose exact facts, timestamps, and provenance.",
			tab3Label: "Native Model Memory",
			tab3CardTitle: "Native Model Memory",
			tab3CardDesc:
				"Models can remember. But they still can't guarantee what they remember, why they remember it, or when it changed.",
		},
		differentApproach: {
			tag: "SOLUTION",
			titlePre: "A Different Approach to AI ",
			titleHighlight: "Memory.",
			sublinePre: "Purpose built for production AI, ",
			sublineHighlight: "Piyapi",
			sublinePost:
				" preserves exact knowledge with predictable retrieval and verifiable provenance.",
			feat1Title: "Determinism",
			feat1Desc:
				"Predictable and repeatable memory retrieval for reliable AI systems.",
			feat2Title: "Fidelity",
			feat2Desc:
				"Preserve the full context and nuance of data without loss or compression.",
			feat3Title: "Provenance",
			feat3Desc:
				"Complete traceability for every piece of retrieved knowledge.",
			feat4Title: "Persistence",
			feat4Desc: "Long-term historical continuity across sessions and models.",
			feat5Title: "Ownership",
			feat5Desc: "Full user control and sovereignty over private memory data.",
			feat6Title: "Portability",
			feat6Desc:
				"Model-agnostic interoperability for seamless infrastructure migration.",
			quotePre: "Retrieval is only half the problem. Production AI needs ",
			quoteHighlight: "memory",
			quotePost: " that can preserve and verify what it knows.",
			sotaPre: "",
			sotaHighlight: "Proven",
			sotaPost: " memory,\nMeasured.",
			sotaBody:
				"14 points ahead of mem0 on BEAM-1M and 30 at ten million tokens, Mastra's LongMemEval score from a seventh of the context, and 6× fewer tokens per correct answer than Supermemory on xAFS, its own benchmark. No answer hints; each competitor's own protocol.",
			metric1Sublabel: "LongMemEval-S accuracy",
			metric1Line1: "Same score as Mastra",
			metric1Line2: "With {x}× less context",
			metric2Sublabel: "BEAM-10M pass rate",
			metric2Line1: "{d} points ahead of mem0",
			metric2Line2: "At ten million tokens",
			metric3Sublabel: "Fewer input tokens",
			metric3Line1: "Than the full history",
			metric3Line2: "Exact Claude counts",
			reportLink: "Read the benchmark report",
			resultsLink: "See all results",
			dataLink: "Every answer, on GitHub",
			tableHeaderContext: "Context Stuffing",
			tableHeaderWrapper: "Memory Wrapper",
			tableHeaderNative: "Native Memory",
			tableRow1: "Exact Preservation",
			tableRow2: "Model Independence",
			tableRow3: "Verifiable Provenance",
			tableRow4: "Enterprise Governance",
		},
		workflows: {
			headlinePre: "Built for Every ",
			headlineHighlight: "AI Workflow.",
			sublineLine1:
				"Empower your specialized infrastructure with deterministic memory",
			sublineLine2:
				"management optimized for high-scale, context-aware production models.",
			card1Id: "01",
			card1Title: "AI Agents",
			card1Desc:
				"Persistent memory for autonomous, multi-step decision making.",
			card2Id: "02",
			card2Title: "Conversational AI",
			card2Desc:
				"Maintain long-term context across customer support, sales, and personal assistants.",
			card3Id: "03",
			card3Title: "RAG Systems",
			card3Desc:
				"Retrieve exact knowledge with deterministic provenance instead of semantic similarity.",
			card4Id: "04",
			card4Title: "Enterprise Knowledge",
			card4Desc:
				"Preserve organizational knowledge across teams, documents, and workflows.",
			card5Id: "05",
			card5Title: "High-Stakes AI",
			card5Desc:
				"Power legal, financial, healthcare, and regulated systems where exact recall matters.",
			card6Id: "06",
			card6Title: "Multi-Agent Systems",
			card6Desc:
				"Provide a shared, persistent memory layer across collaborating AI agents.",
		},
		code: {
			headline: "Integrate Piyapi where your AI already lives.",
			headlinePre: "Integrate ",
			headlineHighlight: "Piyapi",
			headlinePost: " where your AI already lives.",
			subline: "Memory that works with any model, framework, or agent stack.",
			tag01: "//01",
			sdkTitle: "SDK",
			sdkSubtitle: "Native SDKs, REST APIs, and AI framework integrations",
			tag02: "//02",
			agentsTitle: "AI AGENTS",
			agentsSubtitle:
				"Enable AI agents to remember accurately across every interaction and workflow.",
			tag03: "//03",
			connectorsTitle: "CONNECTORS",
			connectorsSubtitle:
				"One source of truth. Every application. Every model.",
			tag04: "//04",
			mcpTitle: "MCP",
			mcpSubtitle:
				"Enable coding assistants to remember projects, conversations, and decisions across sessions",
		},
		security: {
			tag: "PRIVACY & SECURITY",
			headlineData: "Data.",
			headlineMemory: "Memory.",
			headlineControl: "Control.",
			subline1:
				"PiyAPI keeps AI memory private, explicit, and editable so you control what your AI",
			subline2: "remembers, changes, and forgets.",
			card1Title: "Private by design",
			card1Desc:
				"Sensitive knowledge travels encrypted and stays isolated to your account.",
			card2Title: "Explicit Memory",
			card2Desc:
				"Every memory is addressable and inspectable, not hidden inside model parameters or opaque state.",
			card3Title: "Editable by Design",
			card3Desc:
				"Correct, update, or delete individual memories without changing the underlying model.",
			card4Title: "Full Transparency",
			card4Desc:
				"Every answer has a receipt you and your users can open: the exact memories it was given, in order.",
			card5Title: "User-controlled memory",
			card5Desc:
				"Control who can create, read, update, export, or delete memory.",
		},
		research: {
			tag: "INSIGHTS AND BLOGS",
			headline: "Research & Insights",
			paper1Overlay: "Benchmarks",
			paper1Title: "84.1% on BEAM-1M, 93.6% on LongMemEval: the full results",
			paper1Status: "November 2026",
			paper1Category: "Report · PDF",
			paper2Overlay: "Tokens",
			paper2Title: "97% fewer tokens than the full history, on Claude",
			paper2Status: "October 2026",
			paper2Category: "Token study",
			paper3Overlay: "BEAM",
			paper3Title: "Same reader, better memory: 397 to 359 on BEAM",
			paper3Status: "October 2026",
			paper3Category: "Research",
			readMore: "Read more",
		},
		cta: {
			headline: "Build With Piyapi",
			subline:
				"Have a use case in mind? Talk to our team and explore where deterministic memory can fit into your AI stack.",
			talkButton: "Talk to the Team",
			marqueeItems: [
				"Conversational AI",
				"Personal AI Memory",
				"Enterprise Knowledge",
				"Multi-Agent Systems",
				"Healthcare AI",
			],
		},
		calendly: {
			title: "Schedule a Demo with Piyapi",
			loading: "Loading scheduling interface...",
			close: "Close modal",
		},
		footer: {
			infrastructure: "Infrastructure for reliable AI.",
			moreAboutUs: "More about us",
			devTitle: "Developers",
			devDocs: "Developer Docs",
			devApi: "API Reference",
			devMcp: "MCP Integration",
			devQuickstart: "Quickstart",
			prodTitle: "Product",
			prodResearch: "Research",
			prodBlog: "Blog",
			prodIntegrations: "Integrations",
			prodReleaseNotes: "Release notes",
			prodGithub: "GitHub",
			compTitle: "Company",
			compAbout: "About Us",
			compContact: "Contact Us",
			compCareers: "Careers",
			compPricing: "Pricing",
			usecasesTitle: "Use cases",
			encryption: "Encrypted in transit",
			isolation: "Each account kept apart",
			dataControl: "Export or delete any time",
			securityTitle: "Security",
			contactTitle: "Contact Us",
			contactEmail: "ceo@negentro.tech",
			copyright: "© 2026 INFORAVIUM TECHNOLOGIES PRIVATE LIMITED",
			rightsReserved: "– Copyright All Rights reserved",
			privacyLink: "Privacy policy",
			termsLink: "Terms of service",
			languagesLabel: "Languages",
		},
		pricing: {
			tag: "PRICING",
			heroHeadline: "Infrastructure that scales with your context.",
			heroSubline:
				"Start building with persistent intelligence, then scale your memory, retrieval, and infrastructure as your application grows.",
			billingLabel: "BILLING",
			billingMonthly: "Monthly",
			billingYearly: "Yearly",
			billingSave: "Save up to 22%",
			includedLabel: "INCLUDED",
			contextCapacityLabel: "CONTEXT CAPACITY",
			searchesLabel: "Searches/mo",
			storageLabel: "Storage",
			coverageHeadline: "What your plan actually covers",
			coverageSubline:
				"Every plan is built from the same four infrastructure dimensions.",
			compareHeadline: "Compare every capability",
			compareSubline: "See exactly how each plan differs before you choose.",
			capabilityLabel: "CAPABILITY",
			recommendedLabel: "RECOMMENDED",
			calculatorHeadline: "Find the plan that fits",
			calculatorSubline:
				"Tell us roughly how much your application stores and asks, and we'll suggest the smallest plan that covers it.",
			mauLabel: "MONTHLY ACTIVE USERS",
			memoriesPerUserLabel: "MEMORIES STORED PER USER",
			searchesPerMonthLabel: "/ASK SEARCHES A MONTH",
			estimatedUsageLabel: "ESTIMATED USAGE",
			memoriesUnit: "memories stored",
			searchesUnit: "searches a month",
			suggestedPlanLabel: "SUGGESTED PLAN",
			estimatedPriceLabel: "ESTIMATED PRICE",
			calculatorCta: "Start building",
			calculatorDisclaimer:
				"An estimate from each plan's limits on stored memories and monthly searches. Storage, documents and request rates have limits too; the table above lists them.",
			selfHostHeadline: "Prefer to run it yourself?",
			selfHostSubline:
				"On the Enterprise plan, PiyAPI can run on your own infrastructure with the storage and model providers you choose. Our SDKs, MCP server and integrations are open source under MIT.",
			selfHostExplore: "See the open-source SDKs",
			criticalHeadline: "For teams building critical AI systems.",
			criticalSubline:
				"Talk with the Negentro team about deployment requirements, security, scale, support, and custom infrastructure.",
			criticalCta: "Talk to sales",
			faqHeadline: "Frequently asked questions",
			finalCtaHeadline: "Start building with persistent intelligence.",
			finalCtaSubline:
				"Begin with the free tier and scale when your application needs more context.",
			finalCtaStart: "Start building",
			finalCtaDocs: "Read the docs",
			planFreeName: "Free",
			planStarterName: "Starter",
			planProName: "Pro",
			planTeamName: "Team",
			planEnterpriseName: "Enterprise",
			planFreeDesc: "For trying PiyAPI on a real project",
			planFreeBillingText: "No card needed",
			planFreeCta: "Start free",
			planFreeF1: "Hybrid search and /ask",
			planFreeF2: "Context retrieval for agents",
			planFreeF3: "MCP server and SDKs",
			planFreeF4: "50 documents, 5 MB a file",
			planFreeF5: "Community support",
			planStarterDesc: "For your first application in production",
			planStarterF1: "Everything in Free",
			planStarterF2: "Webhooks",
			planStarterF3: "User profiles and rolling summaries",
			planStarterF4: "500 documents, 10 MB a file",
			planStarterF5: "Email support",
			planProDesc: "For production applications with more users",
			planProF1: "Everything in Starter",
			planProF2: "Batch operations",
			planProF3: "PHI detection",
			planProF4: "2,000 documents, 25 MB a file",
			planProF5: "Priority support",
			planTeamDesc: "For high-volume applications",
			planTeamF1: "Everything in Pro",
			planTeamF2: "2,000 API requests a minute",
			planTeamF3: "10,000 documents, 50 MB a file",
			planTeamF4: "100,000 characters a memory",
			planTeamF5: "Priority support",
			planPaidCta: "Start building",
			planBilledMonthly: "Billed monthly or yearly",
			planBilledYearly: "{amount} billed yearly",
			planEnterpriseDesc: "For organizations operating at scale",
			planEnterpriseBillingText: "Tailored to your needs",
			planEnterpriseCta: "Talk to sales",
			planEnterpriseF1: "Custom limits",
			planEnterpriseF2: "Dedicated infrastructure options",
			planEnterpriseF3: "Runs on your own infrastructure",
			planEnterpriseF4: "SLA and contract terms by agreement",
			planEnterpriseF5: "Dedicated support",
			coverage1Title: "Memory",
			coverage1Desc:
				"How much persistent context can be stored across your application.",
			coverage1Example: "From 1,000 memories on Free to 500,000 on Team",
			coverage2Title: "Retrieval",
			coverage2Desc:
				"How many /ask searches you can run each month, and how fast you can call the API.",
			coverage2Example: "From 1,000 searches a month to unlimited",
			coverage3Title: "Infrastructure",
			coverage3Desc: "Storage, documents, file sizes and where PiyAPI runs.",
			coverage3Example: "Shared to Dedicated",
			coverage4Title: "Support",
			coverage4Desc:
				"Community, priority, or dedicated engineering support levels.",
			coverage4Example: "Community to Dedicated",
			catUsage: "USAGE",
			catStorage: "STORAGE",
			catRetrieval: "RETRIEVAL",
			catPlatform: "PLATFORM",
			catInfrastructure: "INFRASTRUCTURE",
			catSupport: "SUPPORT",
			rowMemories: "Stored memories",
			rowSearches: "Searches a month (/ask)",
			rowRequestsPerMinute: "API requests a minute",
			rowRequestsPerDay: "API requests a day",
			rowDocuments: "Documents",
			rowFileSize: "Largest file",
			rowMemorySize: "Characters per memory",
			rowHybridRetrieval: "Hybrid retrieval",
			rowAsk: "Answers from memory (/ask)",
			rowContext: "Context for agents",
			rowMcpSdks: "MCP server and SDKs",
			rowApiKeys: "API keys",
			rowMemoryExport: "Memory export",
			rowAuditLogs: "Audit logs",
			rowWebhooks: "Webhooks",
			rowProfiles: "User profiles and summaries",
			rowBatch: "Batch operations",
			rowPhi: "PHI detection",
			rowManagedInfra: "Managed infrastructure",
			rowSelfHosted: "Self-hosted deployment",
			rowDedicatedResources: "Dedicated resources",
			rowCommunitySupport: "Community support",
			rowEmailSupport: "Email support",
			rowPrioritySupport: "Priority support",
			rowDedicatedSupport: "Dedicated support",
			rowSla: "SLA",
			criticalCard1Title: "Security",
			criticalCard1Desc:
				"Scoped API keys, each account isolated in the database, and PHI detection for regulated environments.",
			criticalCard2Title: "Scale",
			criticalCard2Desc:
				"Custom capacity and dedicated infrastructure for demanding workloads.",
			criticalCard3Title: "Support",
			criticalCard3Desc:
				"Priority engineering and deployment support from our team.",
			selfHostYourApp: "Your Application",
			selfHostYourInfra: "Your Infrastructure",
			faq1Q: "Is there a free plan?",
			faq1A:
				"Yes. The Free plan needs no card and includes 1,000 memories, 1,000 searches a month and 50 documents.",
			faq2Q: "How is usage measured?",
			faq2A:
				"Each plan sets limits on stored memories, monthly searches, storage, documents, and API requests per minute and per day. GET /api/v1/usage shows where you stand.",
			faq3Q: "What counts as a search?",
			faq3A:
				"Each call to /ask counts as one search. Storing, updating and deleting memories are not searches; every request counts toward the plan's per-minute and per-day limits.",
			faq4Q: "Can I change plans later?",
			faq4A:
				"Yes! You can upgrade or downgrade your plan at any time to match your infrastructure needs.",
			faq5Q: "Do unused limits roll over?",
			faq5A:
				"No. Unused searches do not carry over; the allowance starts again at the beginning of each month.",
			faq6Q: "Can I run PiyAPI on my own infrastructure?",
			faq6A:
				"Yes, on the Enterprise plan PiyAPI can run on your own infrastructure. Talk to us about your requirements.",
			faq7Q: "What is included in self-hosting?",
			faq7A:
				"Self-hosting includes full deployment control, custom infrastructure, and the ability to bring your own model providers.",
			faq8Q: "Do you offer enterprise agreements?",
			faq8A:
				"Yes. Enterprise agreements cover custom limits, dedicated or self-hosted deployment, contract and SLA terms, and dedicated support.",
			faq9Q: "Is there pay-as-you-go pricing?",
			faq9A:
				"No. Free, Starter, Pro and Team are flat monthly or yearly prices with fixed limits and no overage charges. Requests over a limit are refused; the search allowance starts again each month.",
			faq10Q: "Can I export my data?",
			faq10A:
				"Absolutely. You retain full data ownership and can export your context data at any time via our API.",
			faq11Q: "Do you offer support for production deployments?",
			faq11A:
				"Yes. Pro and Team include priority support, and Enterprise adds dedicated support.",
		},
		waitPage: {
			loading: "Memory is loading...",
			sublinePre: "Our team is putting the finishing touches on",
			sublineHighlight: "Negentro.",
		},
		industryTemplate: {
			startBuilding: "Start building",
			readDocs: "Read the docs",
			talkToUs: "Talk to us",
			faqTitle: "Frequently asked questions.",
			exploreOther: "Explore other industries.",
			allIndustries: "All industries",
			blocksTitle: "Four building blocks, one memory layer.",
			infraTitle: "The infrastructure underneath.",
			needsMemorySuffix: "needs memory.",
			sessionsHeading: "Every session adds useful context.",
			sessionsSub:
				"PiyAPI remembers what matters across sessions, so an AI copilot can respond with a deeper understanding of each user.",
		},
	},

	es: {
		nav: {
			overview: "Visión General",
			research: "Investigación",
			pricing: "Precios",
			initiatives: "Iniciativas",
			resources: "Recursos",
			company: "Compañía",
			tryPiyApi: "Probar PiyAPI",
		},
		hero: {
			headlinePre: "La Próxima Evolución De La\nInteligencia Es La ",
			headlineMemory: "Memoria.",
			subline:
				"La capa de memoria para agentes de IA. PiyAPI recuerda a cada usuario entre sesiones y envía a tu modelo solo lo que cada respuesta necesita.",
			emailPlaceholder: "Introduce tu correo electrónico",
			joinWaitlist: "Unirse a la Lista",
			joining: "Uniéndose...",
			successMsg:
				"¡Estás en la lista de espera! Nos pondremos en contacto pronto.",
			duplicateMsg: "¡Ya estás en la lista de espera!",
			proof:
				"99,4 % de recall@10 en LongMemEval · 84,1 % en BEAM-1M · 97 % menos tokens que el historial completo",
			ctaStart: "Empieza gratis",
			ctaDocs: "Leer la documentación",
			copyPrompt: "Copiar el prompt para tu agente",
			copiedPrompt: "Copiado. Pégalo en tu agente de código.",
			invalidEmailMsg: "Por favor, introduce un correo electrónico válido.",
		},
		partner: {
			supportedBy: "CON EL RESPALDO DE PROGRAMAS GLOBALES DE STARTUPS",
		},
		problem: {
			tag: "PROBLEMA",
			headlinePre: "La IA Puede Razonar.\nAún Necesita ",
			headlineMemory: "Memoria.",
			subline:
				"La IA puede razonar en el momento. Pero sin memoria, tiene dificultades para transmitir conocimiento, experiencia y contexto.",
			tab1Label: "Relleno de Contexto",
			tab1CardTitle: "Relleno de Contexto",
			tab1CardDesc:
				"Más contexto no significa mejor memoria. En Claude, una pregunta sin caché cuesta de 28 a 123 veces más cuando el modelo lee el historial completo del usuario en lugar del contexto de PiyAPI.",
			tab2Label: "Envoltorios de Memoria IA",
			tab2CardTitle: "Envoltorios de Memoria IA",
			tab2CardDesc:
				"Resumir conversaciones reduce el tamaño del contexto pero puede perder hechos exactos, marcas de tiempo y procedencia.",
			tab3Label: "Memoria de Modelo Nativa",
			tab3CardTitle: "Memoria de Modelo Nativa",
			tab3CardDesc:
				"Los modelos pueden recordar. Pero todavía no pueden garantizar qué recuerdan, por qué lo recuerdan o cuándo cambió.",
		},
		differentApproach: {
			tag: "SOLUCIÓN",
			titlePre: "Un Enfoque Diferente para la Memoria de ",
			titleHighlight: "IA.",
			sublinePre: "Diseñado para IA en producción, ",
			sublineHighlight: "Piyapi",
			sublinePost:
				" preserva conocimiento exacto con recuperación predecible y procedencia verificable.",
			feat1Title: "Determinismo",
			feat1Desc:
				"Recuperación de memoria predecible y repetible para sistemas de IA confiables.",
			feat2Title: "Fidelidad",
			feat2Desc:
				"Preserve todo el contexto y matiz de los datos sin pérdidas ni compresión.",
			feat3Title: "Procedencia",
			feat3Desc:
				"Trazabilidad completa para cada fragmento de conocimiento recuperado.",
			feat4Title: "Persistencia",
			feat4Desc:
				"Continuidad histórica a largo plazo entre sesiones y modelos.",
			feat5Title: "Propiedad",
			feat5Desc:
				"Control total del usuario y soberanía sobre los datos privados de memoria.",
			feat6Title: "Portabilidad",
			feat6Desc:
				"Interoperabilidad agnóstica de modelos para una migración de infraestructura sin fricciones.",
			quotePre:
				"La recuperación es solo la mitad del problema. La IA en producción necesita ",
			quoteHighlight: "memoria",
			quotePost: " que pueda preservar y verificar lo que sabe.",
			sotaPre: "Memoria ",
			sotaHighlight: "probada",
			sotaPost: ",\nmedida.",
			sotaBody:
				"14 puntos por delante de mem0 en BEAM-1M y 30 con diez millones de tokens, la puntuación de Mastra en LongMemEval con una séptima parte del contexto y 6× menos tokens por respuesta correcta que Supermemory en xAFS, su propio benchmark. Sin pistas de respuesta y con el protocolo de cada competidor.",
			metric1Sublabel: "Precisión en LongMemEval-S",
			metric1Line1: "Igual que Mastra",
			metric1Line2: "Con {x}× menos contexto",
			metric2Sublabel: "Tasa de aprobación en BEAM-10M",
			metric2Line1: "{d} puntos sobre mem0",
			metric2Line2: "En 10 millones de tokens",
			metric3Sublabel: "Menos tokens de entrada",
			metric3Line1: "Que el historial completo",
			metric3Line2: "Recuento exacto de Claude",
			reportLink: "Leer el informe de benchmarks",
			resultsLink: "Ver todos los resultados",
			dataLink: "Todas las respuestas, en GitHub",
			tableHeaderContext: "Relleno de Contexto",
			tableHeaderWrapper: "Envoltorio de Memoria",
			tableHeaderNative: "Memoria Nativa",
			tableRow1: "Preservación Exacta",
			tableRow2: "Independencia del Modelo",
			tableRow3: "Procedencia Verificable",
			tableRow4: "Gobernanza Empresarial",
		},
		workflows: {
			headlinePre: "Diseñado para Cada ",
			headlineHighlight: "Flujo de IA.",
			sublineLine1:
				"Potencie su infraestructura especializada con gestión de memoria determinista",
			sublineLine2:
				"optimizada para modelos de producción a gran escala y conscientes del contexto.",
			card1Id: "01",
			card1Title: "Agentes de IA",
			card1Desc:
				"Memoria persistente para la toma de decisiones autónoma y en múltiples pasos.",
			card2Id: "02",
			card2Title: "IA Conversacional",
			card2Desc:
				"Mantenga el contexto a largo plazo en soporte al cliente, ventas y asistentes personales.",
			card3Id: "03",
			card3Title: "Sistemas RAG",
			card3Desc:
				"Recupere conocimiento exacto con procedencia determinista en lugar de similitud semántica.",
			card4Id: "04",
			card4Title: "Conocimiento Empresarial",
			card4Desc:
				"Preserve el conocimiento organizacional entre equipos, documentos y flujos de trabajo.",
			card5Id: "05",
			card5Title: "IA de Alto Riesgo",
			card5Desc:
				"Potencie sistemas legales, financieros, de salud y regulados donde el recuerdo exacto importa.",
			card6Id: "06",
			card6Title: "Sistemas Multi-Agente",
			card6Desc:
				"Proporcione una capa de memoria persistente y compartida entre agentes de IA colaboradores.",
		},
		code: {
			headline: "Integra Piyapi donde tu IA ya vive.",
			headlinePre: "Integra ",
			headlineHighlight: "Piyapi",
			headlinePost: " donde tu IA ya vive.",
			subline:
				"Memoria que funciona con cualquier modelo, framework o stack de agentes.",
			tag01: "//01",
			sdkTitle: "SDK",
			sdkSubtitle:
				"SDKs nativos, APIs REST e integraciones con frameworks de IA",
			tag02: "//02",
			agentsTitle: "AGENTES DE IA",
			agentsSubtitle:
				"Permite que los agentes de IA recuerden con precisión en cada interacción y flujo.",
			tag03: "//03",
			connectorsTitle: "CONECTORES",
			connectorsSubtitle:
				"Una sola fuente de verdad. Cada aplicación. Cada modelo.",
			tag04: "//04",
			mcpTitle: "MCP",
			mcpSubtitle:
				"Permite a los asistentes de código recordar proyectos, conversaciones y decisiones entre sesiones",
		},
		security: {
			tag: "PRIVACIDAD Y SEGURIDAD",
			headlineData: "Datos.",
			headlineMemory: "Memoria.",
			headlineControl: "Control.",
			subline1:
				"PiyAPI mantiene la memoria de la IA privada, explícita y editable para que usted controle lo que su IA",
			subline2: "recuerda, modifica y olvida.",
			card1Title: "Privado por diseño",
			card1Desc:
				"El conocimiento sensible viaja cifrado y permanece aislado en tu cuenta.",
			card2Title: "Memoria Explícita",
			card2Desc:
				"Cada memoria es direccionable y auditable, no oculta dentro de parámetros del modelo.",
			card3Title: "Editable por Diseño",
			card3Desc:
				"Corrija, actualice o elimine memorias individuales sin alterar el modelo subyacente.",
			card4Title: "Transparencia Total",
			card4Desc:
				"Cada respuesta tiene un recibo que tú y tus usuarios podéis abrir: los recuerdos exactos que recibió, en orden.",
			card5Title: "Memoria controlada por el usuario",
			card5Desc:
				"Controle quién puede crear, leer, actualizar, exportar o eliminar memoria.",
		},
		research: {
			tag: "INVESTIGACIÓN Y BLOGS",
			headline: "Investigación e Insights",
			paper1Overlay: "Benchmarks",
			paper1Title:
				"84,1 % en BEAM-1M, 93,6 % en LongMemEval: todos los resultados",
			paper1Status: "Noviembre de 2026",
			paper1Category: "Informe · PDF",
			paper2Overlay: "Tokens",
			paper2Title: "97 % menos tokens que el historial completo, en Claude",
			paper2Status: "Octubre de 2026",
			paper2Category: "Estudio de tokens",
			paper3Overlay: "BEAM",
			paper3Title: "Mismo lector, mejor memoria: 397 a 359 en BEAM",
			paper3Status: "Octubre de 2026",
			paper3Category: "Investigación",
			readMore: "Leer más",
		},
		cta: {
			headline: "Construya Con Piyapi",
			subline:
				"¿Tiene un caso de uso en mente? Hable con nuestro equipo y explore dónde encaja la memoria determinista en su stack de IA.",
			talkButton: "Hablar con el Equipo",
			marqueeItems: [
				"IA Conversacional",
				"Memoria Personal de IA",
				"Conocimiento Empresarial",
				"Sistemas Multi-Agente",
				"IA para la Salud",
			],
		},
		calendly: {
			title: "Agendar una Demostración con Piyapi",
			loading: "Cargando interfaz de programación...",
			close: "Cerrar modal",
		},
		footer: {
			infrastructure: "Infraestructura para una IA confiable.",
			moreAboutUs: "Más sobre nosotros",
			devTitle: "Desarrolladores",
			devDocs: "Documentación",
			devApi: "Referencia API",
			devMcp: "Integración MCP",
			devQuickstart: "Inicio rápido",
			prodTitle: "Producto",
			prodResearch: "Investigación",
			prodBlog: "Blog",
			prodIntegrations: "Integraciones",
			prodReleaseNotes: "Notas de la versión",
			prodGithub: "GitHub",
			compTitle: "Compañía",
			compAbout: "Acerca de Nosotros",
			compContact: "Contáctenos",
			compCareers: "Carreras",
			compPricing: "Precios",
			usecasesTitle: "Casos de Uso",
			encryption: "Cifrado en tránsito",
			isolation: "Cada cuenta, aislada",
			dataControl: "Exporta o elimina cuando quieras",
			securityTitle: "Seguridad",
			contactTitle: "Contáctenos",
			contactEmail: "ceo@negentro.tech",
			copyright: "© 2026 INFORAVIUM TECHNOLOGIES PRIVATE LIMITED",
			rightsReserved: "– Todos los derechos reservados",
			privacyLink: "Política de privacidad",
			termsLink: "Términos del servicio",
			languagesLabel: "Idiomas",
		},
		pricing: {
			tag: "PRECIOS",
			heroHeadline: "Infraestructura que escala con tu contexto.",
			heroSubline:
				"Comienza a construir con inteligencia persistente, luego escala tu memoria, recuperación e infraestructura a medida que tu aplicación crece.",
			billingLabel: "FACTURACIÓN",
			billingMonthly: "Mensual",
			billingYearly: "Anual",
			billingSave: "Ahorra hasta un 22%",
			includedLabel: "INCLUIDO",
			contextCapacityLabel: "CAPACIDAD DE CONTEXTO",
			searchesLabel: "Búsquedas/mes",
			storageLabel: "Almacenamiento",
			coverageHeadline: "Lo que tu plan realmente cubre",
			coverageSubline:
				"Cada plan se construye con las mismas cuatro dimensiones de infraestructura.",
			compareHeadline: "Compara cada capacidad",
			compareSubline: "Ve exactamente cómo difiere cada plan antes de elegir.",
			capabilityLabel: "CAPACIDAD",
			recommendedLabel: "RECOMENDADO",
			calculatorHeadline: "Encuentra el plan que encaja",
			calculatorSubline:
				"Cuéntanos más o menos cuánto guarda y pregunta tu aplicación y te sugeriremos el plan más pequeño que lo cubre.",
			mauLabel: "USUARIOS ACTIVOS MENSUALES",
			memoriesPerUserLabel: "MEMORIAS GUARDADAS POR USUARIO",
			searchesPerMonthLabel: "BÚSQUEDAS /ASK AL MES",
			estimatedUsageLabel: "USO ESTIMADO",
			memoriesUnit: "memorias guardadas",
			searchesUnit: "búsquedas al mes",
			suggestedPlanLabel: "PLAN SUGERIDO",
			estimatedPriceLabel: "PRECIO ESTIMADO",
			calculatorCta: "Empezar a construir",
			calculatorDisclaimer:
				"Una estimación a partir de los límites de cada plan en memorias guardadas y búsquedas mensuales. El almacenamiento, los documentos y el ritmo de peticiones también tienen límites; la tabla de arriba los recoge.",
			selfHostHeadline: "¿Prefieres ejecutarlo tú mismo?",
			selfHostSubline:
				"Con el plan Empresarial, PiyAPI puede funcionar en tu propia infraestructura, con el almacenamiento y los proveedores de modelos que elijas. Nuestros SDK, el servidor MCP y las integraciones son de código abierto con licencia MIT.",
			selfHostExplore: "Ver los SDK de código abierto",
			criticalHeadline: "Para equipos que construyen sistemas de IA críticos.",
			criticalSubline:
				"Habla con el equipo de Negentro sobre requisitos de despliegue, seguridad, escala, soporte e infraestructura personalizada.",
			criticalCta: "Hablar con ventas",
			faqHeadline: "Preguntas frecuentes",
			finalCtaHeadline: "Empieza a construir con inteligencia persistente.",
			finalCtaSubline:
				"Comienza con el nivel gratuito y escala cuando tu aplicación necesite más contexto.",
			finalCtaStart: "Empezar a construir",
			finalCtaDocs: "Leer la documentación",
			planFreeName: "Free",
			planStarterName: "Starter",
			planProName: "Pro",
			planTeamName: "Team",
			planEnterpriseName: "Empresarial",
			planFreeDesc: "Para probar PiyAPI en un proyecto real",
			planFreeBillingText: "Sin tarjeta",
			planFreeCta: "Empieza gratis",
			planFreeF1: "Búsqueda híbrida y /ask",
			planFreeF2: "Recuperación de contexto para agentes",
			planFreeF3: "Servidor MCP y SDK",
			planFreeF4: "50 documentos, 5 MB por archivo",
			planFreeF5: "Soporte de la comunidad",
			planStarterDesc: "Para tu primera aplicación en producción",
			planStarterF1: "Todo lo de Free",
			planStarterF2: "Webhooks",
			planStarterF3: "Perfiles de usuario y resúmenes continuos",
			planStarterF4: "500 documentos, 10 MB por archivo",
			planStarterF5: "Soporte por correo",
			planProDesc: "Para aplicaciones en producción con más usuarios",
			planProF1: "Todo lo de Starter",
			planProF2: "Operaciones por lotes",
			planProF3: "Detección de PHI",
			planProF4: "2000 documentos, 25 MB por archivo",
			planProF5: "Soporte prioritario",
			planTeamDesc: "Para aplicaciones de gran volumen",
			planTeamF1: "Todo lo de Pro",
			planTeamF2: "2000 peticiones a la API por minuto",
			planTeamF3: "10.000 documentos, 50 MB por archivo",
			planTeamF4: "100.000 caracteres por memoria",
			planTeamF5: "Soporte prioritario",
			planPaidCta: "Empezar a construir",
			planBilledMonthly: "Facturado mensual o anualmente",
			planBilledYearly: "{amount} facturados al año",
			planEnterpriseDesc: "Para organizaciones que operan a escala",
			planEnterpriseBillingText: "Adaptado a tus necesidades",
			planEnterpriseCta: "Hablar con ventas",
			planEnterpriseF1: "Límites personalizados",
			planEnterpriseF2: "Opciones de infraestructura dedicada",
			planEnterpriseF3: "Funciona en tu propia infraestructura",
			planEnterpriseF4: "SLA y condiciones según contrato",
			planEnterpriseF5: "Soporte dedicado",
			coverage1Title: "Memoria",
			coverage1Desc:
				"Cuánto contexto persistente se puede almacenar en tu aplicación.",
			coverage1Example: "De 1000 memorias en Free a 500.000 en Team",
			coverage2Title: "Recuperación",
			coverage2Desc:
				"Cuántas búsquedas /ask puedes hacer cada mes y a qué ritmo puedes llamar a la API.",
			coverage2Example: "De 1000 búsquedas al mes a ilimitadas",
			coverage3Title: "Infraestructura",
			coverage3Desc:
				"Almacenamiento, documentos, tamaño de los archivos y dónde se ejecuta PiyAPI.",
			coverage3Example: "Compartida a Dedicada",
			coverage4Title: "Soporte",
			coverage4Desc:
				"Niveles de soporte comunitario, prioritario o de ingeniería dedicada.",
			coverage4Example: "Comunidad a Dedicado",
			catUsage: "USO",
			catStorage: "ALMACENAMIENTO",
			catRetrieval: "RECUPERACION",
			catPlatform: "PLATAFORMA",
			catInfrastructure: "INFRAESTRUCTURA",
			catSupport: "SOPORTE",
			rowMemories: "Memorias guardadas",
			rowSearches: "Búsquedas al mes (/ask)",
			rowRequestsPerMinute: "Peticiones a la API por minuto",
			rowRequestsPerDay: "Peticiones a la API por día",
			rowDocuments: "Documentos",
			rowFileSize: "Archivo más grande",
			rowMemorySize: "Caracteres por memoria",
			rowHybridRetrieval: "Recuperación híbrida",
			rowAsk: "Respuestas desde la memoria (/ask)",
			rowContext: "Contexto para agentes",
			rowMcpSdks: "Servidor MCP y SDK",
			rowApiKeys: "Claves de API",
			rowMemoryExport: "Exportación de memoria",
			rowAuditLogs: "Registros de auditoría",
			rowWebhooks: "Webhooks",
			rowProfiles: "Perfiles de usuario y resúmenes",
			rowBatch: "Operaciones por lotes",
			rowPhi: "Detección de PHI",
			rowManagedInfra: "Infraestructura gestionada",
			rowSelfHosted: "Despliegue autoalojado",
			rowDedicatedResources: "Recursos dedicados",
			rowCommunitySupport: "Soporte comunitario",
			rowEmailSupport: "Soporte por email",
			rowPrioritySupport: "Soporte prioritario",
			rowDedicatedSupport: "Soporte dedicado",
			rowSla: "SLA",
			criticalCard1Title: "Seguridad",
			criticalCard1Desc:
				"Claves de API con permisos limitados, cada cuenta aislada en la base de datos y detección de PHI para entornos regulados.",
			criticalCard2Title: "Escala",
			criticalCard2Desc:
				"Capacidad personalizada e infraestructura dedicada para cargas de trabajo exigentes.",
			criticalCard3Title: "Soporte",
			criticalCard3Desc:
				"Soporte prioritario de ingeniería y despliegue de nuestro equipo.",
			selfHostYourApp: "Tu aplicación",
			selfHostYourInfra: "Tu infraestructura",
			faq1Q: "¿Hay un plan gratuito?",
			faq1A:
				"Sí. El plan Free no pide tarjeta e incluye 1000 memorias, 1000 búsquedas al mes y 50 documentos.",
			faq2Q: "¿Cómo se mide el uso?",
			faq2A:
				"Cada plan fija límites de memorias guardadas, búsquedas mensuales, almacenamiento, documentos y peticiones a la API por minuto y por día. GET /api/v1/usage muestra cómo vas.",
			faq3Q: "¿Qué cuenta como búsqueda?",
			faq3A:
				"Cada llamada a /ask cuenta como una búsqueda. Guardar, actualizar y borrar memorias no son búsquedas; todas las peticiones cuentan para los límites por minuto y por día del plan.",
			faq4Q: "¿Puedo cambiar de plan más adelante?",
			faq4A: "¡Sí! Puedes mejorar o reducir tu plan en cualquier momento.",
			faq5Q: "¿Los límites no utilizados se acumulan?",
			faq5A:
				"No. Las búsquedas que no uses no se acumulan; el cupo vuelve a empezar al comienzo de cada mes.",
			faq6Q: "¿Puedo ejecutar PiyAPI en mi propia infraestructura?",
			faq6A:
				"Sí, con el plan Empresarial PiyAPI puede funcionar en tu propia infraestructura. Cuéntanos tus requisitos.",
			faq7Q: "¿Qué incluye el autoalojamiento?",
			faq7A:
				"El autoalojamiento incluye control total de despliegue, infraestructura personalizada y la posibilidad de usar tus propios proveedores de modelos.",
			faq8Q: "¿Ofrecen acuerdos empresariales?",
			faq8A:
				"Sí. Los acuerdos Enterprise cubren límites a medida, despliegue dedicado o en tu propia infraestructura, condiciones de contrato y de SLA, y soporte dedicado.",
			faq9Q: "¿Hay precios de pago por uso?",
			faq9A:
				"No. Free, Starter, Pro y Team tienen un precio fijo mensual o anual, con límites fijos y sin cargos por exceso. Las peticiones por encima de un límite se rechazan; el cupo de búsquedas vuelve a empezar cada mes.",
			faq10Q: "¿Puedo exportar mis datos?",
			faq10A:
				"Absolutamente. Mantienes la propiedad total de los datos y puedes exportarlos en cualquier momento a través de nuestra API.",
			faq11Q: "¿Ofrecen soporte para despliegues en producción?",
			faq11A:
				"Sí. Pro y Team incluyen soporte prioritario, y Enterprise añade soporte dedicado.",
		},
		waitPage: {
			loading: "La memoria se está cargando...",
			sublinePre: "Nuestro equipo está dando los toques finales a",
			sublineHighlight: "Negentro.",
		},
		industryTemplate: {
			startBuilding: "Comenzar a construir",
			readDocs: "Leer la documentación",
			talkToUs: "Habla con nosotros",
			faqTitle: "Preguntas frecuentes.",
			exploreOther: "Explorar otras industrias.",
			allIndustries: "Todas las industrias",
			blocksTitle: "Cuatro componentes, una capa de memoria.",
			infraTitle: "La infraestructura subyacente.",
			needsMemorySuffix: "necesita memoria.",
			sessionsHeading: "Cada sesión aporta contexto valioso.",
			sessionsSub:
				"PiyAPI recuerda lo importante entre sesiones para que el copiloto de IA responda con un conocimiento profundo de cada usuario.",
		},
	},

	fr: {
		nav: {
			overview: "Aperçu",
			research: "Recherche",
			pricing: "Tarifs",
			initiatives: "Initiatives",
			resources: "Ressources",
			company: "Entreprise",
			tryPiyApi: "Essayer PiyAPI",
		},
		hero: {
			headlinePre: "La Prochaine Évolution De\nL'Intelligence Est La ",
			headlineMemory: "Mémoire.",
			subline:
				"La couche mémoire des agents IA. PiyAPI se souvient de chaque utilisateur d'une session à l'autre et n'envoie à votre modèle que ce dont chaque réponse a besoin.",
			emailPlaceholder: "Entrez votre email",
			joinWaitlist: "Rejoindre la Liste",
			joining: "Inscription...",
			successMsg:
				"Vous êtes sur la liste d'attente ! Nous vous contacterons bientôt.",
			duplicateMsg: "Vous êtes déjà sur la liste d'attente !",
			proof:
				"99,4 % de recall@10 sur LongMemEval · 84,1 % sur BEAM-1M · 97 % de tokens en moins que l'historique complet",
			ctaStart: "Commencer gratuitement",
			ctaDocs: "Lire la documentation",
			copyPrompt: "Copier le prompt pour votre agent",
			copiedPrompt: "Copié. Collez-le dans votre agent de code.",
			invalidEmailMsg: "Veuillez entrer une adresse email valide.",
		},
		partner: {
			supportedBy: "SOUTENU PAR DES PROGRAMMES MONDIAUX DE STARTUPS",
		},
		problem: {
			tag: "PROBLÈME",
			headlinePre: "L'IA Peut Raisonner.\nElle A Toujours Besoin De ",
			headlineMemory: "Mémoire.",
			subline:
				"L'IA peut raisonner sur le moment. Mais sans mémoire, elle peine à transmettre les connaissances, l'expérience et le contexte.",
			tab1Label: "Remplissage de Contexte",
			tab1CardTitle: "Remplissage de Contexte",
			tab1CardDesc:
				"Plus de contexte ne signifie pas une meilleure mémoire. Sur Claude, une question sans cache coûte 28 à 123 fois plus quand le modèle lit tout l'historique de l'utilisateur au lieu du contexte de PiyAPI.",
			tab2Label: "Conteneurs de Mémoire IA",
			tab2CardTitle: "Conteneurs de Mémoire IA",
			tab2CardDesc:
				"Résumer les conversations réduit la taille du contexte mais peut faire perdre des faits exacts, des horodatages et la provenance.",
			tab3Label: "Mémoire Native du Modèle",
			tab3CardTitle: "Mémoire Native du Modèle",
			tab3CardDesc:
				"Les modèles peuvent se souvenir. Mais ils ne peuvent toujours pas garantir ce dont ils se souviennent, pourquoi ils s'en souviennent ou quand cela a changé.",
		},
		differentApproach: {
			tag: "SOLUTION",
			titlePre: "Une Approche Différente de la Mémoire ",
			titleHighlight: "IA.",
			sublinePre: "Conçu pour l'IA en production, ",
			sublineHighlight: "Piyapi",
			sublinePost:
				" préserve des connaissances exactes avec une récupération prévisible et une traçabilité vérifiable.",
			feat1Title: "Déterminisme",
			feat1Desc:
				"Récupération de mémoire prévisible et répétable pour des systèmes IA fiables.",
			feat2Title: "Fidélité",
			feat2Desc:
				"Préservez l'intégralité du contexte et des nuances sans perte ni compression.",
			feat3Title: "Traçabilité",
			feat3Desc:
				"Traçabilité complète de chaque élément de connaissance récupéré.",
			feat4Title: "Persistance",
			feat4Desc:
				"Continuité historique à long terme à travers les sessions et modèles.",
			feat5Title: "Propriété",
			feat5Desc:
				"Contrôle total de l'utilisateur et souveraineté sur les données privées de mémoire.",
			feat6Title: "Portabilité",
			feat6Desc:
				"Interopérabilité agnostique des modèles pour une migration d'infrastructure fluide.",
			quotePre:
				"La récupération n'est que la moitié du problème. L'IA en production a besoin de ",
			quoteHighlight: "mémoire",
			quotePost: " capable de préserver et de vérifier ce qu'elle sait.",
			sotaPre: "Mémoire ",
			sotaHighlight: "éprouvée",
			sotaPost: ",\nmesurée.",
			sotaBody:
				"14 points devant mem0 sur BEAM-1M et 30 à dix millions de tokens, le score de Mastra sur LongMemEval avec sept fois moins de contexte, et 6× moins de tokens par bonne réponse que Supermemory sur xAFS, son propre benchmark. Sans indices de réponse, selon le protocole de chaque concurrent.",
			metric1Sublabel: "Précision sur LongMemEval-S",
			metric1Line1: "Score égal à Mastra",
			metric1Line2: "{x}× moins de contexte",
			metric2Sublabel: "Taux de réussite BEAM-10M",
			metric2Line1: "{d} points devant mem0",
			metric2Line2: "À 10 millions de tokens",
			metric3Sublabel: "De tokens d'entrée en moins",
			metric3Line1: "Que l'historique complet",
			metric3Line2: "Comptage exact de Claude",
			reportLink: "Lire le rapport de benchmarks",
			resultsLink: "Voir tous les résultats",
			dataLink: "Toutes les réponses, sur GitHub",
			tableHeaderContext: "Remplissage de Contexte",
			tableHeaderWrapper: "Conteneur de Mémoire",
			tableHeaderNative: "Mémoire Native",
			tableRow1: "Préservation Exacte",
			tableRow2: "Indépendance du Modèle",
			tableRow3: "Traçabilité Vérifiable",
			tableRow4: "Gouvernance d'Entreprise",
		},
		workflows: {
			headlinePre: "Conçu pour Chaque ",
			headlineHighlight: "Flux IA.",
			sublineLine1:
				"Renforcez votre infrastructure spécialisée avec une gestion déterministe de la mémoire",
			sublineLine2:
				"optimisée pour les modèles de production à grande échelle et conscients du contexte.",
			card1Id: "01",
			card1Title: "Agents IA",
			card1Desc:
				"Mémoire persistante pour la prise de décision autonome et multi-étapes.",
			card2Id: "02",
			card2Title: "IA Conversationnelle",
			card2Desc:
				"Maintenez le contexte à long terme dans le support client, les ventes et les assistants personnels.",
			card3Id: "03",
			card3Title: "Systèmes RAG",
			card3Desc:
				"Récupérez des connaissances exactes avec une traçabilité déterministe plutôt qu'une simple similarité sémantique.",
			card4Id: "04",
			card4Title: "Connaissance d'Entreprise",
			card4Desc:
				"Préservez la mémoire organisationnelle entre les équipes, les documents et les flux de travail.",
			card5Id: "05",
			card5Title: "IA à Forts Enjeux",
			card5Desc:
				"Alimentez les systèmes juridiques, financiers, médicaux et réglementés où l'exactitude du rappel est primordiale.",
			card6Id: "06",
			card6Title: "Systèmes Multi-Agents",
			card6Desc:
				"Offrez une couche de mémoire persistante et partagée entre agents IA collaborateurs.",
		},
		code: {
			headline: "Intégrez Piyapi là où votre IA évolue déjà.",
			headlinePre: "Intégrez ",
			headlineHighlight: "Piyapi",
			headlinePost: " là où votre IA évolue déjà.",
			subline:
				"Une mémoire qui fonctionne avec n'importe quel modèle, framework ou stack d'agents.",
			tag01: "//01",
			sdkTitle: "SDK",
			sdkSubtitle: "SDKs natifs, APIs REST et intégrations aux frameworks IA",
			tag02: "//02",
			agentsTitle: "AGENTS IA",
			agentsSubtitle:
				"Permettez aux agents IA de se souvenir avec précision à travers chaque interaction et flux.",
			tag03: "//03",
			connectorsTitle: "CONNECTEURS",
			connectorsSubtitle:
				"Une source unique de vérité. Chaque application. Chaque modèle.",
			tag04: "//04",
			mcpTitle: "MCP",
			mcpSubtitle:
				"Permettez aux assistants de programmation de se souvenir des projets, discussions et décisions entre les sessions",
		},
		security: {
			tag: "CONFIDENTIALITÉ ET SÉCURITÉ",
			headlineData: "Données.",
			headlineMemory: "Mémoire.",
			headlineControl: "Contrôle.",
			subline1:
				"PiyAPI garde la mémoire IA privée, explicite et modifiable afin que vous contrôliez ce que votre IA",
			subline2: "retient, modifie et oublie.",
			card1Title: "Privé dès la conception",
			card1Desc:
				"Les connaissances sensibles circulent chiffrées et restent isolées dans votre compte.",
			card2Title: "Mémoire Explicite",
			card2Desc:
				"Chaque souvenir est adressable et auditable, sans être dissimulé dans les paramètres opaques du modèle.",
			card3Title: "Modifiable par Conception",
			card3Desc:
				"Corrigez, mettez à jour ou supprimez des souvenirs individuels sans altérer le modèle sous-jacent.",
			card4Title: "Transparence Totale",
			card4Desc:
				"Chaque réponse a un reçu que vous et vos utilisateurs pouvez ouvrir : les souvenirs exacts qui lui ont été fournis, dans l'ordre.",
			card5Title: "Mémoire contrôlée par l'utilisateur",
			card5Desc:
				"Contrôlez qui peut créer, lire, modifier, exporter ou supprimer la mémoire.",
		},
		research: {
			tag: "RECHERCHE ET BLOGS",
			headline: "Recherche & Perspectives",
			paper1Overlay: "Benchmarks",
			paper1Title:
				"84,1 % sur BEAM-1M, 93,6 % sur LongMemEval : tous les résultats",
			paper1Status: "Novembre 2026",
			paper1Category: "Rapport · PDF",
			paper2Overlay: "Tokens",
			paper2Title:
				"97 % de tokens en moins que l'historique complet, sur Claude",
			paper2Status: "Octobre 2026",
			paper2Category: "Étude des tokens",
			paper3Overlay: "BEAM",
			paper3Title: "Même lecteur, meilleure mémoire : 397 à 359 sur BEAM",
			paper3Status: "Octobre 2026",
			paper3Category: "Recherche",
			readMore: "Lire la suite",
		},
		cta: {
			headline: "Bâtissez Avec Piyapi",
			subline:
				"Un cas d'usage en tête ? Échangez avec notre équipe et découvrez comment la mémoire déterministe s'intègre à votre stack IA.",
			talkButton: "Parler à l'Équipe",
			marqueeItems: [
				"IA Conversationnelle",
				"Mémoire IA Personnelle",
				"Connaissance d'Entreprise",
				"Systèmes Multi-Agents",
				"IA pour la Santé",
			],
		},
		calendly: {
			title: "Planifier une Démo avec Piyapi",
			loading: "Chargement du calendrier...",
			close: "Fermer la modal",
		},
		footer: {
			infrastructure: "Infrastructure pour une IA fiable.",
			moreAboutUs: "En savoir plus sur nous",
			devTitle: "Développeurs",
			devDocs: "Documentation",
			devApi: "Référence API",
			devMcp: "Intégration MCP",
			devQuickstart: "Démarrage rapide",
			prodTitle: "Produit",
			prodResearch: "Recherche",
			prodBlog: "Blog",
			prodIntegrations: "Intégrations",
			prodReleaseNotes: "Notes de version",
			prodGithub: "GitHub",
			compTitle: "Entreprise",
			compAbout: "À Propos de Nous",
			compContact: "Contactez-nous",
			compCareers: "Carrières",
			compPricing: "Tarifs",
			usecasesTitle: "Cas d'Usage",
			encryption: "Chiffré en transit",
			isolation: "Chaque compte isolé",
			dataControl: "Exportez ou supprimez à tout moment",
			securityTitle: "Sécurité",
			contactTitle: "Contactez-nous",
			contactEmail: "ceo@negentro.tech",
			copyright: "© 2026 INFORAVIUM TECHNOLOGIES PRIVATE LIMITED",
			rightsReserved: "– Tous droits réservés",
			privacyLink: "Politique de confidentialité",
			termsLink: "Conditions d'utilisation",
			languagesLabel: "Langues",
		},
		pricing: {
			tag: "TARIFS",
			heroHeadline: "Infrastructure qui s'adapte à votre contexte.",
			heroSubline:
				"Commencez à construire avec une intelligence persistante, puis faites évoluer votre mémoire, votre récupération et votre infrastructure au fur et à mesure que votre application grandit.",
			billingLabel: "FACTURATION",
			billingMonthly: "Mensuel",
			billingYearly: "Annuel",
			billingSave: "Jusqu'à -22%",
			includedLabel: "INCLUS",
			contextCapacityLabel: "CAPACITÉ DE CONTEXTE",
			searchesLabel: "Recherches/mois",
			storageLabel: "Stockage",
			coverageHeadline: "Ce que votre plan couvre réellement",
			coverageSubline:
				"Chaque plan est construit sur les mêmes quatre dimensions d'infrastructure.",
			compareHeadline: "Comparez chaque fonctionnalité",
			compareSubline:
				"Voyez exactement comment chaque plan diffère avant de choisir.",
			capabilityLabel: "FONCTIONNALITÉ",
			recommendedLabel: "RECOMMANDÉ",
			calculatorHeadline: "Trouvez la formule qui vous convient",
			calculatorSubline:
				"Indiquez à peu près ce que votre application stocke et demande, et nous vous suggérons la plus petite formule qui le couvre.",
			mauLabel: "UTILISATEURS ACTIFS MENSUELS",
			memoriesPerUserLabel: "MÉMOIRES STOCKÉES PAR UTILISATEUR",
			searchesPerMonthLabel: "RECHERCHES /ASK PAR MOIS",
			estimatedUsageLabel: "UTILISATION ESTIMÉE",
			memoriesUnit: "mémoires stockées",
			searchesUnit: "recherches par mois",
			suggestedPlanLabel: "PLAN SUGGÉRÉ",
			estimatedPriceLabel: "PRIX ESTIMÉ",
			calculatorCta: "Commencer à construire",
			calculatorDisclaimer:
				"Une estimation fondée sur les limites de chaque formule en mémoires stockées et en recherches mensuelles. Le stockage, les documents et le débit de requêtes ont aussi des limites ; le tableau ci-dessus les détaille.",
			selfHostHeadline: "Préférez-vous l'héberger vous-même ?",
			selfHostSubline:
				"Avec l'offre Entreprise, PiyAPI peut tourner sur votre propre infrastructure, avec le stockage et les fournisseurs de modèles de votre choix. Nos SDK, notre serveur MCP et nos intégrations sont open source sous licence MIT.",
			selfHostExplore: "Voir les SDK open source",
			criticalHeadline:
				"Pour les équipes qui construisent des systèmes IA critiques.",
			criticalSubline:
				"Parlez avec l'équipe Negentro des exigences de déploiement, de sécurité, d'échelle, de support et d'infrastructure personnalisée.",
			criticalCta: "Parler aux ventes",
			faqHeadline: "Questions fréquemment posées",
			finalCtaHeadline:
				"Commencez à construire avec une intelligence persistante.",
			finalCtaSubline:
				"Commencez avec le niveau gratuit et montez en charge quand votre application a besoin de plus de contexte.",
			finalCtaStart: "Commencer à construire",
			finalCtaDocs: "Lire la documentation",
			planFreeName: "Free",
			planStarterName: "Starter",
			planProName: "Pro",
			planTeamName: "Team",
			planEnterpriseName: "Entreprise",
			planFreeDesc: "Pour essayer PiyAPI sur un vrai projet",
			planFreeBillingText: "Sans carte bancaire",
			planFreeCta: "Commencer gratuitement",
			planFreeF1: "Recherche hybride et /ask",
			planFreeF2: "Récupération de contexte pour les agents",
			planFreeF3: "Serveur MCP et SDK",
			planFreeF4: "50 documents, 5 Mo par fichier",
			planFreeF5: "Support communautaire",
			planStarterDesc: "Pour votre première application en production",
			planStarterF1: "Tout ce qu'inclut Free",
			planStarterF2: "Webhooks",
			planStarterF3: "Profils utilisateur et résumés glissants",
			planStarterF4: "500 documents, 10 Mo par fichier",
			planStarterF5: "Support par e-mail",
			planProDesc:
				"Pour les applications en production avec plus d'utilisateurs",
			planProF1: "Tout ce qu'inclut Starter",
			planProF2: "Opérations par lots",
			planProF3: "Détection des PHI",
			planProF4: "2 000 documents, 25 Mo par fichier",
			planProF5: "Support prioritaire",
			planTeamDesc: "Pour les applications à fort volume",
			planTeamF1: "Tout ce qu'inclut Pro",
			planTeamF2: "2 000 requêtes API par minute",
			planTeamF3: "10 000 documents, 50 Mo par fichier",
			planTeamF4: "100 000 caractères par mémoire",
			planTeamF5: "Support prioritaire",
			planPaidCta: "Commencer à construire",
			planBilledMonthly: "Facturé mensuellement ou annuellement",
			planBilledYearly: "{amount} facturés par an",
			planEnterpriseDesc: "Pour les organisations opérant à grande échelle",
			planEnterpriseBillingText: "Adapté à vos besoins",
			planEnterpriseCta: "Parler aux ventes",
			planEnterpriseF1: "Limites personnalisées",
			planEnterpriseF2: "Options d'infrastructure dédiée",
			planEnterpriseF3: "Fonctionne sur votre propre infrastructure",
			planEnterpriseF4: "SLA et conditions selon contrat",
			planEnterpriseF5: "Support dédié",
			coverage1Title: "Mémoire",
			coverage1Desc:
				"Combien de contexte persistant peut être stocké dans votre application.",
			coverage1Example: "De 1 000 mémoires en Free à 500 000 en Team",
			coverage2Title: "Récupération",
			coverage2Desc:
				"Combien de recherches /ask vous pouvez lancer chaque mois, et à quel rythme vous pouvez appeler l'API.",
			coverage2Example: "De 1 000 recherches par mois à illimité",
			coverage3Title: "Infrastructure",
			coverage3Desc:
				"Stockage, documents, taille des fichiers et lieu d'exécution de PiyAPI.",
			coverage3Example: "Partagée à dédiée",
			coverage4Title: "Support",
			coverage4Desc:
				"Niveaux de support communautaire, prioritaire ou d'ingénierie dédiée.",
			coverage4Example: "Communauté à dédié",
			catUsage: "UTILISATION",
			catStorage: "STOCKAGE",
			catRetrieval: "RECUPERATION",
			catPlatform: "PLATEFORME",
			catInfrastructure: "INFRASTRUCTURE",
			catSupport: "SUPPORT",
			rowMemories: "Mémoires stockées",
			rowSearches: "Recherches par mois (/ask)",
			rowRequestsPerMinute: "Requêtes API par minute",
			rowRequestsPerDay: "Requêtes API par jour",
			rowDocuments: "Documents",
			rowFileSize: "Fichier le plus lourd",
			rowMemorySize: "Caractères par mémoire",
			rowHybridRetrieval: "Récupération hybride",
			rowAsk: "Réponses tirées de la mémoire (/ask)",
			rowContext: "Contexte pour les agents",
			rowMcpSdks: "Serveur MCP et SDK",
			rowApiKeys: "Clés API",
			rowMemoryExport: "Export de mémoire",
			rowAuditLogs: "Journaux d'audit",
			rowWebhooks: "Webhooks",
			rowProfiles: "Profils utilisateur et résumés",
			rowBatch: "Opérations par lots",
			rowPhi: "Détection des PHI",
			rowManagedInfra: "Infrastructure gérée",
			rowSelfHosted: "Déploiement auto-hébergé",
			rowDedicatedResources: "Ressources dédiées",
			rowCommunitySupport: "Support communautaire",
			rowEmailSupport: "Support par email",
			rowPrioritySupport: "Support prioritaire",
			rowDedicatedSupport: "Support dédié",
			rowSla: "SLA",
			criticalCard1Title: "Sécurité",
			criticalCard1Desc:
				"Clés API aux droits limités, chaque compte isolé dans la base de données, et détection des PHI pour les environnements réglementés.",
			criticalCard2Title: "Mise à l'échelle",
			criticalCard2Desc:
				"Capacité personnalisée et infrastructure dédiée pour les charges de travail exigeantes.",
			criticalCard3Title: "Support",
			criticalCard3Desc:
				"Support prioritaire d'ingénierie et de déploiement par notre équipe.",
			selfHostYourApp: "Votre application",
			selfHostYourInfra: "Votre infrastructure",
			faq1Q: "Y a-t-il un plan gratuit ?",
			faq1A:
				"Oui. La formule Free ne demande pas de carte et comprend 1 000 mémoires, 1 000 recherches par mois et 50 documents.",
			faq2Q: "Comment l'utilisation est-elle mesurée ?",
			faq2A:
				"Chaque formule fixe des limites de mémoires stockées, de recherches mensuelles, de stockage, de documents et de requêtes API par minute et par jour. GET /api/v1/usage indique où vous en êtes.",
			faq3Q: "Qu'est-ce qui compte comme une recherche ?",
			faq3A:
				"Chaque appel à /ask compte comme une recherche. Stocker, modifier et supprimer des mémoires ne sont pas des recherches ; toutes les requêtes comptent dans les limites par minute et par jour de la formule.",
			faq4Q: "Puis-je changer de formule ?",
			faq4A:
				"Oui ! Vous pouvez passer à une formule supérieure ou inférieure à tout moment.",
			faq5Q: "Les limites non utilisées sont-elles reportées ?",
			faq5A:
				"Non. Les recherches non utilisées ne sont pas reportées ; le quota repart au début de chaque mois.",
			faq6Q: "Puis-je faire tourner PiyAPI sur ma propre infrastructure ?",
			faq6A:
				"Oui, avec l'offre Entreprise, PiyAPI peut tourner sur votre propre infrastructure. Parlez-nous de vos besoins.",
			faq7Q: "Qu'est-ce qui est inclus dans l'auto-hébergement ?",
			faq7A:
				"L'auto-hébergement inclut le contrôle total du déploiement, une infrastructure personnalisée et vos propres fournisseurs de modèles.",
			faq8Q: "Proposez-vous des accords entreprise ?",
			faq8A:
				"Oui. Les contrats Enterprise couvrent des limites sur mesure, un déploiement dédié ou sur votre propre infrastructure, les conditions de contrat et de SLA, et un support dédié.",
			faq9Q: "Existe-t-il une tarification à l'usage ?",
			faq9A:
				"Non. Free, Starter, Pro et Team sont des prix fixes mensuels ou annuels, avec des limites fixes et sans frais de dépassement. Les requêtes au-delà d'une limite sont refusées ; le quota de recherches repart chaque mois.",
			faq10Q: "Puis-je exporter mes données ?",
			faq10A:
				"Absolument. Vous conservez la pleine propriété de vos données et pouvez les exporter à tout moment via notre API.",
			faq11Q: "Proposez-vous du support pour les déploiements en production ?",
			faq11A:
				"Oui. Pro et Team incluent un support prioritaire, et Enterprise ajoute un support dédié.",
		},
		waitPage: {
			loading: "La mémoire est en cours de chargement...",
			sublinePre: "Notre équipe apporte les dernières touches à",
			sublineHighlight: "Negentro.",
		},
		industryTemplate: {
			startBuilding: "Commencer à construire",
			readDocs: "Lire la documentation",
			talkToUs: "Nous contacter",
			faqTitle: "Foire aux questions.",
			exploreOther: "Explorer d'autres secteurs.",
			allIndustries: "Tous les secteurs",
			blocksTitle: "Quatre piliers, une couche de mémoire.",
			infraTitle: "L'infrastructure sous-jacente.",
			needsMemorySuffix: "a besoin de mémoire.",
			sessionsHeading: "Chaque session enrichit le contexte.",
			sessionsSub:
				"PiyAPI retient l'essentiel d'une session à l'autre pour permettre au copilote IA de comprendre intimement chaque utilisateur.",
		},
	},

	de: {
		nav: {
			overview: "Übersicht",
			research: "Forschung",
			pricing: "Preise",
			initiatives: "Initiativen",
			resources: "Ressourcen",
			company: "Unternehmen",
			tryPiyApi: "PiyAPI Ausprobieren",
		},
		hero: {
			headlinePre: "Die Nächste Evolution Der\nIntelligenz Ist ",
			headlineMemory: "Gedächtnis.",
			subline:
				"Die Gedächtnisschicht für KI-Agenten. PiyAPI erinnert sich sitzungsübergreifend an jeden Nutzer und schickt Ihrem Modell nur, was jede Antwort braucht.",
			emailPlaceholder: "Geben Sie Ihre E-Mail ein",
			joinWaitlist: "Warteliste Beitreten",
			joining: "Beitreten...",
			successMsg: "Sie stehen auf der Warteliste! Wir melden uns in Kürze.",
			duplicateMsg: "Sie stehen bereits auf der Warteliste!",
			proof:
				"99,4 % Recall@10 bei LongMemEval · 84,1 % bei BEAM-1M · 97 % weniger Tokens als der gesamte Verlauf",
			ctaStart: "Kostenlos starten",
			ctaDocs: "Dokumentation lesen",
			copyPrompt: "Prompt für Ihren Agenten kopieren",
			copiedPrompt: "Kopiert. Fügen Sie ihn in Ihren Coding-Agenten ein.",
			invalidEmailMsg: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
		},
		partner: {
			supportedBy: "UNTERSTÜTZT VON GLOBALEN STARTUP-PROGRAMMEN",
		},
		problem: {
			tag: "PROBLEM",
			headlinePre: "KI Kann Schlussfolgern.\nSie Braucht Immer Noch ",
			headlineMemory: "Gedächtnis.",
			subline:
				"KI kann im Moment schlussfolgern. Doch ohne Gedächtnis fällt es ihr schwer, Wissen, Erfahrung und Kontext weiterzutragen.",
			tab1Label: "Kontext-Überladung",
			tab1CardTitle: "Kontext-Überladung",
			tab1CardDesc:
				"Mehr Kontext bedeutet nicht besseres Gedächtnis. Auf Claude kostet eine Frage ohne Cache 28- bis 123-mal mehr, wenn das Modell den gesamten Verlauf des Nutzers statt PiyAPIs Kontext liest.",
			tab2Label: "KI-Gedächtnis-Wrapper",
			tab2CardTitle: "KI-Gedächtnis-Wrapper",
			tab2CardDesc:
				"Zusammenfassungen reduzieren die Kontextgröße, können jedoch exakte Fakten, Zeitstempel und Herkunft verlieren.",
			tab3Label: "Natives Modell-Gedächtnis",
			tab3CardTitle: "Natives Modell-Gedächtnis",
			tab3CardDesc:
				"Modelle können sich erinnern. Aber sie können nicht garantieren, woran sie sich erinnern, warum oder wann es sich geändert hat.",
		},
		differentApproach: {
			tag: "LÖSUNG",
			titlePre: "Ein Anderer Ansatz für KI-",
			titleHighlight: "Gedächtnis.",
			sublinePre: "Entwickelt für produktive KI, ",
			sublineHighlight: "Piyapi",
			sublinePost:
				" bewahrt exaktes Wissen mit vorhersagbarem Abruf und überprüfbarer Herkunft.",
			feat1Title: "Determinismus",
			feat1Desc:
				"Vorhersehbarer und wiederholbarer Speicherabruf für zuverlässige KI-Systeme.",
			feat2Title: "Treue",
			feat2Desc:
				"Vollständigen Kontext und Feinheiten von Daten ohne Verlust oder Komprimierung bewahren.",
			feat3Title: "Herkunft",
			feat3Desc:
				"Vollständige Rückverfolgbarkeit für jedes abgerufene Wissenselement.",
			feat4Title: "Persistenz",
			feat4Desc:
				"Langfristige historische Kontinuität über Sitzungen und Modelle hinweg.",
			feat5Title: "Eigentum",
			feat5Desc:
				"Volle Nutzerkontrolle und Souveränität über private Speicherdaten.",
			feat6Title: "Portabilität",
			feat6Desc:
				"Modellagnostische Interoperabilität für nahtlose Infrastrukturmigration.",
			quotePre: "Retrieval ist nur die halbe Miete. Produktive KI braucht ",
			quoteHighlight: "Gedächtnis",
			quotePost: ", das bewahren und verifizieren kann, was es weiß.",
			sotaPre: "",
			sotaHighlight: "Bewährtes",
			sotaPost: " Gedächtnis,\ngemessen.",
			sotaBody:
				"14 Punkte vor mem0 bei BEAM-1M und 30 bei zehn Millionen Tokens, Mastras LongMemEval-Ergebnis mit einem Siebtel des Kontexts und 6× weniger Tokens pro richtiger Antwort als Supermemory bei xAFS, dessen eigenem Benchmark. Ohne Antworthinweise, nach dem Protokoll des jeweiligen Wettbewerbers.",
			metric1Sublabel: "Genauigkeit bei LongMemEval-S",
			metric1Line1: "Gleichauf mit Mastra",
			metric1Line2: "Mit {x}× weniger Kontext",
			metric2Sublabel: "BEAM-10M-Bestehensquote",
			metric2Line1: "{d} Punkte vor mem0",
			metric2Line2: "Bei 10 Millionen Tokens",
			metric3Sublabel: "Weniger Eingabe-Tokens",
			metric3Line1: "Als der gesamte Verlauf",
			metric3Line2: "Exakte Claude-Zählung",
			reportLink: "Benchmark-Bericht lesen",
			resultsLink: "Alle Ergebnisse ansehen",
			dataLink: "Jede Antwort, auf GitHub",
			tableHeaderContext: "Kontext-Überladung",
			tableHeaderWrapper: "Gedächtnis-Wrapper",
			tableHeaderNative: "Natives Gedächtnis",
			tableRow1: "Exakte Bewahrung",
			tableRow2: "Modellunabhängigkeit",
			tableRow3: "Überprüfbare Herkunft",
			tableRow4: "Unternehmens-Governance",
		},
		workflows: {
			headlinePre: "Entwickelt für Jeden ",
			headlineHighlight: "KI-Workflow.",
			sublineLine1:
				"Stärken Sie Ihre spezialisierte Infrastruktur mit deterministischem Gedächtnis",
			sublineLine2:
				"optimiert für hochskalierbare, kontextbewusste Produktionsmodelle.",
			card1Id: "01",
			card1Title: "KI-Agenten",
			card1Desc:
				"Persistentes Gedächtnis für autonome, mehrstufige Entscheidungsfindung.",
			card2Id: "02",
			card2Title: "Konversationelle KI",
			card2Desc:
				"Langzeitkontext im Kundensupport, Vertrieb und bei persönlichen Assistenten sichern.",
			card3Id: "03",
			card3Title: "RAG-Systeme",
			card3Desc:
				"Exaktes Wissen mit deterministischer Herkunft statt reiner semantischer Ähnlichkeit abrufen.",
			card4Id: "04",
			card4Title: "Unternehmenswissen",
			card4Desc:
				"Organisationswissen über Teams, Dokumente und Arbeitsabläufe hinweg bewahren.",
			card5Id: "05",
			card5Title: "Hochkritische KI",
			card5Desc:
				"Für juristische, finanzielle, medizinische und regulierte Systeme, bei denen exakter Abruf zählt.",
			card6Id: "06",
			card6Title: "Multi-Agenten-Systeme",
			card6Desc:
				"Eine gemeinsame, persistente Gedächtnisschicht für kollaborierende KI-Agenten bereitstellen.",
		},
		code: {
			headline: "Integrieren Sie Piyapi dort, wo Ihre KI bereits arbeitet.",
			headlinePre: "Integrieren Sie ",
			headlineHighlight: "Piyapi",
			headlinePost: " dort, wo Ihre KI bereits arbeitet.",
			subline:
				"Gedächtnis, das mit jedem Modell, Framework oder Agenten-Stack funktioniert.",
			tag01: "//01",
			sdkTitle: "SDK",
			sdkSubtitle: "Native SDKs, REST-APIs und KI-Framework-Integrationen",
			tag02: "//02",
			agentsTitle: "KI-AGENTEN",
			agentsSubtitle:
				"Ermöglichen Sie KI-Agenten, sich über jede Interaktion und jeden Workflow hinweg präzise zu erinnern.",
			tag03: "//03",
			connectorsTitle: "KONNEKTOREN",
			connectorsSubtitle:
				"Eine einzige Quelle der Wahrheit. Jede Anwendung. Jedes Modell.",
			tag04: "//04",
			mcpTitle: "MCP",
			mcpSubtitle:
				"Ermöglichen Sie Coding-Assistenten, sich über Sitzungen hinweg an Projekte, Gespräche und Entscheidungen zu erinnern",
		},
		security: {
			tag: "DATENSCHUTZ & SICHERHEIT",
			headlineData: "Daten.",
			headlineMemory: "Gedächtnis.",
			headlineControl: "Kontrolle.",
			subline1:
				"PiyAPI hält KI-Gedächtnis privat, explizit und editierbar, damit Sie die Kontrolle darüber behalten, was Ihre KI",
			subline2: "erinnert, ändert und vergisst.",
			card1Title: "Von Grund auf Privat",
			card1Desc:
				"Sensibles Wissen wird verschlüsselt übertragen und bleibt in Ihrem Konto isoliert.",
			card2Title: "Explizites Gedächtnis",
			card2Desc:
				"Jede Erinnerung ist adressierbar und auditierbar, nicht in undurchsichtigen Modellparametern verborgen.",
			card3Title: "Editierbar durch Design",
			card3Desc:
				"Korrigieren, aktualisieren oder löschen Sie einzelne Erinnerungen, ohne das Modell zu verändern.",
			card4Title: "Volle Transparenz",
			card4Desc:
				"Jede Antwort hat einen Beleg, den Sie und Ihre Nutzer öffnen können: genau die Erinnerungen, die sie erhielt, in Reihenfolge.",
			card5Title: "Nutzergesteuertes Gedächtnis",
			card5Desc:
				"Steuern Sie, wer Erinnerungen erstellen, lesen, aktualisieren, exportieren oder löschen darf.",
		},
		research: {
			tag: "FORSCHUNG & BLOGS",
			headline: "Forschung & Einblicke",
			paper1Overlay: "Benchmarks",
			paper1Title:
				"84,1 % bei BEAM-1M, 93,6 % bei LongMemEval: alle Ergebnisse",
			paper1Status: "November 2026",
			paper1Category: "Bericht · PDF",
			paper2Overlay: "Tokens",
			paper2Title: "97 % weniger Tokens als der volle Verlauf, auf Claude",
			paper2Status: "Oktober 2026",
			paper2Category: "Token-Studie",
			paper3Overlay: "BEAM",
			paper3Title: "Gleicher Leser, besseres Gedächtnis: 397 zu 359 auf BEAM",
			paper3Status: "Oktober 2026",
			paper3Category: "Forschung",
			readMore: "Weiterlesen",
		},
		cta: {
			headline: "Bauen Sie Mit Piyapi",
			subline:
				"Haben Sie einen Anwendungsfall im Kopf? Sprechen Sie mit unserem Team und entdecken Sie, wo deterministisches Gedächtnis in Ihren KI-Stack passt.",
			talkButton: "Mit dem Team Sprechen",
			marqueeItems: [
				"Konversationelle KI",
				"Persönliches KI-Gedächtnis",
				"Unternehmenswissen",
				"Multi-Agenten-Systeme",
				"Gesundheits-KI",
			],
		},
		calendly: {
			title: "Demo mit Piyapi Vereinbaren",
			loading: "Kalenderansicht wird geladen...",
			close: "Modal schließen",
		},
		footer: {
			infrastructure: "Infrastruktur für zuverlässige KI.",
			moreAboutUs: "Mehr über uns",
			devTitle: "Entwickler",
			devDocs: "Entwickler-Dokumentation",
			devApi: "API-Referenz",
			devMcp: "MCP-Integration",
			devQuickstart: "Schnellstart",
			prodTitle: "Produkt",
			prodResearch: "Forschung",
			prodBlog: "Blog",
			prodIntegrations: "Integrationen",
			prodReleaseNotes: "Versionshinweise",
			prodGithub: "GitHub",
			compTitle: "Unternehmen",
			compAbout: "Über Uns",
			compContact: "Kontaktieren Sie Uns",
			compCareers: "Karriere",
			compPricing: "Preise",
			usecasesTitle: "Anwendungsfälle",
			encryption: "Verschlüsselt bei der Übertragung",
			isolation: "Jedes Konto getrennt",
			dataControl: "Jederzeit exportieren oder löschen",
			securityTitle: "Sicherheit",
			contactTitle: "Kontaktieren Sie Uns",
			contactEmail: "ceo@negentro.tech",
			copyright: "© 2026 INFORAVIUM TECHNOLOGIES PRIVATE LIMITED",
			rightsReserved: "– Alle Rechte vorbehalten",
			privacyLink: "Datenschutzerklärung",
			termsLink: "Nutzungsbedingungen",
			languagesLabel: "Sprachen",
		},
		pricing: {
			tag: "PREISE",
			heroHeadline: "Infrastruktur, die mit Ihrem Kontext skaliert.",
			heroSubline:
				"Beginnen Sie mit persistenter Intelligenz und skalieren Sie Ihr Gedächtnis, Ihre Abfragen und Infrastruktur, wenn Ihre Anwendung wächst.",
			billingLabel: "ABRECHNUNG",
			billingMonthly: "Monatlich",
			billingYearly: "Jährlich",
			billingSave: "Bis zu 22% sparen",
			includedLabel: "ENTHALTEN",
			contextCapacityLabel: "KONTEXTKAPAZITÄT",
			searchesLabel: "Suchen/Monat",
			storageLabel: "Speicher",
			coverageHeadline: "Was Ihr Plan tatsächlich abdeckt",
			coverageSubline:
				"Jeder Plan basiert auf denselben vier Infrastrukturdimensionen.",
			compareHeadline: "Alle Funktionen vergleichen",
			compareSubline:
				"Sehen Sie genau, wie sich jeder Plan unterscheidet, bevor Sie wählen.",
			capabilityLabel: "FUNKTION",
			recommendedLabel: "EMPFOHLEN",
			calculatorHeadline: "Finden Sie den passenden Plan",
			calculatorSubline:
				"Sagen Sie uns ungefähr, wie viel Ihre Anwendung speichert und fragt, und wir schlagen den kleinsten passenden Plan vor.",
			mauLabel: "MONATLICH AKTIVE NUTZER",
			memoriesPerUserLabel: "GESPEICHERTE ERINNERUNGEN PRO NUTZER",
			searchesPerMonthLabel: "/ASK-SUCHEN PRO MONAT",
			estimatedUsageLabel: "GESCHÄTZTE NUTZUNG",
			memoriesUnit: "gespeicherte Erinnerungen",
			searchesUnit: "Suchen pro Monat",
			suggestedPlanLabel: "EMPFOHLENER PLAN",
			estimatedPriceLabel: "GESCHÄTZTER PREIS",
			calculatorCta: "Mit dem Aufbau beginnen",
			calculatorDisclaimer:
				"Eine Schätzung anhand der Limits jedes Plans für gespeicherte Erinnerungen und monatliche Suchen. Speicher, Dokumente und Anfrageraten sind ebenfalls begrenzt; die Tabelle oben listet sie auf.",
			selfHostHeadline: "Bevorzugen Sie die Eigenverantwortung?",
			selfHostSubline:
				"Im Enterprise-Plan kann PiyAPI auf Ihrer eigenen Infrastruktur laufen, mit dem Speicher und den Modellanbietern Ihrer Wahl. Unsere SDKs, der MCP-Server und die Integrationen sind Open Source unter MIT-Lizenz.",
			selfHostExplore: "Open-Source-SDKs ansehen",
			criticalHeadline: "Für Teams, die kritische KI-Systeme entwickeln.",
			criticalSubline:
				"Sprechen Sie mit dem Negentro-Team über Bereitstellungsanforderungen, Sicherheit, Skalierung, Support und benutzerdefinierte Infrastruktur.",
			criticalCta: "Mit Vertrieb sprechen",
			faqHeadline: "Häufig gestellte Fragen",
			finalCtaHeadline: "Mit persistenter Intelligenz aufbauen.",
			finalCtaSubline:
				"Beginnen Sie mit dem kostenlosen Tarif und skalieren Sie, wenn Ihre Anwendung mehr Kontext benötigt.",
			finalCtaStart: "Mit dem Aufbau beginnen",
			finalCtaDocs: "Dokumentation lesen",
			planFreeName: "Free",
			planStarterName: "Starter",
			planProName: "Pro",
			planTeamName: "Team",
			planEnterpriseName: "Enterprise",
			planFreeDesc: "Um PiyAPI an einem echten Projekt auszuprobieren",
			planFreeBillingText: "Ohne Kreditkarte",
			planFreeCta: "Kostenlos starten",
			planFreeF1: "Hybride Suche und /ask",
			planFreeF2: "Kontextabruf für Agenten",
			planFreeF3: "MCP-Server und SDKs",
			planFreeF4: "50 Dokumente, 5 MB pro Datei",
			planFreeF5: "Community-Support",
			planStarterDesc: "Für Ihre erste Anwendung in Produktion",
			planStarterF1: "Alles aus Free",
			planStarterF2: "Webhooks",
			planStarterF3: "Nutzerprofile und fortlaufende Zusammenfassungen",
			planStarterF4: "500 Dokumente, 10 MB pro Datei",
			planStarterF5: "E-Mail-Support",
			planProDesc: "Für Produktionsanwendungen mit mehr Nutzern",
			planProF1: "Alles aus Starter",
			planProF2: "Batch-Operationen",
			planProF3: "PHI-Erkennung",
			planProF4: "2.000 Dokumente, 25 MB pro Datei",
			planProF5: "Priorisierter Support",
			planTeamDesc: "Für Anwendungen mit hohem Volumen",
			planTeamF1: "Alles aus Pro",
			planTeamF2: "2.000 API-Anfragen pro Minute",
			planTeamF3: "10.000 Dokumente, 50 MB pro Datei",
			planTeamF4: "100.000 Zeichen pro Erinnerung",
			planTeamF5: "Priorisierter Support",
			planPaidCta: "Mit dem Aufbau beginnen",
			planBilledMonthly: "Monatlich oder jährlich abgerechnet",
			planBilledYearly: "{amount} jährlich abgerechnet",
			planEnterpriseDesc: "Für Organisationen, die in großem Maßstab arbeiten",
			planEnterpriseBillingText: "Auf Ihre Bedürfnisse zugeschnitten",
			planEnterpriseCta: "Mit Vertrieb sprechen",
			planEnterpriseF1: "Benutzerdefinierte Limits",
			planEnterpriseF2: "Dedizierte Infrastrukturoptionen",
			planEnterpriseF3: "Läuft auf Ihrer eigenen Infrastruktur",
			planEnterpriseF4: "SLA und Vertragsbedingungen nach Vereinbarung",
			planEnterpriseF5: "Dedizierter Support",
			coverage1Title: "Gedächtnis",
			coverage1Desc:
				"Wie viel persistenter Kontext in Ihrer Anwendung gespeichert werden kann.",
			coverage1Example: "Von 1.000 Erinnerungen in Free bis 500.000 in Team",
			coverage2Title: "Abruf",
			coverage2Desc:
				"Wie viele /ask-Suchen Sie pro Monat ausführen und wie schnell Sie die API aufrufen können.",
			coverage2Example: "Von 1.000 Suchen pro Monat bis unbegrenzt",
			coverage3Title: "Infrastruktur",
			coverage3Desc: "Speicher, Dokumente, Dateigrößen und wo PiyAPI läuft.",
			coverage3Example: "Geteilt zu Dediziert",
			coverage4Title: "Support",
			coverage4Desc:
				"Community-, Prioritäts- oder dedizierter Engineering-Support.",
			coverage4Example: "Community zu Dediziert",
			catUsage: "NUTZUNG",
			catStorage: "SPEICHER",
			catRetrieval: "ABRUF",
			catPlatform: "PLATTFORM",
			catInfrastructure: "INFRASTRUKTUR",
			catSupport: "SUPPORT",
			rowMemories: "Gespeicherte Erinnerungen",
			rowSearches: "Suchen pro Monat (/ask)",
			rowRequestsPerMinute: "API-Anfragen pro Minute",
			rowRequestsPerDay: "API-Anfragen pro Tag",
			rowDocuments: "Dokumente",
			rowFileSize: "Größte Datei",
			rowMemorySize: "Zeichen pro Erinnerung",
			rowHybridRetrieval: "Hybrider Abruf",
			rowAsk: "Antworten aus dem Gedächtnis (/ask)",
			rowContext: "Kontext für Agenten",
			rowMcpSdks: "MCP-Server und SDKs",
			rowApiKeys: "API-Schlüssel",
			rowMemoryExport: "Gedächtnisexport",
			rowAuditLogs: "Audit-Protokolle",
			rowWebhooks: "Webhooks",
			rowProfiles: "Nutzerprofile und Zusammenfassungen",
			rowBatch: "Batch-Operationen",
			rowPhi: "PHI-Erkennung",
			rowManagedInfra: "Verwaltete Infrastruktur",
			rowSelfHosted: "Selbst gehostete Bereitstellung",
			rowDedicatedResources: "Dedizierte Ressourcen",
			rowCommunitySupport: "Community-Support",
			rowEmailSupport: "E-Mail-Support",
			rowPrioritySupport: "Prioritäts-Support",
			rowDedicatedSupport: "Dedizierter Support",
			rowSla: "SLA",
			criticalCard1Title: "Sicherheit",
			criticalCard1Desc:
				"API-Schlüssel mit begrenzten Rechten, jedes Konto in der Datenbank isoliert und PHI-Erkennung für regulierte Umgebungen.",
			criticalCard2Title: "Skalierung",
			criticalCard2Desc:
				"Benutzerdefinierte Kapazität und dedizierte Infrastruktur für anspruchsvolle Workloads.",
			criticalCard3Title: "Support",
			criticalCard3Desc:
				"Prioritäts-Engineering- und Bereitstellungs-Support von unserem Team.",
			selfHostYourApp: "Ihre Anwendung",
			selfHostYourInfra: "Ihre Infrastruktur",
			faq1Q: "Gibt es einen kostenlosen Plan?",
			faq1A:
				"Ja. Der Free-Plan braucht keine Kreditkarte und enthält 1.000 Erinnerungen, 1.000 Suchen pro Monat und 50 Dokumente.",
			faq2Q: "Wie wird die Nutzung gemessen?",
			faq2A:
				"Jeder Plan begrenzt gespeicherte Erinnerungen, monatliche Suchen, Speicher, Dokumente sowie API-Anfragen pro Minute und pro Tag. GET /api/v1/usage zeigt Ihren aktuellen Stand.",
			faq3Q: "Was zählt als Suche?",
			faq3A:
				"Jeder Aufruf von /ask zählt als eine Suche. Erinnerungen speichern, ändern und löschen sind keine Suchen; alle Anfragen zählen für die Minuten- und Tageslimits des Plans.",
			faq4Q: "Kann ich den Plan später wechseln?",
			faq4A:
				"Ja! Sie können Ihren Plan jederzeit upgraden oder downgraden, um Ihren Anforderungen gerecht zu werden.",
			faq5Q: "Werden ungenutzte Limits übertragen?",
			faq5A:
				"Nein. Nicht genutzte Suchen verfallen; das Kontingent beginnt zu jedem Monatsanfang neu.",
			faq6Q: "Kann ich PiyAPI auf meiner eigenen Infrastruktur betreiben?",
			faq6A:
				"Ja, im Enterprise-Plan kann PiyAPI auf Ihrer eigenen Infrastruktur laufen. Sprechen Sie mit uns über Ihre Anforderungen.",
			faq7Q: "Was ist im Self-Hosting enthalten?",
			faq7A:
				"Self-Hosting umfasst vollständige Bereitstellungskontrolle, benutzerdefinierte Infrastruktur und die Möglichkeit, eigene Modellanbieter zu verwenden.",
			faq8Q: "Bieten Sie Enterprise-Vereinbarungen an?",
			faq8A:
				"Ja. Enterprise-Verträge umfassen individuelle Limits, dedizierte oder eigene Infrastruktur, Vertrags- und SLA-Bedingungen sowie dedizierten Support.",
			faq9Q: "Gibt es nutzungsbasierte Preise?",
			faq9A:
				"Nein. Free, Starter, Pro und Team haben feste Monats- oder Jahrespreise mit festen Limits und ohne Zusatzkosten bei Überschreitung. Anfragen über einem Limit werden abgelehnt; das Suchkontingent beginnt jeden Monat neu.",
			faq10Q: "Kann ich meine Daten exportieren?",
			faq10A:
				"Absolut. Sie behalten die volle Datenhoheit und können Ihre Daten jederzeit über unsere API exportieren.",
			faq11Q: "Bieten Sie Support für Produktionsbereitstellungen an?",
			faq11A:
				"Ja. Pro und Team enthalten priorisierten Support, Enterprise zusätzlich dedizierten Support.",
		},
		waitPage: {
			loading: "Gedächtnis wird geladen...",
			sublinePre: "Unser Team legt letzte Hand an",
			sublineHighlight: "Negentro.",
		},
		industryTemplate: {
			startBuilding: "Jetzt entwickeln",
			readDocs: "Dokumentation lesen",
			talkToUs: "Kontakt aufnehmen",
			faqTitle: "Häufig gestellte Fragen.",
			exploreOther: "Weitere Branchen entdecken.",
			allIndustries: "Alle Branchen",
			blocksTitle: "Vier Bausteine, eine Speicherebene.",
			infraTitle: "Die zugrundeliegende Infrastruktur.",
			needsMemorySuffix: "braucht ein Gedächtnis.",
			sessionsHeading: "Jede Sitzung liefert wertvollen Kontext.",
			sessionsSub:
				"PiyAPI behält sitzungsübergreifend das Wesentliche, sodass KI-Copiloten jeden Nutzer fundiert verstehen.",
		},
	},

	ru: {
		nav: {
			overview: "Обзор",
			research: "Исследования",
			pricing: "Тарифы",
			initiatives: "Инициативы",
			resources: "Ресурсы",
			company: "Компания",
			tryPiyApi: "Попробовать PiyAPI",
		},
		hero: {
			headlinePre: "Следующая Эволюция\nИнтеллекта — Это ",
			headlineMemory: "Память.",
			subline:
				"Слой памяти для ИИ-агентов. PiyAPI помнит каждого пользователя между сессиями и отправляет модели только то, что нужно для ответа.",
			emailPlaceholder: "Введите ваш email",
			joinWaitlist: "Присоединиться",
			joining: "Отправка...",
			successMsg: "Вы в списке ожидания! Мы скоро свяжемся с вами.",
			duplicateMsg: "Вы уже находитесь в списке ожидания!",
			proof:
				"99,4 % recall@10 в LongMemEval · 84,1 % в BEAM-1M · на 97 % меньше токенов, чем вся история",
			ctaStart: "Начать бесплатно",
			ctaDocs: "Документация",
			copyPrompt: "Скопировать промпт для агента",
			copiedPrompt: "Скопировано. Вставьте его в своего агента для кода.",
			invalidEmailMsg:
				"Пожалуйста, введите корректный адрес электронной почты.",
		},
		partner: {
			supportedBy: "ПРИ ПОДДЕРЖКЕ МЕЖДУНАРОДНЫХ СТАРТАП-ПРОГРАММ",
		},
		problem: {
			tag: "ПРОБЛЕМА",
			headlinePre: "ИИ Способен Рассуждать.\nЕму Все Еще Нужна ",
			headlineMemory: "Память.",
			subline:
				"ИИ может рассуждать в моменте. Но без памяти ему трудно сохранять знания, опыт и контекст на будущее.",
			tab1Label: "Перегрузка Контекста",
			tab1CardTitle: "Перегрузка Контекста",
			tab1CardDesc:
				"Увеличение контекста не означает улучшение памяти. На Claude вопрос без кэша стоит в 28–123 раза дороже, если модель читает всю историю пользователя вместо контекста PiyAPI.",
			tab2Label: "Оболочки Памяти ИИ",
			tab2CardTitle: "Оболочки Памяти ИИ",
			tab2CardDesc:
				"Суммаризация диалогов уменьшает размер контекста, но может терять точные факты, временные метки и источник.",
			tab3Label: "Нативная Память Моделей",
			tab3CardTitle: "Нативная Память Моделей",
			tab3CardDesc:
				"Модели могут помнить. Но они все еще не могут гарантировать, что они помнят, почему они это помнят и когда данные изменились.",
		},
		differentApproach: {
			tag: "РЕШЕНИЕ",
			titlePre: "Другой Подход к Памяти ",
			titleHighlight: "ИИ.",
			sublinePre: "Создано для продуктового ИИ: ",
			sublineHighlight: "Piyapi",
			sublinePost:
				" сохраняет точные знания с предсказуемым извлечением и проверяемым происхождением.",
			feat1Title: "Детерминизм",
			feat1Desc:
				"Предсказуемое и воспроизводимое извлечение памяти для надежных систем ИИ.",
			feat2Title: "Точность",
			feat2Desc:
				"Сохранение полного контекста и нюансов данных без потерь и сжатия.",
			feat3Title: "Происхождение",
			feat3Desc:
				"Полная прослеживаемость для каждого фрагмента извлеченных знаний.",
			feat4Title: "Персистентность",
			feat4Desc:
				"Долгосрочная историческая непрерывность между сессиями и моделями.",
			feat5Title: "Собственность",
			feat5Desc:
				"Полный контроль пользователя и суверенитет над приватными данными памяти.",
			feat6Title: "Портативность",
			feat6Desc:
				"Модельно-независимая совместимость для бесшовной миграции инфраструктуры.",
			quotePre: "Извлечение — это лишь половина задачи. Продуктовому ИИ нужна ",
			quoteHighlight: "память",
			quotePost: ", способная сохранять и верифицировать свои знания.",
			sotaPre: "",
			sotaHighlight: "Проверенная",
			sotaPost: " память,\nв цифрах.",
			sotaBody:
				"На 14 пунктов впереди mem0 в BEAM-1M и на 30 при десяти миллионах токенов, результат Mastra в LongMemEval при седьмой части контекста и в 6 раз меньше токенов на верный ответ, чем у Supermemory в xAFS, его собственном бенчмарке. Без подсказок к ответам, по протоколу каждого конкурента.",
			metric1Sublabel: "Точность в LongMemEval-S",
			metric1Line1: "Результат как у Mastra",
			metric1Line2: "Контекст в {x} раз меньше",
			metric2Sublabel: "Доля пройденных в BEAM-10M",
			metric2Line1: "Впереди mem0 на {d} п.",
			metric2Line2: "При 10 млн токенов",
			metric3Sublabel: "Меньше входных токенов",
			metric3Line1: "Чем вся история",
			metric3Line2: "Точный подсчёт Claude",
			reportLink: "Читать отчёт о бенчмарках",
			resultsLink: "Все результаты",
			dataLink: "Все ответы — на GitHub",
			tableHeaderContext: "Перегрузка Контекста",
			tableHeaderWrapper: "Оболочка Памяти",
			tableHeaderNative: "Нативная Память",
			tableRow1: "Точное Сохранение",
			tableRow2: "Независимость от Модели",
			tableRow3: "Проверяемое Происхождение",
			tableRow4: "Корпоративное Управление",
		},
		workflows: {
			headlinePre: "Создано для Любого ",
			headlineHighlight: "ИИ-Воркфлоу.",
			sublineLine1:
				"Усильте вашу специализированную инфраструктуру детерминированной памятью,",
			sublineLine2:
				"оптимизированной для высоконагруженных продуктовых моделей с глубоким контекстом.",
			card1Id: "01",
			card1Title: "ИИ-Агенты",
			card1Desc:
				"Персистентная память для автономного принятия многоэтапных решений.",
			card2Id: "02",
			card2Title: "Диалоговый ИИ",
			card2Desc:
				"Сохранение долгосрочного контекста в поддержке клиентов, продажах и персональных ассистентах.",
			card3Id: "03",
			card3Title: "RAG-Системы",
			card3Desc:
				"Извлечение точных знаний с детерминированным происхождением вместо простого семантического сходства.",
			card4Id: "04",
			card4Title: "Корпоративные Знания",
			card4Desc:
				"Сохранение знаний организации между командами, документами и рабочими процессами.",
			card5Id: "05",
			card5Title: "ИИ Высокой Ответственности",
			card5Desc:
				"Для юридических, финансовых, медицинских и регулируемых систем, где важна абсолютная точность.",
			card6Id: "06",
			card6Title: "Мультиагентные Системы",
			card6Desc:
				"Единый персистентный слой памяти для совместной работы нескольких ИИ-агентов.",
		},
		code: {
			headline: "Интегрируйте Piyapi туда, где уже работает ваш ИИ.",
			headlinePre: "Интегрируйте ",
			headlineHighlight: "Piyapi",
			headlinePost: " туда, где уже работает ваш ИИ.",
			subline:
				"Память, работающая с любой моделью, фреймворком или стеком агентов.",
			tag01: "//01",
			sdkTitle: "SDK",
			sdkSubtitle: "Нативные SDK, REST API и интеграции с ИИ-фреймворками",
			tag02: "//02",
			agentsTitle: "ИИ-АГЕНТЫ",
			agentsSubtitle:
				"Позвольте ИИ-агентам точно помнить данные в каждом взаимодействии и процессе.",
			tag03: "//03",
			connectorsTitle: "КОННЕКТОРЫ",
			connectorsSubtitle:
				"Единый источник истины. Каждое приложение. Каждая модель.",
			tag04: "//04",
			mcpTitle: "MCP",
			mcpSubtitle:
				"Позвольте ассистентам разработки помнить проекты, диалоги и решения между сессиями",
		},
		security: {
			tag: "КОНФИДЕНЦИАЛЬНОСТЬ И БЕЗОПАСНОСТЬ",
			headlineData: "Данные.",
			headlineMemory: "Память.",
			headlineControl: "Контроль.",
			subline1:
				"PiyAPI сохраняет память ИИ приватной, явной и редактируемой, чтобы вы полностью контролировали то, что ваш ИИ",
			subline2: "помнит, изменяет и забывает.",
			card1Title: "Приватность по умолчанию",
			card1Desc:
				"Конфиденциальные знания передаются в зашифрованном виде и остаются изолированными в вашем аккаунте.",
			card2Title: "Явная Память",
			card2Desc:
				"Каждое воспоминание доступно и прозрачно, а не скрыто внутри непрозрачных параметров модели.",
			card3Title: "Редактируемость по Дизайну",
			card3Desc:
				"Исправляйте, обновляйте или удаляйте отдельные записи памяти без переобучения базовой модели.",
			card4Title: "Полная Прозрачность",
			card4Desc:
				"У каждого ответа есть квитанция, которую можете открыть вы и ваши пользователи: точные воспоминания, которые он получил, по порядку.",
			card5Title: "Память под контролем пользователя",
			card5Desc:
				"Управляйте правами на создание, чтение, обновление, экспорт и удаление памяти.",
		},
		research: {
			tag: "ИССЛЕДОВАНИЯ И СТАТЬИ",
			headline: "Исследования & Инсайты",
			paper1Overlay: "Бенчмарки",
			paper1Title: "84,1 % в BEAM-1M, 93,6 % в LongMemEval: все результаты",
			paper1Status: "Ноябрь 2026",
			paper1Category: "Отчёт · PDF",
			paper2Overlay: "Токены",
			paper2Title: "На 97 % меньше токенов, чем вся история, на Claude",
			paper2Status: "Октябрь 2026",
			paper2Category: "Исследование токенов",
			paper3Overlay: "BEAM",
			paper3Title: "Та же модель, лучшая память: 397 против 359 на BEAM",
			paper3Status: "Октябрь 2026",
			paper3Category: "Исследование",
			readMore: "Читать далее",
		},
		cta: {
			headline: "Создавайте С Piyapi",
			subline:
				"Есть проект? Поговорите с нашей командой и узнайте, как детерминированная память усилит ваш стек ИИ.",
			talkButton: "Связаться с Командой",
			marqueeItems: [
				"Диалоговый ИИ",
				"Персональная Память ИИ",
				"Корпоративные Знания",
				"Мультиагентные Системы",
				"ИИ в Медицине",
			],
		},
		calendly: {
			title: "Запланировать Демо с Piyapi",
			loading: "Загрузка расписания...",
			close: "Закрыть окно",
		},
		footer: {
			infrastructure: "Инфраструктура для надежного ИИ.",
			moreAboutUs: "Подробнее о нас",
			devTitle: "Разработчикам",
			devDocs: "Документация разработчика",
			devApi: "Справочник API",
			devMcp: "Интеграция MCP",
			devQuickstart: "Быстрый старт",
			prodTitle: "Продукт",
			prodResearch: "Исследования",
			prodBlog: "Блог",
			prodIntegrations: "Интеграции",
			prodReleaseNotes: "Примечания к выпуску",
			prodGithub: "GitHub",
			compTitle: "Компания",
			compAbout: "О нас",
			compContact: "Связаться с нами",
			compCareers: "Карьера",
			compPricing: "Тарифы",
			usecasesTitle: "Сценарии",
			encryption: "Шифрование при передаче",
			isolation: "Данные каждого аккаунта изолированы",
			dataControl: "Экспорт и удаление в любой момент",
			securityTitle: "Безопасность",
			contactTitle: "Связаться с нами",
			contactEmail: "ceo@negentro.tech",
			copyright: "© 2026 INFORAVIUM TECHNOLOGIES PRIVATE LIMITED",
			rightsReserved: "– Все права защищены",
			privacyLink: "Политика конфиденциальности",
			termsLink: "Условия использования",
			languagesLabel: "Языки",
		},
		pricing: {
			tag: "ТАРИФЫ",
			heroHeadline: "Инфраструктура, масштабируемая вместе с вашим контекстом.",
			heroSubline:
				"Начните строить с персистентным интеллектом, затем масштабируйте память, извлечение и инфраструктуру по мере роста приложения.",
			billingLabel: "ОПЛАТА",
			billingMonthly: "Ежемесячно",
			billingYearly: "Ежегодно",
			billingSave: "Скидка до 22%",
			includedLabel: "ВКЛЮЧЕНО",
			contextCapacityLabel: "ЁМКОСТЬ КОНТЕКСТА",
			searchesLabel: "Запросов/мес",
			storageLabel: "Хранилище",
			coverageHeadline: "Что реально включает ваш план",
			coverageSubline:
				"Каждый план построен на одних и тех же четырёх инфраструктурных измерениях.",
			compareHeadline: "Сравните все возможности",
			compareSubline: "Посмотрите точно, чем отличаются планы, перед выбором.",
			capabilityLabel: "ВОЗМОЖНОСТЬ",
			recommendedLabel: "РЕКОМЕНДУЕТСЯ",
			calculatorHeadline: "Подберите подходящий тариф",
			calculatorSubline:
				"Примерно укажите, сколько ваше приложение хранит и спрашивает, и мы предложим самый маленький тариф, которого хватит.",
			mauLabel: "ЕЖЕМЕСЯЧНО АКТИВНЫХ ПОЛЬЗОВАТЕЛЕЙ",
			memoriesPerUserLabel: "ВОСПОМИНАНИЙ НА ПОЛЬЗОВАТЕЛЯ",
			searchesPerMonthLabel: "ЗАПРОСОВ /ASK В МЕСЯЦ",
			estimatedUsageLabel: "ОЦЕНКА ИСПОЛЬЗОВАНИЯ",
			memoriesUnit: "воспоминаний хранится",
			searchesUnit: "запросов в месяц",
			suggestedPlanLabel: "РЕКОМЕНДУЕМЫЙ ПЛАН",
			estimatedPriceLabel: "ОРИЕНТИРОВОЧНАЯ ЦЕНА",
			calculatorCta: "Начать разработку",
			calculatorDisclaimer:
				"Оценка по лимитам каждого тарифа на хранимые воспоминания и запросы в месяц. Хранилище, документы и частота запросов тоже ограничены; они перечислены в таблице выше.",
			selfHostHeadline: "Предпочитаете запускать самостоятельно?",
			selfHostSubline:
				"В тарифе Enterprise PiyAPI может работать в вашей собственной инфраструктуре, с выбранными вами хранилищем и поставщиками моделей. Наши SDK, MCP-сервер и интеграции открыты под лицензией MIT.",
			selfHostExplore: "Открытые SDK на GitHub",
			criticalHeadline: "Для команд, создающих критические системы ИИ.",
			criticalSubline:
				"Поговорите с командой Negentro о требованиях к развёртыванию, безопасности, масштабировании, поддержке и настраиваемой инфраструктуре.",
			criticalCta: "Связаться с отделом продаж",
			faqHeadline: "Часто задаваемые вопросы",
			finalCtaHeadline: "Начните разработку с персистентным интеллектом.",
			finalCtaSubline:
				"Начните с бесплатного уровня и масштабируйтесь, когда приложению понадобится больше контекста.",
			finalCtaStart: "Начать разработку",
			finalCtaDocs: "Читать документацию",
			planFreeName: "Free",
			planStarterName: "Starter",
			planProName: "Pro",
			planTeamName: "Team",
			planEnterpriseName: "Enterprise",
			planFreeDesc: "Чтобы попробовать PiyAPI на реальном проекте",
			planFreeBillingText: "Без банковской карты",
			planFreeCta: "Начать бесплатно",
			planFreeF1: "Гибридный поиск и /ask",
			planFreeF2: "Извлечение контекста для агентов",
			planFreeF3: "MCP-сервер и SDK",
			planFreeF4: "50 документов, 5 МБ на файл",
			planFreeF5: "Поддержка сообщества",
			planStarterDesc: "Для вашего первого приложения в продакшене",
			planStarterF1: "Всё из Free",
			planStarterF2: "Вебхуки",
			planStarterF3: "Профили пользователей и скользящие сводки",
			planStarterF4: "500 документов, 10 МБ на файл",
			planStarterF5: "Поддержка по почте",
			planProDesc: "Для приложений в продакшене с большим числом пользователей",
			planProF1: "Всё из Starter",
			planProF2: "Пакетные операции",
			planProF3: "Обнаружение PHI",
			planProF4: "2 000 документов, 25 МБ на файл",
			planProF5: "Приоритетная поддержка",
			planTeamDesc: "Для приложений с большой нагрузкой",
			planTeamF1: "Всё из Pro",
			planTeamF2: "2 000 запросов к API в минуту",
			planTeamF3: "10 000 документов, 50 МБ на файл",
			planTeamF4: "100 000 символов на воспоминание",
			planTeamF5: "Приоритетная поддержка",
			planPaidCta: "Начать разработку",
			planBilledMonthly: "Оплата помесячно или за год",
			planBilledYearly: "{amount} при оплате за год",
			planEnterpriseDesc: "Для организаций с крупными нагрузками",
			planEnterpriseBillingText: "Под ваши задачи",
			planEnterpriseCta: "Связаться с отделом продаж",
			planEnterpriseF1: "Индивидуальные лимиты",
			planEnterpriseF2: "Выделенная инфраструктура",
			planEnterpriseF3: "Работа на вашей собственной инфраструктуре",
			planEnterpriseF4: "SLA и условия договора по договорённости",
			planEnterpriseF5: "Выделенная поддержка",
			coverage1Title: "Память",
			coverage1Desc:
				"Сколько постоянного контекста ваше приложение может хранить.",
			coverage1Example: "От 1 000 воспоминаний на Free до 500 000 на Team",
			coverage2Title: "Поиск",
			coverage2Desc:
				"Сколько запросов /ask можно выполнить за месяц и как часто можно обращаться к API.",
			coverage2Example: "От 1 000 запросов в месяц до неограниченного числа",
			coverage3Title: "Инфраструктура",
			coverage3Desc:
				"Хранилище, документы, размер файлов и где работает PiyAPI.",
			coverage3Example: "От общей до выделенной",
			coverage4Title: "Поддержка",
			coverage4Desc:
				"Поддержка сообщества, приоритетная или выделенная инженерная поддержка.",
			coverage4Example: "От сообщества до выделенной",
			catUsage: "ИСПОЛЬЗОВАНИЕ",
			catStorage: "ХРАНИЛИЩЕ",
			catRetrieval: "ИЗВЛЕЧЕНИЕ",
			catPlatform: "ПЛАТФОРМА",
			catInfrastructure: "ИНФРАСТРУКТУРА",
			catSupport: "ПОДДЕРЖКА",
			rowMemories: "Хранимые воспоминания",
			rowSearches: "Запросов в месяц (/ask)",
			rowRequestsPerMinute: "Запросов к API в минуту",
			rowRequestsPerDay: "Запросов к API в день",
			rowDocuments: "Документы",
			rowFileSize: "Самый большой файл",
			rowMemorySize: "Символов на воспоминание",
			rowHybridRetrieval: "Гибридный поиск",
			rowAsk: "Ответы из памяти (/ask)",
			rowContext: "Контекст для агентов",
			rowMcpSdks: "MCP-сервер и SDK",
			rowApiKeys: "Ключи API",
			rowMemoryExport: "Экспорт памяти",
			rowAuditLogs: "Журналы аудита",
			rowWebhooks: "Вебхуки",
			rowProfiles: "Профили пользователей и сводки",
			rowBatch: "Пакетные операции",
			rowPhi: "Обнаружение PHI",
			rowManagedInfra: "Управляемая инфраструктура",
			rowSelfHosted: "Развёртывание в своей инфраструктуре",
			rowDedicatedResources: "Выделенные ресурсы",
			rowCommunitySupport: "Поддержка сообщества",
			rowEmailSupport: "Поддержка по email",
			rowPrioritySupport: "Приоритетная поддержка",
			rowDedicatedSupport: "Выделенная поддержка",
			rowSla: "SLA",
			criticalCard1Title: "Безопасность",
			criticalCard1Desc:
				"API-ключи с ограниченными правами, изоляция каждого аккаунта в базе данных и обнаружение PHI для регулируемых сред.",
			criticalCard2Title: "Масштаб",
			criticalCard2Desc:
				"Индивидуальная ёмкость и выделенная инфраструктура для требовательных нагрузок.",
			criticalCard3Title: "Поддержка",
			criticalCard3Desc:
				"Приоритетная инженерная поддержка и помощь с развёртыванием от нашей команды.",
			selfHostYourApp: "Ваше приложение",
			selfHostYourInfra: "Ваша инфраструктура",
			faq1Q: "Есть ли бесплатный тариф?",
			faq1A:
				"Да. Тариф Free не требует карты и включает 1 000 воспоминаний, 1 000 запросов в месяц и 50 документов.",
			faq2Q: "Как измеряется использование?",
			faq2A:
				"Каждый тариф ограничивает хранимые воспоминания, запросы в месяц, хранилище, документы и запросы к API в минуту и в день. GET /api/v1/usage показывает текущее использование.",
			faq3Q: "Что считается запросом?",
			faq3A:
				"Каждый вызов /ask считается одним запросом. Сохранение, изменение и удаление воспоминаний запросами не считаются; все обращения к API учитываются в лимитах тарифа в минуту и в день.",
			faq4Q: "Можно ли сменить тариф позже?",
			faq4A: "Да. Тариф можно повысить или понизить в любой момент.",
			faq5Q: "Переносятся ли неиспользованные лимиты?",
			faq5A:
				"Нет. Неиспользованные запросы не переносятся; лимит обновляется в начале каждого месяца.",
			faq6Q: "Можно ли запустить PiyAPI в своей инфраструктуре?",
			faq6A:
				"Да, в тарифе Enterprise PiyAPI может работать в вашей инфраструктуре. Расскажите нам о ваших требованиях.",
			faq7Q: "Что входит в развёртывание в своей инфраструктуре?",
			faq7A:
				"Полный контроль над развёртыванием, своя инфраструктура и возможность подключить своих поставщиков моделей.",
			faq8Q: "Заключаете ли вы корпоративные договоры?",
			faq8A:
				"Да. Договоры Enterprise включают индивидуальные лимиты, выделенную или вашу собственную инфраструктуру, условия договора и SLA, а также выделенную поддержку.",
			faq9Q: "Есть ли оплата по факту использования?",
			faq9A:
				"Нет. Free, Starter, Pro и Team стоят фиксированную сумму в месяц или в год, с фиксированными лимитами и без доплат за превышение. Запросы сверх лимита отклоняются; лимит запросов обновляется каждый месяц.",
			faq10Q: "Можно ли экспортировать данные?",
			faq10A:
				"Конечно. Данные принадлежат вам, и вы можете в любой момент экспортировать их через API.",
			faq11Q: "Помогаете ли вы с развёртыванием в продакшене?",
			faq11A:
				"Да. Pro и Team включают приоритетную поддержку, а Enterprise добавляет выделенную поддержку.",
		},
		waitPage: {
			loading: "Память загружается...",
			sublinePre: "Наша команда наносит последние штрихи на",
			sublineHighlight: "Negentro.",
		},
		industryTemplate: {
			startBuilding: "Начать разработку",
			readDocs: "Документация",
			talkToUs: "Связаться с нами",
			faqTitle: "Часто задаваемые вопросы.",
			exploreOther: "Другие отрасли.",
			allIndustries: "Все отрасли",
			blocksTitle: "Четыре базовых блока, единый уровень памяти.",
			infraTitle: "Базовая инфраструктура.",
			needsMemorySuffix: "нуждается в памяти.",
			sessionsHeading: "Каждая сессия формирует полезный контекст.",
			sessionsSub:
				"PiyAPI сохраняет ключевые детали между сессиями, позволяя ИИ-ассистенту глубже понимать каждого пользователя.",
		},
	},
}

interface LanguageContextType {
	language: Language
	setLanguage: (lang: Language) => void
	t: TranslationDictionary
}

const LanguageContext = createContext<LanguageContextType | undefined>(
	undefined,
)

const STORAGE_KEY = "negentro_lang"

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
	children,
}) => {
	const [language, setLanguageState] = useState<Language>(() => {
		if (typeof window !== "undefined") {
			const saved = localStorage.getItem(STORAGE_KEY) as Language
			if (saved && translations[saved]) {
				return saved
			}
		}
		return "en"
	})

	const setLanguage = (lang: Language) => {
		if (translations[lang]) {
			setLanguageState(lang)
			if (typeof window !== "undefined") {
				localStorage.setItem(STORAGE_KEY, lang)
				document.documentElement.lang = lang
			}
		}
	}

	useEffect(() => {
		if (typeof window !== "undefined") {
			document.documentElement.lang = language
		}
	}, [language])

	const t = translations[language] || translations.en

	return (
		<LanguageContext.Provider value={{ language, setLanguage, t }}>
			{children}
		</LanguageContext.Provider>
	)
}

export function useLanguage(): LanguageContextType {
	const context = useContext(LanguageContext)
	if (!context) {
		throw new Error("useLanguage must be used within a LanguageProvider")
	}
	return context
}
