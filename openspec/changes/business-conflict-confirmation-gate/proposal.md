# Proposal: Business-Perspective Conflict Confirmation Gate

## 背景与动机
当新代码改动需求与系统既有业务逻辑、行为契约或保留分支发生冲突时，Agent 若仅从技术可行性出发擅自覆盖、删改或静默折中原有逻辑，极易破坏既有业务场景；若仅以纯技术术语汇报冲突，用户也难以准确评估业务影响。

## 目标
1. 新增 **Axiom 87 (`BUSINESS_PERSPECTIVE_CONFLICT_CONFIRMATION_AXIOM`)**：当代码改动需求与原有逻辑存在冲突时，严禁擅自覆盖或静默妥协（含 Fast-Path 立即熔断停等），必须从**业务角度**向用户清晰反馈冲突并等待裁定（保留旧逻辑 / 按条件共存分流 / 以新代旧）。
2. 全 Agent 强制生效：同步写入 `GEMINI.md`（保持 `<= 8192` bytes）、`worker.md`、`operating-invariants-full.md`、`workflows/ps-gate2.md` 与 `workflows/ps-apply.md`，并同步至本机全局与远端仓库。

## 影响范围
- `skills/pstack-openspec/references/operating-invariants-full.md`
- `GEMINI.md`、`worker.md`
- `workflows/ps-gate2.md`、`workflows/ps-apply.md`
- 保持现状承诺：`GEMINI.md` 严格保持 `<= 8192` bytes；现有全部 L2 守卫与单元测试 100% 通过。
