# Proposal: Detailed OrthoAudit Upgrade & Non-Universal `if` Branch Audit

## 背景与动机
当前 `skills/ortho-audit/SKILL.md` 的审计流仅包含偏粗粒度的 Q1–Q3 检查，缺少对隐式情境凑过（Axiom 85）、机械绕过 Agent 认知阶段（Axiom 86）以及源码 `git diff` 中高频出现的 **`if` 非通用性条件分支判断** 的逐条专项审计，容易让“表面无业务字面量、实则面向特定情境凑过”的条件分支逃过人工语义审计。

## 目标
1. **详细升级 `skills/ortho-audit/SKILL.md`**：
   - 将审计前置标尺扩展对齐 **Axiom 84–89**（覆盖数据写死、隐式情境凑过、机械替代 Agent 认知、宿主路径耦合及合法协议白名单）；
   - 将 Step 2 升级为 **五维深度精审（Q1–Q5）**，并在核心报告中新增强制输出表；
2. **新增 `if` 非通用性判断专项审计（Q3）**：
   - 针对 diff 中所有新增/修改的 `if / else if / switch / ? :` 分支，逐条排查 4 类非通用分支（显式特判字面量、隐式情境阈值/特征凑过、穷举分支链、旁路放宽/兜底屏蔽），执行三问裁决并输出《`if` 非通用性判断逐条审计表》，不通过即判定 `NON_UNIVERSAL_IF_BRANCH_BLOCKED (Critical)`。
3. **同步更新 `workflows/ortho-audit.md`、L2 验证、全局同步与远端推送**。

## 影响范围
- `skills/ortho-audit/SKILL.md`
- `workflows/ortho-audit.md`
- 保持现状承诺：`GEMINI.md` 保持 0 字节增量（`<= 8192` bytes）；既有 L2 守卫与单元测试 100% 通过。
