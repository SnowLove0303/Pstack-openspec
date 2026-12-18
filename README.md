# Pstack-openspec (V3.00)

> **OrbitStack 轨道工程体系 · Agent 执行策略层 (Agent Execution Strategy Layer)**  
> **Throughput Comes From Trust（吞吐量源于信任体系）**  
> 本仓库将 Lauren Tan (`@poteto`) 的 `PStack` 工程准则、`OpenSpec` 增量生命周期与 `AI-Harness` 工程承重墙深度咬合，构建了一套以 **Single-Entry Hub（8 KB 单入口总开关）**、**L0–L4 分层与 Class A–D 防硬编码红线**、**双阶段双门禁闭环**、**12 大按需斜杠指令**、**两阶双轨与 `Why` 对抗性审计** 以及 **20 项 L2 自动化静态守卫** 为核心的工业级多智能体执行策略体系，原生支持 Antigravity、Codex、Claude Code、Cursor、DeepSeek Harness 与 WorkBuddy。

---

## 目录

1. [为什么需要 Pstack-openspec：从失控生成到受控工程](#1-为什么需要-pstack-openspec从失控生成到受控工程)
2. [在 OrbitStack 轨道工程中的定位与三核融合架构](#2-在-orbitstack-轨道工程中的定位与三核融合架构)
3. [L0–L4 分层架构与 Class A–D 源码改动红绿灯](#3-l0l4-分层架构与-class-ad-源码改动红绿灯)
4. [Lauren Tan 五层信任防御金字塔与认知边界铁律](#4-lauren-tan-五层信任防御金字塔与认知边界铁律)
5. [Step 0–Step 5 双阶段双门禁闭环 SOP](#5-step-0step-5-双阶段双门禁闭环-sop)
6. [两阶双轨深度审计与 `Why` 对抗性审计体系](#6-两阶双轨深度审计与-why-对抗性审计体系)
7. [12 大按需斜杠指令体系 (`/` Slash Commands)](#7-12-大按需斜杠指令体系--slash-commands)
8. [核心演进公理全景导览 (Axioms 67–100)](#8-核心演进公理全景导览-axioms-67100)
9. [23 个 PStack Playbook 路由与 12 大受管技能生态](#9-23-个-pstack-playbook-路由与-12-大受管技能生态)
10. [20 项自动化 L2 静态守卫矩阵 (`npm run guard:*`)](#10-20-项自动化-l2-静态守卫矩阵-npm-run-guard)
11. [仓库目录结构与核心资产](#11-仓库目录结构与核心资产)
12. [V3.00 开箱即用：全局同步、跨 Harness 注入与维护校验](#12-v300-开箱即用全局同步跨-harness-注入与维护校验)

---

## 1. 为什么需要 Pstack-openspec：从失控生成到受控工程

AI 编程在复杂仓库中高频失效，根源通常不是模型写不出代码，而是缺少**确定性的执行策略层**。下表总结了 Agentic Vibe Coding 的典型失效模式与 `Pstack-openspec` 的工程防线：

| 传统 AI 编程失效模式 | Pstack-openspec 工程防线 | 核心机制与 L2 守卫 |
|:--|:--|:--|
| 未对齐意图直接改码、需求在上下文压缩中蒸发 | **Step 0 门禁 1 + 门禁 2 + `/gate1-audit`** | 100% 原文留存、1:1 RTM、许愿式理解、双清单、`guard:ledger-continuity` |
| 只修当前报错实例、在引擎层写 `if (id === '...')` 硬编码 | **L0–L4 分层 + Class A–D 边界 + Axiom 85** | `guard:anti-hardcoding`、Q3 `if` 通用性三问、$\ge 2$ 正交变体、双向 FP/FN 反例 |
| 多轮迭代顺手改坏未授权旧逻辑、放宽或 `.skip` 测试断言 | **Axiom 100：跨批次防静默回归与 `Why` 对抗性审计** | `guard:diff-regression`、防范围漂移锁、测试完整性与 `Why` 因果归因 |
| 写临时循环脚本批量代签 `confirmedByAgent = true` 逃避认知 | **Axiom 98：认知不可外包给脚本 + 显式交接状态机** | `COGNITIVE_DELEGATION_TO_SCRIPT_BLOCKED`、`AWAITING_CALLER_COGNITIVE_ACTION` |
| 盲从过时机械脚本红灯强改源码，或仅凭退出码 0 交差 | **Axiom 86：机械审计反盲从 + 真实产物直读对齐** | `validateMechanicalAuditDisposition`、Blind Auditor 物理隔离 |
| UI 生成陷入紫黑渐变/废话卡片/不可点击 `div` 泥潭 | **Axiom 99：`shadcn + Tailwind + Computer` 五层体系** | `/ui-dev`、`/ui-audit`、`guard:ui-slop`（Token 漂移 + 无障碍 + 真机 0 报错） |
| 面对 `1,2,3,4` 号问题只答 `2` 号就只修 `2` 号 | **Axiom 80 / 88：问题清单增量合并 + 未裁定反问** | `guard:problem-ruling`、`guard:issue-clearance`、`[ISSUE-xx]` 原子核销 |
| 随意并发拉起多 Agent 失控、或私自 `kill` 复用线程 | **Axiom 77 / 82：智能体防蔓延与角色固定复用锁** | `guard:agent-lifecycle`、优先复用、人类授权终止锁 |
| 随手提交 API Key、Token、Cookie 或本机绝对路径 | **L2 隐私、可移植性与中立性静态防线** | `guard:privacy`、`guard:portability`、`guard:neutrality` |

---

## 2. 在 OrbitStack 轨道工程中的定位与三核融合架构

**OrbitStack（轨道工程体系）** 将多智能体研发治理划分为相互咬合的协作层级，其中 **`Pstack-openspec` 专职承担 Agent 执行策略层**：

1. **PStack 主干执行内核 (`bundle/pstack-upstream/`)**：锁定只读的 Lauren Tan 官方 PStack 上游镜像（`v0.15.51`），提供 23 个标准 Playbooks 与 24 项工程 Principles。
2. **OpenSpec 唯一持久状态账本 (`openspec/`)**：任务的意图（`proposal.md`）、RFC 2119 行为契约（`specs/`）、三元分账设计（`design.md`）、单焦点任务锁（`tasks.md`）及归档记录全部收敛在此，不建立第二套任务状态。
3. **AI-Harness 工程承重墙与 L2 守卫 (`scripts/check-*.mjs`, `.harness/`)**：通过 L0–L4 分层边界、架构依赖图、20 项 `guard:*` 静态守卫与全局同步引擎，将策略下沉为不可绕过的机器门禁。

```mermaid
flowchart TB
    subgraph OrbitStack["OrbitStack 轨道工程体系 (Pstack-openspec V3.00)"]
        direction TB
        subgraph Strategy["Agent 执行策略层"]
            C["8KB 单入口总开关 (GEMINI.md + operating-invariants-full.md)"]
            P["PStack 内核 (23 Playbooks + 24 Principles)"]
            O["OpenSpec 唯一持久账本 (Proposal / Specs / Design / Tasks)"]
            H["AI-Harness 承重墙 (Project Graph + 20 项 L2 Guard)"]
        end
        subgraph Execution["受控执行与验证平面"]
            CMD["12 大按需斜杠指令 (/ps-gate1 .. /ui-dev)"]
            W["角色固定 Subagent (worker.md + branch 隔离)"]
            V["两阶双轨 + Why 对抗性审计 (MechAudit + OrthoAudit + Blind Auditor)"]
            S["全局同步引擎 (sync-to-global.mjs -> ~/.gemini)"]
        end
    end
    C --> P
    P --> O
    O --> H
    H --> CMD
    CMD --> W
    W --> V
    C --> S
```

---

## 3. L0–L4 分层架构与 Class A–D 源码改动红绿灯

为彻底消灭“为一个特例改烂通用引擎”的熵增，所有项目均须在根目录 `AGENTS.md`（Axiom 95）与架构层强制贯彻 **L0–L4 分层** 与 **Class A–D 准入红绿灯**（Axiom 84 / 85 / 97）：

| 层级 | 职责定位 | 严格禁区 |
|:--|:--|:--|
| **L0 · 协议/标准常数** | 标准协议码、文件魔数、数学与物理常数（Category 4 白名单） | 禁止夹带任何业务规则或场景字面量 |
| **L1 · 可插拔策略与数据** | `openspec/`、`.agents/skills/`、Schema、映射表、阈值与用户配置 | 禁止写死在引擎代码中 |
| **L2 · 通用纯引擎核心** | 跨场景不变的纯算法、状态机与拓扑原语 | **零业务字面量、零启发式猜测、零 DB 直连、零跨模块克隆、零静默 `catch {}`、零指向 L1 规则名的条件分支、零魔数兜底** |
| **L3 · ACL 防腐适配层** | 清洗外部脏输入、兼容历史格式并在进入 L2 前完成归一化 | 禁止将脏数据或特判漏入 L2 |
| **L4 · 表现与交互层** | UI（`shadcn + Tailwind + Computer`）、CLI 与工作流入口 | 禁止绕过契约直连底层状态 |

### Class A–D 源码改动红绿灯
- **Class A（单实例/单模板特例）& Class B（可变业务策略/映射/阈值）**：🔴 **严禁修改 L2 源码**，必须在 L1 Schema / Config / Data 中解决。
- **Class C（边界脏输入/兼容适配）**：🟡 **仅限 L3 ACL** 归一化，严禁渗透进 L2。
- **Class D（通用原语缺失/引擎共性缺陷）**：🟢 **准入 L2**，但动码前必须通过 **Axiom 85 四维通用性论证**（情境剥离、不可外部化、通用不变量、$\ge 2$ 正交场景）且零业务字面量。

---

## 4. Lauren Tan 五层信任防御金字塔与认知边界铁律

1. **L1 · 架构与类型承重墙**：状态机显式建模（如 `AWAITING_CALLER_COGNITIVE_ACTION`）；缺失与未知显式分离（区分 `unknown` 与默认值，禁止魔数静默兜底 `SILENT_FALLBACK_DEFAULT_BLOCKED`）；**认知职责不可外包给脚本**（`COGNITIVE_DELEGATION_TO_SCRIPT_BLOCKED`）；核心逻辑支持 `@ANTIGRAVITY_INVARIANT_LOCK` 封印。
2. **L2 · 静态分析与编译器硬阻断**：坚持 `--max-warnings=0`；遵循 **`Encode Lessons in Structure`**，同一人工纠错出现第二遍即下沉为 `guard:*` 脚本或 Lint 规则；`no-prose` 审计主动消融空洞散文规则。
3. **L3 · 契约立法与验证隔离**：历史回归测试默认冻结，禁止通过 `.skip`、空 `catch {}` 或放宽断言换取假绿灯；新增防线须以真实故障样本证伪。
4. **L4 · 外部环境见证者与实测证据**：严格区分 `[Measured]`、`[Inferred]` 与 `[Guess]`；有参考标准物时必须直读真实终版产物比对（Axiom 86）。
5. **L5 · 双清单门禁与人类触觉终审**：动工前呈报“拟变范围 + 保持现状”双清单；改码优先经 `vscode-review` / 原生两栏 Diff 检阅。

---

## 5. Step 0–Step 5 双阶段双门禁闭环 SOP

```mermaid
flowchart LR
    U["用户原始需求<br/>100% 原文留存"] --> G1["Step 0: Spec-Kit 立案<br/>许愿式理解 + 1:1 RTM + 问题切片<br/>【门禁 1：物理绝缘禁谈实现】"]
    G1 -->|确认| S1["Step 1: 底座感知<br/>Project Graph + Route Map<br/>只读 Explore"]
    S1 --> G2["Step 2: OpenSpec 立法<br/>四资产 + 三元分账 + 双清单<br/>【门禁 2：获批前禁改业务码】"]
    G2 -->|批准动工| S3["Step 3: 单焦点施工<br/>tasks.md [-] 锁 + L0-L4 改造<br/>VS Code Diff"]
    S3 --> S4["Step 4: 机械与语义双审<br/>MechAudit + OrthoAudit + Why 审计"]
    S4 --> S5["Step 5: 1:1 双向核销归档<br/>Measured 实测 + OpenSpec 归档"]
    S5 -->|遇错/质疑| B["五维头脑风暴 + 问题台账增量合并"]
    B --> S1
```

- **Step 0 · 门禁 1（需求全量立案，`/ps-gate1`）**：100% 留存原话，构建 1:1 RTM 与《前瞻提案》；面对宏观“许愿”提炼 `implicitExpectations`、`assumedInterfaces` 与 `executableVerifiers`；问题类任务建《详细问题清单》（`[ISSUE-01]..[ISSUE-K]`），未裁定项显式反问。**严禁在门禁 1 越界讨论代码实现或拟变文件**。
- **Step 1 · 底座感知（`/ps-explore`）**：先查项目根目录 `AGENTS.md`（Axiom 95），再查 `.harness/project-graph.json` 与 `docs/pstack-openspec-route-map.json` 锚定剧本，溯源至 `[Root Source]`，全程只读。
- **Step 2 · 门禁 2（OpenSpec 立法，`/ps-gate2`）**：产出 `proposal.md`（维护自身改动力行 Axiom 93 四维评估）、`specs/`、`design.md`（Engine / Schema / Fixture 三元分账）、`tasks.md` 及【双清单（拟变因果 + 保持现状）】；获批前严禁修改源码。
- **Step 3 · 单焦点施工（`/ps-apply`）**：`tasks.md` 严格保持单个 `[-]` 焦点；遵循 Class A–D 边界与 Q3 `if` 预检；UI 开发强制走 `/ui-dev` 五层体系；禁止顺手改未授权旧逻辑或放宽测试断言。
- **Step 4–5 · 双审归档（`/mech-audit` → `/ortho-audit` → `/ps-verify` → `/gate1-audit`）**：完成全量 L2 守卫、`Why` 对抗性审计、1:1 双向核销清算表（`[Measured]` Exit Code 0）与 `openspec validate --all --strict`，并按 `recursive-self-improvement-protocol.md` 提炼沉淀。

---

## 6. 两阶双轨深度审计与 `Why` 对抗性审计体系

为根除“Agent 自审偏见”、“弱断言假绿灯”与“跨批次静默回归”，终审采用 **机械审计 + 认知对抗审计** 双轨机制：

1. **轨道一：机械确定性审计（`/mech-audit`，0-Token 硬拦截）**：
   - 运行 `check-anti-hardcoding.mjs --git-diff`（自动联动 `scanScriptSubstitutingCognition` 拦截脚本代签认知、`scanTestDiffForTampering` 拦截测试 `.skip`/断言降级/空 `catch`）；
   - 运行 `check-diff-regression-and-tampering.mjs`（`guard:diff-regression`）校验跨批次范围锁与每文件 `Why` 因果台账；
   - 运行 `guard:ui-slop`、`guard:single-entry-hub`、`guard:maintenance`、`guard:privacy` 等全量守卫。
2. **轨道二：纯 Agent 语义与 `Why` 对抗性审计（`/ortho-audit`）**：
   - 必须完整读取作用域内全部文件（`1..totalLines` 零盲区分段剖析），禁止仅看 diff 碎片；
   - 执行 **Q1–Q5 五维语义精审**（剥离测试、Class A–D 与四维通用性、Q3 `if` 通用性三问、Q4 认知防绕过与校验独立性、Q5 SSOT/IoC/入参纯洁度）；
   - **全改动 `Why` 对抗性审计（Axiom 100）**：对每一处业务改动与测试改动追问 **Why 绑定哪条 `REQ/ISSUE`**、**Why 不改就完不成**、**Why 不会破坏历史行为（反证）**；
   - 构造 $\ge 2$ 组异构变体（`[Engine Core]` `git diff == 0`）与每条保留条件的双向对抗反例（FP + FN），严禁空洞 `LGTM`。

---

## 7. 12 大按需斜杠指令体系 (`/` Slash Commands)

所有指令定义于 [`workflows/`](workflows/)，经 `sync-to-global.ps1` 自动打包部署为 Antigravity 插件 `ps-openspec`，**平时零上下文占用，触发时按需加载**：

| 指令 | 所属阶段 / 定位 | 核心职责与关键约束 |
|:--|:--|:--|
| **`/ps-gate1`** | Step 0（门禁 1） | 1:1 需求立案（RTM）、许愿式理解与问题清单原子切片，物理绝缘禁谈实现 |
| **`/gate1-audit`** | 终局防蒸发核查 | 强制重读 Gate 1 文档与用户全部原始输入，逐项核查是否真实解决 |
| **`/ps-explore`** | Step 1（只读探查） | 底座感知、Playbook 路由锚定与 `[Root Source]` 因果溯源 |
| **`/ps-gate2`** | Step 2（门禁 2） | OpenSpec 四资产立法、三元分账与双清单授权，获批前禁改源码 |
| **`/ps-apply`** | Step 3（单步施工） | `tasks.md` `[-]` 单焦点锁定、VS Code Diff 检阅与 `--max-warnings=0` |
| **`/mech-audit`** | 机械审计 | 0-Token 运行 `check-anti-hardcoding.mjs --git-diff` 等 L2 守卫并输出真实退出码 |
| **`/ortho-audit`** | Agent 对抗审计 | 纯 Agent 亲读全文件执行 Q1–Q5、`if` 三问、`Why` 对抗归因与 FP/FN 探针 |
| **`/no-prose`** | 规则下沉审计 | 将可机检的自然语言规则下沉为 L2 代码/Lint/测试，并经盲消融剪除废话 |
| **`/ui-dev`** | UI 开发与验收 | 强制按 `shadcn/ui + Tailwind CSS + Computer` 五层体系开发与真机 0 报错验收 |
| **`/ui-audit`** | UI 专项审查 | 审查界面废话段落、眉标、嵌套卡片、Badge 预算与 `distill` 去冗提纯 |
| **`/ps-verify`** | Step 4–5（终审归档） | 两阶双轨终审、`Why` 审计核销、1:1 双向核销表、问题清单确认与归档 |
| **`/ps-guide`** | 指令速查 | 展示全部 `/` 斜杠指令速查表与组合用法 |

---

## 8. 核心演进公理全景导览 (Axioms 67–100)

完整宪章全集收纳于 [`skills/pstack-openspec/references/operating-invariants-full.md`](skills/pstack-openspec/references/operating-invariants-full.md)，核心演进脉络如下：

- **可移植性、防泄密与盲审基座（Axioms 67–76）**：凭证与环境隔离、Project Graph 爆炸半径锁定、累计需求台账与 Re-Gating、Fresh Blind Auditor 真实产物见证。
- **问题类任务与智能体秩序（Axioms 77–82）**：
  - **Axiom 77 / 82**：智能体防蔓延、角色固定复用与未经授权禁 `spawn` / `kill`；
  - **Axiom 78**：通用 Problem Class 泛化、全仓兄弟模式横扫、表驱动重构与 $\ge 2$ 正交变体；
  - **Axiom 79 / 80 / 81**：五维问题头脑风暴、问题清单增量合并与未裁定反问、全任务遇错必报请用户裁定。
- **L0–L4 架构纯洁度与治理边界（Axioms 84–97）**：
  - **Axiom 84 / 85 / 95**：L0–L4 分层与 Class A–D 准入红线、动码前四维通用性论证、项目根目录 `AGENTS.md` 强制前置检查；
  - **Axiom 86–90**：机械审计反盲从 & 真物直读对齐、新旧冲突停等确认、用户质疑升级根治与项目记忆沉淀、人机代理等价、遇错强停；
  - **Axiom 91–94 / 96–97**：零门禁绕过、方案举例论证、Ps-openspec 维护自身四维 Harness 评估（可达性 / 防绕过 / 跨平台 / 可证伪）、项目产出禁入 `brain/` 目录、批处理零冗余执行、按变化稳定度高内聚低耦合（零 `L2->L1` 规则硬指向、零魔数静默兜底、前置校验 `AGGREGATED_ALL` 全量诊断）。
- **协同状态机、UI 与防静默回归（Axioms 98–100）**：
  - **Axiom 98**：调用方身份自醒交接状态机（`AWAITING_CALLER_COGNITIVE_ACTION`）、许愿式需求理解、**认知职责不可外包给脚本**（`COGNITIVE_DELEGATION_TO_SCRIPT_BLOCKED`）；
  - **Axiom 99**：`shadcn/ui + Tailwind CSS + Computer` 强制 UI 开发与 L1–L5 五层验收闭环；
  - **Axiom 100**：跨批次防静默回归、禁测试篡改/放宽断言、全代码改动强制 `Why` 对抗性审计。

---

## 9. 23 个 PStack Playbook 路由与 12 大受管技能生态

### 9.1 23 个 PStack Playbook 确定性路由
通过 [`docs/pstack-openspec-route-map.json`](docs/pstack-openspec-route-map.json) 将上游 23 个 Playbooks（含 Feature、Bug Fix、Investigation、Refactor、Code Review、Migration、UI Polish、Eval、Authoring a Skill 等）精确映射到 OpenSpec 生命周期与模型算力层级（`flash_lite` / `flash` / `pro`）。

### 9.2 12 大受管核心技能 (`skills/`)

| 技能目录 | 定位与核心能力 |
|:--|:--|
| [`skills/pstack-openspec/`](skills/pstack-openspec/) | OrbitStack × PStack × OpenSpec 主控治理技能与 Axioms 全集镜像 |
| [`skills/ai-harness-openspec/`](skills/ai-harness-openspec/) | AI-Harness 与 OpenSpec 端到端闭环 SOP、双清单模板与核销规程 |
| [`skills/spec-driven-workflow/`](skills/spec-driven-workflow/) | 面向 OpenSpec 原生团队的规格驱动兼容路由入口 |
| [`skills/ortho-audit/`](skills/ortho-audit/) | OrthoAudit 纯 Agent 语义介入审计（Q1–Q5、`if` 三问、`Why` 对抗性归因与 FP/FN 探针） |
| [`skills/fullstack-web-planner/`](skills/fullstack-web-planner/) | 全栈项目头脑风暴、需求文档、技术架构选型与任务拆解规划技能 |
| [`skills/ui-ux-design-engineering/`](skills/ui-ux-design-engineering/) | Shape → Distill → Polish、少字原则、`shadcn + Tailwind + Computer` 五层开发与验收体系 |
| [`skills/desktop-exe-development/`](skills/desktop-exe-development/) | 基于 Tauri v2 的 Windows 桌面 `.exe`、IPC 桥接与安装包工程流水线 |
| [`skills/drawio-mcp/`](skills/drawio-mcp/) | Draw.io MCP 企业研发周期（IPD/Stage-Gate）、泳道网格编译与拓扑绘图技能 |
| [`skills/rea-reverse-engineering/`](skills/rea-reverse-engineering/) | 基于 REA MCP 的二进制反编译、Electron/APK 源码还原与证据链审计技能 |
| [`skills/app-reverse-deconstruction/`](skills/app-reverse-deconstruction/) | 双轨逆向解构与 Clean-Room 净室规格书 (`DECONSTRUCT_SPEC.md`) 工程技能 |
| [`skills/tavily-search/`](skills/tavily-search/) | 基于 Tavily AI 的语义检索与正文萃取技能（运行时读取本地凭据，主备双 Key 容灾） |
| [`skills/xmind-cloud-mcp/`](skills/xmind-cloud-mcp/) | Xmind 云端思维导图只读/增量大纲编辑与发布推送驱动技能 |

---

## 10. 20 项自动化 L2 静态守卫矩阵 (`npm run guard:*`)

所有守卫均登记于 [`package.json`](package.json) 与 [`.harness/project-graph.json`](.harness/project-graph.json)，任一项失败即返回 Exit Code 1 阻断合流：

| 守卫命令 | 脚本路径 | 核心校验目标与拦截范围 |
|:--|:--|:--|
| `guard:neutrality` | `scripts/check-packaged-docs-neutrality.mjs` | 随包分发文档中立性，拦截宿主耦合路径与内部维护细节 |
| `guard:unslop` | `scripts/check-unslop-purity.mjs` | 清除 `worker.md` 与文档中的冗余空话与 AI 套话 |
| `guard:portability` | `scripts/check-universal-portability.mjs` | 校验通用可移植性，拦截跨环境硬编码宿主依赖 |
| `guard:privacy` | `scripts/check-secret-privacy.mjs` | 扫描全仓已跟踪文件，拦截 API Key、Token、Cookie 与私钥泄露 |
| `guard:graph` | `scripts/check-project-graph.mjs` | 校验 `.harness/project-graph.json` 模块拓扑与入口完整性 |
| `guard:ledger-continuity` | `scripts/check-ledger-continuity.mjs` | 校验累计需求台账连续性、增量合并与 Re-Gating 锁 |
| `guard:pstack-sync` | `scripts/check-pstack-sync.mjs` | 校验本地 `pstack-upstream` 镜像版本与核心剧本完整度 |
| `guard:issue-clearance` | `scripts/check-issue-clearance.mjs` | 校验问题台账清零状态，防止遗漏挂起项 |
| `guard:workflow-spec` | `scripts/check-workflow-spec-compliance.mjs` | 校验工作流规格合规性与原子规则测试覆盖 |
| `guard:invocation-purity` | `scripts/check-invocation-purity.mjs` | 校验调用方策略与通用底层机制的物理隔离纯洁度 |
| `guard:blind-audit` | `scripts/check-blind-audit.mjs` | 校验盲审隔离轨迹与真实产物见证凭据 |
| `guard:ui-slop` | `scripts/check-ui-slop.mjs` | UI AI-Slop、Tailwind Token 漂移、非语义交互节点与五层 Computer 验收报告门禁 |
| `guard:drawio-model` | `scripts/check-drawio-model.mjs` | Draw.io 泳道网格与几何拓扑 Diagram-as-Test 守卫 |
| `guard:agent-lifecycle` | `scripts/check-agent-lifecycle.mjs` | 智能体防蔓延、角色固定复用与人类授权终止锁（Axiom 77） |
| `guard:anti-hardcoding` | `scripts/check-anti-hardcoding.mjs` | 反硬编码、高内聚低耦合、项目 `AGENTS.md`、认知不可脚本代签及 `--git-diff` 联动守卫 |
| `guard:diff-regression` | `scripts/check-diff-regression-and-tampering.mjs` | 测试 `.skip`/断言放宽/空 `catch` 篡改拦截、跨批次范围漂移锁与 `Why` 对抗审计校验 |
| `guard:problem-brainstorm` | `scripts/check-problem-brainstorm.mjs` | 五维头脑风暴、交接状态机、许愿理解、脚本代签扫描与诊断聚合守卫 |
| `guard:problem-ruling` | `scripts/check-problem-ledger-ruling.mjs` | 问题清单增量合并与未裁定条目反问门禁守卫（Axiom 80） |
| `guard:single-entry-hub` | `scripts/check-single-entry-hub.mjs` | 校验 `GEMINI.md` 体积 $\le$ **8 KB (8192 bytes)** 且 `docs/toolbox-index.json` 路径全量有效 |
| `guard:maintenance` | `scripts/check-maintenance-enforcement.mjs` | 校验 Ps-openspec 自身维护提案的 Axiom 93 四维 Harness 强制力评估 |

*(注：以上为 `package.json` 中的 20 个静态/规范守卫，加上与 `audit-protected-invariants.mjs` 协同的完整 L2 防线。)*

---

## 11. 仓库目录结构与核心资产

```text
Pstack-openspec/
├── GEMINI.md                     # Antigravity 唯一全局常驻总开关 (硬上限 8 KB)
├── worker.md                     # 子智能体隔离执行契约
├── AGENTS.md / Agent.md          # 项目级仓库宪法 (含 L0-L4 与维护者角色强制记忆)
├── AGENT_ONBOARDING.md           # V3.00 Antigravity 与多 Harness 开箱即用配置指南
├── orbitstack-dsh/               # DeepSeek Harness 原生适配器
├── orbitstack-workbuddy/         # WorkBuddy 原生适配器
├── .harness/project-graph.json   # 模块架构拓扑与守卫登记图
├── bundle/pstack-upstream/       # Lauren Tan 官方 PStack 只读上游镜像 (v0.15.51)
├── workflows/                    # 12 个斜杠指令源文档 (同步至 ps-openspec 插件)
├── docs/
│   ├── SLASH_COMMANDS_GUIDE.md   # 12 大斜杠指令速查手册
│   ├── toolbox-index.json        # 单入口工具箱按需索引 (skills + L2 guards)
│   └── pstack-openspec-route-map.json # 23 剧本到 OpenSpec 路由表
├── skills/                       # 12 项受管治理与行动技能（收纳至 ~/.gemini/ps-hub/）
├── scripts/                      # L2 静态守卫、全局同步与跨平台安装器
├── tests/                        # L2 守卫单元测试与端到端回归套件
├── openspec/                     # OpenSpec 规格基线、门禁提案与归档目录
└── packages/ai-harness/          # 独立分发的 npm 基座包 (@hujiale2609/ai-harness)
```

---

## 12. V3.00 开箱即用：全局同步、跨 Harness 注入与维护校验

### 12.1 Antigravity 一键部署（Single-Entry Hub，<= 8 KB）
```powershell
powershell -ExecutionPolicy Bypass -File scripts/sync-to-global.ps1
npm run guard:single-entry-hub
```
V3.00 对 Antigravity 五大入口的治理（详见 [`AGENT_ONBOARDING.md`](AGENT_ONBOARDING.md)）：
- **`GEMINI.md`**：全局唯一常驻总开关（硬上限 **8 KB / 8192 bytes**），强绑定双门禁、唯一工具路由与职能复用；
- **`AGENTS.md`**：回归项目级宪法，进具体项目按需读取，不污染全局每轮提示词；
- **`rules`**：全局 `~/.gemini/config/rules/` 保持零冗余，项目专属规则放入 `<project>/.agent/rules/`；
- **`plugin`**：`workflows/*.md` 自动同步至 `~/.gemini/config/plugins/ps-openspec/`，按需唤起 12 大 `/` 指令；
- **`skill`**：全局 `config/skills/` 仅保留 1 个入口 Skill（`orbitstack-pstack-openspec`），其余 12 大受管技能与 L2 脚本统一收纳于 `~/.gemini/ps-hub/`，经 `~/.gemini/ps-toolbox-index.json` 按需读取。

### 12.2 注入其他 Harness 工具（Codex / Claude Code / Cursor / Gemini / DeepSeek Harness）
Windows PowerShell：
```powershell
.\scripts\install-to-harness.ps1 -TargetDir "D:\MyOtherProject" -SkillLocation all
```
Linux / macOS：
```bash
./scripts/install-to-harness.sh /path/to/my-other-project all
```

### 12.3 DeepSeek Harness (DSH) 原生全局适配
DSH 使用独立的 `~/.dsh` 配置根与原生 user-global skill 发现机制，无需把 Antigravity 的 `~/.gemini` 配置作为依赖：

```powershell
node scripts/sync-to-dsh.mjs      # 或 npm run sync:dsh
```

同步会幂等写入 `~/.dsh/AGENTS.md`（由 `GEMINI.md` 适配的全局总开关）、唯一模型可见入口 `~/.dsh/skills/orbitstack-pstack-openspec/SKILL.md`、12 个模型不可见的用户斜杠工作流、`~/.dsh/ps-hub/` 技能与守卫库及索引/路由表；只写目标 DSH 根，不写 `.gemini` 或 `.codex`。项目级安装使用：

```powershell
.\scripts\install-to-harness.ps1 -TargetDir "D:\MyProject" -SkillLocation dsh
```

DSH 适配器安装在项目的 `.dsh/skills/`；OpenSpec 使用 `--tools agents` 并把 `openspec-*` 技能写入 DSH 同样会扫描的 `.agents/skills/`。`all` 同时包含 `dsh`。路径、工具（`read`/`grep`/`glob`/`pwsh`/`skill` 等）与 OpenSpec 初始化的完整映射见 [`orbitstack-dsh/SKILL.md`](orbitstack-dsh/SKILL.md) 与 [`AGENT_ONBOARDING.md`](AGENT_ONBOARDING.md)。

### 12.4 WorkBuddy 原生全局适配
WorkBuddy 从 `~/.workbuddy/rules/` 加载用户级常驻规则、从 `~/.workbuddy/skills/` 发现用户级技能，并读取 `$WORKBUDDY_HOME`（默认 `~/.workbuddy`）作为配置根；无需依赖 Antigravity 的 `~/.gemini` 目录：

```powershell
node scripts/sync-to-workbuddy.mjs      # 或 npm run sync:workbuddy
```

同步会幂等写入 `~/.workbuddy/rules/ps-openspec-global.md`（`alwaysApply: true` 全局总开关）、唯一模型可见入口 `~/.workbuddy/skills/orbitstack-pstack-openspec/SKILL.md`、12 个 `disable-model-invocation: true` 的用户斜杠工作流、`~/.workbuddy/ps-hub/` 技能与守卫库、`~/.workbuddy/ps-toolbox-index.json` 与 `~/.workbuddy/pstack-openspec-route-map.json`；只写目标 WorkBuddy 根，不写 `.gemini`、`.codex` 或 `.dsh`。项目级安装使用：

```powershell
.\scripts\install-to-harness.ps1 -TargetDir "D:\MyProject" -SkillLocation workbuddy
```

WorkBuddy 适配器安装在项目的 `.workbuddy/skills/`；OpenSpec 使用 `openspec init --tools codebuddy --no-animation`，把 `openspec-*` 技能写入 `.codebuddy/skills/` 并把适配器指针追加到项目 `AGENTS.md`。`all` 同时包含 `workbuddy`。路径、工具（`Skill`/`Read`/`Grep`/`Glob`/`Bash`/`Edit`/`Write`/`AskUserQuestion` 等）与 OpenSpec 初始化的完整映射见 [`orbitstack-workbuddy/SKILL.md`](orbitstack-workbuddy/SKILL.md) 与 [`AGENT_ONBOARDING.md`](AGENT_ONBOARDING.md)。

### 12.5 全量回归校验与打包归档
```powershell
npm run guard:single-entry-hub
npm run guard:anti-hardcoding -- --git-diff
npm run guard:diff-regression
npm run guard:ui-slop
npm run guard:privacy
npm run guard:neutrality
npm run guard:unslop
node --test tests/single-entry-hub.test.mjs tests/cross-batch-why-audit.test.mjs tests/cognitive-non-delegation.test.mjs tests/ui-shadcn-computer-system.test.mjs tests/harness-enforcement-assessment.test.mjs
node --test scripts/tests/sync-to-workbuddy.test.mjs scripts/tests/workbuddy-adapter.test.mjs
```
- **打包 V3.00 发布资产**：`pnpm pack:bundle`（生成 `dist/Ps-openspec-V3.00-Gemini.zip` 与 `dist/Ps-openspec-V3.00.zip`）
- **npm 基座包补丁层维护**：`packages/ai-harness/` 通过补丁层维护 `templates/`、`schemas/` 与 `.agents/`，严禁将主机耦合信息写入随包文档，详细说明见 [`packages/ai-harness/README.md`](packages/ai-harness/README.md)。
