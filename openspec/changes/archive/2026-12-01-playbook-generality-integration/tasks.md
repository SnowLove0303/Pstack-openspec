# Tasks: Playbook Generality Integration

- [x] 1.1 在 `docs/pstack-openspec-route-map.json` 中保留 `routes.length === 23` 与全部既有字段，新增顶层 `generalityPolicy` 与每条路由的 `generalityGate` 字段。
- [x] 1.2 更新 `skills/pstack-openspec/references/playbooks-catalog.md`，新增《Playbook × 通用性思想绑定矩阵》及 `/poteto-mode` 通用性校验流程。
- [x] 1.3 更新 `workflows/ps-explore.md` 与 `workflows/ps-apply.md`，在 Step 1 剧本锚定与 Step 3 施工阶段嵌入 `generalityGate`、Class A–D 分流与 L0–L4 边界检查。
- [x] 1.4 运行 `node --test scripts/tests/gemini-adapter.test.mjs scripts/tests/sync-to-global.test.mjs tests/pstack-reframe-fusion.test.mjs` 及 `check-single-entry-hub.mjs` 验证零破坏，再运行 `scripts/sync-to-global.ps1` 全局同步生效。
