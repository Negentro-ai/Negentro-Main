import type React from "react"
import { useState } from "react"
import { Copy, Check } from "lucide-react"
import { useLanguage } from "@/lib/i18n"

type CategoryType = "sdk" | "agents" | "connectors" | "mcp"
type LangType = "python" | "node"

interface CodeBlock {
	raw: string
	lines: {
		lineNum: number
		content: React.ReactNode
	}[]
}

interface CategoryInfo {
	id: CategoryType
	tag: string
	title: string
	subtitle: string
	code: Record<LangType, CodeBlock>
}

/*
 * Every sample below runs against the published packages: `@piyapi/sdk` 1.1.1 on npm
 * (PiyAPIClient: memories.create / batchCreate, search.semantic, context.retrieve; type-checked
 * against 1.1.0 on 2 December 2026, and 1.1.1 has the same types), `piyapi-memory` 0.3.1 on PyPI
 * (PiyAPIClient: create_memory, hybrid_search) and `@piyapi/mcp-server` 2.3.2 (whose installer
 * supports 20 apps; `--login` needs 2.7.0). Check a sample against those packages before changing it: the copy button
 * hands it to developers as is.
 */
const MCP_SAMPLE = `# Give your coding agent a memory, in one line: it signs you in, no API key needed
npx -y @piyapi/mcp-server@latest install cursor --login

# The same for Claude Code, Codex, VS Code, Windsurf, Zed and 13 more apps
npx -y @piyapi/mcp-server@latest install claude-code --login
npx -y @piyapi/mcp-server@latest install --list

# See the change to an app's config before it is made
npx -y @piyapi/mcp-server@latest install codex --dry-run`

const SAMPLES: Record<CategoryType, Record<LangType, string>> = {
	sdk: {
		python: `# pip install piyapi-memory
from piyapi_memory import PiyAPIClient

client = PiyAPIClient(api_key="YOUR_API_KEY")

# Remember: one memory per fact, scoped to the user
client.create_memory(
    content="User prefers concise answers",
    namespace="user_123",
)

# Recall: hybrid search over that user's memories
results = client.hybrid_search(
    query="How should I format replies?",
    namespace="user_123",
    limit=5,
)
for r in results:
    print(f"{r.score:.2f}  {r.content}")`,
		node: `// npm install @piyapi/sdk
import { PiyAPIClient } from "@piyapi/sdk";

const client = new PiyAPIClient({ apiKey: process.env.PIYAPI_API_KEY! });

// Remember: one memory per fact, scoped to the user
await client.memories.create({
  content: "User prefers concise answers",
  namespace: "user_123",
});

// Recall: semantic search over that user's memories
const { results } = await client.search.semantic("How should I format replies?", {
  namespace: "user_123",
  limit: 5,
});
results.forEach((r) => console.log(r.similarity.toFixed(2), r.memory.content));`,
	},
	agents: {
		python: `from openai import OpenAI
from piyapi_memory import PiyAPIClient

memory = PiyAPIClient(api_key="YOUR_API_KEY")
llm = OpenAI()

def reply(user_id: str, message: str) -> str:
    # 1. Recall only what this message needs
    hits = memory.hybrid_search(query=message, namespace=user_id, limit=8)
    known = "\\n".join(h.content for h in hits)

    # 2. Any model answers with it
    answer = llm.chat.completions.create(
        model="gpt-5-mini",
        messages=[
            {"role": "system", "content": f"What you know about this user:\\n{known}"},
            {"role": "user", "content": message},
        ],
    ).choices[0].message.content

    # 3. Remember the turn for next time
    memory.create_memory(content=f"User said: {message}", namespace=user_id)
    return answer`,
		node: `import OpenAI from "openai";
import { PiyAPIClient } from "@piyapi/sdk";

const memory = new PiyAPIClient({ apiKey: process.env.PIYAPI_API_KEY! });
const llm = new OpenAI();

export async function reply(userId: string, message: string) {
  // 1. Context for this message, held to a token budget
  const context = await memory.context.retrieve(message, {
    namespace: userId,
    maxTokens: 4000,
    format: "text",
  });

  // 2. Any model answers with it
  const res = await llm.chat.completions.create({
    model: "gpt-5-mini",
    messages: [
      { role: "system", content: \`What you know about this user:\\n\${context.content}\` },
      { role: "user", content: message },
    ],
  });

  // 3. Remember the turn for next time
  await memory.memories.create({ content: \`User said: \${message}\`, namespace: userId });
  return res.choices[0].message.content;
}`,
	},
	connectors: {
		python: `from piyapi_memory import PiyAPIClient

client = PiyAPIClient(api_key="YOUR_API_KEY")

# Bring existing knowledge in, with where and when it happened
records = [
    {"text": "Refund approved for order 4417", "source": "zendesk", "at": "2026-11-02T10:14:00Z"},
    {"text": "Customer moved to the Pro plan", "source": "stripe", "at": "2026-11-05T08:30:00Z"},
]
for rec in records:
    client.create_memory(
        content=rec["text"],
        namespace="acct_981",
        metadata={"source": rec["source"]},
        event_time=rec["at"],
    )

# Every app and every model now reads the same memory
results = client.hybrid_search(query="What plan is this account on?", namespace="acct_981")`,
		node: `import { PiyAPIClient } from "@piyapi/sdk";

const client = new PiyAPIClient({ apiKey: process.env.PIYAPI_API_KEY! });

// Bring existing knowledge in, with where it came from
const result = await client.memories.batchCreate([
  { content: "Refund approved for order 4417", namespace: "acct_981", metadata: { source: "zendesk" } },
  { content: "Customer moved to the Pro plan", namespace: "acct_981", metadata: { source: "stripe" } },
]);
console.log(\`\${result.summary.successful} memories stored\`);

// Every app and every model now reads the same memory
const { results } = await client.search.semantic("What plan is this account on?", {
  namespace: "acct_981",
});`,
	},
	mcp: { python: MCP_SAMPLE, node: MCP_SAMPLE },
}

/* A small highlighter that reproduces the section's original colours:
   comments green, keywords blue and semibold, strings red. */
const KEYWORDS = new Set([
	"from",
	"import",
	"def",
	"return",
	"for",
	"in",
	"as",
	"async",
	"await",
	"const",
	"new",
	"export",
	"function",
	"npx",
	"install",
])
const TOKEN =
	/(#.*$|\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`|\bf"(?:[^"\\]|\\.)*")|([A-Za-z_][A-Za-z0-9_-]*)/g

function highlightLine(line: string): React.ReactNode {
	if (line.trim() === "") return <span>&nbsp;</span>
	const out: React.ReactNode[] = []
	let last = 0
	for (const m of line.matchAll(TOKEN)) {
		const at = m.index ?? 0
		if (at > last) out.push(line.slice(last, at))
		const [text, comment, string, word] = m
		if (comment) {
			out.push(
				<span key={at} className="text-[#16A34A]">
					{text}
				</span>,
			)
		} else if (string) {
			out.push(
				<span key={at} className="text-[#DC2626]">
					{text}
				</span>,
			)
		} else if (word && KEYWORDS.has(word)) {
			out.push(
				<span key={at} className="text-[#2563EB] font-semibold">
					{text}
				</span>,
			)
		} else {
			out.push(text)
		}
		last = at + text.length
	}
	if (last < line.length) out.push(line.slice(last))
	return <span>{out}</span>
}

function toBlock(raw: string): CodeBlock {
	return {
		raw,
		lines: raw.split("\n").map((line, i) => ({
			lineNum: i + 1,
			content: highlightLine(line),
		})),
	}
}

export const CodeIntegrationSection: React.FC = () => {
	const { t } = useLanguage()
	const [activeCategory, setActiveCategory] = useState<CategoryType>("sdk")
	const [activeLang, setActiveLang] = useState<LangType>("python")
	const [copied, setCopied] = useState(false)

	const meta: Record<CategoryType, Omit<CategoryInfo, "code">> = {
		sdk: {
			id: "sdk",
			tag: t.code.tag01,
			title: t.code.sdkTitle,
			subtitle: t.code.sdkSubtitle,
		},
		agents: {
			id: "agents",
			tag: t.code.tag02,
			title: t.code.agentsTitle,
			subtitle: t.code.agentsSubtitle,
		},
		connectors: {
			id: "connectors",
			tag: t.code.tag03,
			title: t.code.connectorsTitle,
			subtitle: t.code.connectorsSubtitle,
		},
		mcp: {
			id: "mcp",
			tag: t.code.tag04,
			title: t.code.mcpTitle,
			subtitle: t.code.mcpSubtitle,
		},
	}

	const CATEGORIES = Object.fromEntries(
		(Object.keys(meta) as CategoryType[]).map((id) => [
			id,
			{
				...meta[id],
				code: {
					python: toBlock(SAMPLES[id].python),
					node: toBlock(SAMPLES[id].node),
				},
			},
		]),
	) as Record<CategoryType, CategoryInfo>

	const activeCategoryData = CATEGORIES[activeCategory]
	const currentCode = activeCategoryData.code[activeLang]

	const handleCopy = () => {
		navigator.clipboard.writeText(currentCode.raw)
		setCopied(true)
		setTimeout(() => setCopied(false), 2000)
	}

	const categoryKeys: CategoryType[] = ["sdk", "agents", "connectors", "mcp"]

	return (
		<section className="w-full bg-white pt-4 sm:pt-6 lg:pt-8 pb-12 sm:pb-16 lg:pb-20 flex flex-col justify-center items-center font-['DM_Sans',sans-serif]">
			{/* Universal Margin Container */}
			<div className="container-universal flex flex-col items-center">
				{/* Section Header - Perfectly centered between workflows above and sandbox below */}
				<div className="text-center max-w-4xl mx-auto mb-12 sm:mb-16 lg:mb-20">
					<h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#0F1123] tracking-[-0.03em] leading-[1.15]">
						{t.code.headlinePre}
						<span className="text-[#765DFB]">{t.code.headlineHighlight}</span>
						{t.code.headlinePost}
					</h2>
				</div>

				{/* Outer Container */}
				<div className="w-full max-w-[1366px] rounded-[18px] bg-white border border-[#2D2A54]/30 shadow-[0_12px_40px_rgba(15,46,92,0.04)] overflow-hidden flex flex-col lg:flex-row min-h-[634px] mx-auto">
					{/* Category Sidebar */}
					<div className="w-full lg:w-[320px] shrink-0 border-b lg:border-b-0 lg:border-r border-[#2D2A54]/30 bg-white flex flex-col justify-start">
						{categoryKeys.map((catKey, index) => {
							const cat = CATEGORIES[catKey]
							const isActive = activeCategory === catKey
							return (
								<button
									key={cat.id}
									type="button"
									onClick={() => setActiveCategory(catKey)}
									className={`w-full text-left p-6 sm:p-7 border-b border-[#2D2A54]/30 transition-all duration-200 cursor-pointer ${
										isActive
											? `bg-[#37338C] text-white shadow-sm ${index === 0 ? "lg:rounded-tl-[16px]" : ""}`
											: "bg-transparent hover:bg-black/[0.03] text-[#0B1015]"
									}`}
								>
									<div className="flex items-baseline gap-1.5 font-normal">
										<span
											className={`font-mono text-xs font-normal ${
												isActive ? "text-white/70" : "text-[#888E94]"
											}`}
										>
											{cat.tag}
										</span>
										<span
											className={`text-[17.6px] font-normal font-['DM_Sans',sans-serif] tracking-normal ${
												isActive ? "text-white" : "text-[#0B1015]"
											}`}
										>
											{cat.title}
										</span>
									</div>
									{isActive && (
										<p className="text-white/80 text-xs sm:text-[13px] mt-2 leading-relaxed font-normal">
											{cat.subtitle}
										</p>
									)}
								</button>
							)
						})}

						<div className="flex-1 bg-white" />
					</div>

					{/* Code Window */}
					<div className="flex-1 min-w-0 w-full bg-white p-3.5 sm:p-8 lg:p-10 flex items-center justify-center">
						<div className="w-full max-w-[940px] rounded-[16px] bg-white border border-[#2D2A54]/30 shadow-[0_12px_36px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col transition-all duration-200">
							{/* Window Top Header Bar with Border Divider */}
							<div className="h-[48px] px-5 sm:px-6 bg-white border-b border-[#2D2A54]/30 flex items-center justify-between">
								{/* 3 Mac Window Control Dots */}
								<div className="flex items-center gap-2">
									<div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
									<div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
									<div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
								</div>

								{/* Right Header Area: Language Switcher & Copy */}
								<div className="flex items-center gap-3">
									{/* Language Selector */}
									<div className="flex items-center bg-[#F0EFF7] p-0.5 rounded-lg text-xs font-bold text-[#0B1015] border border-[#2D2A54]/15">
										{/* Python Option */}
										<button
											type="button"
											onClick={() => setActiveLang("python")}
											className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[11px] font-bold tracking-wider transition-all cursor-pointer ${
												activeLang === "python"
													? "bg-white text-[#0B1015] shadow-xs"
													: "text-[#6B7280] hover:text-[#0B1015]"
											}`}
										>
											{/* Python Logo Icon */}
											<svg
												aria-hidden="true"
												className="w-3.5 h-3.5"
												viewBox="0 0 24 24"
												fill="currentColor"
											>
												<path
													d="M11.914 0C5.789 0 6.166 2.664 6.166 2.664l.006 2.76h5.84v.828H3.816S0 5.794 0 11.922c0 6.13 3.33 5.918 3.33 5.918h1.988v-2.798s-.108-3.33 3.27-3.33h5.61v-.846h-5.61s-2.54-.036-2.54-2.52c0-2.484 2.18-2.484 2.18-2.484h7.68s3.064.036 3.064-3.018c0-3.054-3.064-2.514-3.064-2.514zm-3.09 1.636a.91.91 0 1 1 0 1.818.91.91 0 0 1 0-1.818z"
													fill="#3776AB"
												/>
												<path
													d="M12.086 24c6.125 0 5.748-2.664 5.748-2.664l-.006-2.76h-5.84v-.828h8.196s3.816.458 3.816-5.67c0-6.13-3.33-5.918-3.33-5.918h-1.988v2.798s.108 3.33-3.27 3.33h-5.61v.846h5.61s2.54.036 2.54 2.52c0 2.484-2.18 2.484-2.18 2.484h-7.68s-3.064-.036-3.064 3.018c0 3.054 3.064 2.514 3.064 2.514zm3.09-1.636a.91.91 0 1 1 0-1.818.91.91 0 0 1 0 1.818z"
													fill="#FFD43B"
												/>
											</svg>
											<span>PYTHON</span>
										</button>

										{/* Node.js Option */}
										<button
											type="button"
											onClick={() => setActiveLang("node")}
											className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[11px] font-bold tracking-wider transition-all cursor-pointer ${
												activeLang === "node"
													? "bg-white text-[#0B1015] shadow-xs"
													: "text-[#6B7280] hover:text-[#0B1015]"
											}`}
										>
											{/* Node.js Logo Icon */}
											<svg
												aria-hidden="true"
												className="w-3.5 h-3.5 text-[#5FA04E]"
												viewBox="0 0 24 24"
												fill="currentColor"
											>
												<path d="M12 0L1.608 6v12L12 24l10.392-6V6L12 0zm-1.077 17.653c-2.83 0-4.323-1.428-4.323-3.834 0-2.428 1.493-3.856 4.323-3.856 2.852 0 4.345 1.428 4.345 3.856 0 2.406-1.493 3.834-4.345 3.834z" />
											</svg>
											<span>NODE JS</span>
										</button>
									</div>

									{/* Copy Code Button */}
									<button
										type="button"
										onClick={handleCopy}
										className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#F4F3FA] hover:bg-[#EBE9F5] text-[#5A5D7A] hover:text-[#0B1015] text-[11px] font-medium border border-[#2D2A54]/15 transition-colors cursor-pointer"
										title="Copy to clipboard"
									>
										{copied ? (
											<>
												<Check className="w-3 h-3 text-emerald-600" />
												<span className="text-emerald-600 font-semibold">
													Copied
												</span>
											</>
										) : (
											<>
												<Copy className="w-3 h-3" />
												<span>Copy</span>
											</>
										)}
									</button>
								</div>
							</div>

							{/* Code View Body with Line Numbers */}
							<div className="p-5 sm:p-7 overflow-x-auto bg-white">
								<div className="font-mono text-xs sm:text-[13px] leading-[1.65] flex">
									{/* Gutter / Line Numbers */}
									<div className="select-none text-[#9CA3AF] text-right pr-5 sm:pr-7 shrink-0 flex flex-col font-mono text-xs sm:text-[13px]">
										{currentCode.lines.map((l) => (
											<span
												key={l.lineNum}
												className="h-[21.5px] leading-[21.5px]"
											>
												{l.lineNum}
											</span>
										))}
									</div>

									{/* Syntax Highlighted Code Lines */}
									<div className="flex-1 overflow-x-auto text-[#111827] flex flex-col font-mono text-xs sm:text-[13px] whitespace-pre">
										{currentCode.lines.map((l) => (
											<div
												key={l.lineNum}
												className="h-[21.5px] leading-[21.5px]"
											>
												{l.content}
											</div>
										))}
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}
