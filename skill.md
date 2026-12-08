---
name: negentro
description: Use when building AI agents and applications that need persistent memory across sessions. Reach for this skill to store facts per user, retrieve the context a prompt needs, answer from memories, or connect PiyAPI to an agent framework or MCP client.
metadata:
  mintlify-proj: negentro
  version: "1.1"
---

# Negentro (PiyAPI) skill

## Product summary

PiyAPI (by Negentro) is a memory API for AI applications. Store what users tell your AI as memories, one namespace
per user; before each model call, retrieve the memories that bear on the message as context, or ask PiyAPI to answer
from them. Reads combine search by meaning with exact-word search.

- TypeScript SDK: `@piyapi/sdk` (`npm install @piyapi/sdk`)
- Python SDK: `piyapi-memory` (`pip install piyapi-memory`)
- MCP server: `npx -y @piyapi/mcp-server` (installer: `npx -y @piyapi/mcp-server install <client> --api-key <key>`)
- API base: `https://api.piyapi.cloud/api/v1`, with `Authorization: Bearer sk_live_...`
- Docs: `https://docs.negentro.tech`

## When to use

- An agent or app must remember users, preferences, decisions or project facts across sessions.
- A prompt needs the relevant parts of a long history within a token budget.
- A coding agent (Claude Code, Cursor, Codex and others) needs project memory through MCP.
- A LangChain, LangGraph, LlamaIndex, CrewAI, AutoGen, Mastra, Google ADK or Vercel AI SDK app needs a memory store.

## Core endpoints

| Method | Endpoint | Purpose |
| :-- | :-- | :-- |
| `POST` | `/memories` | Store a memory (`content`, `namespace`, `tags`, `metadata`, `event_time`) |
| `POST` | `/memories/batch` | Store up to 100 memories |
| `POST` | `/conversations/ingest` | Store a conversation as overlapping windows |
| `GET` | `/memories`, `/memories/:id` | List memories, or get one |
| `PATCH` | `/memories/:id` | Correct a memory; the old text is kept as a version |
| `DELETE` | `/memories/:id` | Delete a memory |
| `POST` | `/memories/forget` | Delete what matches a filter (dry run, then confirm) |
| `POST` | `/search/hybrid` | Search by meaning and exact words |
| `POST` | `/context/retrieve` | The relevant memories as text, within `max_tokens` |
| `POST` | `/ask` | An answer from the memories, with `sources` |

## TypeScript

```typescript
import { PiyAPIClient } from "@piyapi/sdk";

const client = new PiyAPIClient({ apiKey: process.env.PIYAPI_API_KEY });

await client.memories.create({
  content: "Prefers dark mode and concise TypeScript examples.",
  namespace: "user_1029",
  tags: ["preferences"],
});

const context = await client.context.retrieve("How should I format this component?", {
  namespace: "user_1029",
  maxTokens: 1000,
});
// context.content goes into the prompt

const hits = await client.search.hybrid("ui preference", { namespace: "user_1029", limit: 5 });
const answer = await client.ask("What UI does the user prefer?", { namespace: "user_1029" });
```

## Python

```python
import os
from piyapi_memory import PiyAPIClient

client = PiyAPIClient(api_key=os.environ["PIYAPI_API_KEY"])

client.create_memory("Prefers dark mode and concise TypeScript examples.", namespace="user_1029", tags=["preferences"])

context = client.retrieve_context("How should I format this component?", namespace="user_1029", max_tokens=1000)
# context["content"] goes into the prompt

for r in client.hybrid_search("ui preference", namespace="user_1029", limit=5):
    print(r.score, r.content)
```

## Rules

- One namespace per end user; never mix users in one namespace.
- Store one fact per memory; update a memory when a fact changes instead of storing a contradiction.
- Keep API keys on the server; browsers get short-lived end-user tokens (`POST /end-user-tokens`).
- Put retrieved context in the user message, not the system prompt, so the system prompt stays cacheable.
