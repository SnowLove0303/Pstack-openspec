---
description: "Ps-openspec Step 3 单步施工：[-] 单焦点锁、VS Code Diff 检阅与零警告绿灯验证"
---

执行 `Ps-openspec` **Step 3【单步施工与 VS Code Diff】**：

1. **单焦点锁**：严格按 `tasks.md` 顺序一次仅推进一个 `[-]` 原子任务；禁止跨步抢跑或暗改未授权文件。
2. **程序与数据正交及通用性前置锁（Axiom 84–85）**：遵守 Class A–D 与源码修改红绿灯边界，严禁为满足具体情境任务强改源码（含隐式放宽校验或增设特定旁路）；任何源码及相关内容改动（含 Fast-Path）动笔前必须已完成四维通用性论证。
3. **触觉检阅与零警告门禁**：修改优先使用 `review_diff_in_vscode` / `code --diff`；运行对应测试与 `--max-warnings=0` 检查，真实退出码 0 方可标记 `[x]`。
4. **高频存档**：每个独立闭环节点跑通后及时 Commit。
