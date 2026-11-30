---
description: "OrthoAudit（纯 Agent 介入审计）：不依赖脚本，由 Agent 直接读取变动文件与 git diff 执行正交、硬编码与 if 非通用性判断语义审计"
---

执行 **OrthoAudit（纯 Agent 认知介入审计模式，严禁偷懒用静态脚本替代人工语义审阅）**：

1. 完整读取 `~/.gemini/ps-hub/skills/ortho-audit/SKILL.md` 获取四类硬编码靶标、六元分类、Class A–D 标尺与五步深度审计流。
2. **变动定界**：拉取当前任务或指定范围的全量变动文件（`git status --porcelain` / `git diff --name-only`），贴标六元层级（`[Engine Core]` / `[ACL]` / `[Pluggable Schema]` / `[Protocol Invariant]` / `[Fixture/Test]` / `[User Data]`）。
3. **五维语义精审（Q1–Q5）**：Agent 亲自读取 `[Engine Core]` 与 `[ACL]` 变动行区间，执行 Q1 剥离测试、Q2 Class A–D 与 Axiom 85 四维通用性论证复核、**Q3 `if` 非通用性判断专项审计**（逐条排查字面量特判、隐式情境魔数/特征凑过、穷举分支链、旁路兜底开关，拦截 `NON_UNIVERSAL_IF_BRANCH_BLOCKED`）、Q4 机械绕过 Agent 认知检查（Axiom 86）、Q5 SSOT 单一事实源 / 控制反转参数注入 / 反隐式 `_temp` 耦合 / 原语纯洁度与 Category ④ 白名单复核。
4. **异构探针 & 强制裁决表**：对通用能力改动给出 $\ge 2$ 组异构变体探针验证（`[Engine Core]` `git diff == 0`）及参考标准物直读对齐核验；严禁空洞 `LGTM`，必须输出《变动文件逐项审计表》与《`if` 非通用性判断逐条审计表》，并给出 `APPROVED`/`REJECTED` 裁决。
