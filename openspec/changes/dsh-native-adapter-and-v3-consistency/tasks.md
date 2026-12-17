# Tasks: dsh-native-adapter-and-v3-consistency

- [x] 1. 完成只读基线核对：定位 5 个 CI 测试失败、3 个全量守卫失败、2 个 strict 规格失败和 DSH 全局安装差距。
- [x] 2. 新增 DSH host adapter、通用同步脚本 `sync-to-dsh.mjs`/`.ps1` 与 `governance-corpus.mjs`，并覆盖 DSH 全局同步测试。
- [x] 3. 扩展两个项目安装器的 `dsh` 位置，补齐 `.dsh/skills` 与 `.agents/skills` 分工并添加安装集成测试。
- [x] 4. 将 3 个守卫和 5 个 gemini-adapter 测试对齐全到入口 + Hub 治理语料，更新对应单测与当前 v3.00 措辞。
- [x] 5. 补齐 2 个规格 Purpose、完整 20 守卫工具箱索引、manifest、README、onboarding 和 CI 入口。
- [-] 6. 运行 20/20 守卫、CI 核心测试、DSH 新增测试和 `openspec validate --all --strict`，完成语义审阅与回归证据。
- [ ] 6. 运行 20/20 守卫、CI 核心测试、DSH 新增测试和 `openspec validate --all --strict`，完成语义审阅与回归证据。
- [ ] 7. 提交独立分支、推送并创建以 `release/ps-openspec-v3.00` 为 base 的上游 PR，核对 PR checks 状态。
