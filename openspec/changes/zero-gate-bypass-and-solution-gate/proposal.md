# Proposal: Zero Gate Bypass & Mandatory Solution-Design Gate

## 背景与动机
当用户要求“构建方案 / 设计方案”或遇到看似简单的修改时，Agent 容易跳过 `Ps-openspec` 的 Step 0 门禁 1 与 Step 2 门禁 2，直接输出无规格约束的方案或直接动手改码，导致需求未对齐、通用性未论证、双清单缺失。

## 目标
1. 新增 **Axiom 91 (`ZERO_GATE_BYPASS_&_MANDATORY_SOLUTION_GATE_AXIOM`)**：
   - **构建方案强制走双门禁**：凡用户要求构建方案、设计架构或规划改造，必须严格遵循 `Ps-openspec` 门禁 1（1:1 RTM 立案确认）➔ Explore（只读探查）➔ 门禁 2（OpenSpec 四资产 + 四维通用性论证 + 双清单授权），严禁跳过门禁直接出方案落盘或动工；
   - **严禁任意情况下绕过门禁**：收紧 Fast-Path 边界，严禁借“仅出方案 / 小改动 / 紧急 / Fast-Path 滥用”等任何名义绕过 `Ps-openspec` 门禁（唯一合法豁免仅限“纯只读问答 `Investigation`”且零写入）。
2. 同步更新 `operating-invariants-full.md`、`GEMINI.md`（保持 `<= 8192` bytes）、`worker.md`、`workflows/ps-gate1.md`、`workflows/ps-gate2.md`、`scripts/check-problem-brainstorm.mjs` 与单元测试，并完成全局同步与推送。

## 影响范围
- `skills/pstack-openspec/references/operating-invariants-full.md`
- `GEMINI.md`、`worker.md`、`workflows/ps-gate1.md`、`workflows/ps-gate2.md`
- `scripts/check-problem-brainstorm.mjs`、`tests/agent-stage-no-bypass.test.mjs`
- 保持现状承诺：`GEMINI.md` 严格保持 `<= 8192` bytes；既有 L2 守卫与单元测试 100% 通过。
