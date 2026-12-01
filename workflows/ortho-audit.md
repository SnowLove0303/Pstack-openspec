---
description: "OrthoAudit（纯 Agent 介入审计）：不依赖脚本，由 Agent 直接读取变动文件与 git diff 执行正交、硬编码与 if 非通用性判断语义审计"
---

执行 **OrthoAudit（纯 Agent 认知介入审计模式，严禁偷懒用静态脚本替代人工语义审阅）**：

1. 完整读取 `~/.gemini/ps-hub/skills/ortho-audit/SKILL.md` 获取七类硬编码靶标、六元分类、Class A–D 标尺与五步深度审计流。
2. **双模式定界与新鲜度锁**：记录当前 `git HEAD` 与工作区快照（审计后改码须重审 `AUDIT_STALE_AFTER_EDIT_BLOCKED`）；按增量（含直接上下游 Producer/Consumer）或全量调用链展开，严禁无零引用证明擅自剔除在役模块（`CALL_CHAIN_SCOPE_OMISSION_BLOCKED`）。
3. **五维语义精审（Q1–Q5）**：Agent 亲自读取 `[Engine Core]` 与 `[ACL]` 变动行区间，执行 Q1 剥离测试、Q2 Class A–D 与 Axiom 85 四维通用性论证复核、**Q3 `if` 非通用性判断与启发式政策替代专项审计**（拦截 `NON_UNIVERSAL_IF_BRANCH_BLOCKED` 与 `HEURISTIC_POLICY_SUBSTITUTION_BLOCKED`）、Q4 机械绕过 Agent 认知检查与校验独立性防共谋（`VERIFIER_HEURISTIC_ECHO_BLOCKED`）、Q5 SSOT / 控制反转 / 原语纯洁度与 Category ④ 白名单复核。
4. **异构与双向反例探针 & 强制裁决表**：给出 $\ge 2$ 组异构变体探针（`[Engine Core]` `git diff == 0`）、每条保留条件的双向对抗反例（FP + FN）及参考标准物直读对齐核验；严禁空洞 `LGTM`，必须输出完整审计表并给出 `APPROVED`/`REJECTED` 裁决。
