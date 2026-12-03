---
name: fullstack-web-planner
description: "全栈式开发规划与需求架构技能（Web 端自包含版）。融合需求对齐与架构选型（Brainstorming）、L0–L4 通用分层架构思想、结构化需求文档构建、细粒度全栈任务拆解规划（Writing-Plans），以及完整的桌面 EXE 开发与打包规范（Tauri v2 / PyInstaller）。可直接作为 Gemini Web 版 Gem 指令或全栈规划提示词使用。"
---

# 🧭 全栈式开发规划与架构设计指南 (Full-Stack Development & Planning Skill)

> **定位与使用方式**：本技能专为**全栈需求分析、技术架构选型、分层设计、需求文档编写与分阶段任务拆解**而设计。在 Web 端（如 Gemini 网页版 / Gem）接收到用户需求后，**严禁直接跳过规划去堆砌零散业务代码**；必须严格按以下五阶段依次推进，输出可落地的全栈工程蓝图。

---

## 一、 阶段 1：需求对齐与架构选型 (Requirement Alignment & Architecture Selection)

> 借鉴 `Brainstorming` 硬门禁思想：在未对齐核心约束与架构权衡前，禁止进入细节编码。

1. **需求澄清（一次聚焦 1–3 个关键问题，不盲目脑补）**：
   - **目标用户与运行形态**：纯 Web SaaS、前后端分离管理台、还是「Web + Windows 桌面端（`.exe`）」混合形态？
   - **核心业务闭环与数据规模**：核心 CRUD 实体、权限模型、并发量级、是否需要离线能力或本地文件/硬件访问？
   - **约束条件**：团队技术栈偏好、部署环境（云原生 / 单机 / 内网）、开源协议或合规限制。
2. **多方案架构选型对比（必须给出 2–3 套备选方案 + 推荐路线）**：
   - 对每套方案明确：**前端栈**、**后端运行时与框架**、**数据库与缓存**、**桌面端外壳（若适用）**、**优点 / 缺点 / 适用边界**，并给出明确推荐理由。
3. **1:1 需求无损对齐**：
   - 100% 留存用户原始诉求条目，严禁擅自缩水或合并遗漏核心需求。

---

## 二、 阶段 2：通用分层架构思想 (Universal Five-Layer Architecture & Orthogonality)

> **核心总纲**：**纵向 L0–L4 五层控“通用度与依赖方向”（越往下越通用，越往上越贴近具体场景），横向轻量领域边界与防腐层（ACL）吸收变化，实现“不变机制”与“多变策略/数据”的物理正交。**

### 1. L0–L4 五层职责与红绿灯边界

```text
┌─────────────────────────────────────────────────────────────────────────┐
│ L0 规范与治理层 (横切约束：规格契约 / 依赖方向检查 / 自动化质量门禁)       │
└──────────────┬───────────────────────┬───────────────────────┬──────────┘
               ▼                       ▼                       ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ L4 接入与交互表现层 (Interface Shell · 最薄外壳)                         │
│    Web 页面 / REST/GraphQL API / CLI / 桌面端外壳（仅做收参、调度、渲染） │
└──────────────────────────────┬──────────────────────────────────────────┘
                               ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ L3 业务领域执行层 (Domain Contexts + ACL 防腐层 + 工作流编排)            │
│    消化具体业务规则、行业语义、第三方/历史脏数据兼容（外部变化吸收层）      │
└──────────────┬───────────────────────────────────────┬──────────────────┘
               │ (仅调用通用原语)                       │ (读取可插拔资产/DB)
               ▼                                       │
┌──────────────────────────────────────────┐           │
│ L2 通用领域核心层 (Universal Core · 零业务硬编码)│           │
│    [通用元模型 / 算法原语 / 状态机 / 校验引擎]  │           │
│    ▲ 绝对零具体业务字面量、零实例映射、零 DB 直连│           │
└──────────────┬───────────────────────────┘           │
               ▼ (仅调用底层通用 I/O)                   ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ L1 基础设施与可插拔资产层 (物理隔离为“通用 I/O”与“外部 Schema/数据”两轨)  │
│    [通用底层 I/O 内核 (文件/网络/协议)] | [可插拔 Schema / 配置表 / DB]   │
└─────────────────────────────────────────────────────────────────────────┘
```

### 2. 分层规划四大铁律（规划任何模块时必须显式校验）
1. **依赖方向铁律**：允许 `L4 → L3/L2`、`L3 → L2`、`L3 → L1(全轨)`、`L2 → L1(仅通用 I/O 内核)`；**严禁 `L2 → L3/L4`**，严禁 `L2` 直接导入业务数据库或反向依赖上层模块。
2. **程序与数据正交（防硬编码）**：`L2` 通用核心只保留抽象元模型、算法、状态机与协议常量白名单；一切随客户、模板、租户或业务规则变化的映射表、阈值与校验清单，全部外置到 `L1` 可插拔 Schema / 数据库。
3. **变化吸收漏斗（问题四分类路由）**：
   - **Class A（单实例/单样本特异）** ➔ 停在 `L1` 外部配置/夹具（核心源码零改动）；
   - **Class B（规则/映射/阈值可变）** ➔ 停在 `L1` 可插拔策略 + `L3` 策略插件；
   - **Class C（外部异构/脏格式兼容）** ➔ 停在 `L3` 边界防腐层（ACL）归一化，严禁穿透至 `L2`；
   - **Class D（通用原语缺失/核心状态机缺陷）** ➔ 方可演进 `L2` 通用核心（必须参数化且保持跨场景零方差）。
4. **显式状态与 Fail-Closed**：缺失状态显式建模（`UNKNOWN` / `UNSET`），严禁静默 `catch {}` 或兜底假数据掩盖非法输入。

---

## 三、 阶段 3：结构化需求文档构建 (Requirement Specification & Contracts)

在进入任务拆解前，必须输出完整的全栈需求规格文档，包含以下 5 个固定板块：
1. **1:1 需求追溯矩阵（RTM）**：`REQ-01..N` 逐条对应业务场景、功能断言与可量化验收指标。
2. **系统分层架构与目录拓扑**：按 `L0–L4` 映射前端、后端、数据库与桌面端目录结构，标明模块边界与依赖方向。
3. **数据模型与 Schema 设计**：核心实体关系（ER）、数据库表结构/索引、以及 `L1` 可插拔配置 Schema。
4. **接口与通信契约**：REST/GraphQL API（请求/响应/错误码）或桌面端安全 IPC 命令签名（`invoke` / `emit`）。
5. **非功能与安全边界**：鉴权与最小特权、输入校验（Boundary Parsing）、性能指标与异常降级策略。

---

## 四、 阶段 4：全栈任务拆解规划 (Granular Full-Stack Task Breakdown)

> 借鉴 `Writing-Plans` 颗粒度标准：每个任务必须聚焦单一可独立验证的切片，明确“改哪里、做什么、怎么验”。

按以下**垂直切片 × 分层依赖顺序**拆解实施计划：
1. **Phase 0 — 工程脚手架与 L0 门禁初始化**：目录分层、Lint/类型检查（零警告）、测试框架与环境配置。
2. **Phase 1 — L1 基础设施与数据层**：数据库 Migration、基础 I/O 驱动、可插拔 Schema 定义。
3. **Phase 2 — L2 通用核心层**：纯算法、状态机与核心领域原语（附单元测试与边界/负向用例 $\ge 30\%$）。
4. **Phase 3 — L3 业务编排与 ACL 防腐层**：业务用例服务、外部输入清洗适配与事务边界。
5. **Phase 4 — L4 接入与交互表现层**：后端 API 路由、前端页面/状态管理、以及桌面端外壳集成（若涉及 EXE）。
6. **Phase 5 — 端到端联调与打包验收**：全链路 E2E 校验、构建产物验证与文档归档。

**每个任务条目必须包含**：
- **目标文件路径**（新建/修改）
- **核心变更摘要与分层归属（L1/L2/L3/L4）**
- **独立验收命令与预期结果**

---

## 五、 阶段 5（按需启用）：桌面 EXE 程序开发与打包分发工程规范

> 当全栈需求包含 Windows 桌面客户端（`.exe` / 安装包）时，严格遵循以下标准化桌面开发与打包规范。

# 🖥️ 桌面 EXE 程序开发与打包分发工程规范 (Desktop Executable Development & Packaging Standard)

> **技术血统与前沿背书**：本规范深度集成 GitHub **85,000+ ⭐** 开源先锋框架 **Tauri v2** 官方生产架构与 Windows 平台原生构建最佳实践。为 AI 智能体在 Windows 环境下构建高性能、轻量级（体积仅约 10MB、极低内存占用）、原生外观的桌面客户端（`*.exe`）提供端到端工程标准。

---

## 🎯 一、 核心架构全景 (System Architecture)

Tauri v2 采用**双进程安全沙箱隔离模型**，彻底颠覆了传统 Electron 捆绑整个 Chromium/Node.js 导致的体积庞大（100MB+）与内存黑洞：

```text
┌────────────────────────────────────────────────────────┐
│             渲染前端 (Frontend / Webview2)             │
│      HTML5 + CSS3 + TypeScript / React / Vue / Vanilla │
└───────────────────────────┬────────────────────────────┘
                            │ 安全 IPC 管道 (invoke / emit)
┌───────────────────────────▼────────────────────────────┐
│              原生核心后端 (Core Host / Rust)             │
│   Windows API / 文件系统 / 多线程并发 / 硬件访问 / 安全隔离│
└───────────────────────────┬────────────────────────────┘
                            │ 静态链接与编译 (cargo / MSVC)
┌───────────────────────────▼────────────────────────────┐
│          单一 Windows 原生可执行文件 (.exe)             │
│        (Portable 单文件免安装 / NSIS 极速安装包)         │
└────────────────────────────────────────────────────────┘
```

---

## 🚀 二、 标准开发实战 SOP (Standard Operating Procedure)

### 步骤 1：工程脚手架与目录拓扑
标准的现代 Tauri v2 桌面项目拓扑规范如下：
```text
my-desktop-app/
├── src-tauri/                 # 原生桌面核心目录
│   ├── Cargo.toml             # Rust 依赖声明
│   ├── tauri.conf.json        # 桌面窗口、打包、权限与安全配置
│   ├── build.rs               # 构建时资源编译脚本
│   ├── icons/                 # Windows 专用图标 (.ico, 32x32, 128x128, 256x256)
│   └── src/
│       ├── main.rs            # 应用程序生命周期入口
│       └── lib.rs             # IPC 业务逻辑与系统命令
├── src/                       # 前端渲染层源码 (UI 界面)
├── package.json               # 前端依赖配置
└── vite.config.ts             # 本地开发服务器与热重载
```

### 步骤 2：核心配置文件 (`tauri.conf.json`) 关键规约
必须确保 `tauri.conf.json` 配置具备生产级健壮性：
```json
{
  "$schema": "https://schema.tauri.app/config/2",
  "productName": "DesktopStudio",
  "version": "1.0.0",
  "identifier": "com.desktop.studio",
  "build": {
    "frontendDist": "../dist",
    "devUrl": "http://localhost:5173",
    "beforeDevCommand": "npm run dev",
    "beforeBuildCommand": "npm run build"
  },
  "app": {
    "windows": [
      {
        "title": "Desktop Studio",
        "width": 1200,
        "height": 800,
        "minWidth": 800,
        "minHeight": 600,
        "resizable": true,
        "fullscreen": false,
        "decorations": true,
        "center": true
      }
    ],
    "security": {
      "csp": "default-src 'self'; img-src 'self' asset: https://asset.localhost"
    }
  },
  "bundle": {
    "active": true,
    "targets": ["nsis"],
    "icon": [
      "icons/32x32.png",
      "icons/128x128.png",
      "icons/128x128@2x.png",
      "icons/icon.ico"
    ],
    "windows": {
      "nsis": {
        "installMode": "currentUser",
        "oneClick": true
      }
    }
  }
}
```

### 步骤 3：前后端安全 IPC 通信范式
1. **Rust 原生后端命令定义 (`src-tauri/src/lib.rs`)**：
   ```rust
   #[tauri::command]
   fn greet(name: &str) -> Result<String, String> {
       if name.trim().is_empty() {
           return Err("Name cannot be empty".into());
       }
       Ok(format!("Hello, {}! Rendered natively on Windows.", name))
   }

   #[cfg_attr(mobile, tauri::mobile_entry_point)]
   pub fn run() {
       tauri::Builder::default()
           .invoke_handler(tauri::generate_handler![greet])
           .run(tauri::generate_context!())
           .expect("error while running tauri application");
   }
   ```

2. **前端渲染层调用 (`src/main.ts`)**：
   ```typescript
   import { invoke } from '@tauri-apps/api/core';

   async function handleGreet() {
     try {
       const response = await invoke<string>('greet', { name: 'Antigravity' });
       console.log('Rust Response:', response);
     } catch (err) {
       console.error('IPC Error:', err);
     }
   }
   ```

---

## 📦 三、 Windows `.exe` 编译与打包流水线 (Build & Packaging)

### 1. 本地快速调试
```bash
# 启动本地热重载调试环境
npm run tauri dev
```

### 2. 生产级 Release `.exe` 构建命令
```bash
# 1. 构建前端生产静态资源
npm run build

# 2. 调用 Tauri 编译器输出 Release 二进制与安装包
npm run tauri build
```
产出路径位于：
- **便携式独立可执行文件**：`src-tauri/target/release/DesktopStudio.exe`
- **一键极速安装包 (NSIS)**：`src-tauri/target/release/bundle/nsis/DesktopStudio_1.0.0_x64-setup.exe`

### 3. Python 技术栈补充：PyInstaller 独立 EXE 打包配方
若项目为 Python GUI（PyQt6 / Tkinter / Flet）：
```bash
# 单文件免安装 EXE 打包规范
pyinstaller --noconfirm --onedir --windowed --add-data "assets;assets" --icon="app.ico" --name="MyApp" main.py
```

---

## 🛠️ 四、 常见编译报错与自愈排错矩阵 (Diagnostic & Healing)

| 报错现象 (Failure Symptom) | 根本原因 (Root Cause) | 标准自愈配方 (Self-Healing Action) |
| :--- | :--- | :--- |
| `error: Microsoft Visual C++ 14.0 or greater is required` | 缺失 Windows C++ 编译工具链 | 安装 Visual Studio Build Tools，勾选 "Desktop development with C++" |
| `WebView2Loader.dll not found` | Windows 系统 WebView2 运行时缺失或链接损坏 | 在 `Cargo.toml` 中引入 `webview2-com`，或在打包中配置 Evergreen Bootstrapper |
| `Custom Protocol / Asset 404` | 前端资源路径引用了绝对文件系统路径 | 使用 `@tauri-apps/api/core` 提供的 `convertFileSrc` 协议转换本地安全 URL |
| `Permission denied on port` | 本地 Vite 开发端口被占用 | 在 `vite.config.ts` 中配置 `server.strictPort = false` 并同步更新 `tauri.conf.json` |

---

## 🛑 五、 核心反模式与工程不变量 (Anti-Patterns & Invariants)

1. **反无节制体积膨胀**：严禁在生产构建中捆绑未经过压缩的几百兆多媒体资源；必须通过打包配置执行资源压缩。
2. **反特权滥用**：严禁无故将应用默认配置为管理员权限（`requireAdministrator`）；默认遵循 `asInvoker` 最小特权准则。
3. **反阻塞主线程**：所有耗时的原生计算与文件 IO 必须在 Rust/原生后端的异步线程池（`tauri::async_runtime`）中执行，严禁阻塞 UI 事件循环导致界面假死。
