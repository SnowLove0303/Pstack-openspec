---
name: ortho-audit
description: "OrthoAudit（纯 Agent 认知介入正交与架构缺陷审计 Skill）：不依赖静态扫描脚本，由 Agent 直接读取变动文件与 git diff，围绕七类通用性/架构缺陷靶标、六元资产分层、Class A–D 边界、Axiom 85 四维通用性论证、if 非通用性判断专项审计、Axiom 86 防机械绕过与真物对齐、SSOT 与 Fail-Closed 守则，输出逐文件与逐条 if 裁决表。"
---

# OrthoAudit · 纯 Agent 认知介入正交与架构缺陷审计体系 (Pure Agent Audit Skill)

> **模式定位**：**纯 Agent 介入语义审计（不依赖静态扫描脚本）**。如需 0-Token 机械脚本扫描，请先跑 `/mech-audit`；但机械绿灯**绝不可替代**本 Skill 的人工/Agent 语义深审。

---

## 一、审计前置标尺：七类靶标 × 六元分层 × Class A–D

### 1. 七类硬编码与架构腐化猎杀靶标（含合法白名单边界）
1. **数据内嵌硬编码（Data-in-Engine）**：将业务实体名、模板字段清单、标签别名映射表、同义词替换词典、预设阈值等随场景变化的数据直接写死在通用源码中，未外置到数据库、可插拔 Schema 或配置层（Axiom 84）。
2. **隐式情境凑过改码（Context-Fitting Hack）**：表面无业务字面量，但为了强行通过当前任务/样本而放宽通用校验、修改共享函数默认分支、增设服务单一场景的旁路开关/参数，或未通过 Axiom 85 四维通用性论证（`CONTEXT_FITTING_HACK_BLOCKED`）。
3. **`if` 非通用性条件分支（Non-Universal `if` Branch）**：在 `if / else if / switch / ? :` 中写死特定样本字面量、固定编号/索引锚定、伪能力兜底、魔数阈值/特征凑过、穷举分支链或屏蔽不变量的兜底开关（`NON_UNIVERSAL_IF_BRANCH_BLOCKED`）。
4. **机械替代认知与借封印漂白（Cognitive-Bypass & Lock-Laundering）**：用机械脚本默认分支绕过工作流中声明由 Agent 认知处理的阶段、代签完成凭证（Axiom 86），或在 `@ANTIGRAVITY_INVARIANT_LOCK` / `@FIX_TAG` / “零硬编码”自证注释掩护下夹带特判（`LOCK_LAUNDERING_HARDCODING_BLOCKED`）。
5. **SSOT 分裂与跨模块函数克隆（SSOT Duplication & Cloning）**：未通过统一函数/API 从权威模块取数，而在另一模块复制粘贴同名/同义函数（如两处各自维护一份归一化/识别/渲染逻辑）或重写映射表（`SSOT_DUPLICATION_BLOCKED`）。
6. **依赖倒置违例、DB 直连穿透与隐式入参污染（IoC Violation & Implicit Mutation）**：`L2` 通用核心或 `L4` UI 层直接 `import` 业务 DB/上层模块（`DEPENDENCY_INVERSION_VIOLATION_BLOCKED`），或通过 `item._tempFlag = true` 篡改入参传递隐式状态（`IMPLICIT_INPUT_MUTATION_BLOCKED`），以及在巨石文件（> 50 KB）中继续混杂多层职责。
7. **静默吞错黑洞与宿主路径耦合（Silent Catch & Host Coupling）**：使用空 `catch {}` 或静默 `catch { return null/[]/'' }` 掩盖异常导致非法状态流转（`SILENT_CATCH_SWALLOW_BLOCKED`），或在源码中写死单机绝对路径/固定端口（Axiom 67）。
8. **合法常量白名单（防过度抽象）**：命中 **Category ④ 协议与标准不变量**（标准协议状态码、文件头魔数、数学/物理常数、CLI 自身标志、纯结构拓扑角色枚举）允许源码枚举，标注 `Whitelisted (Category 4)` 豁免，严禁矫枉过正。

### 2. 系统代码与内容六元分类
1. **`[Engine Core]` 通用引擎原语层（L2）**：纯算法、状态机、元模型、拓扑原语（**0 业务词、0 实例数据、0 外部格式假设、0 DB 直连、0 静默吞错**）。
2. **`[ACL]` 边界防腐层（L3 边界）**：输入清洗、脏格式兼容、异构字段归一化适配器。
3. **`[Pluggable Schema]` 可插拔 Schema 与策略层（L1 资产）**：随模板/场景变化的字段映射、校验规则、阈值权重配置。
4. **`[Protocol Invariant]` 协议与标准不变量（合法常量白名单）**：协议状态码、文件魔数、数学常数、CLI 自身参数。
5. **`[Fixture/Test]` 测试与样本夹具**：参考模板与测试用例（与源码物理隔离）。
6. **`[User Data]` 运行时用户/业务实例数据**：生产输入、企业预设与私有资产。

### 3. 问题四分类（Class A–D）与源码修改红绿灯

| 问题分类 | 典型特征 | 唯一合法求解平面 | 通用引擎源码修改裁决 |
| :--- | :--- | :--- | :--- |
| **Class A（实例/样本特异型）** | 单一模板字段、特定实体名、单条样本异常 | `[Pluggable Schema]` / `[Fixture/Test]` | 🔴 **红灯禁止** |
| **Class B（策略/规则可变型）** | 映射字典、校验清单、阈值权重、业务开关 | `[Pluggable Schema]` / 策略插件 | 🔴 **红灯禁止** |
| **Class C（边界异构清洗型）** | 非标格式兼容、历史错位结构、脏噪过滤 | `[ACL]` 边界防腐层 | 🔴 **禁改 Core** / 🟡 仅允许改 ACL |
| **Class D（通用机制缺失型）** | 现有原语无法表达同类新拓扑，或核心状态机/算法缺陷 | `[Engine Core]` | 🟢 **绿灯允许**（零业务词+参数化+四维论证+跨场景零方差） |

---

## 二、五步纯 Agent 深度审计执行流

### Step 0：交接、裁执物理隔离与新鲜度基准锁
- 审计 Agent 禁止由施工 Agent 兼任。
- 仅接收 **① 原始需求/Specs 契约与参考标准物**、**② 变动文件与 `git diff`**、**③ 仓库读取权限**；屏蔽施工者的自我总结，防止确认偏差。
- **审计新鲜度锁（Audit Freshness Lock）**：审计开始时记录当前 `git HEAD` 与工作区状态作为基准快照；若 `APPROVED` 后又发生任何源码编辑（除纯文档/测试输入数据外），原裁决自动失效（**`AUDIT_STALE_AFTER_EDIT_BLOCKED`**），交付前必须对新增 `diff` 重新审计。

### Step 1：双模式全调用链盘点、逐文件定界与风险分层
1. **显式定界与逐文件全量盘点（禁自选缩水、禁合并概括）**：
   - **增量模式**：读取 `git status --porcelain` 与 `git diff --name-only`，除变动文件外，还必须拉取其**直接上游 Producer（入参构造/适配层）与直接下游 Consumer（校验/输出层）**。
   - **全量/强效模式**：从生产运行入口沿真实调用链（`import`/动态路由）全量展开，**严禁审计 Agent 擅自“剔除遗留/兼容/适配模块”**；任何未被零引用证明（dead-code proof）证实不可达的在役文件均须纳入，无证明剔除或遗漏调用链直接判定 **`CALL_CHAIN_SCOPE_OMISSION_BLOCKED`（Critical）**。
   - **逐个文件独立审计铁律（`[ISSUE-01]`）**：作用域内的**每一个文件**必须作为独立审计单元逐一完整读取（大文件按连续区间分段读完，严禁仅扫视 `git diff` 局部片段或将多个文件打包成一句概括）；凡存在作用域内文件未独立审计或遗漏，直接判定 **`FILE_GRANULARITY_OMISSION_BLOCKED`（Critical）**。
2. 贴标分层与巨石文件预警：
   - **P0 高危靶区**：`[Engine Core]`（逐行深审，含全部条件分支与异常处理）；
   - **P1 边界靶区**：`[ACL]`、`[Interface]`（检查是否越权写核心逻辑、直连 DB、漏校验或缺少 Axiom 89 的 Agent 代理等价通道）；
   - **P2 隔离区**：`[Pluggable Schema]`、`[Fixture/Test]`（确认未被引擎反向引用，且测试未用弱断言或特判迎合实现）；
   - **巨石文件告警**：若变动文件体量过大（如 > 50 KB）且混杂多层职责，标注 `Important` 拆分建议，防止继续堆叠补丁。

### Step 2：逐文件逐段代码深度剖析与五维语义穿透精审（Q1–Q5）
> **铁律 · 封印与注释免疫失效检查（Lock & Comment Laundering Audit）**：审计 Agent **严禁轻信 `@ANTIGRAVITY_INVARIANT_LOCK`、`@FIX_TAG` 或代码注释自称的“零硬编码/纯结构”**；必须穿透所有封印块与补丁标签逐行读取真实代码，若发现内部夹带业务特判、同义词替换或编号分支，直接判定 **`LOCK_LAUNDERING_HARDCODING_BLOCKED`（Critical）**。

> **铁律 · 逐段代码连续切分与零盲区剖析（`[ISSUE-02]`）**：对作用域内**每个文件**，Agent 必须先获取其总行数 `totalLines`，并将 `1..totalLines` 切分为**连续、无重叠、零跳段**的逻辑代码段（如：`导入与常量段`、`Schema/状态定义段`、`各独立函数/方法段`、`核心状态机/分支段`、`异常捕获与 I/O 边界段`）。**逐段**执行以下四维深审，禁止跳过任何段落或以“其余代码无问题”带过（存在未覆盖行区间直接判定 **`CODE_SEGMENT_GAP_BLOCKED`（Critical）**）：
> 1. **段落职责与六元归属**：核查该段是否越权混入异层逻辑（如引擎段内嵌业务字典、ACL 段越权写核心状态机）；
> 2. **Q1–Q5 靶标逐段猎杀**：在该段行区间内逐行排查七类硬编码靶标与非通用 `if` 分支；
> 3. **跨段数据流、状态突变与错误传播穿透**：追踪入参在该段是否被隐式挂载私有属性（`item._flag`）、共享状态是否被跨段污染、异常是否在段边界被静默吞错或破坏上游前置不变量；
> 4. **段级独立裁决与行号锚点**：每段输出精确 `file:Lstart-Lend` 锚点与 `PASS` / `BLOCK` 裁决。

Agent 必须亲自读取每个变动文件的完整源码与 `diff`，在逐段剖析基础上依次完成**通用性五问**：

1. **Q1 剥离测试（De-Fixture Test）**：
   - 把本次参考的样本/标准文件/具体任务从世界上删掉，这段代码里的字段名、实体词、同义词替换正则、固定保护清单或格式假设还成立吗？不成立 ➔ **Critical 阻断**。
2. **Q2 Class A–D 归类与 Axiom 85 四维通用性论证复核**：
   - 属于 Class A/B 却写进 `[Engine Core]` ➔ **Critical 阻断**；
   - 核查施工方是否提供了完整的四维通用性论证（情境剥离成立性、不可外部化理由、通用不变量、$\ge 2$ 正交场景）；缺失论证或存在放宽通用校验/隐蔽旁路等凑过行为 ➔ **`UNIVERSALITY_JUSTIFICATION_MISSING_BLOCKED` / `CONTEXT_FITTING_HACK_BLOCKED`（Critical）**。
3. **Q3 `if` 非通用性判断专项审计（逐条审讯所有新增/修改条件分支）**：
   - 提取 `git diff` 中每一处新增或修改的 `if`、`else if`、`switch` 与三元表达式 `? :`，逐条检查是否命中以下 **6 类非通用分支**：
     1. **显式特判字面量**：`if (name === '...')`、`if (text.includes('特定词'))`、`if (rowIdx === 3)`；
     2. **编号/位置锚定分支（Index/Section-ID Hardcoding）**：`if (section === N)`、`if (stepIndex === K)`、`if (lang === 'xx' && id === N)` 等依赖固定编号的特殊分支，未改由外部 Schema 的 `capabilities` / `layoutType` / `strategy` 驱动；
     3. **伪能力驱动 + 静默后门兜底（Fake Capability Fallback）**：`hasCapability || hardcodedFallback` 形态的混合条件表达式（前半句看似通用能力驱动，后半句暗藏具体编号或正则兜底）；缺失 Schema 能力必须显式报错，禁止在引擎层静默兜底；
     4. **隐式情境特征/魔数凑过与启发式政策替代（Heuristic Policy Substitution）**：表面无业务词但绑定特定样本特征或用标点/长度/行数等表面启发式替代词表在通用层替用户做角色/策略裁决（如 `endsWith(':') && len <= 45`、`lines.length > 5 && hasColon`、`indent === 480 && !hasPrefix`），未由 L1 策略表或权威物理锚点承担；命中即判定 **`HEURISTIC_POLICY_SUBSTITUTION_BLOCKED`（Critical）**；
     5. **穷举式分支链**：$\ge 2$ 个 `else if` 或多分支枚举未收口为表驱动（`Map`/注册表）、拓扑推导或外部可插拔 Schema；
     6. **旁路绕过与兜底屏蔽**：`if (!strict) return fallback`、`if (skipValidation)`、`if (err) return defaultVal` 等放宽通用不变量或绕过前置校验的开关。
   - **每条 `if` 必答三问**：
     - ① 该条件判断的是**通用结构/数学/协议不变量**（如空值检查、类型守卫、标准状态码），还是绑定了具体场景特征或固定编号？
     - ② 删掉当前触发任务/样本后，该 `if` 分支是否仍有通用存在的必要性？
     - ③ 能否通过**外部 Schema 能力声明、表驱动映射或通用拓扑关系**消除该条件分支？
   - **裁决**：凡无法通过三问者，直接判定 **`NON_UNIVERSAL_IF_BRANCH_BLOCKED`（Critical）**，并在报告中强制给出替代方案（迁往 Schema / 表驱动 / 拓扑算法）。
4. **Q4 机械替代 Agent 认知 & 静默吞错黑洞审计（Axiom 86 & Fail-Closed）**：
   - **防机械绕过认知**：核查多阶段工作流中声明由 `Agent` 认知处理的节点，是否存在机械脚本默认分支静默回退、绕过策略库查询、或脚本自动代签 `reviewedByAgent: true` / `confirmedByAgent: true` 等伪造凭证行为；存在即判定 **`COGNITIVE_STAGE_BYPASSED_BLOCKED`** / **`COGNITIVE_DELEGATION_TO_SCRIPT_BLOCKED`（Critical）**；
   - **校验独立性与防启发式共谋（Verifier Independence）**：核查机械审计器/测试校验器是否复制了与实现层同源的表面启发式猜测（而非锚定独立的 L1 Schema、物理标准或参考真物）；存在循环共谋即判定 **`VERIFIER_HEURISTIC_ECHO_BLOCKED`（Critical）**；
   - **测试篡改与全改动 `Why` 对抗性审计（Anti-Test-Weakening & Why Adversarial Audit）**：对所有业务与测试 `git diff` 逐项追问 **Why 必须改动（绑定 `REQ/ISSUE`）** 与 **Why 不会造成跨批次静默回归**；严禁顺手改未授权旧逻辑（`CROSS_BATCH_SCOPE_DRIFT_BLOCKED`）或通过 `.skip`/删减/放宽断言换取假绿灯（`TEST_ASSERTION_WEAKENING_BLOCKED`、`WHY_ADVERSARIAL_AUDIT_MISSING_BLOCKED`）；
   - **静默 `catch` 吞错猎杀**：逐行核查 `try / catch` 块是否存在空 `catch {}` 或静默 `return null / [] / '' / false` 掩盖异常的行为；除明确可预期且显式标注 `unknown` 的边界探测外，一律判定 **`SILENT_CATCH_SWALLOW_BLOCKED`（Critical/Important）**。
5. **Q5 跨层依赖、SSOT 单一事实源、入参纯洁度、原语纯洁度与白名单复核（Axiom 67 / 84 / 89）**：
   - **单一事实源与防函数克隆（SSOT）**：检查新增函数、常量、枚举或映射表是否已在全仓权威模块定义；若本该通过函数/API 获取却复制粘贴同名函数或重写映射表，判定 **`SSOT_DUPLICATION_BLOCKED`（Critical/Important）**；
   - **控制反转与依赖方向（IoC）**：核查 `[Engine Core]`（`L2`）与表现层（`L4`）是否零直接 `import` 业务 DB/上层编排器（`DEPENDENCY_INVERSION_VIOLATION_BLOCKED`），是否零对 L1 具体规则名的条件硬指向（`L2_TO_L1_POLICY_POINTER_BLOCKED`），是否零拓扑/契约参数魔数静默兜底（`SILENT_FALLBACK_DEFAULT_BLOCKED`），同时排查入参隐式私有属性挂载（`IMPLICIT_INPUT_MUTATION_BLOCKED`）及单机绝对路径；
   - **前置校验全量聚合诊断**：核查校验与诊断接口是否采用 `AGGREGATED_ALL` 全量收集输出（`SINGLE_ERROR_FAIL_FAST_DIAGNOSTIC_BLOCKED`），禁止报一个停一个；
   - **人机双态 API 对等**：核查跨端/持久化交互接口是否同时提供人类入口与同契约的 Agent 代理调用入口（Axiom 89）；
   - **原语命名纯洁度与内容格式化隔离**：审计引擎函数/操作原语命名是否绑定具体业务编号（如 `formatSection3Grid` 应抽象为 `formatMultiColGrid`），并检查结构/拓扑编译层是否夹带按语言或编号改写标点、文案的内容格式化分支（应归属 `[ACL]` 或外部策略）；
   - 命中 **Category ④ 协议/标准不变量** 的常量与 `if` 判断，明确标注 `Whitelisted (Category 4)` 予以放行。

### Step 3：去先验样本异构证伪探针 & 真物参照对齐（Zero-Source-Diff & Parity）
1. **异构探针（Zero-Source-Diff Probe）**：针对解析、转换、拓扑构建等通用能力改动，构造或推演至少 **2 组结构异构的脱敏变体**（改字段名、换层级、增删列、变边界值），验证在 `[Engine Core]` 源码 `git diff == 0` 前提下仅替换外部 Schema 或输入即可跑通。
2. **双向对抗反例探针（Bidirectional Counter-Example Probes）**：对 Step 2 拟保留的每一条条件/规则分支，必须同时构造一组**“表面特征命中但语义非此（防误判 FP）”**与一组**“语义是此但表面特征缺失（防漏判 FN）”**的对抗反例；任一反例击穿即判定该条件不可作为通用规则。
3. **真物参照对齐（Axiom 86）**：若任务存在用户指定的参考标准物或目标产物，审计 Agent 必须**亲自直读最终真实产物**与参考标准逐项比对，禁止仅凭脚本退出码 0 放行。

### Step 4：结构化裁决与反盲从闭环
1. **严禁空洞放行**：禁止仅输出“LGTM / 无问题”，必须完整输出下方三张强制审计表，按 `Critical / Important / Minor` 分级并绑定精确 `file:line` 锚点与重构落点。
2. **反盲从复核（机械与认知双适用）**：机械审计结果不一定正确（可能因版本落后或规则过时产生误报/漏报），严禁盲从机械红灯去强改源码凑过，也严禁仅凭机械绿灯放行；任何机械或认知审计意见，均须基于**通用性与实际代码逻辑**逐条排查并裁定为 `TRUE_POSITIVE` 或 `FALSE_POSITIVE_STALE_MECHANICAL_RULE`（`validateMechanicalAuditDisposition`），禁止只道歉不重构或用新的特判 `if` 掩盖旧问题。

---

## 三、审计报告强制输出模板

```markdown
### 1. 变动文件逐项审计表（Q1–Q5 语义审阅）
| 变动文件 | 总行数 | 六元层级 | 问题分类 (A-D) | Q1 剥离测试 | Q2 通用性论证 | Why 对抗性归因 (`REQ/ISSUE` + 防静默回归反证) | Q4/Q5 认知防绕过、测试完整性与依赖边界 | 严重度 | 裁决 (`PASS`/`BLOCK`) & 迁移建议 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |

### 2. 逐文件逐段代码覆盖台账与深度剖析表（`1..totalLines` 零盲区凭证）
| 文件 (`file`) | 行区间 (`Lstart-Lend`) | 代码段职责 / 函数块 | 六元归属 | 跨段数据流、状态突变与错误传播穿透 | Q1–Q5 靶标命中与语义剖析 | 段级裁决 (`PASS`/`BLOCK`) & 重构锚点 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |

### 3. `if` 非通用性判断逐条审计表（Q3 专项）
| 位置 (`file:line`) | `if / switch / ? :` 条件表达式 | 触发动机 / 疑似绑定情境 | 通用性三问判定（不变量 / 去样本成立 / 可Schema或拓扑替代） | 裁决 (`PASS` / `NON_UNIVERSAL_IF_BRANCH_BLOCKED`) & 重构方案 |
| :--- | :--- | :--- | :--- | :--- |

### 4. 去先验样本异构探针、双向反例 & 真物对齐记录
- 审计定界模式（`incremental` / `full-chain`）及基准快照（`HEAD` + 工作区状态）：...
- 异构变体（≥2 组）验证过程：...
- 双向对抗反例探针（每条保留条件至少 1 组 FP + 1 组 FN）：...
- 核心引擎源码 `git diff` 是否为 0：`YES / NO`
- 参考标准物直读对齐结果（若适用）：...

### 5. 最终准出裁决：`APPROVED` / `REJECTED`
```
