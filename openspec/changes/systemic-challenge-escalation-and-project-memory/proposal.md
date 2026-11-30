# Proposal: Systemic Escalation on User Challenge & Project Memory Persistence

## 背景与动机
当用户在交互中提出问题、表达质疑或流露愤怒时，往往意味着系统性/通用性缺陷而非孤立单点故障。若 Agent 仍按单点修复敷衍了事，不仅会漏掉同类隐患，还会在跨线程后失忆并重复踩坑。

## 目标
1. 新增 **Axiom 88 (`SYSTEMIC_ESCALATION_ON_USER_CHALLENGE_&_PROJECT_MEMORY_AXIOM`)**：
   - **质疑/愤怒即系统性问题信号**：只要用户提出问题、质疑或愤怒，强制判定为非单一孤立问题，必须从通用性角度深挖 `Why`（系统根因）并横向排查同类隐患；
   - **防再发根治与逐项检查审计**：切实落地防再发结构化措施（L1/L2/流程），并对逐项问题与同类排查点出具实测审计情况；
   - **沉淀为项目记忆**：收尾时强制将根因、通用防线与审计要点持久化沉淀为项目记忆资产，确保跨会话与所有 Agent 继承。
2. 全链路同步至 `GEMINI.md`（保持 `<= 8192` bytes）、`worker.md`、`operating-invariants-full.md`、`workflows/ps-gate1.md`、`workflows/ps-verify.md` 与 `scripts/check-problem-brainstorm.mjs`，并补充单元测试与全局同步。

## 影响范围
- `skills/pstack-openspec/references/operating-invariants-full.md`
- `GEMINI.md`、`worker.md`
- `workflows/ps-gate1.md`、`workflows/ps-verify.md`
- `scripts/check-problem-brainstorm.mjs`、`tests/agent-stage-no-bypass.test.mjs`
- 保持现状承诺：`GEMINI.md` 严格保持 `<= 8192` bytes；既有 L2 守卫与单元测试 100% 通过。
