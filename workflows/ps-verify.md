---
description: "Ps-openspec Step 4–5 终审归档：两阶双轨审计、1:1 双向核销清算、问题清单逐项确认与 openspec 归档"
---

执行 `Ps-openspec` **Step 4–5【两阶双轨终审与核销归档】**：

1. **Step 1 机械审计**：运行 `~/.gemini/ps-hub/scripts/check-*.mjs` 相关 L2 守卫（含 `check-anti-hardcoding.mjs --git-diff`、`check-diff-regression-and-tampering.mjs`、`check-universal-portability.mjs`、`check-maintenance-enforcement.mjs`、`check-blind-audit.mjs`）及全量测试，必须全部退出码 0。
2. **Step 2 认知核销、通用性、`Why` 对抗性审计与真物参照对齐复核（Axiom 85–86 / 93–94 / 100）**：
   - 对照 OpenSpec `specs/` 执行 1:1 双向核销清算，核验所有源码及相关内容改动均附带完整四维通用性论证、`Why` 对抗性归因（绑定 `REQ/ISSUE` + 防静默回归反证 + 禁放宽测试断言）与 $\ge 2$ 正交场景 `[Measured]` 实测证据；
   - **Ps-openspec 维护改动强制约束性校验（Axiom 93）**：凡改动 `Ps-openspec` 规则、Skill、Workflow 或守卫脚本，终审必须主动输出《Harness 有效约束力四维校验表》（入口可达性 / 防绕过强度 / 跨 Harness 等价性 / 实测 Exit Code 1 证伪结果），无需用户提醒；
   - **文件治理路径校验（Axiom 94）**：确认所有项目产出均位于项目合适目录，无线程/`brain` 目录泄漏；
   - 存在参考标准物时必须直读最终真实产物并逐项比对（禁止仅凭脚本退出码 0 交差）；
   - 多阶段工作流须附带《工作流阶段执行路由凭证表》，确认所有 `Agent` 认知阶段均无机械代劳或伪造签名（高争议任务按需触发 `/interrogate`）。
3. **问题任务终局确认与项目记忆沉淀（Axiom 88）**：若为问题类或用户质疑/愤怒触发的任务，必须附带《问题清单逐项审计对照确认表》（含通用 `Why` 根因、防再发措施与逐项检查实测情况），跑通 `check-issue-clearance.mjs` / `check-problem-ledger-ruling.mjs` / `check-problem-brainstorm.mjs`，并将本次教训与防线持久化沉淀为**项目记忆**，显式提请用户逐项确认。
4. **归档与下沉**：运行 `openspec validate --all --strict`，将高频纠偏下沉为 L1/L2 守卫或按需 Skill。
