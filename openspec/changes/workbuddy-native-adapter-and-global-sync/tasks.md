# Tasks: workbuddy-native-adapter-and-global-sync

- [x] 1. 完成只读基线核对：确认 19 项守卫、124 个既有测试与 `openspec validate --all --strict` 全部通过，并明确 WorkBuddy 的用户规则 `~/.workbuddy/rules/`、用户技能 `~/.workbuddy/skills/` 与项目 OpenSpec `--tools codebuddy` 路径。
- [x] 2. 新增 `orbitstack-workbuddy/SKILL.md`、`scripts/sync-to-workbuddy.mjs`、`scripts/sync-to-workbuddy.ps1` 与 `package.json` 的 `sync:workbuddy` 入口。
- [x] 3. 扩展 `install-to-harness.ps1` 与 `install-to-harness.sh` 的 `workbuddy` 位置及 `all` 组合，安装到 `.workbuddy/skills` 并把 OpenSpec `--tools codebuddy` 产物落到 `.codebuddy/skills`。
- [x] 4. 新增 `scripts/tests/sync-to-workbuddy.test.mjs` 与 `scripts/tests/workbuddy-adapter.test.mjs`，覆盖幂等同步、全局规则 frontmatter、工具箱索引、项目安装与反例。
- [x] 5. 更新 `README.md`、`AGENT_ONBOARDING.md`、`bundle/orbitstack-ps-openspec/manifest.json`、`.harness/project-graph.json`、`.github/workflows/ci.yml` 与本 OpenSpec 变更文档。
- [x] 6. 运行全部 CI 守卫、核心测试、WorkBuddy 新增测试与 `openspec validate --all --strict`，确认全绿并记录实测证据。
- [ ] 7. 推送 `feat/workbuddy-native-adapter-and-global-sync` 并创建指向 `release/ps-openspec-v3.00` 的 PR。
- [ ] 8. 执行 `node scripts/sync-to-workbuddy.mjs` 完成本机 `~/.workbuddy` 全局部署，验证幂等、索引路径与规则文件生效。
