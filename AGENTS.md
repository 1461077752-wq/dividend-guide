# dividend01.com — Agent 铁律（长期有效，保持简短）

站点：Astro 静态站，英文主站 + `/zh/` 中文站。文章在 `src/content/articles/*.md`，schema 见 `src/content.config.ts`。

1. **一页一意图。** 新页面或改页面前必须先查 `docs/keyword-map.md`；主关键词冲突就合并或换角度，不得新增争抢页。
2. **数据不靠记忆。** 股息、收益率、日期、历史派息必须来自一手来源（发行方/公司 IR/SEC），并写入 frontmatter 的 `sources`、`dataAsOf`。拿不到就写“未核实”，不得编造。
3. **首两句直接回答搜索问题**，再展开。禁止空泛铺垫。
4. **没有真实经验就不写经验。** `experienceType` 只能如实填写；不得编造“我实测/我持有”。原创要素用自有计算、表格、日历、方法论，而不是虚构故事。
5. **非投资建议。** 保留风险提示与 editorial-standards 链接，不做收益承诺。
6. **文件归属：** 调研写 `research/`；文章只改被分配的 `src/content/articles/` 文件；`docs/keyword-map.md`、内链、sitemap 只有 Coordinator 能改。禁止顺手改布局、组件、脚本。
7. **完成定义：** `npm run build` 通过（含 `validate-seo-build`），并由 Verifier 按 `.agents/skills/seo-check/SKILL.md` 出具报告。
8. 中文站由 `translate:articles` / `build-zh-site` 流程生成，不手改 `dist/`。
9. 文章写作细则见 `.agents/dividend-article-writer/SKILL.md`。
