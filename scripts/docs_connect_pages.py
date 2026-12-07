#!/usr/bin/env python3
"""Rewrite the docs' integration and agent-plugin stubs as short, accurate "connect today" guides.

    python3 -I scripts/docs_connect_pages.py

The stubs carried generation leftovers in their titles and descriptions ("Content Pending in Source Documentation",
"Rule 5 - Red Indicator"). Each page keeps its title, sidebar title and icon and gets: what PiyAPI adds, the MCP
server block (verified against @piyapi/mcp-server 2.2.0's README) and/or an SDK sample (the samples on negentro.tech,
type-checked against @piyapi/sdk 1.0.0 and written to piyapi-memory 0.2.0's API).
"""
import json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(ROOT, "docs")

MCP_BLOCK = """```json
{
  "mcpServers": {
    "piyapi": {
      "command": "npx",
      "args": ["-y", "@piyapi/mcp-server"],
      "env": { "PIYAPI_API_KEY": "YOUR_PIYAPI_API_KEY" }
    }
  }
}
```"""

PY = """```python
# pip install piyapi-memory
from piyapi_memory import PiyAPIClient

client = PiyAPIClient(api_key="YOUR_PIYAPI_API_KEY")

# Remember: one memory per fact, scoped to the user
client.create_memory(content="User prefers concise answers", namespace="user_123")

# Recall before the model answers: hybrid search over that user's memories
results = client.hybrid_search(query="How should I format replies?", namespace="user_123", limit=5)
context = "\\n".join(r.content for r in results)
```"""

TS = """```typescript
// npm install @piyapi/sdk
import { PiyAPIClient } from "@piyapi/sdk";

const client = new PiyAPIClient({ apiKey: process.env.PIYAPI_API_KEY! });

// Remember: one memory per fact, scoped to the user
await client.memories.create({ content: "User prefers concise answers", namespace: "user_123" });

// Recall before the model answers: semantic search over that user's memories
const { results } = await client.search.semantic("How should I format replies?", {
  namespace: "user_123",
  limit: 5,
});
const context = results.map((r) => r.memory.content).join("\\n");
```"""

KEY = "Get an API key at [piyapi.cloud](https://piyapi.cloud); the Free plan needs no card."

# kind: "mcp" = an MCP client (coding agent or harness); "framework" = SDK in tools, MCP optional; "voice" = SDK per turn
PAGES = {
    "agent-plugins/codex.mdx": ("Codex", "mcp", None),
    "agent-plugins/gemini-cli.mdx": ("Gemini CLI", "mcp", None),
    "agent-plugins/antigravity.mdx": ("Antigravity", "mcp", None),
    "agent-plugins/cline.mdx": ("Cline", "mcp", None),
    "agent-plugins/opencode.mdx": ("OpenCode", "mcp", None),
    "agent-plugins/kimi-code.mdx": ("Kimi Code", "mcp", None),
    "agent-plugins/hermes-agent.mdx": ("Hermes Agent", "mcp", None),
    "agent-plugins/pi-agent.mdx": ("Pi Agent", "sdk", "ts"),
    "agent-plugins/livekit.mdx": ("LiveKit Agents", "voice", "py"),
    "integrations/livekit.mdx": ("LiveKit Agents", "voice", "py"),
    "integrations/pipecat.mdx": ("Pipecat", "voice", "py"),
    "integrations/elevenlabs.mdx": ("ElevenLabs agents", "voice", "ts"),
    "integrations/mastra.mdx": ("Mastra", "framework", "ts"),
    "integrations/vercel-ai.mdx": ("the Vercel AI SDK", "framework", "ts"),
    "integrations/langgraph.mdx": ("LangGraph", "framework", "py"),
    "integrations/llamaindex.mdx": ("LlamaIndex", "framework", "py"),
    "integrations/crewai.mdx": ("CrewAI", "framework", "py"),
    "integrations/autogen.mdx": ("AutoGen", "framework", "py"),
    "integrations/google-adk.mdx": ("Google ADK", "framework", "py"),
}
REMOVE = ["api-reference/create-export", "api-reference/get-export", "api-reference/organizations",
          "api-reference/projects", "api-reference/get-events", "integrations/cloud-providers", "integrations/uxpilot"]


def frontmatter(path):
    text = open(path, encoding="utf-8").read()
    fm = text.split("---", 2)[1]
    out = {}
    for line in fm.strip().splitlines():
        m = re.match(r'^(\w+):\s*(.*)$', line)
        if m:
            out[m.group(1)] = m.group(2).strip().strip('"')
    return out


def body(name, kind, lang):
    code = PY if lang == "py" else TS
    if kind == "mcp":
        extra = ""
        if name == "Codex":
            extra = "\n\nOr let the installer write Codex's configuration for you:\n\n```bash\nnpx -y @piyapi/mcp-server install codex --api-key YOUR_PIYAPI_API_KEY\n```"
        return f"""{name} connects to PiyAPI through PiyAPI's MCP server. The agent gets tools to store and search
memories and to answer from them, so what it learns in one session is there in the next.

## Connect

Add PiyAPI as an MCP server in {name}'s MCP settings. The server runs as `npx -y @piyapi/mcp-server` with your key in
`PIYAPI_API_KEY`; MCP clients that take a JSON block accept this one:

{MCP_BLOCK}{extra}

{KEY}

## Check it works

Tell the agent a preference ("I prefer tabs over spaces"), start a new session, and ask what it remembers about your
preferences."""
    if kind == "sdk":
        return f"""{name} can use PiyAPI from a tool that calls the TypeScript SDK: store what the user tells the agent, and
retrieve that user's memories before the model answers.

{code}

{KEY}"""
    if kind == "voice":
        return f"""Voice agents built with {name} can remember callers across conversations. Store what the caller says, and
retrieve that caller's memories before the model replies; use one namespace per caller.

{code}

{KEY} Retrieval runs in tens of milliseconds on the server, so it fits within a conversational turn."""
    return f"""Agents built with {name} can use PiyAPI in two ways: call the SDK from a tool, as below, or register PiyAPI's MCP
server (`npx -y @piyapi/mcp-server` with `PIYAPI_API_KEY`) if you already use {name}'s MCP support.

## With the SDK

Store what the user tells the agent, and retrieve that user's memories before the model answers. Use one namespace per
user.

{code}

{KEY}"""


def main():
    for rel, (name, kind, lang) in PAGES.items():
        path = os.path.join(DOCS, rel)
        fm = frontmatter(path)
        title = fm.get("title", name)
        how = {"mcp": "through the MCP server", "sdk": "through the TypeScript SDK",
               "voice": "so voice agents remember callers", "framework": "through the SDK or the MCP server"}[kind]
        desc = f"Give {name} long-term memory with PiyAPI, {how}."
        lines = ["---", f"title: {json.dumps(title)}"]
        if "sidebarTitle" in fm:
            lines.append(f"sidebarTitle: {json.dumps(fm['sidebarTitle'])}")
        lines.append(f"description: {json.dumps(desc)}")
        if "icon" in fm:
            lines.append(f"icon: {json.dumps(fm['icon'])}")
        lines.append("---")
        open(path, "w", encoding="utf-8").write("\n".join(lines) + "\n\n" + body(name, kind, lang) + "\n")
    nav_path = os.path.join(DOCS, "docs.json")
    nav = json.load(open(nav_path, encoding="utf-8"))

    def prune(node):
        if isinstance(node, dict):
            if "pages" in node:
                node["pages"] = [prune(p) for p in node["pages"] if not (isinstance(p, str) and p in REMOVE)]
                node["pages"] = [p for p in node["pages"] if not (isinstance(p, dict) and "pages" in p and not p["pages"])]
            for k, v in list(node.items()):
                if k != "pages":
                    node[k] = prune(v)
            if "groups" in node:
                node["groups"] = [g for g in node["groups"] if not ("pages" in g and not g["pages"])]
            return node
        if isinstance(node, list):
            return [prune(x) for x in node]
        return node

    prune(nav)
    open(nav_path, "w", encoding="utf-8").write(json.dumps(nav, indent="\t", ensure_ascii=False) + "\n")
    for rel in REMOVE:
        p = os.path.join(DOCS, rel + ".mdx")
        if os.path.exists(p):
            os.remove(p)
    print(f"rewrote {len(PAGES)} pages, removed {len(REMOVE)}")


if __name__ == "__main__":
    main()
