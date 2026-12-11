---
description: "UI 开发与 Computer 验收：强制按 shadcn/ui + Tailwind CSS + Computer 五层验收体系执行前端开发与真机闭环交付"
---

执行 **`shadcn/ui + Tailwind CSS + Computer` UI 开发与五层验收闭环**：

1. **强制加载设计规范**：读取 `~/.gemini/ps-hub/skills/ui-ux-design-engineering/SKILL.md`（完整遵循 `Shape -> Distill -> Polish`、三模式密度预算与第八节 `shadcn/ui + Tailwind CSS + Computer` 体系）。
2. **标准开发约束（开发态）**：
   - 组件层：优先复用 `shadcn/ui` 原语与项目 `components.json` 注册表（支持 `shadcn` MCP / CLI 时优先检索复用，禁造破坏 ARIA/键盘导航的裸 `<div>` 按钮）；
   - 样式层：严格使用 `Tailwind CSS` 语义 Token 与 8pt 间距刻度，严禁任意值（`p-[13px]`、`bg-[#123456]`）与 AI-Slop（紫黑发光、嵌套卡片、冗余眉标、操作卡废话段落）；
   - Computer 就绪：所有交互元素具备清晰 `role`、可见文本或 `aria-label`，数值列强制 `tabular-nums`。
3. **五层 Computer 验收流水线（验收态，缺一不可）**：
   - **L1 静态契约**：运行 TypeScript 编译 + `npm run guard:ui-slop`（或 `~/.gemini/ps-hub/scripts/check-ui-slop.mjs`），0 违规；
   - **L2 组件交互**：验证五态（Default/Hover/Focus-Visible/Active/Disabled）及复合组件状态（Storybook + Vitest 或组件测试）；
   - **L3 语义与无障碍**：核查 `axe-core` / `a11y-debugging` 与 Accessibility Tree（Playwright Aria Snapshot），确保 0 严重 a11y 违规且 Computer Use 可稳定定位；
   - **L4 视觉与桌面适配**：在桌面视口（如 `1440×900` / `1280×800`）验证 `light/dark` 主题、无文本截断/遮挡/横向溢出；
   - **L5 Computer 真机运行态**：通过 `Playwright MCP`、`Chrome DevTools MCP` 或 `browser` 子代理启动实机页面走通关键用户流，实测 `consoleErrors === 0` 且 `networkFailures === 0`。
4. **交付清单**：交付时必须附带五层验收 `[Measured]` 实测证据（含静态门禁退出码 0、真机截图/交互结果及零 Console/Network 报错确认）；若生成结构化验收报告 JSON，可运行 `node ~/.gemini/ps-hub/scripts/check-ui-slop.mjs --acceptance-report <report.json>` 核销。
