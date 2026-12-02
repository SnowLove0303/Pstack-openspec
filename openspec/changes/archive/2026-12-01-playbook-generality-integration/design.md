# Design: Playbook Generality Integration

## 1. Axiom 85 Four-Dimensional Universality Justification
1. **情境剥离成立性**：将通用性思想（机制与策略正交、Class A–D 分类、L0–L4 分层、Axiom 85 四维论证、Category 4 反过度抽象白名单）绑定到 23 个通用工程剧本与工作流路由中，不依赖任何具体业务项目或样本。
2. **不可外部化理由**：剧本路由与执行纪律本身属于 `Ps-openspec` 元编排层，必须内聚在路由注册表、剧本目录与工作流入口中，无法通过单个项目的业务 Schema 替代。
3. **通用不变量声明**：
   - `routes.length === 23`（上游 23 剧本路由数量不变量保持不变）
   - `∀ route ∈ routes: typeof route.generalityGate === 'string' && route.generalityGate.length > 0`
   - `bundle/pstack-upstream/` 保持只读零改动。
4. **≥ 2 正交场景验证**：
   - 场景 A：缺陷修复剧本（`bug-fix`）执行前先判定 Class A–D，防止在 L2 写 `if (id === '...')` 凑过；
   - 场景 B：新功能/迁移剧本（`feature` / `migration`）在设计期强制分离 L2 原语与 L1 Schema / L3 ACL。

## 2. Implementation Plan
1. **`docs/pstack-openspec-route-map.json`**：保留 23 条路由及全部现有字段，新增顶层 `"generalityPolicy"` 与每条路由的 `"generalityGate"`。
2. **`skills/pstack-openspec/references/playbooks-catalog.md`**：新增《Playbook × 通用性思想绑定矩阵》与 `/poteto-mode` 通用性路由校验步骤。
3. **`workflows/ps-explore.md` & `workflows/ps-apply.md`**：在 Step 1 锚定剧本时同步读取 `generalityGate` 并预判 Class A–D / L0–L4 落点；在 Step 3 施工时强制执行剧本对应的通用性约束。
4. **测试与同步**：运行既有路由/适配器回归测试（`gemini-adapter.test.mjs`、`sync-to-global.test.mjs`、`pstack-reframe-fusion.test.mjs`）与 L2 守卫，并执行 `sync-to-global.ps1` 全局生效。
