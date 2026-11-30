# Tasks: mandatory-source-mutation-universality-gate

- [x] 1. 在 `skills/pstack-openspec/references/operating-invariants-full.md` 新增 Axiom 85（所有源码及相关内容改动前置通用性论证强制公理），并在 `skills/pstack-openspec/SKILL.md` 同步。
- [x] 2. 在 `GEMINI.md`（保持 `<= 8192` bytes）与 `worker.md` 中将“禁止为满足具体情境任务而改动源码强行通过 + 前置通用性论证”列为所有 Agent（含 Fast-Path）的强制执行项。
- [x] 3. 更新 `workflows/ps-gate2.md`、`workflows/ps-apply.md`、`workflows/ps-verify.md`、`workflows/ortho-audit.md`，将《源码及相关内容改动通用性论证》嵌入 Gate 2 立法、Step 3 施工、Step 4-5 核销与语义审计。
- [x] 4. 在 `scripts/check-anti-hardcoding.mjs` 新增 `validateUniversalityJustification` L2 校验函数（保持既有 API 100% 向后兼容），并在 `tests/problem-class-generalization.test.mjs` 补充正反例单元测试。
- [x] 5. 运行全套 L2 守卫（`guard:anti-hardcoding`、`guard:single-entry-hub`、`guard:unslop`、`guard:neutrality`、`guard:privacy`）与单元测试，确保全部退出码 0。
- [x] 6. 执行 `scripts/sync-to-global.ps1` 将更新同步至本机 Antigravity 全局 `~/.gemini/` 并验证生效。
