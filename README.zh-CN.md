<p align="center">
  <img src="piyapi.png" width="400" alt="PiyAPI"/>
</p>

<div align="center">
<details><summary><b>阅读其他语言版本</b></summary>

🇺🇸 <a href="README.md">English</a> | 🇨🇳 <a href="README.zh-CN.md">简体中文</a>

</details>
</div>

<p align="center">
  <a href="https://piyapi.cloud"><img src="https://img.shields.io/badge/Cloud_API-api.piyapi.cloud-blue.svg" alt="Cloud API"/></a>
  <a href="docs/HIPAA_ARCHITECTURE.md"><img src="https://img.shields.io/badge/HIPAA-Ready-green.svg" alt="HIPAA Ready"/></a>
  <a href="docs/SOC2_CONTROLS.md"><img src="https://img.shields.io/badge/SOC_2-Controls-blue.svg" alt="SOC 2"/></a>
  <a href="#-testing"><img src="https://img.shields.io/badge/Tests-9258%20passed-brightgreen.svg" alt="Tests"/></a>
  <a href="#-testing"><img src="https://img.shields.io/badge/Property_Tests-1329-blueviolet.svg" alt="Property Tests"/></a>
  <a href="docs/API.md"><img src="https://img.shields.io/badge/API_Endpoints-16-informational.svg" alt="Endpoints"/></a>
  <a href="packages/mcp-server/"><img src="https://img.shields.io/badge/MCP_Tools-63-orange.svg" alt="MCP Tools"/></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-Apache%202.0-purple.svg" alt="License"/></a>
</p>

<p align="center">
  <b>PiyAPI by Negentro：面向 AI 代理的记忆层</b>
</p>

> **"不要只给你的 AI 一个数据库。给它一个大脑。"**

**PiyAPI** 是面向 AI 代理的记忆层，由 [Negentro](https://www.negentro.tech) 打造。你的应用保存每位用户的对话、文档和事实；当用户提问时，PiyAPI 只返回回答所需的几千个 token（附带日期，以及所用记忆的回执），而不是整段历史。可通过 REST API、TypeScript 与 Python SDK，或在 Claude Code、Cursor 等 MCP 客户端中通过 MCP 服务器使用。

**在竞品自己的基准上、按竞品自己的规则领先：** 按 mem0 的协议，PiyAPI 在 BEAM-1M 上通过 **84.1%**（mem0 70.1%），在 BEAM-10M 上通过 **80.5%**（mem0 50.5%）；在 Supermemory 自己的 xAFS 上，每个正确答案所需 token 比 Supermemory 的 SMFS 少 **6.1 倍**；在 LongMemEval 上答对 **500 题中的 468 题**，与 Mastra 相同，但每次读取只用 4.1k token（Mastra 约 30k）。recall@10 达 **99.4%**，发送的 token 比完整历史少 **97%**；历史越长优势越明显：在 BEAM 上从一百万 token 增至一千万 token，PiyAPI 只下降 6.0 分，Mastra 下降 14.2 分，mem0 下降 15.5 分。[所有答案均已公开](https://github.com/Negentro-ai/piyapi-benchmarks) · [PiyAPI 与 mem0、Mastra、Supermemory 的对比](https://www.negentro.tech/compare)。

<sub>PiyAPI 是 Negentro（negentro.tech）的产品，与 PiAPI（piapi.ai）无关；Negentro 也不是 negentro.com。</sub>

<p align="center">
  <img src="piyapi.png" alt="PiyAPI" width="400">
</p>

**快速开始** (TypeScript SDK):

```bash
npm install @piyapi/sdk
```

```typescript
import { PiyAPIClient } from '@piyapi/sdk';
const client = new PiyAPIClient({ apiKey: process.env.PIYAPI_API_KEY! });
// ...
```

**支持通过 MCP 集成于** Claude Desktop, Cursor, Antigravity 和 Windsurf。

---

## 📈 基准测试成绩（2026年11月）

**BEAM-1M 84.1%** · **LongMemEval-S 93.6%** · **recall@10 99.4%** · **LoCoMo 96.0%** · **比完整历史少 97% 的 token**

五项长期记忆基准测试，均不使用答案提示，并按各竞品自己的评测协议运行。PiyAPI 在 BEAM-1M 上领先 mem0 14 个百分点，
在一千万 token 规模下领先 30 个百分点；在 LongMemEval 上以七分之一的上下文达到与 Mastra 相同的分数；在 Supermemory
自己的基准 xAFS 上，每个正确答案所需 token 比 Supermemory 少 6 倍。

| 基准（题数） | PiyAPI | 对比对象 | 领先幅度 | 评测条件 |
|---|---|---|---|---|
| BEAM-1M (700) | **84.1%** 通过 | mem0 70.1% | **+14.0 个百分点**；35 段对话中 29 段领先 | mem0 的答题提示、评判提示和通过规则；PiyAPI 由 Claude Sonnet 5.5 作答，mem0 由 gpt-5 作答 |
| BEAM-10M (200) | **80.5%** 通过 | mem0 50.5% | **+30.0 个百分点**；10 段对话全部领先 | 同上；从 1M 到 10M，PiyAPI 下降 3.6 个百分点，mem0 下降 19.6 |
| BEAM-1M，记忆对记忆 (500) | **397** 题通过 | past.dev 359 | **多 38 题**；评分 +5.7（95% CI 3.1 至 8.1） | 双方使用同一作答模型（Claude Haiku 5.5）、同一提示和同一评判；past.dev 公开的检索结果 |
| LongMemEval-S (500) | **93.6%** 正确，每次读取 4.1k token | Mastra 93.6%，约 30k token | **分数相同，上下文少 7 倍** | 官方评判；gpt-5-mini 读取两次，两次答案不一致的 64 题由 gpt-5 作答 |
| LongMemEval-S 检索 (470) | **99.4%** recall@10，**98.5%** recall@5 | 朴素向量检索 98.1%、96.8% | 前 5 条中命中确切证据轮次 **+13.2 个百分点** | LongMemEval 自带的检索指标；相同的记忆和嵌入模型 |
| LoCoMo，正确标注题 (1,441) | **96.0%**（检索深度 50） | mem0 93.3% | **+2.6 个百分点**；仅 PiyAPI 答对 68 题，仅 mem0 答对 30 题 | mem0 的评判提示；评判模型不同 |
| ConvoMem (2,843) | **95.6%**；事实召回 99.4% | 尚无厂商公布成绩 | | Supermemory 的 MemoryBench 协议 |
| xAFS (102) | 每个正确答案 **59k** token | Supermemory SMFS 359k | **token 少 6.1 倍** | Supermemory 的基准及其核心指标 |
| Claude 上的 token 成本 (120) | 每题 **4.5k** token | 完整历史 168k | **少 97.3%**；在 Claude Opus 5.5 上每 1,000 题 $24.30 对 $678 | Claude 精确 token 计数；不含提示缓存的模型费用 |

若将超过 mem0 4,096 token 预算的答案计为失败，BEAM 成绩为 81.1% 和 76.5%。LongMemEval 成绩由已记录的答案重放得出，
同样的双读路由已作为 `/ask` 的可选设置发布。LoCoMo 的检索深度 50 是在其自身题目上选定的。完整方法与全部说明：
[PiyAPI 基准测试报告（PDF）](public/reports/piyapi-benchmark-results-2026-11.pdf) · [negentro.tech/research](https://www.negentro.tech/research) · [GitHub 上公开的每道题、答案与评判](https://github.com/Negentro-ai/piyapi-benchmarks)

---

## 🚀 为什么选择 PiyAPI?

传统的向量数据库是静态的黑盒：它们存储嵌入向量，但无法解决事实冲突、理解时态变化，或是保护敏感的医疗/金融数据。

```mermaid
flowchart TB
    subgraph ClientLayer["1. 客户端与代理生态系统"]
        Agents["AI 代理 (Claude, Cursor, AutoGen, CrewAI)"]
        TSSDK["TypeScript SDK (@piyapi/sdk)"]
        PySDK["Python SDK (piyapi-memory)"]
        MCP["模型上下文协议 (63 个工具)"]
        CDC["12+ 变更数据捕获 (CDC) 连接器"]
    end
    subgraph SecurityGateway["2. 网关与主权安全"]
        GW["API 网关与动态速率限制"]
        PHI["PHI/PII 防火墙 (20+ 司法管辖区)"]
        Shredder["加密数字粉碎器 (密钥销毁)"]
        Audit["不可变审计日志 (HMAC SHA-256 -> S3)"]
    end
    subgraph CognitiveCore["3. 神经符号认知引擎"]
        FEP["主动推理 (Friston FEP 惊讶评分)"]
        TruthEngine["贝叶斯真相引擎 (Beta-Binomial 更新)"]
        PiyGraph["PiyGraph: 双时态知识图谱"]
        DualLane["双系统认知 (系统 1 & 系统 2)"]
        Sleep["6 阶段离线睡眠巩固"]
        HybridScorer["HybridScorer PRM 底层 (6 种策略)"]
    end
    subgraph MemoryHierarchy["4. 四层内存基质"]
        WM["工作记忆 (易失性缓冲区)"]
        EM["情景记忆 (事件流)"]
        SM["语义记忆 (提炼图谱)"]
        PM["程序记忆 (配方与避坑指南)"]
    end
    subgraph DataStorage["5. 加密持久化"]
        PG[("PostgreSQL 15 + pgvector (AES-256-GCM)")]
        Redis[("Redis 7 L1/L2 缓存 + BullMQ")]
    end
    ClientLayer --> SecurityGateway
    SecurityGateway --> CognitiveCore
    CognitiveCore --> MemoryHierarchy
    MemoryHierarchy --> DataStorage
```

## 架构图

```mermaid
graph LR
    A[你的智能体] --> B[Piyapi API]
    B --> C[混合检索]
    B --> D[PiyGraph 知识图谱]
    B --> E[双时态存储]
    C & D & E --> F[上下文响应]
```

---

## 核心功能

| 功能 | 优势与详情 |
|---|---|
| **主动推理引擎** | 在摄取层计算变分惊讶/新奇度指标，消除上下文冗余并减少 token 浪费。 |
| **贝叶斯真相引擎** | 无损的信念更新机制，防止事实演变时发生灾难性的覆盖。 |
| **双时态知识图谱** | 分离“事件时间”与“事务时间”，实现双时钟计时与时间旅行。 |
| **双系统认知** | 快速的系统 1 (低于 15 毫秒缓存) 结合缓慢的系统 2 (推理阅读器 + 推测性预取)。 |
| **6 阶段睡眠巩固** | 模拟哺乳动物的 REM/NREM 睡眠周期，通过自治的离线后台守护进程运行。 |
| **HybridScorer PRM 底层** | 结合密集向量、BM25、SPLADE、指数衰减和图中心性的 6 策略检索引擎。 |
| **主权图谱遗忘引擎** | 通过循环安全的图谱级联和加密密钥销毁机制，实现符合 GDPR 第 17 条的加密粉碎器。 |
| **CDC 自动同步网络** | 支持增量 token 追踪的 12+ 原生变更数据捕获连接器 (GDrive、Notion、GitHub、Slack 等)。 |
| **多管辖区 PHI 防火墙** | 38 模块的零信任安全边界，确保底层 LLM 无任何原始 PII 泄漏。 |

---

## 基准测试与引擎指标验证 (审计时间：2026年8月)

| 指标 | 实时生产数据 |
|---|---|
| **生产基础代码** | **426,524+ 行代码** 分布在 **1,239** 个 TypeScript 模块中 |
| **测试套件** | **9,258** 个测试用例，覆盖 **673** 个测试文件 (100% Jest) |
| **基于属性的测试** | **1,329** 个 `fc.property()` 数学正确性断言 |
| **HTTP 路由端点** | **16** 个对外 API 端点 (内部共 516 个) |
| **MCP 工具** | **63 个工具**（core 配置为 6 个）（`@piyapi/mcp-server` 2.3.2） |
| **数据库迁移** | **298** 个 SQL 迁移文件，包含 **90** 个 RLS 安全策略 |
| **CDC 数据连接器** | **12** 个内置提供商 |
| **认知子系统** | **51** 个专用服务模块 |
| **困难基准测试通过率** | **93.8%** (75/80) |
| **对抗性安全测试通过率** | **82.6%** (71/86) |

---

## 安装与快速开始

<details>
<summary><b>1. 模型上下文协议 (MCP) 服务器</b></summary>

将其添加到您的 `claude_desktop_config.json` 或 `mcp_config.json`:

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
</details>

<details>
<summary><b>2. TypeScript SDK</b></summary>

```bash
npm install @piyapi/sdk
```

```typescript
import { PiyAPIClient } from '@piyapi/sdk';

const client = new PiyAPIClient({
  apiKey: process.env.PIYAPI_API_KEY!,
  baseUrl: 'https://api.piyapi.cloud',
});

// 1. 摄取事实知识，具有自动 PHI 脱敏和图谱链接功能
const memory = await client.memory.create({
  content: '患者被开具了每日两次 500mg 二甲双胍用于治疗 2 型糖尿病。',
  metadata: { domain: 'medical', patientId: 'pat_demo_001' },
});

// 2. 面向 LLM 的 Token 感知智能上下文检索
const context = await client.context.retrieve({
  query: '患者正在服用什么药物？',
  maxTokens: 1500,
});

console.log('用于 LLM 提示词的优化上下文:', context.text);
```
</details>

<details>
<summary><b>3. Python SDK</b></summary>

```bash
pip install piyapi-memory
```

```python
from piyapi import PiyAPIClient

client = PiyAPIClient(api_key="your_api_key_here")

# 1. 摄取事实知识
client.memory.store(
    content="生产数据库于 2026 年 8 月 10 日迁移至 AWS us-east-1。",
    metadata={"team": "devops", "environment": "production"}
)

# 2. 双时态时间旅行查询
historical_facts = client.graph.time_travel(
    query="生产数据库托管在哪里？",
    as_of_date="2026-05-01T00:00:00Z"
)
```
</details>

<details>
<summary><b>4. LangChain & LlamaIndex 开箱即用适配器</b></summary>

```python
from langchain.chains import ConversationChain
from langchain_openai import ChatOpenAI
from piyapi_langchain import PiyAPIChatMessageHistory

# 将智能体对话直接连接到 PiyAPI 的持久内存
history = PiyAPIChatMessageHistory(
    session_id="user_session_492",
    api_key="your_api_key"
)

conversation = ConversationChain(
    llm=ChatOpenAI(model="gpt-4o"),
    memory=history
)

response = conversation.predict(input="我们上周二的路线图决定是什么？")
```
</details>

---

## 分类 MCP 工具目录

| 类别 | 工具 | 描述 |
| :--- | :--- | :--- |
| **内存生命周期** | `store_memory`, `update_memory`, `get_memory`, `delete_memory`, `list_memories`, `batch_create`, `pin_memory` | 完整的增删改查及批量摄取，具备自动嵌入和图谱提取功能。 |
| **搜索与检索** | `search_memories`, `fuzzy_search`, `get_context`, `create_context_session`, `ask_memory` | 混合检索、三元组容错以及面向 LLM 提示词的 Token 感知上下文打包。 |
| **知识图谱** | `get_graph`, `graph_traverse`, `create_relationship`, `delete_relationship`, `get_clusters`, `kg_search`, `kg_entities`, `kg_ingest`, `kg_stats` | 交互式关系图谱、多跳遍历、实体查找和集群提取。 |
| **时间与时态旅行** | `kg_time_travel`, `version_history`, `rollback_memory` | 重建过去任何历史时间点的内存状态；检查差异并回滚。 |
| **认知与质量** | `session_mine`, `session_propose`, `deduplicate`, `find_contradictions`, `memory_audit`, `feedback_positive`, `feedback_negative` | 从对话记录中提取候选记忆、解决事实冲突并训练自适应衰减机制。 |
| **数据连接器** | `list_connectors`, `trigger_connector_sync`, `clip_web_page`, `get_connector_logs` | 手动触发 Google Drive/Notion/GitHub 的 CDC 同步并将网页文章剪藏至内存。 |
| **安全与隐私** | `check_phi`, `export_all` | 验证文本中是否存在受保护的健康信息 (PHI)，并生成 GDPR 导出数据包。 |

---

## 🧪 测试与验证

```bash
npm test           # 运行 Jest 下的所有 9,258 个测试用例
npm run test:props # 运行 1,329 个基于属性的测试 (fast-check)
npm run test:chaos # 运行混乱及弹性测试套件
```

---

## 知识产权、安全与发布安全协议

### 法律与合规免责声明
> ⚠️ **合规免责声明:** PiyAPI 提供技术控制措施 (例如 PHI/PII 脱敏、字段级加密、审计日志)，旨在协助满足合规要求。若要全面遵守 HIPAA、GDPR 或 SOC 2 等法规，必须进行适当的基础设施配置、组织治理，并在适用的情况下签署业务伙伴协议 (BAA)。

---

## 🤝 社区与支持

<p align="center">
  <a href="https://www.linkedin.com/company/negentroai/"><img src="https://img.shields.io/badge/LinkedIn-Negentro-0077B5?style=flat&logo=linkedin&logoColor=white" alt="LinkedIn"/></a>
  <a href="https://www.reddit.com/r/negentro/"><img src="https://img.shields.io/badge/Reddit-r%2Fnegentro-FF4500?style=flat&logo=reddit&logoColor=white" alt="Reddit"/></a>
  <a href="https://www.instagram.com/negentroai/"><img src="https://img.shields.io/badge/Instagram-negentroai-E4405F?style=flat&logo=instagram&logoColor=white" alt="Instagram"/></a>
</p>

- 🏢 **企业合作与 BAA:** `care.piyapi@outlook.com`
- 🔒 **安全披露:** `piyapi.cloud@gmail.com`

<p align="center">
<strong>PiyAPI by Negentro — 赋予 AI 代理真正持久的心智。</strong>
</p>
