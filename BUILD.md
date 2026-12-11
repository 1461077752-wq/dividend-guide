# BUILD.md — 当前词群施工契约（每轮重写）

状态：**已按 GSC 90 天数据定案（2026-12-07）**

## 词群

**ETF 派息历史高展示低点击率词群（3 页）** — 依据 `research/gsc-2026-12-07/pages.csv` 与 `queries.csv`：
- `jepq-dividend-history`：4,415 展示、2 点击（CTR 0.05%）、平均排名 17.93；主查询 `jepq dividend history` 2,140 展示（排名 11.68），另含 `what monthly distributions per share has the jpmorgan nasdaq equity premium income etf paid over the past six months?`（35 展示，排名 9）。
- `schd-dividend-history`：1,831 展示、5 点击（CTR 0.27%）、平均排名 15.13；停留在 2026-08-04，缺 Q3 2026 实际派息与 2025 Q3/Q4 精确值。
- `cony-dividend-history`：1,056 展示、4 点击（CTR 0.38%）、平均排名 16.79；停留在 2026-08-19，缺 9–12 月周度派息与最新净值/ROC/SEC yield，且含疑似第一人称引语。

## 完工标准

1. 词群内每个搜索意图只对应一页，`primaryKeyword` 不重复（与 `docs/keyword-map.md` 一致）。
2. 每页前两句直接回答搜索问题。
3. 每页含最新一手数据（`dataAsOf: "2026-12-07"` + `sources`）及自有计算表。
4. Hub（`/topics/dividend-etf-history/`）已链接至 3 页，各页回链 Hub 并有一个明确下一步。
5. GSC 基线与核心问题基线存档至 `research/etf-history-cluster-2026-12-07.md`，28 天后（2027-01-04）对照。

## 首轮范围：3 页

| 页面 | 主关键词 | 意图 | 动作 | 负责人 |
|---|---|---|---|---|
| `src/content/articles/jepq-dividend-history.md` | `JEPQ dividend history` | informational | 补齐近6个月摘要表、更新2026-12价格/收益率与CTR优化描述 | Page worker |
| `src/content/articles/schd-dividend-history.md` | `SCHD dividend history` | informational | 更新至2026-12-07，补齐2025 Q3/Q4精确值与2026 Q3实际派息、Q4除息日 | Page worker |
| `src/content/articles/cony-dividend-history.md` | `CONY dividend history` | informational | 更新至2026-12-07（9–12月周度派息、65.43%分配率、4.74% SEC yield、50.31% ROC、$9.50收盘价）并移除第一人称引语 | Page worker |

## 文件归属（一个文件只能有一个负责人）

| 路径 | 唯一负责人 |
|---|---|
| `research/**` | Research worker |
| `src/content/articles/jepq-dividend-history.md`、`schd-dividend-history.md`、`cony-dividend-history.md` | Page worker |
| `docs/keyword-map.md`、内链、`BUILD.md`、`docs/handoff/**` | Coordinator |
| 其他一切（组件、布局、scripts、dist） | 禁止改动 |
| 缺陷报告 `docs/verify/**` | Verifier |

## 流程

Research → Coordinator 定案 → Page worker 写 → Verifier 按 `seo-check` 验收 → `npm run build` + `audit-jsonld` + `preview` 实机检查 → 落盘 `docs/handoff/2026-12-07.md` → 28 天后复盘。
