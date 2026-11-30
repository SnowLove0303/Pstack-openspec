# Proposal: Human-First & Agent-Proxy Parity Design Principle

## 背景与动机
在人机协作系统与工具开发中，若只考虑 GUI 人工交互，Agent 替用户执行时往往被迫硬改底层或写脆弱绕过脚本；若只图脚本方便，又容易架空原有参数校验与认知判断门禁。需要确立统一的“人机双态设计原则”。

## 目标
1. 新增 **Axiom 89 (`HUMAN_FIRST_&_AGENT_PROXY_PARITY_DESIGN_AXIOM`)**：
   - **人机交互优先（Human-First Ergonomics）**：流程、信息呈现与卡点以真实人类理解与操作体验为设计基准；
   - **Agent 代理等价通道（Agent-Proxy Parity）**：凡人机协作中要求人上传数据、填参或做阶段判断的节点，须同步提供语义 1:1 对等的程序化入口（API / CLI / MCP / 结构化中间态），使 Agent 可代用户正规提交而无需绕过流程；
   - **同一契约校验与主体留痕（Same Contract, Clear Provenance）**：Agent 代理操作须经过与人类操作相同的业务校验与门禁，并记录操作主体（`human` / `agent_proxy`）。
2. 同步写入 `operating-invariants-full.md`、`GEMINI.md`（保持 `<= 8192` bytes）、`worker.md` 与 `workflows/ps-gate2.md`，并同步至全局 `~/.gemini/` 与远端仓库。

## 影响范围
- `skills/pstack-openspec/references/operating-invariants-full.md`
- `GEMINI.md`、`worker.md`、`workflows/ps-gate2.md`
- 保持现状承诺：`GEMINI.md` 严格保持 `<= 8192` bytes；既有 L2 守卫与单元测试 100% 通过。
