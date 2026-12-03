# Ps-openspec 3.0 维护管理无损交接文档（2026-12-03）

> **交接来源线程**：`40fda7f7-a4ec-4d3a-bec5-37d96944ac3b`  
> **交接目标线程**：`0a5cb74d-e173-489c-8fc4-3e0f8af94503`

---

## 1. 仓库与全局同步基线
* **远程仓库**：`https://github.com/SnowLove0303/Pstack-openspec.git`
* **主维护分支**：`release/ps-openspec-v3.00`
* **当前本地克隆路径**（注：此前建在旧线程临时目录下，**建议新维护线程在合适的项目工作区目录重新 `git clone` 一份以严格遵守 Axiom 94**）：
  `C:\Users\Administrator\.gemini\antigravity\brain\40fda7f7-a4ec-4d3a-bec5-37d96944ac3b\scratch\ps-v3`
* **Windows Git 权限环境变量**（PowerShell 中执行 git 需携带）：
  `$env:GIT_CONFIG_COUNT=1; $env:GIT_CONFIG_KEY_0="safe.directory"; $env:GIT_CONFIG_VALUE_0="*"`
* **全局同步脚本**：`powershell -ExecutionPolicy Bypass -File scripts/sync-to-global.ps1`
  * 同步目标：`C:\Users\Administrator\.gemini\config\GEMINI.md`、`worker.md`、`ps-hub\`、`pstack-openspec-route-map.json`、`config\plugins\ps-openspec\skills\`。
* **最新 CI 状态**：Run `47012225625`（提交 `70e75fb`）在 `ubuntu-latest` 与 `windows-latest` **全绿通过**。

---

## 2. 本阶段已落地的核心公理与守卫清单（Axiom 84–97）
1. **Axiom 84–85**：L0–L4 分层与 Class A–D 红绿灯边界；任何源码改动前必须通过四维通用性论证（含 Fast-Path）。
2. **Axiom 86–90**：Agent 认知阶段防机械绕过 + 真物对齐；新旧逻辑冲突业务确认；用户质疑/愤怒系统性升级与项目记忆沉淀；人机交互与 Agent 代理等价；工作流遇错强停源码只读锁。
3. **Axiom 91–92**：零门禁绕过（方案构建亦必走 Gate 1/Gate 2）；方案必须附三类具象示例（典型正例、跨场景异构例、边界/反例）。
4. **Axiom 93**：`Ps-openspec` 维护改动前必判 Antigravity / 任意 Harness 有效约束力四问（`reachabilityPath` / `antiBypassLayer` / `crossHarnessMapping` / `falsifiableTest`），由 `scripts/check-maintenance-enforcement.mjs`（`npm run guard:maintenance`）守卫。
5. **Axiom 94**：项目产出禁入线程/`brain/` 目录，必须收纳进项目合适目录，由 `scripts/check-universal-portability.mjs`（`--check-paths` 与 `walkAndScan`）守卫。
6. **Axiom 95**：进入项目前置检查并固化 `AGENTS.md`（写死 L0–L4 分层 + Class A–D + 防硬编码铁律），同时在 `GEMINI.md` 常驻入口写死防硬编码红线；由 `scripts/check-anti-hardcoding.mjs --check-project-agents` 守卫。
7. **Axiom 96**：`Work Efficiently` 批处理与零冗余铁律（同轮并发、一次读够不重读、Shell `&&`/`;` 合并、报错一次修全、不跳过门禁/校验）。
8. **Axiom 97**：基于通用性的高内聚低耦合开发公理，由 `scripts/check-anti-hardcoding.mjs --check-cohesion-coupling` 拦截 `IMPLICIT_INPUT_MUTATION_BLOCKED`、`SSOT_DUPLICATION_BLOCKED`、`DEPENDENCY_INVERSION_VIOLATION_BLOCKED`。
9. **OrthoAudit 升级**：`skills/ortho-audit/SKILL.md` 与 `scripts/check-blind-audit.mjs` 已补齐启发式政策替代拦截（`HEURISTIC_POLICY_SUBSTITUTION_BLOCKED`）、双模式全调用链定界、校验独立性防共谋、快照新鲜度锁、双向对抗反例探针（FP + FN）及逐文件逐段深审。
10. **PR #2 已合并**：`docs/pstack-openspec-route-map.json` 全量剧本路由已挂载 `generalityGate` 字段。

---

## 3. 未决/待用户确认事项（延续上下文）
* **机械审计结果排查准则**：用户曾提出“机械审计结果不一定正确，可能是机械审计版本落后导致有误，任何机械审计结果都必须基于通用性与实际代码逻辑进行问题排查”——本线程已呈报 **Step 0 门禁 1**，尚未收到用户确认进入 Step 2 立法；新维护线程若用户继续推进该项，直接从 Gate 1 确认后衔接 Step 1/Step 2。
* **OpenSpec 变更目录**：`openspec/changes/` 下存在尚未归档的已完工变更（如 `ortho-audit-chain-freshness-and-heuristic-gate`、`ps-openspec-harness-enforcement-judgment`、`project-artifact-file-governance`、`ps-openspec-mandatory-enforcement-cli-gate`、`align-gemini-adapter-speckit-assertion`、`project-agents-md-and-root-anti-hardcoding`、`work-efficiently-global-rule`、`axiom97-l2-cohesion-coupling-guard`），后续可按需统一 `openspec archive`。

---

## 4. 关键体积与 CI 约束提醒
* `GEMINI.md` 硬上限 **8192 字节**（当前 `8044 / 8192 bytes`，余量 `148 bytes`），由 `npm run guard:single-entry-hub` 强校验。
* 任何对 `Ps-openspec` 的后续修改，务必在 `ps-verify` 时主动运行本地全量守卫与单测、`sync-to-global.ps1` 同步，并输出 Axiom 93 约束性校验结果。
