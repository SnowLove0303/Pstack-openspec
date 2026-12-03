---
name: fullstack-web-planner
description: "全栈式开发规划工具包（Web 端自包含多技能套装）。包含 4 个独立原汁原味技能：需求对齐与架构选型（brainstorming.md）、需求文档构建（requirement-spec.md）、全栈任务拆解规划（writing-plans.md）与桌面 EXE 开发规范（desktop-exe-development.md），并融入 L0–L4 分层架构思想。"
---

# Full-Stack Web Planner Toolkit

本工具包面向 **Gemini Web 版（Gem / 网页对话）** 及本地全栈工程规划，保留 4 个独立 `.md` 技能文件，按需单独或组合上传使用（零本地私有工具链依赖）：

1. **`brainstorming.md`** — 需求对齐与架构选型（Obra 原版流程 + L0–L4 分层选型原则）
2. **`requirement-spec.md`** — 结构化需求文档构建（1:1 RTM、L0–L4 目录拓扑、DB 与可插拔 Schema、API/IPC 契约）
3. **`writing-plans.md`** — 全栈任务拆解规划（Obra 原版任务拆解 + L0–L4 分层依赖顺序与边界门禁）
4. **`desktop-exe-development.md`** — 桌面 EXE 开发与打包规范（Tauri v2 / PyInstaller 原版完整规范）

## Gemini Web 版推荐用法
- 在 Gemini 网页版创建 **Gem** 时，直接把这 4 个 `.md` 文件作为知识库/附件一并上传，或按阶段粘贴对应文件即可。
- 标准规划执行顺序：`brainstorming.md`（对齐需求与选型）→ `requirement-spec.md`（输出结构化需求规格）→ `writing-plans.md`（拆解全栈原子任务）→ 若含 Windows 桌面端则按 `desktop-exe-development.md` 规划打包交付。
