/** Sign-up and sign-in for the PiyAPI dashboard (the Free plan needs no card). */
export const SIGNUP_URL = "https://piyapi.cloud"

/**
 * What "Copy agent prompt" copies. The coding agent follows the page, which lives with the product
 * (PiyAPI frontend/public/setup.md); keep the text the same as frontend/src/lib/agentPrompt.ts there.
 */
export const AGENT_PROMPT = [
	"Set up PiyAPI memory for me in the app you are running in. Read https://piyapi.cloud/setup.md and follow part A step by step.",
	"When you have a sign-in link and a code, show me both and wait: I approve it in my browser.",
	"If you cannot open that page, run this and go on from there: npx -y @piyapi/mcp-server@latest install --help",
].join("\n")

/** Developer documentation (Mintlify, built from this repository's docs/ folder). */
export const DOCS_URL = "https://docs.negentro.tech"

/** Every question, answer and verdict behind the published benchmark results, with scripts that recompute them. */
export const BENCHMARKS_REPO_URL =
	"https://github.com/Negentro-ai/piyapi-benchmarks"
