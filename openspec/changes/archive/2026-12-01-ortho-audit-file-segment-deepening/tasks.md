# Tasks: OrthoAudit File-by-File & Code-Segment-by-Segment Deepening

## `[ISSUE-01]` 文件级审计颗粒度不足（强制逐个文件覆盖）
- [x] 1.1 更新 `skills/ortho-audit/SKILL.md` 与 `workflows/ortho-audit.md`：在 Step 1/Step 2 强制要求对作用域内每个文件逐一完整读取并独立建立文件级审计单元，严禁合并概括、抽样跳过或仅看 `diff` 碎片。
- [x] 1.2 在 `scripts/check-blind-audit.mjs` 的 `validateOrthoAuditSnapshot` 中新增文件级覆盖校验：当提供 `scopedFiles` 时，若存在未出现在 `auditedFiles` 中的文件则阻断并报错 `FILE_GRANULARITY_OMISSION_BLOCKED`。

## `[ISSUE-02]` 代码块级审计深度不足（强制逐段代码连续切分与深度剖析）
- [x] 2.1 更新 `skills/ortho-audit/SKILL.md` 与 `workflows/ortho-audit.md`：在 Step 2 新增“逐段代码深度剖析”规范，要求将每个文件的 `1..totalLines` 切分为连续无盲区代码段，逐段执行六元归属、Q1–Q5 靶标猎杀、跨段数据流/状态传递/错误传播剖析，并在报告模板中新增《逐文件逐段代码覆盖台账与深度剖析表》。
- [x] 2.2 在 `scripts/check-blind-audit.mjs` 的 `validateOrthoAuditSnapshot` 中新增代码段连续性校验：当提供 `fileSegments` 时，校验每文件各段行区间从 `1` 到 `totalLines` 严格连续、无重叠且无跳段，否则阻断并报错 `CODE_SEGMENT_GAP_BLOCKED`。

## 回归测试与全局同步
- [x] 3.1 在 `tests/ortho-audit-hardening.test.mjs` 中补充 `[ISSUE-01]` 与 `[ISSUE-02]` 的红绿灯单元测试，并运行全量测试与 L2 守卫脚本（`--max-warnings=0` / 退出码 `0`）。
- [x] 3.2 运行 `scripts/sync-to-global.ps1` 将更新后的 `OrthoAudit` 技能与 `/ortho-audit` 斜杠指令全量同步至 `~/.gemini/` 全局配置并验证幂等性。
