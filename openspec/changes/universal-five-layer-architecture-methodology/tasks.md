# Tasks: universal-five-layer-architecture-methodology

- [x] 1. 创建 `skills/pstack-openspec/references/universal-architecture-methodology.md`，以纯通用工程语言系统化阐述通用性原则、L0–L4 五层演进架构、轻量 DDD（限界上下文与 ACL）、依赖方向铁律与双闭环解耦模式。
- [x] 2. 在 `skills/pstack-openspec/SKILL.md` 中添加指向该参考文档的按需索引条目。
- [x] 3. 运行全套 L2 守卫（`guard:single-entry-hub`、`guard:anti-hardcoding`、`check-anti-hardcoding.mjs --git-diff`、`guard:unslop`、`guard:neutrality`、`guard:privacy`）与单元测试，确认 `GEMINI.md` 0 字节增量。
- [x] 4. 执行 `scripts/sync-to-global.ps1` 同步至全局 `~/.gemini/`，提交并推送至 `origin/release/ps-openspec-v3.00`。
