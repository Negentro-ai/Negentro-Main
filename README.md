<p align="center">
  <img src="piyapi.png" width="400" alt="PiyAPI by Negentro"/>
</p>

<p align="center">
  <b>The memory layer for AI agents. PiyAPI remembers every user across sessions and sends your model only what each answer needs.</b>
</p>

<p align="center">
  <a href="https://docs.negentro.tech">Docs</a> ·
  <a href="https://docs.negentro.tech/quickstart">Quickstart</a> ·
  <a href="https://www.negentro.tech/research">Benchmarks</a> ·
  <a href="https://piyapi.cloud/login">Dashboard</a> ·
  <a href="https://discord.gg/negentro">Discord</a>
</p>

<div align="center">
<details><summary><b>Read this in other languages</b></summary>

🇺🇸 <a href="README.md">English</a> | 🇨🇳 <a href="README.zh-CN.md">简体中文</a>

</details>
</div>

<p align="center">
  <a href="https://www.npmjs.com/package/@piyapi/sdk"><img src="https://img.shields.io/npm/v/@piyapi/sdk?style=flat-square&color=blue" alt="npm"/></a>
  <a href="https://pypi.org/project/piyapi-memory/"><img src="https://img.shields.io/pypi/v/piyapi-memory?style=flat-square&color=blue" alt="PyPI"/></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-Apache%202.0-purple.svg" alt="License"/></a>
  <a href="https://discord.gg/negentro"><img src="https://img.shields.io/badge/Discord-Join-5865F2?style=flat-square&logo=discord&logoColor=white" alt="Discord"/></a>
  <a href="https://github.com/NegentroWorld/Piyapi-by-Negentro/actions/workflows/ci.yml"><img src="https://github.com/NegentroWorld/Piyapi-by-Negentro/actions/workflows/ci.yml/badge.svg" alt="CI"/></a>
  <a href="docs/API.md"><img src="https://img.shields.io/badge/API_Endpoints-16-informational.svg" alt="Endpoints"/></a>
  <a href="packages/mcp-server/"><img src="https://img.shields.io/badge/MCP_Tools-63-orange.svg" alt="MCP Tools"/></a>
  <a href="#-testing--verification"><img src="https://img.shields.io/badge/Tests-9258%20passed-brightgreen.svg" alt="Tests"/></a>
</p>

---

## 📈 Benchmarks (November 2026)

**84.1% on BEAM-1M** · **93.6% on LongMemEval-S** · **99.4% recall@10** · **96.0% on LoCoMo** · **97% fewer tokens than the full history**

Five long-term memory benchmarks, run without answer hints and under each competitor's own protocol. PiyAPI leads
mem0 by 14 points on BEAM-1M and by 30 at ten million tokens, matches Mastra's LongMemEval score with a seventh of the
context, and needs 6× fewer tokens per correct answer than Supermemory on Supermemory's own benchmark.

| Benchmark (questions) | PiyAPI | Compared with | Margin | Basis |
|---|---|---|---|---|
| BEAM-1M (700) | **84.1%** passed | mem0 70.1% | **+14.0 points**; ahead in 29 of 35 conversations | mem0's answer prompt, judge prompt and pass rule; PiyAPI read by Claude Sonnet 5.5, mem0 by gpt-5 |
| BEAM-10M (200) | **80.5%** passed | mem0 50.5% | **+30.0 points**; ahead in all 10 conversations | as above; from 1M to 10M tokens PiyAPI drops 3.6 points, mem0 19.6 |
| BEAM-1M, memory against memory (500) | **397** passed | past.dev 359 | **+38 questions**; rubric +5.7 (95% CI 3.1 to 8.1) | one reader (Claude Haiku 5.5), one prompt and one judge for both; past.dev's published retrieval |
| LongMemEval-S (500) | **93.6%** correct, 4.1k tokens per read | Mastra 93.6%, about 30k tokens | **same score, 7× less context** | official judge; gpt-5-mini reads, gpt-5 on the 64 questions where two reads differ |
| LongMemEval-S retrieval (470) | **99.4%** recall@10, **98.5%** recall@5 | naive vector search 98.1%, 96.8% | **+13.2 points** on the exact evidence turn in the top 5 | LongMemEval's own retrieval metric; same memories and embedder |
| LoCoMo, correctly keyed (1,441) | **96.0%** at retrieval depth 50 | mem0 93.3% | **+2.6 points**; 68 questions only PiyAPI answers, 30 only mem0 | mem0's judge prompt; judge models differ |
| ConvoMem (2,843) | **95.6%**; 99.4% of facts recalled | no vendor result published | | Supermemory's MemoryBench protocol |
| xAFS (102) | **59k** tokens per correct answer | Supermemory SMFS 359k | **6.1× fewer tokens** | Supermemory's benchmark and its headline metric |
| Token cost on Claude (120) | **4.5k** tokens per question | full history 168k | **97.3% fewer**; $24.30 against $678 per 1,000 questions on Claude Opus 5.5 | exact Claude token counts; model bill without prompt caching |

Counting answers longer than mem0's 4,096-token budget as failed, BEAM is 81.1% and 76.5%. The LongMemEval score is
replayed from recorded answers, and the same two-read routing ships as an opt-in `/ask` setting. LoCoMo's depth 50 was
chosen on its own questions. Full method and every caveat:
[PiyAPI benchmark results (PDF)](public/reports/piyapi-benchmark-results-2026-11.pdf) · [negentro.tech/research](https://www.negentro.tech/research) · [every answer and verdict on GitHub](https://github.com/Negentro-ai/piyapi-benchmarks)

---

## What is PiyAPI?

**PiyAPI** is the memory layer for AI agents, built by [Negentro](https://www.negentro.tech). Your application stores each user's conversations, documents and facts; when the user asks something, PiyAPI returns the few thousand tokens that answer needs, with their dates and a receipt of the memories it used, instead of the whole history. Use it over a REST API, the TypeScript and Python SDKs, or the MCP server in Claude Code, Cursor and other MCP clients.

**Ahead on its competitors' own benchmarks, under their own rules:** on mem0's protocol PiyAPI passes **84.1%** of BEAM-1M questions (mem0 70.1%) and **80.5%** of BEAM-10M (mem0 50.5%); on Supermemory's xAFS it needs **6.1× fewer tokens** per correct answer than Supermemory's SMFS; on LongMemEval it answers **468 of 500**, Mastra's score, from 4.1k tokens per read instead of about 30k. It reaches **99.4% recall@10**, sends **97% fewer tokens** than the full history, and holds up as histories grow: from one to ten million tokens on BEAM it loses 6.0 points, where Mastra loses 14.2 and mem0 15.5. [Every answer is published](https://github.com/Negentro-ai/piyapi-benchmarks) · [PiyAPI vs mem0, Mastra and Supermemory](https://www.negentro.tech/compare).

<sub>PiyAPI is a product of Negentro (negentro.tech). It is not PiAPI (piapi.ai), and Negentro is not negentro.com.</sub>

| | |
|---|---|
| 🧠 **Memory** | Store, correct, pin and forget memories, one namespace per user. Updates keep the old text as versions you can roll back to. |
| 🔍 **Hybrid Search** | Search by meaning and by exact words in one query; the server picks the balance per query, or you set it. |
| 🤖 **Context and answers** | `/context/retrieve` returns the relevant memories within a token budget; `/ask` answers from them and lists its sources. |
| 🕰️ **Time-aware** | Each memory records when it happened (`event_time`) as well as when it was stored, so questions about time use the right dates. |
| 🔌 **Connectors** | Google Drive · Gmail · Notion · GitHub · Slack · Jira · Obsidian · a web clipper · chat exports from ChatGPT, Claude and Gemini. |
| 📄 **Multi-modal Processing** | PDFs, images (OCR), videos (transcription), code (AST-aware chunking). Upload and it works. |
| 🔐 **Privacy & Compliance** | PHI/PII redaction, tokenization, audit logs, legal hold, data residency, geo-fencing. |
| 🧩 **63 MCP Tools** | Memory in Claude Code, Cursor, Codex, Claude Desktop, VS Code, Windsurf, Zed and other MCP clients; a 6-tool core profile keeps prompts small. |
| 🔑 **Your own model keys** | `/ask` answers with your own OpenAI, Anthropic, Google, DeepSeek or other provider key, saved in your account or sent per request. |

---

## Use PiyAPI

### 🧑‍💻 I use AI tools

Give your AI assistant persistent memory across every conversation. PiyAPI remembers your preferences, projects, and past discussions — and gets smarter over time.

**[→ Jump to MCP setup](#give-your-ai-memory--mcp-setup)**

### 🔧 I'm building AI products

Add memory, RAG, user profiles, knowledge graphs, and connectors to your agents and apps with **a single API**.

No vector DB config. No embedding pipelines. No chunking strategies.

**[→ Jump to developer quickstart](#build-with-piyapi)**

### 🖥️ I want dedicated infrastructure

Enterprise plans run PiyAPI on dedicated infrastructure or your own, with custom limits and SLA and contract terms by
agreement.

**[→ Talk to us](https://www.negentro.tech/company)**

---

## Give Your AI Memory — MCP Setup

PiyAPI ships with a full Model Context Protocol server exposing 63 tools (6 in the core profile), 7 prompts, 7 resources and 3 resource templates.

Add to your `claude_desktop_config.json` or `mcp_config.json`:

```json
{
  "mcpServers": {
    "piyapi": {
      "command": "npx",
      "args": ["-y", "@piyapi/mcp-server"],
      "env": {
        "PIYAPI_API_KEY": "your_piyapi_api_key_here",
        "PIYAPI_BASE_URL": "https://api.piyapi.cloud"
      }
    }
  }
}
```

Or let the installer write it for you (`--list` shows the 20+ supported apps):

```bash
npx -y @piyapi/mcp-server install cursor --api-key YOUR_PIYAPI_API_KEY
```

Clients that take a URL use the hosted endpoint, `https://mcp.piyapi.cloud/mcp` (Streamable HTTP), with your key in
`Authorization: Bearer <PiyAPI key>`.

### What your AI gets

| Tool | What it does |
|---|---|
| `get_memory_context` | The memories that bear on the current question, within a token budget |
| `search_memories` | Hybrid search (meaning and exact words) across memories |
| `ask_memory` | An answer from the memories, with the ones it used |
| `store_memory` | Store a new memory |
| `update_memory` | Correct a memory; the old text is kept as a version |
| `delete_memory` | Delete a memory |

These six are the core profile (`PIYAPI_MCP_PROFILE=core`); the full profile has 63 tools.

---

## Build with PiyAPI

If you're building AI agents or apps, PiyAPI gives you the entire context stack through one API — memory, cognitive RAG, knowledge graphs, user profiles, connectors, and file processing.

### Install

```bash
npm install @piyapi/sdk    # or: pip install piyapi-memory
```

### Quickstart

<details>
<summary><b>TypeScript / Node.js</b></summary>

```typescript
import { PiyAPIClient } from '@piyapi/sdk';

const client = new PiyAPIClient({ apiKey: process.env.PIYAPI_API_KEY });

// 1. Store a memory (one namespace per end user)
await client.memories.create({
  content: 'User prefers dark mode UI and works primarily with React and TypeScript.',
  namespace: 'user_9918',
  metadata: { source: 'onboarding_chat' },
});

// 2. Hybrid search: meaning and exact words in one call
const { results } = await client.search.hybrid('What frontend framework does the user prefer?', {
  namespace: 'user_9918',
  limit: 5,
});

// 3. The context an answer needs, for your own model's prompt
const context = await client.context.retrieve("Summarize the user's code preferences.", {
  namespace: 'user_9918',
  maxTokens: 2000,
});

// 4. Or an answer, with the memories it used
const answer = await client.ask("Summarize the user's code preferences.", { namespace: 'user_9918' });
console.log(answer.answer, answer.sources);
```
</details>

<details>
<summary><b>Python</b></summary>

```python
import os
from piyapi_memory import PiyAPIClient

client = PiyAPIClient(api_key=os.environ["PIYAPI_API_KEY"])

# 1. Store a memory (one namespace per end user)
client.create_memory(
    "User prefers dark mode UI and works primarily with React and TypeScript.",
    namespace="user_9918",
    metadata={"source": "onboarding_chat"},
)

# 2. Hybrid search
for r in client.hybrid_search("frontend framework preference", namespace="user_9918", limit=5):
    print(r.score, r.content)

# 3. Context for your own model's prompt
context = client.retrieve_context("Summarize the user's code preferences.", namespace="user_9918")

# 4. Or an answer from the memories
answer = client.ask("Summarize the user's code preferences.", namespace="user_9918")
print(answer["answer"])
```
</details>

<details>
<summary><b>LangChain</b></summary>

```python
import os
from piyapi_langchain import PiyAPIVectorStore

store = PiyAPIVectorStore(api_key=os.environ["PIYAPI_API_KEY"], namespace="user_9918")
retriever = store.as_retriever(search_kwargs={"k": 5})
docs = retriever.invoke("What was our roadmap decision last Tuesday?")
```
</details>

### API at a glance

| Method | Purpose |
|---|---|
| `POST /api/v1/memories` | Store a memory |
| `POST /api/v1/memories/batch` | Store up to 100 memories |
| `POST /api/v1/conversations/ingest` | Store a conversation as overlapping windows |
| `PATCH /api/v1/memories/:id` | Correct a memory (versions kept) |
| `POST /api/v1/memories/forget` | Delete what matches a filter, after a dry run |
| `POST /api/v1/search/hybrid` | Search by meaning and exact words |
| `POST /api/v1/context/retrieve` | The relevant memories within a token budget |
| `POST /api/v1/ask` | An answer from the memories, with sources |
| `POST /api/v1/documents/upload` | Upload a document to be chunked and stored |
| `POST /api/v1/webhooks` | Get signed events when memories change |

Full API reference → [docs.negentro.tech/api-reference/overview](https://docs.negentro.tech/api-reference/overview)

---

## Architecture

```mermaid
graph LR
    A[Your Agent] --> B[Piyapi API]
    B --> C[Hybrid Search]
    B --> D[PiyGraph KG]
    B --> E[Bitemporal Store]
    C & D & E --> F[Context Response]
```

---

## Works with

**OpenAI** · **Anthropic** · **Google Gemini** · **LangChain** · **LlamaIndex** · **OpenAI Agents SDK** · **Mastra** · **Vercel AI SDK** · **CrewAI** · **Cursor** · **Claude Code** · **Claude Desktop** · **Windsurf** · **VS Code** · **Ollama** · **Groq**

---

## Deployment

PiyAPI runs as a hosted API at [piyapi.cloud](https://piyapi.cloud): start on the Free plan, with nothing to
operate; paid plans start at $18 a month ([pricing](https://www.negentro.tech/pricing)). Enterprise adds custom limits,
dedicated infrastructure or your own, and SLA and contract terms by agreement;
[talk to us](https://www.negentro.tech/company).

The client libraries, the MCP server and the framework integrations are open source (MIT) at
[github.com/Negentro-ai/piyapi-sdks](https://github.com/Negentro-ai/piyapi-sdks). The MCP server runs on your own
machine (`npx -y @piyapi/mcp-server`) and calls the API with your key.
---

## Enterprise Features

| Feature | Description |
|---|---|
| **Data Residency & Geo-Fencing** | Control where your data lives |
| **Legal Hold & Litigation Blocks** | Dual-custody breakglass for compliance |
| **PHI/PII Redaction** | Automatic tokenization and privacy filtering |
| **Namespace Isolation** | Strict tenant separation for multi-tenant deployments |
| **On-Prem Licensing** | Run PiyAPI entirely within your infrastructure |

**Enterprise inquiries:** `care.piyapi@outlook.com`

---

## SDKs & Integrations

| Platform | Package |
|---|---|
| **TypeScript / Node.js** | `@piyapi/sdk` |
| **Python** | `piyapi-memory` |
| **LangChain** | `packages/langchain-adapter` |
| **MCP Server** | 63 tools, 7 prompts, 7 resources and 3 resource templates |

---

## Categorized MCP Tools

| Category | Tools | Description |
| :--- | :--- | :--- |
| **Memory Lifecycle** | `store_memory`, `update_memory`, `get_memory`, `delete_memory`, `list_memories`, `batch_create`, `pin_memory` | Complete CRUD and bulk ingestion with auto-embedding and graph extraction. |
| **Search & Retrieval** | `search_memories`, `fuzzy_search`, `get_context`, `create_context_session`, `ask_memory` | Hybrid search, trigram typo tolerance, and token-aware context packing for LLM prompts. |
| **Knowledge Graph** | `get_graph`, `graph_traverse`, `create_relationship`, `delete_relationship`, `get_clusters`, `kg_search`, `kg_entities`, `kg_ingest`, `kg_stats` | Interactive relationship graphs, multi-hop traversals, entity lookup, and cluster extraction. |
| **Temporal & Time Travel** | `kg_time_travel`, `version_history`, `rollback_memory` | Reconstruct memory state as of any historical timestamp; inspect and rollback diffs. |
| **Cognitive & Quality** | `session_mine`, `session_propose`, `deduplicate`, `find_contradictions`, `memory_audit`, `feedback_positive`, `feedback_negative` | Extract candidate memories from transcripts, find duplicates and contradictions, and record which memories helped. |
| **Data Connectors** | `list_connectors`, `trigger_connector_sync`, `clip_web_page`, `get_connector_logs` | Run connector syncs for Google Drive, Notion, GitHub and others, and clip web pages into memory. |
| **Security & Privacy** | `check_phi`, `export_all` | Verify text for Protected Health Information (PHI) and generate GDPR export bundles. |

---

## How it works under the hood

```
Your app / AI tool  (REST · TypeScript and Python SDKs · MCP server)
        ↓
     PiyAPI API     keys, namespace scope, plan and rate limits
        │
        ├── Memories        text, tags, metadata, dates and versions in PostgreSQL + pgvector
        ├── Retrieval       search by meaning and by exact words, ranked together
        ├── Context         the relevant memories within a token budget, with their dates
        ├── Answers         /ask with your own model key, with the memories it used
        ├── Connectors      Google Drive, Gmail, Notion, GitHub, Slack, Jira and more
        ├── Privacy         PHI/PII checks and redaction, per-namespace retention and exclusions
        └── Documents       PDFs and other files chunked into searchable memories
```

**Memory, not just retrieval.** Each user's facts are kept, corrected and forgotten over time in their own namespace,
and every read returns only what the current question needs.

**Time-aware.** A memory records when it happened (`event_time`, and `valid_at`/`invalid_at` for facts that held for
a while) as well as when it was stored, so "what did I say before the move?" uses the right dates.

---

## Legal & Compliance Disclaimer

> ⚠️ PiyAPI provides technical controls (e.g., PHI/PII redaction, field-level encryption, audit logging) designed to assist in meeting compliance requirements. Full compliance with regulations such as HIPAA, GDPR, or SOC 2 requires appropriate infrastructure configuration, organizational governance, and a signed Business Associate Agreement (BAA) where applicable.

**Security disclosures:** `piyapi.cloud@gmail.com` — do NOT open a public GitHub issue for security vulnerabilities.

---

## 🤝 Community & Support

<p align="center">
  <a href="https://www.linkedin.com/company/negentroai/"><img src="https://img.shields.io/badge/LinkedIn-negentroai-0077B5?style=flat&logo=linkedin&logoColor=white" alt="LinkedIn"/></a>
  <a href="https://x.com/negentroai?s=11"><img src="https://img.shields.io/badge/X-negentroai-000000?style=flat&logo=x&logoColor=white" alt="X"/></a>
  <a href="https://www.instagram.com/negentro_ai"><img src="https://img.shields.io/badge/Instagram-negentro__ai-E4405F?style=flat&logo=instagram&logoColor=white" alt="Instagram"/></a>
  <a href="https://www.reddit.com/u/Negentro_AI"><img src="https://img.shields.io/badge/Reddit-u%2FNegentro__AI-FF4500?style=flat&logo=reddit&logoColor=white" alt="Reddit"/></a>
  <a href="https://discord.gg/negentro"><img src="https://img.shields.io/badge/Discord-Join-5865F2?style=flat&logo=discord&logoColor=white" alt="Discord"/></a>
</p>

- 🐛 **Issues:** [GitHub Issues](https://github.com/NegentroWorld/Piyapi-by-Negentro/issues)
- 💬 **Discussions:** [GitHub Discussions](https://github.com/NegentroWorld/Piyapi-by-Negentro/discussions)
- 📖 **Documentation:** [docs.negentro.tech](https://docs.negentro.tech)
- 🏢 **Enterprise:** `care.piyapi@outlook.com`
- 🔒 **Security:** `piyapi.cloud@gmail.com`

---

## Contributors

<a href="https://github.com/NegentroWorld/Piyapi-by-Negentro/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=NegentroWorld/Piyapi-by-Negentro" alt="Contributors"/>
</a>

[![Star History Chart](https://api.star-history.com/svg?repos=NegentroWorld/Piyapi-by-Negentro&type=Date)](https://star-history.com/#NegentroWorld/Piyapi-by-Negentro)

---

## License

Apache 2.0 © [Negentro](https://www.negentro.tech)

<p align="center">
<strong>PiyAPI by Negentro — Giving AI Agents a True Persistent Mind.</strong>
</p>
