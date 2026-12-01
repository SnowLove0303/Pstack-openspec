# Design: File-by-File & Segment-by-Segment OrthoAudit

## 1. Axiom 85 Four-Dimensional Universality Justification
1. **情境剥离成立性**：将“逐个文件 + 逐段连续行区间切分 + 跨段数据流/状态穿透”作为通用代码审计元协议，不绑定任何特定业务项目、语言或当前任务样本；删掉任何具体业务场景后，该分层分段审计机制对任意代码库均成立。
2. **不可外部化理由**：审计颗粒度与行区间覆盖连续性属于 `OrthoAudit` 审计执行策略与 L2 审计轨迹校验的固有职责，无法通过外部业务 Schema 配置替代。
3. **通用不变量声明**：
   - `∀ file ∈ scopedFiles: file ∈ auditedFiles`（文件级零遗漏不变量）
   - `∀ file ∈ auditedFiles: ⋃ segments(file) == [1, totalLines(file)]` 且相邻段严格连续无重叠、无跳段（代码段零盲区不变量）
4. **≥ 2 正交场景验证**：
   - 场景 A：单文件多函数模块（如算法引擎 + 状态机 + 异常边界），切分为多段连续区间逐段深审；
   - 场景 B：跨文件调用链（Producer → Engine Core → Consumer），逐文件逐段追踪入参流向、隐式状态篡改与静默吞错。

## 2. Architecture & Component Changes
1. **`skills/ortho-audit/SKILL.md` & `workflows/ortho-audit.md`**：
   - 在 Step 1 明确“逐文件全量盘点 + 逐文件读取策略（大文件分段完整读取，严禁仅看 diff 碎片）”。
   - 在 Step 2 升级为“逐文件逐段代码深度剖析（Segment-by-Segment Deep Analysis）”，要求按函数/逻辑块切分连续行区间，每段必须检查：① 职责与六元归属、② Q1–Q5 与 `if` 分支三问、③ 跨段数据流/入参纯洁度/错误传播链、④ 段级裁决与行号锚点。
   - 在第三节《审计报告强制输出模板》中新增《逐文件逐段代码覆盖台账与深度剖析表》，强制核销 `1..totalLines` 零盲区。
2. **`scripts/check-blind-audit.mjs`**：
   - 扩展 `validateOrthoAuditSnapshot(snapshot)`，在存在 `scopedFiles` / `fileSegments` 时，分别校验 `FILE_GRANULARITY_OMISSION_BLOCKED` 与 `CODE_SEGMENT_GAP_BLOCKED`。
3. **`tests/ortho-audit-hardening.test.mjs`**：
   - 新增正反例单元测试覆盖文件遗漏拦截、跳段/未覆盖尾部拦截、连续无盲区放行及向后兼容性。
4. **Global Sync**：
   - 通过 `scripts/sync-to-global.ps1` 同步至 `~/.gemini/` 全局生效。
