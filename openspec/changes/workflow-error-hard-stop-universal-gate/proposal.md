# Proposal: Workflow Error Hard-Stop & Universal Analysis Gate

## 背景与动机
Agent 在执行通用工作流完成业务任务期间，若遇到工作流报错，极易产生“直接修改通用源代码重跑以凑过当前任务”的惯性，绕过了“先停下来与用户做通用性分析”的强制把关。

## 目标
1. 新增 **Axiom 90 (`WORKFLOW_ERROR_HARD_STOP_&_UNIVERSAL_ANALYSIS_GATE_AXIOM`)**：
   - **遇错强停源码只读锁（Zero-Edit-After-Error Lock）**：在工作流执行期间发生任何报错或异常，立即锁死通用源码写权限，严禁顺手改源码重试；
   - **先跟用户做通用性分析（Universal Analysis Before Any Patch）**：必须立刻停下来向用户呈报《报错通用性分析》（报错归属 Class A–D / 通用性影响 / 可选方案），获用户明确确认后方可动码；
   - **无授权源码改动拦截**：对工作流执行期间产生但未经用户通用性分析确认的通用源码改动，L2 守卫直接判定 `UNAUTHORIZED_WORKFLOW_SOURCE_PATCH_BLOCKED`。
2. 同步更新 `operating-invariants-full.md`、`GEMINI.md`（保持 `<= 8192` bytes）、`worker.md`、`workflows/ps-apply.md`、`scripts/check-anti-hardcoding.mjs` 与单元测试，并完成全局同步与推送。

## 影响范围
- `skills/pstack-openspec/references/operating-invariants-full.md`
- `GEMINI.md`、`worker.md`、`workflows/ps-apply.md`
- `scripts/check-anti-hardcoding.mjs`、`tests/problem-class-generalization.test.mjs`
- 保持现状承诺：`GEMINI.md` 严格保持 `<= 8192` bytes；既有 L2 守卫与单元测试 100% 通过。
