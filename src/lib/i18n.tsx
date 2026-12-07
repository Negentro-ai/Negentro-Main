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
		retrievalsLabel: string
		projectsLabel: string
		coverageHeadline: string
		coverageSubline: string
		stepsPrototype: string
		stepsProduction: string
		stepsScale: string
		stepsEnterprise: string
		compareHeadline: string
		compareSubline: string
		capabilityLabel: string
		recommendedLabel: string
		calculatorHeadline: string
		calculatorSubline: string
		mauLabel: string
		memoriesPerUserLabel: string
		retrievalRequestsLabel: string
		projectsCountLabel: string
		estimatedUsageLabel: string
		memoryOpsUnit: string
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
		planExploreName: string
		planBuildBadge: string
		planBuildName: string
		planScaleName: string
		planEnterpriseName: string
		planExploreDesc: string
		planExploreBillingText: string
		planExploreCta: string
		planExploreF1: string
		planExploreF2: string
		planExploreF3: string
		planExploreF4: string
		planExploreF5: string
		planBuildDesc: string
		planBuildBillingText: string
		planBuildCta: string
		planBuildF1: string
		planBuildF2: string
		planBuildF3: string
		planBuildF4: string
		planBuildF5: string
		planBuildF6: string
		planBuildF7: string
		planScaleDesc: string
		planScaleBillingText: string
		planScaleCta: string
		planScaleF1: string
		planScaleF2: string
		planScaleF3: string
		planScaleF4: string
		planScaleF5: string
		planScaleF6: string
		planScaleF7: string
		planScaleF8: string
		planEnterpriseDesc: string
		planEnterpriseBillingText: string
		planEnterpriseCta: string
		planEnterpriseF1: string
		planEnterpriseF2: string
		planEnterpriseF3: string
		planEnterpriseF4: string
		planEnterpriseF5: string
		planEnterpriseF6: string
		planEnterpriseF7: string
		planEnterpriseF8: string
		planEnterpriseF9: string
		planEnterpriseContextCapacity: string
		planEnterpriseProjects: string
		promise1Title: string
		promise1Desc: string
		promise2Title: string
		promise2Desc: string
		promise3Title: string
		promise3Desc: string
		promise4Title: string
		promise4Desc: string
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
		catMemory: string
		catRetrieval: string
		catPlatform: string
		catInfrastructure: string
		catSecurity: string
		catSupport: string
		rowMemoryStorage: string
		rowMemoryRetrieval: string
		rowMemoryRetention: string
		rowMemoryExport: string
		rowMetadataFiltering: string
		rowMemoryHistory: string
		rowSemanticSearch: string
		rowHybridRetrieval: string
		rowReranking: string
		rowSearchFilters: string
		rowCustomRetrievalConfig: string
		rowApiAccess: string
		rowProjects: string
		rowEnvironments: string
		rowUsageAnalytics: string
		rowWebhooks: string
		rowManagedInfra: string
		rowSelfHosted: string
		rowCustomStorage: string
		rowDedicatedResources: string
		rowDeploymentControls: string
		rowApiKeys: string
		rowRbac: string
		rowSsoSaml: string
		rowAuditLogs: string
		rowSecurityControls: string
		rowCommunitySupport: string
		rowEmailSupport: string
		rowPrioritySupport: string
		rowDedicatedSupport: string
		rowSla: string
		reason1Title: string
		reason1Desc: string
		reason2Title: string
		reason2Desc: string
		reason3Title: string
		reason3Desc: string
		reason4Title: string
		reason4Desc: string
		reason5Title: string
		reason5Desc: string
		reason6Title: string
		reason6Desc: string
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
			billingSave: "Save 20%",
			includedLabel: "INCLUDED",
			contextCapacityLabel: "CONTEXT CAPACITY",
			retrievalsLabel: "Retrievals/mo",
			projectsLabel: "Projects",
			coverageHeadline: "What your plan actually covers",
			coverageSubline:
				"Every plan is built from the same four infrastructure dimensions.",
			stepsPrototype: "Prototype",
			stepsProduction: "Production",
			stepsScale: "Scale",
			stepsEnterprise: "Enterprise",
			compareHeadline: "Compare every capability",
			compareSubline: "See exactly how each plan differs before you choose.",
			capabilityLabel: "CAPABILITY",
			recommendedLabel: "RECOMMENDED",
			calculatorHeadline: "Estimate your monthly usage",
			calculatorSubline:
				"Tell us roughly how much context your application handles and we'll show an estimated plan range.",
			mauLabel: "MONTHLY ACTIVE USERS",
			memoriesPerUserLabel: "MEMORIES CREATED PER USER",
			retrievalRequestsLabel: "MONTHLY RETRIEVAL REQUESTS",
			projectsCountLabel: "PROJECTS",
			estimatedUsageLabel: "ESTIMATED MONTHLY USAGE",
			memoryOpsUnit: "memory operations",
			suggestedPlanLabel: "SUGGESTED PLAN",
			estimatedPriceLabel: "ESTIMATED PRICE",
			calculatorCta: "Start building",
			calculatorDisclaimer:
				"Actual usage and pricing may vary depending on configuration and infrastructure requirements.",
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
			planExploreName: "Explore",
			planBuildBadge: "MOST POPULAR",
			planBuildName: "Build",
			planScaleName: "Scale",
			planEnterpriseName: "Enterprise",
			planExploreDesc: "For experimenting with persistent context",
			planExploreBillingText: "For developers getting started",
			planExploreCta: "Start building",
			planExploreF1: "Limited memory storage",
			planExploreF2: "Core retrieval",
			planExploreF3: "Developer API",
			planExploreF4: "Community support",
			planExploreF5: "Basic usage analytics",
			planBuildDesc: "For production applications",
			planBuildBillingText: "Billed monthly or yearly",
			planBuildCta: "Start building",
			planBuildF1: "Increased memory capacity",
			planBuildF2: "Higher API usage",
			planBuildF3: "Advanced retrieval",
			planBuildF4: "Metadata filtering",
			planBuildF5: "Project-level context",
			planBuildF6: "Usage analytics",
			planBuildF7: "Developer support",
			planScaleDesc: "For high-volume AI applications",
			planScaleBillingText: "Billed monthly or yearly",
			planScaleCta: "Start scaling",
			planScaleF1: "High memory limits",
			planScaleF2: "High API volume",
			planScaleF3: "Advanced retrieval",
			planScaleF4: "Multiple projects",
			planScaleF5: "Team collaboration",
			planScaleF6: "Advanced analytics",
			planScaleF7: "Priority support",
			planScaleF8: "Higher retention",
			planEnterpriseDesc: "For organizations operating at scale",
			planEnterpriseBillingText: "Tailored to your needs",
			planEnterpriseCta: "Talk to sales",
			planEnterpriseF1: "Custom limits",
			planEnterpriseF2: "Dedicated infrastructure options",
			planEnterpriseF3: "SSO/SAML",
			planEnterpriseF4: "Audit logs",
			planEnterpriseF5: "Advanced security controls",
			planEnterpriseF6: "SLA options",
			planEnterpriseF7: "Dedicated support",
			planEnterpriseF8: "Custom integrations",
			planEnterpriseF9: "Data and deployment controls",
			planEnterpriseContextCapacity: "Custom",
			planEnterpriseProjects: "Unlimited",
			promise1Title: "No hidden fees",
			promise1Desc: "Transparent pricing with no surprise charges or overages.",
			promise2Title: "Cancel anytime",
			promise2Desc:
				"No lock-in contracts. Downgrade or cancel whenever you need.",
			promise3Title: "Usage-based flexibility",
			promise3Desc:
				"Pay for what you use. Scale up or down based on your actual needs.",
			promise4Title: "Free tier forever",
			promise4Desc:
				"Our starter plan is free forever. No credit card required to get started.",
			coverage1Title: "Memory",
			coverage1Desc:
				"How much persistent context can be stored across your application.",
			coverage1Example: "e.g. 10K to 1M+ memories",
			coverage2Title: "Retrieval",
			coverage2Desc:
				"How much context can be searched and retrieved on demand.",
			coverage2Example: "e.g. 5K to 5M requests/mo",
			coverage3Title: "Infrastructure",
			coverage3Desc:
				"Storage, compute, deployment topology, and reliability guarantees.",
			coverage3Example: "Shared to Dedicated",
			coverage4Title: "Support",
			coverage4Desc:
				"Community, priority, or dedicated engineering support levels.",
			coverage4Example: "Community to Dedicated",
			catMemory: "MEMORY",
			catRetrieval: "RETRIEVAL",
			catPlatform: "PLATFORM",
			catInfrastructure: "INFRASTRUCTURE",
			catSecurity: "SECURITY",
			catSupport: "SUPPORT",
			rowMemoryStorage: "Memory storage",
			rowMemoryRetrieval: "Memory retrieval",
			rowMemoryRetention: "Memory retention",
			rowMemoryExport: "Memory export",
			rowMetadataFiltering: "Metadata filtering",
			rowMemoryHistory: "Memory history",
			rowSemanticSearch: "Semantic search",
			rowHybridRetrieval: "Hybrid retrieval",
			rowReranking: "Reranking",
			rowSearchFilters: "Search filters",
			rowCustomRetrievalConfig: "Custom retrieval configuration",
			rowApiAccess: "API access",
			rowProjects: "Projects",
			rowEnvironments: "Environments",
			rowUsageAnalytics: "Usage analytics",
			rowWebhooks: "Webhooks",
			rowManagedInfra: "Managed infrastructure",
			rowSelfHosted: "Self-hosted deployment",
			rowCustomStorage: "Custom storage",
			rowDedicatedResources: "Dedicated resources",
			rowDeploymentControls: "Deployment controls",
			rowApiKeys: "API keys",
			rowRbac: "RBAC",
			rowSsoSaml: "SSO/SAML",
			rowAuditLogs: "Audit logs",
			rowSecurityControls: "Security controls",
			rowCommunitySupport: "Community support",
			rowEmailSupport: "Email support",
			rowPrioritySupport: "Priority support",
			rowDedicatedSupport: "Dedicated support",
			rowSla: "SLA",
			reason1Title: "Enterprise-grade security",
			reason1Desc:
				"Encrypted in transit, each account isolated in the database, and every memory exportable and deletable.",
			reason2Title: "Context in 70 ms",
			reason2Desc:
				"On the server, assembling context takes 70 ms at the median and 190 ms at the 99th percentile.",
			reason3Title: "7× less context",
			reason3Desc:
				"93.6% on LongMemEval-S with 4.1k tokens per read; Mastra uses about 30k.",
			reason4Title: "84.1% on BEAM-1M",
			reason4Desc:
				"80.5% at ten million tokens, read by Claude Sonnet 5.5 under mem0's benchmark protocol.",
			reason5Title: "Model-agnostic",
			reason5Desc: "Works with any LLM, framework, or agent stack.",
			reason6Title: "Full data ownership",
			reason6Desc: "Your memory, your data, your control. Always.",
			criticalCard1Title: "Security",
			criticalCard1Desc:
				"SSO, access controls, and audit requirements built for regulated environments.",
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
				"Yes, the Explore plan is free and designed for developers experimenting with persistent context.",
			faq2Q: "How is usage measured?",
			faq2A:
				"Usage is measured based on the number of active users, stored memories, and retrieval operations performed each month.",
			faq3Q: "What counts as a memory operation?",
			faq3A:
				"A memory operation includes any create, read, update, or delete action on your memory store.",
			faq4Q: "Can I change plans later?",
			faq4A:
				"Yes! You can upgrade or downgrade your plan at any time to match your infrastructure needs.",
			faq5Q: "Do unused limits roll over?",
			faq5A:
				"No, unused usage limits reset at the beginning of each billing cycle.",
			faq6Q: "Can I run PiyAPI on my own infrastructure?",
			faq6A:
				"Yes, on the Enterprise plan PiyAPI can run on your own infrastructure. Talk to us about your requirements.",
			faq7Q: "What is included in self-hosting?",
			faq7A:
				"Self-hosting includes full deployment control, custom infrastructure, and the ability to bring your own model providers.",
			faq8Q: "Do you offer enterprise agreements?",
			faq8A:
				"Yes, our Enterprise plan includes custom limits, SSO/SAML, audit logs, and priority deployment support.",
			faq9Q: "Is there a usage-based option?",
			faq9A:
				"Yes, beyond base plan limits, you can scale dynamically with transparent usage-based pricing.",
			faq10Q: "Can I export my data?",
			faq10A:
				"Absolutely. You retain full data ownership and can export your context data at any time via our API.",
			faq11Q: "Do you offer support for production deployments?",
			faq11A:
				"Yes, we provide priority engineering and deployment support for our Scale and Enterprise customers.",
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
			billingSave: "Ahorra 20%",
			includedLabel: "INCLUIDO",
			contextCapacityLabel: "CAPACIDAD DE CONTEXTO",
			retrievalsLabel: "Recuperaciones/mes",
			projectsLabel: "Proyectos",
			coverageHeadline: "Lo que tu plan realmente cubre",
			coverageSubline:
				"Cada plan se construye con las mismas cuatro dimensiones de infraestructura.",
			stepsPrototype: "Prototipo",
			stepsProduction: "Producción",
			stepsScale: "Escala",
			stepsEnterprise: "Empresarial",
			compareHeadline: "Compara cada capacidad",
			compareSubline: "Ve exactamente cómo difiere cada plan antes de elegir.",
			capabilityLabel: "CAPACIDAD",
			recommendedLabel: "RECOMENDADO",
			calculatorHeadline: "Estima tu uso mensual",
			calculatorSubline:
				"Cuéntanos aproximadamente cuánto contexto maneja tu aplicación y te mostraremos un rango de plan estimado.",
			mauLabel: "USUARIOS ACTIVOS MENSUALES",
			memoriesPerUserLabel: "MEMORIAS CREADAS POR USUARIO",
			retrievalRequestsLabel: "SOLICITUDES DE RECUPERACIÓN MENSUALES",
			projectsCountLabel: "PROYECTOS",
			estimatedUsageLabel: "USO MENSUAL ESTIMADO",
			memoryOpsUnit: "operaciones de memoria",
			suggestedPlanLabel: "PLAN SUGERIDO",
			estimatedPriceLabel: "PRECIO ESTIMADO",
			calculatorCta: "Empezar a construir",
			calculatorDisclaimer:
				"El uso real y los precios pueden variar según la configuración y los requisitos de infraestructura.",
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
			planExploreName: "Explorar",
			planBuildBadge: "MAS POPULAR",
			planBuildName: "Construir",
			planScaleName: "Escalar",
			planEnterpriseName: "Empresarial",
			planExploreDesc: "Para experimentar con contexto persistente",
			planExploreBillingText: "Para desarrolladores que empiezan",
			planExploreCta: "Empezar a construir",
			planExploreF1: "Almacenamiento de memoria limitado",
			planExploreF2: "Recuperación básica",
			planExploreF3: "API para desarrolladores",
			planExploreF4: "Soporte comunitario",
			planExploreF5: "Análisis de uso básico",
			planBuildDesc: "Para aplicaciones en producción",
			planBuildBillingText: "Facturado mensual o anualmente",
			planBuildCta: "Empezar a construir",
			planBuildF1: "Mayor capacidad de memoria",
			planBuildF2: "Mayor uso de API",
			planBuildF3: "Recuperación avanzada",
			planBuildF4: "Filtrado de metadatos",
			planBuildF5: "Contexto a nivel de proyecto",
			planBuildF6: "Análisis de uso",
			planBuildF7: "Soporte para desarrolladores",
			planScaleDesc: "Para aplicaciones de IA de alto volumen",
			planScaleBillingText: "Facturado mensual o anualmente",
			planScaleCta: "Empezar a escalar",
			planScaleF1: "Límites de memoria altos",
			planScaleF2: "Alto volumen de API",
			planScaleF3: "Recuperación avanzada",
			planScaleF4: "Múltiples proyectos",
			planScaleF5: "Colaboración en equipo",
			planScaleF6: "Análisis avanzado",
			planScaleF7: "Soporte prioritario",
			planScaleF8: "Mayor retención",
			planEnterpriseDesc: "Para organizaciones que operan a escala",
			planEnterpriseBillingText: "Adaptado a tus necesidades",
			planEnterpriseCta: "Hablar con ventas",
			planEnterpriseF1: "Límites personalizados",
			planEnterpriseF2: "Opciones de infraestructura dedicada",
			planEnterpriseF3: "SSO/SAML",
			planEnterpriseF4: "Registros de auditoría",
			planEnterpriseF5: "Controles de seguridad avanzados",
			planEnterpriseF6: "Opciones de SLA",
			planEnterpriseF7: "Soporte dedicado",
			planEnterpriseF8: "Integraciones personalizadas",
			planEnterpriseF9: "Controles de datos y despliegue",
			planEnterpriseContextCapacity: "Personalizado",
			planEnterpriseProjects: "Ilimitado",
			promise1Title: "Sin tarifas ocultas",
			promise1Desc: "Precios transparentes sin cargos sorpresa ni excedentes.",
			promise2Title: "Cancela en cualquier momento",
			promise2Desc:
				"Sin contratos vinculantes. Cambia de plan cuando lo necesites.",
			promise3Title: "Flexibilidad basada en uso",
			promise3Desc: "Paga por lo que usas. Escala según tus necesidades.",
			promise4Title: "Nivel gratuito para siempre",
			promise4Desc:
				"Nuestro plan inicial es gratuito. No se requiere tarjeta de crédito.",
			coverage1Title: "Memoria",
			coverage1Desc:
				"Cuánto contexto persistente se puede almacenar en tu aplicación.",
			coverage1Example: "p. ej., de 10K a 1M+ memorias",
			coverage2Title: "Recuperación",
			coverage2Desc:
				"Cuánto contexto se puede buscar y recuperar bajo demanda.",
			coverage2Example: "p. ej., de 5K a 5M solicitudes/mes",
			coverage3Title: "Infraestructura",
			coverage3Desc: "Almacenamiento, cómputo y garantías de fiabilidad.",
			coverage3Example: "Compartida a Dedicada",
			coverage4Title: "Soporte",
			coverage4Desc:
				"Niveles de soporte comunitario, prioritario o de ingeniería dedicada.",
			coverage4Example: "Comunidad a Dedicado",
			catMemory: "MEMORIA",
			catRetrieval: "RECUPERACION",
			catPlatform: "PLATAFORMA",
			catInfrastructure: "INFRAESTRUCTURA",
			catSecurity: "SEGURIDAD",
			catSupport: "SOPORTE",
			rowMemoryStorage: "Almacenamiento de memoria",
			rowMemoryRetrieval: "Recuperación de memoria",
			rowMemoryRetention: "Retención de memoria",
			rowMemoryExport: "Exportación de memoria",
			rowMetadataFiltering: "Filtrado de metadatos",
			rowMemoryHistory: "Historial de memoria",
			rowSemanticSearch: "Búsqueda semántica",
			rowHybridRetrieval: "Recuperación híbrida",
			rowReranking: "Reordenamiento",
			rowSearchFilters: "Filtros de búsqueda",
			rowCustomRetrievalConfig: "Configuración de recuperación personalizada",
			rowApiAccess: "Acceso a API",
			rowProjects: "Proyectos",
			rowEnvironments: "Entornos",
			rowUsageAnalytics: "Análisis de uso",
			rowWebhooks: "Webhooks",
			rowManagedInfra: "Infraestructura gestionada",
			rowSelfHosted: "Despliegue autoalojado",
			rowCustomStorage: "Almacenamiento personalizado",
			rowDedicatedResources: "Recursos dedicados",
			rowDeploymentControls: "Controles de despliegue",
			rowApiKeys: "Claves de API",
			rowRbac: "RBAC",
			rowSsoSaml: "SSO/SAML",
			rowAuditLogs: "Registros de auditoría",
			rowSecurityControls: "Controles de seguridad",
			rowCommunitySupport: "Soporte comunitario",
			rowEmailSupport: "Soporte por email",
			rowPrioritySupport: "Soporte prioritario",
			rowDedicatedSupport: "Soporte dedicado",
			rowSla: "SLA",
			reason1Title: "Seguridad de nivel empresarial",
			reason1Desc:
				"Cifrado en tránsito, cada cuenta aislada en la base de datos y cada memoria exportable y eliminable.",
			reason2Title: "Contexto en 70 ms",
			reason2Desc:
				"En el servidor, reunir el contexto tarda 70 ms en la mediana y 190 ms en el percentil 99.",
			reason3Title: "7× menos contexto",
			reason3Desc:
				"93,6 % en LongMemEval-S con 4,1k tokens por lectura; Mastra usa unos 30k.",
			reason4Title: "84,1 % en BEAM-1M",
			reason4Desc:
				"80,5 % con diez millones de tokens, leído por Claude Sonnet 5.5 con el protocolo de benchmark de mem0.",
			reason5Title: "Agnóstico al modelo",
			reason5Desc: "Funciona con cualquier LLM, framework o stack de agentes.",
			reason6Title: "Propiedad total de datos",
			reason6Desc: "Tu memoria, tus datos, tu control. Siempre.",
			criticalCard1Title: "Seguridad",
			criticalCard1Desc:
				"SSO, controles de acceso y requisitos de auditoría para entornos regulados.",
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
				"Sí, el plan Explorar es gratuito para desarrolladores que experimentan con contexto persistente.",
			faq2Q: "¿Cómo se mide el uso?",
			faq2A:
				"El uso se mide en función del número de usuarios activos, memorias almacenadas y operaciones de recuperación cada mes.",
			faq3Q: "¿Qué cuenta como operación de memoria?",
			faq3A:
				"Una operación de memoria incluye cualquier acción de crear, leer, actualizar o eliminar en tu almacén de memoria.",
			faq4Q: "¿Puedo cambiar de plan más adelante?",
			faq4A: "¡Sí! Puedes mejorar o reducir tu plan en cualquier momento.",
			faq5Q: "¿Los límites no utilizados se acumulan?",
			faq5A:
				"No, los límites de uso no utilizados se reinician al comienzo de cada ciclo de facturación.",
			faq6Q: "¿Puedo ejecutar PiyAPI en mi propia infraestructura?",
			faq6A:
				"Sí, con el plan Empresarial PiyAPI puede funcionar en tu propia infraestructura. Cuéntanos tus requisitos.",
			faq7Q: "¿Qué incluye el autoalojamiento?",
			faq7A:
				"El autoalojamiento incluye control total de despliegue, infraestructura personalizada y la posibilidad de usar tus propios proveedores de modelos.",
			faq8Q: "¿Ofrecen acuerdos empresariales?",
			faq8A:
				"Sí, nuestro plan Empresarial incluye límites personalizados, SSO/SAML, registros de auditoría y soporte prioritario.",
			faq9Q: "¿Hay una opción basada en uso?",
			faq9A:
				"Sí, más allá de los límites del plan base, puedes escalar dinámicamente con precios transparentes.",
			faq10Q: "¿Puedo exportar mis datos?",
			faq10A:
				"Absolutamente. Mantienes la propiedad total de los datos y puedes exportarlos en cualquier momento a través de nuestra API.",
			faq11Q: "¿Ofrecen soporte para despliegues en producción?",
			faq11A:
				"Sí, proporcionamos soporte prioritario para nuestros clientes de Escalar y Empresarial.",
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
			billingSave: "Économisez 20%",
			includedLabel: "INCLUS",
			contextCapacityLabel: "CAPACITÉ DE CONTEXTE",
			retrievalsLabel: "Récupérations/mois",
			projectsLabel: "Projets",
			coverageHeadline: "Ce que votre plan couvre réellement",
			coverageSubline:
				"Chaque plan est construit sur les mêmes quatre dimensions d'infrastructure.",
			stepsPrototype: "Prototype",
			stepsProduction: "Production",
			stepsScale: "Mise à l'échelle",
			stepsEnterprise: "Entreprise",
			compareHeadline: "Comparez chaque fonctionnalité",
			compareSubline:
				"Voyez exactement comment chaque plan diffère avant de choisir.",
			capabilityLabel: "FONCTIONNALITÉ",
			recommendedLabel: "RECOMMANDÉ",
			calculatorHeadline: "Estimez votre utilisation mensuelle",
			calculatorSubline:
				"Dites-nous approximativement combien de contexte votre application traite et nous vous montrerons une fourchette de plan estimée.",
			mauLabel: "UTILISATEURS ACTIFS MENSUELS",
			memoriesPerUserLabel: "MÉMOIRES CRÉÉES PAR UTILISATEUR",
			retrievalRequestsLabel: "REQUÊTES DE RÉCUPÉRATION MENSUELLES",
			projectsCountLabel: "PROJETS",
			estimatedUsageLabel: "UTILISATION MENSUELLE ESTIMÉE",
			memoryOpsUnit: "opérations de mémoire",
			suggestedPlanLabel: "PLAN SUGGÉRÉ",
			estimatedPriceLabel: "PRIX ESTIMÉ",
			calculatorCta: "Commencer à construire",
			calculatorDisclaimer:
				"L'utilisation réelle et les tarifs peuvent varier selon la configuration et les exigences d'infrastructure.",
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
			planExploreName: "Explorer",
			planBuildBadge: "LE PLUS POPULAIRE",
			planBuildName: "Construire",
			planScaleName: "Mise à l'échelle",
			planEnterpriseName: "Entreprise",
			planExploreDesc: "Pour expérimenter avec un contexte persistant",
			planExploreBillingText: "Pour les développeurs qui débutent",
			planExploreCta: "Commencer à construire",
			planExploreF1: "Stockage de mémoire limité",
			planExploreF2: "Récupération de base",
			planExploreF3: "API développeur",
			planExploreF4: "Support communautaire",
			planExploreF5: "Analyse d'utilisation de base",
			planBuildDesc: "Pour les applications en production",
			planBuildBillingText: "Facturé mensuellement ou annuellement",
			planBuildCta: "Commencer à construire",
			planBuildF1: "Capacité de mémoire accrue",
			planBuildF2: "Utilisation de l'API plus élevée",
			planBuildF3: "Récupération avancée",
			planBuildF4: "Filtrage par métadonnées",
			planBuildF5: "Contexte au niveau du projet",
			planBuildF6: "Analyse d'utilisation",
			planBuildF7: "Support développeur",
			planScaleDesc: "Pour les applications d'IA à haut volume",
			planScaleBillingText: "Facturé mensuellement ou annuellement",
			planScaleCta: "Commencer à évoluer",
			planScaleF1: "Limites de mémoire élevées",
			planScaleF2: "Volume d'API élevé",
			planScaleF3: "Récupération avancée",
			planScaleF4: "Projets multiples",
			planScaleF5: "Collaboration en equipe",
			planScaleF6: "Analyses avancées",
			planScaleF7: "Support prioritaire",
			planScaleF8: "Rétention plus longue",
			planEnterpriseDesc: "Pour les organisations opérant à grande échelle",
			planEnterpriseBillingText: "Adapté à vos besoins",
			planEnterpriseCta: "Parler aux ventes",
			planEnterpriseF1: "Limites personnalisées",
			planEnterpriseF2: "Options d'infrastructure dédiée",
			planEnterpriseF3: "SSO/SAML",
			planEnterpriseF4: "Journaux d'audit",
			planEnterpriseF5: "Contrôles de sécurité avancés",
			planEnterpriseF6: "Options SLA",
			planEnterpriseF7: "Support dédié",
			planEnterpriseF8: "Intégrations personnalisées",
			planEnterpriseF9: "Contrôles des données et du déploiement",
			planEnterpriseContextCapacity: "Personnalisé",
			planEnterpriseProjects: "Illimité",
			promise1Title: "Pas de frais cachés",
			promise1Desc:
				"Tarification transparente, sans frais surprises ni dépassements.",
			promise2Title: "Annulez à tout moment",
			promise2Desc:
				"Pas de contrats restrictifs. Changez de formule ou annulez quand vous voulez.",
			promise3Title: "Flexibilité basée sur l'utilisation",
			promise3Desc:
				"Payez ce que vous utilisez. Montez ou descendez selon vos besoins.",
			promise4Title: "Niveau gratuit pour toujours",
			promise4Desc:
				"Notre plan de démarrage est gratuit pour toujours. Aucune carte de crédit requise.",
			coverage1Title: "Mémoire",
			coverage1Desc:
				"Combien de contexte persistant peut être stocké dans votre application.",
			coverage1Example: "ex. de 10K à 1M+ mémoires",
			coverage2Title: "Récupération",
			coverage2Desc:
				"Combien de contexte peut être recherché et récupéré à la demande.",
			coverage2Example: "ex. de 5K à 5M requêtes/mois",
			coverage3Title: "Infrastructure",
			coverage3Desc:
				"Stockage, calcul, topologie de déploiement et garanties de fiabilité.",
			coverage3Example: "Partagée à dédiée",
			coverage4Title: "Support",
			coverage4Desc:
				"Niveaux de support communautaire, prioritaire ou d'ingénierie dédiée.",
			coverage4Example: "Communauté à dédié",
			catMemory: "MEMOIRE",
			catRetrieval: "RECUPERATION",
			catPlatform: "PLATEFORME",
			catInfrastructure: "INFRASTRUCTURE",
			catSecurity: "SECURITE",
			catSupport: "SUPPORT",
			rowMemoryStorage: "Stockage de mémoire",
			rowMemoryRetrieval: "Récupération de mémoire",
			rowMemoryRetention: "Rétention de mémoire",
			rowMemoryExport: "Export de mémoire",
			rowMetadataFiltering: "Filtrage par métadonnées",
			rowMemoryHistory: "Historique de mémoire",
			rowSemanticSearch: "Recherche sémantique",
			rowHybridRetrieval: "Récupération hybride",
			rowReranking: "Réordonnancement",
			rowSearchFilters: "Filtres de recherche",
			rowCustomRetrievalConfig: "Configuration de récupération personnalisée",
			rowApiAccess: "Accès API",
			rowProjects: "Projets",
			rowEnvironments: "Environnements",
			rowUsageAnalytics: "Analyse d'utilisation",
			rowWebhooks: "Webhooks",
			rowManagedInfra: "Infrastructure gérée",
			rowSelfHosted: "Déploiement auto-hébergé",
			rowCustomStorage: "Stockage personnalisé",
			rowDedicatedResources: "Ressources dédiées",
			rowDeploymentControls: "Contrôles de déploiement",
			rowApiKeys: "Clés API",
			rowRbac: "RBAC",
			rowSsoSaml: "SSO/SAML",
			rowAuditLogs: "Journaux d'audit",
			rowSecurityControls: "Contrôles de sécurité",
			rowCommunitySupport: "Support communautaire",
			rowEmailSupport: "Support par email",
			rowPrioritySupport: "Support prioritaire",
			rowDedicatedSupport: "Support dédié",
			rowSla: "SLA",
			reason1Title: "Sécurité de niveau entreprise",
			reason1Desc:
				"Chiffré en transit, chaque compte isolé dans la base de données, chaque mémoire exportable et supprimable.",
			reason2Title: "Contexte en 70 ms",
			reason2Desc:
				"Côté serveur, l'assemblage du contexte prend 70 ms en médiane et 190 ms au 99e centile.",
			reason3Title: "7× moins de contexte",
			reason3Desc:
				"93,6 % sur LongMemEval-S avec 4,1k tokens par lecture ; Mastra en utilise environ 30k.",
			reason4Title: "84,1 % sur BEAM-1M",
			reason4Desc:
				"80,5 % à dix millions de tokens, lu par Claude Sonnet 5.5 selon le protocole de benchmark de mem0.",
			reason5Title: "Agnostique au modèle",
			reason5Desc: "Fonctionne avec tout LLM, framework ou stack d'agents.",
			reason6Title: "Propriété totale des données",
			reason6Desc: "Votre mémoire, vos données, votre contrôle. Toujours.",
			criticalCard1Title: "Sécurité",
			criticalCard1Desc:
				"SSO, contrôles d'accès et exigences d'audit pour les environnements réglementés.",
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
				"Oui, le plan Explorer est gratuit et conçu pour les développeurs qui expérimentent avec un contexte persistant.",
			faq2Q: "Comment l'utilisation est-elle mesurée ?",
			faq2A:
				"L'utilisation est mesurée en fonction du nombre d'utilisateurs actifs, de mémoires stockées et d'opérations de récupération chaque mois.",
			faq3Q: "Qu'est-ce qui compte comme une opération de mémoire ?",
			faq3A:
				"Une opération de mémoire inclut toute action de création, lecture, mise à jour ou suppression sur votre mémoire.",
			faq4Q: "Puis-je changer de formule ?",
			faq4A:
				"Oui ! Vous pouvez passer à une formule supérieure ou inférieure à tout moment.",
			faq5Q: "Les limites non utilisées sont-elles reportées ?",
			faq5A:
				"Non, les limites d'utilisation non utilisées sont réinitialisées au début de chaque cycle de facturation.",
			faq6Q: "Puis-je faire tourner PiyAPI sur ma propre infrastructure ?",
			faq6A:
				"Oui, avec l'offre Entreprise, PiyAPI peut tourner sur votre propre infrastructure. Parlez-nous de vos besoins.",
			faq7Q: "Qu'est-ce qui est inclus dans l'auto-hébergement ?",
			faq7A:
				"L'auto-hébergement inclut le contrôle total du déploiement, une infrastructure personnalisée et vos propres fournisseurs de modèles.",
			faq8Q: "Proposez-vous des accords entreprise ?",
			faq8A:
				"Oui, notre formule Entreprise inclut des limites personnalisées, SSO/SAML, des journaux d'audit et un support prioritaire au déploiement.",
			faq9Q: "Y a-t-il une option basée sur l'utilisation ?",
			faq9A:
				"Oui, au-delà des limites de base du plan, vous pouvez évoluer dynamiquement avec une tarification transparente.",
			faq10Q: "Puis-je exporter mes données ?",
			faq10A:
				"Absolument. Vous conservez la pleine propriété de vos données et pouvez les exporter à tout moment via notre API.",
			faq11Q: "Proposez-vous du support pour les déploiements en production ?",
			faq11A:
				"Oui, nous fournissons un support prioritaire d'ingénierie et de déploiement à nos clients.",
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
			billingSave: "20% sparen",
			includedLabel: "ENTHALTEN",
			contextCapacityLabel: "KONTEXTKAPAZITÄT",
			retrievalsLabel: "Abrufe/Monat",
			projectsLabel: "Projekte",
			coverageHeadline: "Was Ihr Plan tatsächlich abdeckt",
			coverageSubline:
				"Jeder Plan basiert auf denselben vier Infrastrukturdimensionen.",
			stepsPrototype: "Prototyp",
			stepsProduction: "Produktion",
			stepsScale: "Skalierung",
			stepsEnterprise: "Enterprise",
			compareHeadline: "Alle Funktionen vergleichen",
			compareSubline:
				"Sehen Sie genau, wie sich jeder Plan unterscheidet, bevor Sie wählen.",
			capabilityLabel: "FUNKTION",
			recommendedLabel: "EMPFOHLEN",
			calculatorHeadline: "Schätzen Sie Ihre monatliche Nutzung",
			calculatorSubline:
				"Sagen Sie uns ungefähr, wie viel Kontext Ihre Anwendung verarbeitet, und wir zeigen Ihnen einen geschätzten Planbereich.",
			mauLabel: "MONATLICH AKTIVE NUTZER",
			memoriesPerUserLabel: "ERSTELLTE ERINNERUNGEN PRO NUTZER",
			retrievalRequestsLabel: "MONATLICHE ABRUFANFRAGEN",
			projectsCountLabel: "PROJEKTE",
			estimatedUsageLabel: "GESCHÄTZTE MONATLICHE NUTZUNG",
			memoryOpsUnit: "Gedächtnisoperationen",
			suggestedPlanLabel: "EMPFOHLENER PLAN",
			estimatedPriceLabel: "GESCHÄTZTER PREIS",
			calculatorCta: "Mit dem Aufbau beginnen",
			calculatorDisclaimer:
				"Tatsächliche Nutzung und Preise können je nach Konfiguration und Infrastrukturanforderungen variieren.",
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
			planExploreName: "Erkunden",
			planBuildBadge: "AM BELIEBTESTEN",
			planBuildName: "Aufbauen",
			planScaleName: "Skalieren",
			planEnterpriseName: "Enterprise",
			planExploreDesc: "Zum Experimentieren mit persistentem Kontext",
			planExploreBillingText: "Für Entwickler, die anfangen",
			planExploreCta: "Mit dem Aufbau beginnen",
			planExploreF1: "Begrenzter Speicher",
			planExploreF2: "Grundlegendes Abrufen",
			planExploreF3: "Entwickler-API",
			planExploreF4: "Community-Support",
			planExploreF5: "Grundlegende Nutzungsanalyse",
			planBuildDesc: "Für Produktionsanwendungen",
			planBuildBillingText: "Monatlich oder jährlich abgerechnet",
			planBuildCta: "Mit dem Aufbau beginnen",
			planBuildF1: "Erhöhte Speicherkapazität",
			planBuildF2: "Höheres API-Volumen",
			planBuildF3: "Erweitertes Abrufen",
			planBuildF4: "Metadaten-Filterung",
			planBuildF5: "Kontext auf Projektebene",
			planBuildF6: "Nutzungsanalyse",
			planBuildF7: "Entwickler-Support",
			planScaleDesc: "Für KI-Anwendungen mit hohem Volumen",
			planScaleBillingText: "Monatlich oder jährlich abgerechnet",
			planScaleCta: "Skalierung starten",
			planScaleF1: "Hohe Speicherlimits",
			planScaleF2: "Hohes API-Volumen",
			planScaleF3: "Erweitertes Abrufen",
			planScaleF4: "Mehrere Projekte",
			planScaleF5: "Team-Zusammenarbeit",
			planScaleF6: "Erweiterte Analysen",
			planScaleF7: "Priority-Support",
			planScaleF8: "Längere Aufbewahrung",
			planEnterpriseDesc: "Für Organisationen, die in großem Maßstab arbeiten",
			planEnterpriseBillingText: "Auf Ihre Bedürfnisse zugeschnitten",
			planEnterpriseCta: "Mit Vertrieb sprechen",
			planEnterpriseF1: "Benutzerdefinierte Limits",
			planEnterpriseF2: "Dedizierte Infrastrukturoptionen",
			planEnterpriseF3: "SSO/SAML",
			planEnterpriseF4: "Audit-Protokolle",
			planEnterpriseF5: "Erweiterte Sicherheitskontrollen",
			planEnterpriseF6: "SLA-Optionen",
			planEnterpriseF7: "Dedizierter Support",
			planEnterpriseF8: "Benutzerdefinierte Integrationen",
			planEnterpriseF9: "Daten- und Bereitstellungskontrollen",
			planEnterpriseContextCapacity: "Benutzerdefiniert",
			planEnterpriseProjects: "Unbegrenzt",
			promise1Title: "Keine versteckten Gebühren",
			promise1Desc:
				"Transparente Preisgestaltung ohne unerwartete Kosten oder Überschreitungen.",
			promise2Title: "Jederzeit kündigen",
			promise2Desc:
				"Keine Vertragsbindung. Stufen Sie ab oder kündigen Sie, wann immer Sie möchten.",
			promise3Title: "Nutzungsbasierte Flexibilität",
			promise3Desc:
				"Zahlen Sie nur für das, was Sie nutzen. Skalieren Sie nach oben oder unten.",
			promise4Title: "Dauerhaft kostenloser Plan",
			promise4Desc:
				"Unser Einstiegsplan ist dauerhaft kostenlos. Keine Kreditkarte erforderlich.",
			coverage1Title: "Gedächtnis",
			coverage1Desc:
				"Wie viel persistenter Kontext in Ihrer Anwendung gespeichert werden kann.",
			coverage1Example: "z. B. 10K bis 1M+ Erinnerungen",
			coverage2Title: "Abruf",
			coverage2Desc:
				"Wie viel Kontext auf Anfrage gesucht und abgerufen werden kann.",
			coverage2Example: "z. B. 5K bis 5M Anfragen/Monat",
			coverage3Title: "Infrastruktur",
			coverage3Desc:
				"Speicher, Rechenleistung, Bereitstellungstopologie und Zuverlässigkeitsgarantien.",
			coverage3Example: "Geteilt zu Dediziert",
			coverage4Title: "Support",
			coverage4Desc:
				"Community-, Prioritäts- oder dedizierter Engineering-Support.",
			coverage4Example: "Community zu Dediziert",
			catMemory: "GEDAECHTNIS",
			catRetrieval: "ABRUF",
			catPlatform: "PLATTFORM",
			catInfrastructure: "INFRASTRUKTUR",
			catSecurity: "SICHERHEIT",
			catSupport: "SUPPORT",
			rowMemoryStorage: "Gedächtnisspeicher",
			rowMemoryRetrieval: "Gedächtnisabruf",
			rowMemoryRetention: "Gedächtnisaufbewahrung",
			rowMemoryExport: "Gedächtnisexport",
			rowMetadataFiltering: "Metadaten-Filterung",
			rowMemoryHistory: "Gedächtnisverlauf",
			rowSemanticSearch: "Semantische Suche",
			rowHybridRetrieval: "Hybrider Abruf",
			rowReranking: "Neuordnung",
			rowSearchFilters: "Suchfilter",
			rowCustomRetrievalConfig: "Benutzerdefinierte Abrufkonfiguration",
			rowApiAccess: "API-Zugang",
			rowProjects: "Projekte",
			rowEnvironments: "Umgebungen",
			rowUsageAnalytics: "Nutzungsanalyse",
			rowWebhooks: "Webhooks",
			rowManagedInfra: "Verwaltete Infrastruktur",
			rowSelfHosted: "Selbst gehostete Bereitstellung",
			rowCustomStorage: "Benutzerdefinierter Speicher",
			rowDedicatedResources: "Dedizierte Ressourcen",
			rowDeploymentControls: "Bereitstellungskontrollen",
			rowApiKeys: "API-Schlüssel",
			rowRbac: "RBAC",
			rowSsoSaml: "SSO/SAML",
			rowAuditLogs: "Audit-Protokolle",
			rowSecurityControls: "Sicherheitskontrollen",
			rowCommunitySupport: "Community-Support",
			rowEmailSupport: "E-Mail-Support",
			rowPrioritySupport: "Prioritäts-Support",
			rowDedicatedSupport: "Dedizierter Support",
			rowSla: "SLA",
			reason1Title: "Sicherheit auf Enterprise-Niveau",
			reason1Desc:
				"Verschlüsselt bei der Übertragung, jedes Konto in der Datenbank getrennt, jede Erinnerung exportier- und löschbar.",
			reason2Title: "Kontext in 70 ms",
			reason2Desc:
				"Auf dem Server dauert das Zusammenstellen des Kontexts im Median 70 ms und im 99. Perzentil 190 ms.",
			reason3Title: "7× weniger Kontext",
			reason3Desc:
				"93,6 % bei LongMemEval-S mit 4,1k Tokens pro Lesevorgang; Mastra nutzt etwa 30k.",
			reason4Title: "84,1 % bei BEAM-1M",
			reason4Desc:
				"80,5 % bei zehn Millionen Tokens, gelesen von Claude Sonnet 5.5 nach mem0s Benchmark-Protokoll.",
			reason5Title: "Modell-agnostisch",
			reason5Desc: "Funktioniert mit jedem LLM, Framework oder Agenten-Stack.",
			reason6Title: "Volle Datenhoheit",
			reason6Desc: "Ihr Gedächtnis, Ihre Daten, Ihre Kontrolle. Immer.",
			criticalCard1Title: "Sicherheit",
			criticalCard1Desc:
				"SSO, Zugriffskontrollen und Audit-Anforderungen für regulierte Umgebungen.",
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
				"Ja, der Erkunden-Plan ist kostenlos und für Entwickler konzipiert, die mit persistentem Kontext experimentieren.",
			faq2Q: "Wie wird die Nutzung gemessen?",
			faq2A:
				"Die Nutzung wird anhand der Anzahl aktiver Benutzer, gespeicherter Erinnerungen und Abrufoperationen pro Monat gemessen.",
			faq3Q: "Was zählt als Gedächtnisoperation?",
			faq3A:
				"Eine Gedächtnisoperation umfasst jede Erstellungs-, Lese-, Aktualisierungs- oder Löschaktion in Ihrem Gedächtnisspeicher.",
			faq4Q: "Kann ich den Plan später wechseln?",
			faq4A:
				"Ja! Sie können Ihren Plan jederzeit upgraden oder downgraden, um Ihren Anforderungen gerecht zu werden.",
			faq5Q: "Werden ungenutzte Limits übertragen?",
			faq5A:
				"Nein, ungenutzte Nutzungslimits werden zu Beginn jedes Abrechnungszyklus zurückgesetzt.",
			faq6Q: "Kann ich PiyAPI auf meiner eigenen Infrastruktur betreiben?",
			faq6A:
				"Ja, im Enterprise-Plan kann PiyAPI auf Ihrer eigenen Infrastruktur laufen. Sprechen Sie mit uns über Ihre Anforderungen.",
			faq7Q: "Was ist im Self-Hosting enthalten?",
			faq7A:
				"Self-Hosting umfasst vollständige Bereitstellungskontrolle, benutzerdefinierte Infrastruktur und die Möglichkeit, eigene Modellanbieter zu verwenden.",
			faq8Q: "Bieten Sie Enterprise-Vereinbarungen an?",
			faq8A:
				"Ja, unser Enterprise-Plan umfasst benutzerdefinierte Limits, SSO/SAML, Audit-Protokolle und Priority-Deployment-Support.",
			faq9Q: "Gibt es eine nutzungsbasierte Option?",
			faq9A:
				"Ja, über die Basislimits des Plans hinaus können Sie dynamisch mit transparenter nutzungsbasierter Preisgestaltung skalieren.",
			faq10Q: "Kann ich meine Daten exportieren?",
			faq10A:
				"Absolut. Sie behalten die volle Datenhoheit und können Ihre Daten jederzeit über unsere API exportieren.",
			faq11Q: "Bieten Sie Support für Produktionsbereitstellungen an?",
			faq11A:
				"Ja, wir bieten Priority-Engineering- und Bereitstellungs-Support für unsere Skalieren- und Enterprise-Kunden.",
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
			billingSave: "Сэкономьте 20%",
			includedLabel: "ВКЛЮЧЕНО",
			contextCapacityLabel: "ЁМКОСТЬ КОНТЕКСТА",
			retrievalsLabel: "Запросов/мес",
			projectsLabel: "Проекты",
			coverageHeadline: "Что реально включает ваш план",
			coverageSubline:
				"Каждый план построен на одних и тех же четырёх инфраструктурных измерениях.",
			stepsPrototype: "Прототип",
			stepsProduction: "Производство",
			stepsScale: "Масштабирование",
			stepsEnterprise: "Предприятие",
			compareHeadline: "Сравните все возможности",
			compareSubline: "Посмотрите точно, чем отличаются планы, перед выбором.",
			capabilityLabel: "ВОЗМОЖНОСТЬ",
			recommendedLabel: "РЕКОМЕНДУЕТСЯ",
			calculatorHeadline: "Оцените ежемесячное использование",
			calculatorSubline:
				"Расскажите нам примерно, каким контекстом управляет ваше приложение, и мы покажем ориентировочный диапазон плана.",
			mauLabel: "ЕЖЕМЕСЯЧНО АКТИВНЫХ ПОЛЬЗОВАТЕЛЕЙ",
			memoriesPerUserLabel: "СОЗДАНО ВОСПОМИНАНИЙ НА ПОЛЬЗОВАТЕЛЯ",
			retrievalRequestsLabel: "ЕЖЕМЕСЯЧНЫХ ЗАПРОСОВ ИЗВЛЕЧЕНИЯ",
			projectsCountLabel: "ПРОЕКТЫ",
			estimatedUsageLabel: "РАСЧЁТНОЕ ЕЖЕМЕСЯЧНОЕ ИСПОЛЬЗОВАНИЕ",
			memoryOpsUnit: "операций памяти",
			suggestedPlanLabel: "РЕКОМЕНДУЕМЫЙ ПЛАН",
			estimatedPriceLabel: "ОРИЕНТИРОВОЧНАЯ ЦЕНА",
			calculatorCta: "Начать разработку",
			calculatorDisclaimer:
				"Фактическое использование и цены могут варьироваться в зависимости от конфигурации и требований к инфраструктуре.",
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
			planExploreName: "Explore",
			planBuildBadge: "САМЫЙ ПОПУЛЯРНЫЙ",
			planBuildName: "Build",
			planScaleName: "Scale",
			planEnterpriseName: "Enterprise",
			planExploreDesc: "Для экспериментов с постоянным контекстом",
			planExploreBillingText: "Для разработчиков, которые только начинают",
			planExploreCta: "Начать разработку",
			planExploreF1: "Ограниченное хранилище памяти",
			planExploreF2: "Базовый поиск",
			planExploreF3: "API для разработчиков",
			planExploreF4: "Поддержка сообщества",
			planExploreF5: "Базовая аналитика использования",
			planBuildDesc: "Для приложений в продакшене",
			planBuildBillingText: "Оплата помесячно или за год",
			planBuildCta: "Начать разработку",
			planBuildF1: "Больший объём памяти",
			planBuildF2: "Больше запросов к API",
			planBuildF3: "Расширенный поиск",
			planBuildF4: "Фильтрация по метаданным",
			planBuildF5: "Контекст на уровне проекта",
			planBuildF6: "Аналитика использования",
			planBuildF7: "Поддержка разработчиков",
			planScaleDesc: "Для AI-приложений с большой нагрузкой",
			planScaleBillingText: "Оплата помесячно или за год",
			planScaleCta: "Начать масштабирование",
			planScaleF1: "Высокие лимиты памяти",
			planScaleF2: "Большой объём запросов к API",
			planScaleF3: "Расширенный поиск",
			planScaleF4: "Несколько проектов",
			planScaleF5: "Командная работа",
			planScaleF6: "Расширенная аналитика",
			planScaleF7: "Приоритетная поддержка",
			planScaleF8: "Более долгое хранение",
			planEnterpriseDesc: "Для организаций с крупными нагрузками",
			planEnterpriseBillingText: "Под ваши задачи",
			planEnterpriseCta: "Связаться с отделом продаж",
			planEnterpriseF1: "Индивидуальные лимиты",
			planEnterpriseF2: "Выделенная инфраструктура",
			planEnterpriseF3: "SSO/SAML",
			planEnterpriseF4: "Журналы аудита",
			planEnterpriseF5: "Расширенные настройки безопасности",
			planEnterpriseF6: "Варианты SLA",
			planEnterpriseF7: "Выделенная поддержка",
			planEnterpriseF8: "Индивидуальные интеграции",
			planEnterpriseF9: "Контроль данных и развёртывания",
			planEnterpriseContextCapacity: "Индивидуально",
			planEnterpriseProjects: "Без ограничений",
			promise1Title: "Без скрытых платежей",
			promise1Desc: "Прозрачные цены без неожиданных списаний и доплат.",
			promise2Title: "Отмена в любой момент",
			promise2Desc:
				"Без долгосрочных контрактов. Понизьте тариф или отмените подписку, когда нужно.",
			promise3Title: "Гибкость по использованию",
			promise3Desc:
				"Платите за то, что используете. Увеличивайте или уменьшайте объём по реальным потребностям.",
			promise4Title: "Бесплатный тариф навсегда",
			promise4Desc:
				"Начальный тариф бесплатен навсегда. Карта для начала не нужна.",
			coverage1Title: "Память",
			coverage1Desc:
				"Сколько постоянного контекста ваше приложение может хранить.",
			coverage1Example: "например, от 10K до 1M+ воспоминаний",
			coverage2Title: "Поиск",
			coverage2Desc: "Сколько контекста можно искать и извлекать по запросу.",
			coverage2Example: "например, от 5K до 5M запросов в месяц",
			coverage3Title: "Инфраструктура",
			coverage3Desc: "Хранилище, вычисления, схема развёртывания и надёжность.",
			coverage3Example: "От общей до выделенной",
			coverage4Title: "Поддержка",
			coverage4Desc:
				"Поддержка сообщества, приоритетная или выделенная инженерная поддержка.",
			coverage4Example: "От сообщества до выделенной",
			catMemory: "ПАМЯТЬ",
			catRetrieval: "ИЗВЛЕЧЕНИЕ",
			catPlatform: "ПЛАТФОРМА",
			catInfrastructure: "ИНФРАСТРУКТУРА",
			catSecurity: "БЕЗОПАСНОСТЬ",
			catSupport: "ПОДДЕРЖКА",
			rowMemoryStorage: "Хранение памяти",
			rowMemoryRetrieval: "Извлечение памяти",
			rowMemoryRetention: "Срок хранения памяти",
			rowMemoryExport: "Экспорт памяти",
			rowMetadataFiltering: "Фильтрация по метаданным",
			rowMemoryHistory: "История памяти",
			rowSemanticSearch: "Семантический поиск",
			rowHybridRetrieval: "Гибридный поиск",
			rowReranking: "Переранжирование",
			rowSearchFilters: "Фильтры поиска",
			rowCustomRetrievalConfig: "Настройка поиска",
			rowApiAccess: "Доступ к API",
			rowProjects: "Проекты",
			rowEnvironments: "Окружения",
			rowUsageAnalytics: "Аналитика использования",
			rowWebhooks: "Вебхуки",
			rowManagedInfra: "Управляемая инфраструктура",
			rowSelfHosted: "Развёртывание в своей инфраструктуре",
			rowCustomStorage: "Своё хранилище",
			rowDedicatedResources: "Выделенные ресурсы",
			rowDeploymentControls: "Управление развёртыванием",
			rowApiKeys: "Ключи API",
			rowRbac: "RBAC",
			rowSsoSaml: "SSO/SAML",
			rowAuditLogs: "Журналы аудита",
			rowSecurityControls: "Настройки безопасности",
			rowCommunitySupport: "Поддержка сообщества",
			rowEmailSupport: "Поддержка по email",
			rowPrioritySupport: "Приоритетная поддержка",
			rowDedicatedSupport: "Выделенная поддержка",
			rowSla: "SLA",
			reason1Title: "Безопасность корпоративного уровня",
			reason1Desc:
				"Шифрование при передаче, изоляция каждого аккаунта в базе данных, экспорт и удаление любой записи.",
			reason2Title: "Контекст за 70 мс",
			reason2Desc:
				"На сервере сборка контекста занимает 70 мс в медиане и 190 мс на 99-м перцентиле.",
			reason3Title: "В 7 раз меньше контекста",
			reason3Desc:
				"93,6% на LongMemEval-S при 4,1 тыс. токенов на чтение; Mastra использует около 30 тыс.",
			reason4Title: "84,1 % на BEAM-1M",
			reason4Desc:
				"80,5% на десяти миллионах токенов; читает Claude Sonnet 5.5, по протоколу бенчмарка mem0.",
			reason5Title: "Не зависит от модели",
			reason5Desc: "Работает с любой LLM, фреймворком или стеком агентов.",
			reason6Title: "Полное владение данными",
			reason6Desc: "Ваша память, ваши данные, ваш контроль.",
			criticalCard1Title: "Безопасность",
			criticalCard1Desc:
				"SSO, контроль доступа и аудит для регулируемых отраслей.",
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
				"Да, тариф Explore бесплатный и создан для разработчиков, которые пробуют постоянный контекст.",
			faq2Q: "Как измеряется использование?",
			faq2A:
				"Использование считается по числу активных пользователей, сохранённых воспоминаний и операций поиска за месяц.",
			faq3Q: "Что считается операцией с памятью?",
			faq3A:
				"Любое создание, чтение, изменение или удаление в вашем хранилище памяти.",
			faq4Q: "Можно ли сменить тариф позже?",
			faq4A: "Да. Тариф можно повысить или понизить в любой момент.",
			faq5Q: "Переносятся ли неиспользованные лимиты?",
			faq5A:
				"Нет, неиспользованные лимиты обнуляются в начале каждого расчётного периода.",
			faq6Q: "Можно ли запустить PiyAPI в своей инфраструктуре?",
			faq6A:
				"Да, в тарифе Enterprise PiyAPI может работать в вашей инфраструктуре. Расскажите нам о ваших требованиях.",
			faq7Q: "Что входит в развёртывание в своей инфраструктуре?",
			faq7A:
				"Полный контроль над развёртыванием, своя инфраструктура и возможность подключить своих поставщиков моделей.",
			faq8Q: "Заключаете ли вы корпоративные договоры?",
			faq8A:
				"Да, тариф Enterprise включает индивидуальные лимиты, SSO/SAML, журналы аудита и приоритетную помощь с развёртыванием.",
			faq9Q: "Есть ли оплата по использованию?",
			faq9A:
				"Да, сверх лимитов базового тарифа можно масштабироваться с прозрачной оплатой по использованию.",
			faq10Q: "Можно ли экспортировать данные?",
			faq10A:
				"Конечно. Данные принадлежат вам, и вы можете в любой момент экспортировать их через API.",
			faq11Q: "Помогаете ли вы с развёртыванием в продакшене?",
			faq11A:
				"Да, клиентам тарифов Scale и Enterprise мы даём приоритетную инженерную поддержку и помощь с развёртыванием.",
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
