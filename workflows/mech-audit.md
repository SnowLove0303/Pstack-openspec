---
description: "MechAudit（纯机械审计）：0-Token 确定性脚本扫描变动文件硬编码、静态字典与既有 L2 守卫门禁"
---

执行 **MechAudit（纯机械脚本审计模式）**：

1. **变动文件硬编码扫描**：运行 `node ~/.gemini/ps-hub/scripts/check-anti-hardcoding.mjs --git-diff`（若指定目录则加 `--target <dir>`）。
2. **全套 L2 守卫检查**：若当前仓库配置了 `npm run guard:*`（如 `guard:anti-hardcoding`、`guard:blind-audit`、`guard:single-entry-hub`、`guard:unslop`、`guard:privacy`）或 ESLint / Semgrep / dependency-cruiser，依次执行。
3. **客观汇报与反盲从排查**：仅输出真实命令、扫描文件数、命中行号/违规码与退出码（`0` 或 `1`）。**机械审计结果不一定正确（可能因机械审计版本落后或启发式误判而有误）**，严禁盲从红灯或绿灯直接改码/放行；任何机械审计结果均须基于**通用性（Axiom 84/85）与实际代码逻辑**排查，明确裁定为 `TRUE_POSITIVE`（真实缺陷，按 Class A–D 根治）或 `FALSE_POSITIVE_STALE_MECHANICAL_RULE`（过时规则误报，严禁迎合误报改坏源码），如需语义深审请继续执行 `/ortho-audit`。
