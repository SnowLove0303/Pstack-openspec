---
description: "Gate 1 防蒸发终局核查：强制重读第一道门禁 .md 与用户全部原始提示词，逐项核查是否已解决"
---

执行 **`/gate1-audit`（第一道门禁防漏斗蒸发逐项核销审计）**：

1. **强制重读基准与用户原文（禁止凭记忆概括）**：
   - 重新读取当前任务对应的 **第一道门禁（Gate 1）`.md` 基准文件**（如 `proposal.md`、Gate 1 备忘录或问题清单台账 `.md`）；
   - 重新核对用户从首轮到末轮发送的**全部完整原始提示词原文**（100% 原话留存，严禁遗漏中途追加指令）；
   - 若未重新读取上述两项基准，直接阻断（`GATE1_BASELINE_RELOAD_MISSING_BLOCKED`）。

2. **1:1 逐项核查是否已解决（严禁漏斗式蒸发）**：
   - 列出 Gate 1 确立的全部原子需求（`REQ-01..N`）与原子问题（`[ISSUE-01..K]`），严格保持数量守恒（`N_gate1 === N_audited`，缺项触发 `GATE1_ITEM_EVAPORATION_BLOCKED`）；
   - 对照**最新最终真实产物或运行时状态**逐条核查：
     - `resolved`：必须附带直接从终版产物读取的观测切片或真实退出码 0 实测凭证；
     - `waived`：必须附带用户明确确认豁免的依据；
   - 任何条目仍处于未解决、未验证或仅凭空口宣称状态，直接触发 `GATE1_AUDIT_UNRESOLVED_ITEMS_BLOCKED`，严禁收口或归档。

3. **强制输出《Gate 1 防蒸发逐项核销审计表》**：
   | 编号 (`REQ-xx` / `[ISSUE-xx]`) | 门禁 1 原始诉求 / 问题描述 | 终版产物直接实测 / 观测凭证 | 裁决 (`RESOLVED` / `WAIVED` / `BLOCKED`) |
   | :--- | :--- | :--- | :--- |

4. **L2 守卫校验**：可调用 `scripts/check-problem-ledger-ruling.mjs` 中的 `validateGate1Audit(record)` 对核销记录执行确定性校验。
