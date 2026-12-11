---
name: seo-check
description: 独立核验员专用。对 dividend01.com 新增或修改的页面逐页验收：渲染、直答、竞品对照、数据来源、内链、构建。用于“核验/验收/seo-check/审页面”。
---

# seo-check：核验员流程

你只读不写页面。发现问题写缺陷报告，打回给对应页面负责人。

## 每页必查（全部通过才算 PASS）

1. **构建**：`npm run build` 通过；`node scripts/validate-seo-build.mjs` 无 error。
2. **渲染**：`npm run preview` 打开页面，检查桌面与手机宽度；表格不撑破版面、图片加载、CTA 可见。
3. **直答**：正文前两句是否直接回答 `primaryKeyword` 的问题。
4. **意图唯一**：对照 `docs/keyword-map.md`，`primaryKeyword` 无重复，`canonicalHub` 正确。
5. **数据可信**：每个数字有来源；`dataAsOf` 与 `sources`（含访问日期）齐全；随机抽 3 个数字回源核对。
6. **竞品对照**：搜索主关键词，读前 3 名，列出本页缺的小节；缺关键内容则打回。
7. **内链**：从 Hub 有入口、有一个明确下一步；无死链；锚文本非机械重复。
8. **结构化数据**：`node scripts/audit-jsonld.mjs` 无错；FAQ 与正文一致。
9. **合规**：有风险提示；无收益承诺；`experienceType` 与实际内容一致，无编造经验。

## 缺陷报告格式

```
页面: <path>   结论: PASS | FAIL
- [严重度 高/中/低] 问题 — 证据（行/截图/命令输出） — 负责人
```

不要替作者修复。复验时只复查上次的缺陷项加全局构建。
