# Proposal: Example-Driven Concrete Proposal Standard

## 背景与动机
Agent 在构建任务方案或被要求补呈 Gate 2 方案时，容易堆砌内部变量名与纯抽象术语，导致用户无法直观判断系统在真实输入下的行为，也掩盖了方案自身的边界与优先级漏洞。

## 目标
1. 新增 **Axiom 92 (`EXAMPLE_DRIVEN_CONCRETE_PROPOSAL_STANDARD_AXIOM`)**：
   - 构建任何任务方案与 Gate 2 呈报时，必须尽量**举例说明**（输入 ➔ 判定 ➔ 输出），涵盖**典型正例**、**跨场景异构例**与**边界/反例**，先用人类可懂的业务语言与具体例子讲清行为差异，再附技术实现落点，严禁仅输出纯抽象术语说明。
2. 同步更新 `operating-invariants-full.md`、`GEMINI.md`（保持 `<= 8192` bytes）、`worker.md` 与 `workflows/ps-gate2.md`，并完成全局同步与推送。

## 影响范围
- `skills/pstack-openspec/references/operating-invariants-full.md`
- `GEMINI.md`、`worker.md`、`workflows/ps-gate2.md`
- 保持现状承诺：`GEMINI.md` 严格保持 `<= 8192` bytes；既有 L2 守卫与单元测试 100% 通过。
