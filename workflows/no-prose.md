---
description: "No-prose 散文消融与 L2 下沉审计：将可机检的自然语言规则下沉为代码/类型/Lint/测试，并经盲消融剪除无效文本"
---

执行 **`/no-prose`（散文审计与 L2 下沉瘦身）**：

1. **清点与分类**：扫描目标文档（`AGENTS.md`、`GEMINI.md`、规格或规则文件），记录编辑前字节数 `bytesBefore`，将每条断言分类为「复述代码/类型」「可机械强制执行」「不可约简的判断准则」；同时运行 `scripts/check-pstack-sync.mjs` 的 `scanWishfulProseRules` 拦截缺乏可执行锚点或 `[JUDGMENT_GATE]` 的空洞许愿祈使句（`WISHFUL_PROSE_RULE_DETECTED`）。
2. **先下沉后删死文本**：
   - 已被代码、类型或 Linter 覆盖的复述文本直接删除；
   - 可机械强制执行的规则必须先下沉为 L2 守卫脚本、类型约束或自动化测试（`enforceableSunkToL2: true`），严禁只删规则不建机检。
3. **盲消融剪枝与验收**：通过消融验证保留最小有效文本，记录 `bytesAfter`（`bytesAfter <= bytesBefore`），并可调用 `scripts/check-pstack-sync.mjs` 的 `validateNoProseAblation` 校验。
