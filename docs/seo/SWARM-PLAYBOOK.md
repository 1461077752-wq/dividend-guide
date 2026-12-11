# SEO 战队落地手册（dividend01.com）

来源思路：x.com/shadouyoua/status/2129455318744932846（契约 → 战队 → 核验员 → GSC 验收）。

## 已就位
- `AGENTS.md` 长期铁律
- `.agents/skills/seo-check/SKILL.md` 核验员流程
- `BUILD.md` 当前词群契约（草稿）

## 与原文的差异
- 原文用 ChatSEO MCP 提供真实数据；本站改用 **Search Console 导出 CSV**（放 `research/`）。没有数据不开工。
- 站点已有 `docs/keyword-map.md`，作为意图唯一性的权威来源。
- 原文的案例成绩是作者自述，不保证可复现；本站新域名信任周期同样存在。
- 原文模型名与套餐要求请以 Antigravity 当前文档/菜单为准。

## 周计划
1. Day 1：导出 GSC 90 天数据到 `research/gsc-90d.csv`；配置 Orchestrator（如可用）。
2. Day 2：新开对话，问“当前加载了哪些规则和 Skills”，确认出现 `seo-check`。
3. Day 3：让 Coordinator 填 `BUILD.md` 的 3 页表和文件归属，用户审批。
4. Day 4：`/swarm`，席位：Coordinator、Research worker、Page worker、Verifier（只 2 名工人）。
5. Day 5：用户终审、上线、写交接文档、设 28 天复盘提醒。

## /swarm 简报模板
```
读 AGENTS.md 与已批准的 BUILD.md。席位：Coordinator（我）、research（独占 research/）、
page（只改分配的 3 个文章）、verifier（按 seo-check 验收，不写页面）。工人用较低成本模型。
首轮只做 3 页。任何文件只能有一个负责人。Verifier 逐页出缺陷报告，未 PASS 不得交付。
```
