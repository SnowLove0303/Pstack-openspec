---
description: "OrthoAudit（纯 Agent 介入审计）：不依赖脚本，由 Agent 直接读取变动文件与 git diff 执行正交、硬编码与 if 非通用性判断语义审计"
---

执行 **OrthoAudit（纯 Agent 认知介入审计模式，严禁偷懒用静态脚本替代人工语义审阅）**：

1. 完整读取 `~/.gemini/ps-hub/skills/ortho-audit/SKILL.md` 获取七类硬编码靶标、六元分类、Class A–D 标尺与五步深度审计流。
2. **双模式定界、逐文件覆盖与新鲜度锁**：记录当前 `git HEAD` 与工作区快照（审计后改码须重审 `AUDIT_STALE_AFTER_EDIT_BLOCKED`）；按增量（含直接上下游 Producer/Consumer）或全量调用链展开，严禁无零引用证明擅自剔除在役模块（`CALL_CHAIN_SCOPE_OMISSION_BLOCKED`）。**作用域内每个文件必须逐一完整读取并独立建表**，严禁合并概括或仅看 `diff` 碎片（`FILE_GRANULARITY_OMISSION_BLOCKED`）。
3. **逐段代码深度剖析与五维语义精审（Q1–Q5）**：对每个文件的 `1..totalLines` 切分为**连续、无重叠、零跳段**的逻辑代码段（`CODE_SEGMENT_GAP_BLOCKED`），逐段穿透检查职责归属、Q1 剥离测试、Q2 Class A–D 与 Axiom 85 四维通用性论证复核、**Q3 `if` 非通用性判断与启发式政策替代专项审计**（拦截 `NON_UNIVERSAL_IF_BRANCH_BLOCKED` 与 `HEURISTIC_POLICY_SUBSTITUTION_BLOCKED`）、Q4 机械绕过 Agent 认知检查/静默吞错/校验独立性与**测试篡改及全改动 `Why` 对抗性审计**（`VERIFIER_HEURISTIC_ECHO_BLOCKED`、`TEST_ASSERTION_WEAKENING_BLOCKED`、`WHY_ADVERSARIAL_AUDIT_MISSING_BLOCKED`）、Q5 跨段数据流/状态突变/SSOT/控制反转与 Category ④ 白名单复核。
4. **零盲区台账、异构与双向反例探针 & 强制裁决表**：必须输出《变动文件逐项审计表》、《逐文件逐段代码覆盖台账与深度剖析表（`1..totalLines` 零盲区）》、《`if` 专项审计表》，以及 $\ge 2$ 组异构变体探针（`[Engine Core]` `git diff == 0`）、每条保留条件的双向对抗反例（FP + FN）与参考标准物直读对齐核验；严禁空洞 `LGTM`，必须给出 `APPROVED`/`REJECTED` 裁决。
