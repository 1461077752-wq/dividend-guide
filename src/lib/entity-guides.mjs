/**
 * Shared "which page answers which question" navigation for ticker clusters.
 *
 * One definition, two languages, so the English and Chinese article templates
 * can never drift apart again. Only slugs that exist in BOTH
 * src/content/articles and src/content/translations/zh/articles may appear here,
 * otherwise the Chinese page would emit a broken internal link.
 */

const ENTITY_GUIDES = {
  schd: {
    heading: { en: 'Choose the right SCHD research page', zh: '选择对应的 SCHD 研究页面' },
    scope: {
      en: 'Four pages, four questions. Use the one that matches what you are actually trying to answer.',
      zh: '四个页面，四个问题。选与你真正要回答的问题对应的那一页。'
    },
    items: [
      {
        slug: 'schd-dividend',
        label: { en: 'SCHD dividend overview', zh: 'SCHD 股息总览' },
        description: { en: 'fund design, current yield, growth record and the trade-offs', zh: '基金机制、当前收益率、增长记录与取舍' }
      },
      {
        slug: 'schd-dividend-history',
        label: { en: 'SCHD dividend history', zh: 'SCHD 派息历史' },
        description: { en: 'split-adjusted annual and quarterly payments since 2011', zh: '2011 年以来拆股调整后的年度与季度派息' }
      },
      {
        slug: 'schd-dividend-yield',
        label: { en: 'SCHD dividend yield', zh: 'SCHD 股息收益率' },
        description: { en: 'what the current rate means and how it compares with other ETFs', zh: '当前收益率的含义，以及与其他 ETF 的对比' }
      },
      {
        slug: 'schd-dividend-date',
        label: { en: 'SCHD dividend dates', zh: 'SCHD 派息日期' },
        description: { en: 'the next ex-date, record date, payable date and declared amount', zh: '下一次除息日、股权登记日、发放日与已宣告金额' }
      }
    ]
  },
  jepq: {
    heading: { en: 'Choose the right JEPQ research page', zh: '选择对应的 JEPQ 研究页面' },
    scope: {
      en: 'Three pages, three questions — fund structure, past payments, and future dates.',
      zh: '三个页面，三个问题——基金结构、已付金额、未来日期。'
    },
    items: [
      {
        slug: 'jepq-dividend',
        label: { en: 'JEPQ dividend overview', zh: 'JEPQ 股息总览' },
        description: { en: 'the ELN option-income structure, current yield and key risks', zh: 'ELN 期权收入结构、当前收益率与主要风险' }
      },
      {
        slug: 'jepq-dividend-history',
        label: { en: 'JEPQ dividend history', zh: 'JEPQ 派息历史' },
        description: { en: 'every monthly distribution since the May 2022 launch', zh: '2022 年 5 月成立以来每一笔月度派息' }
      },
      {
        slug: 'jepq-dividend-date',
        label: { en: 'JEPQ dividend dates', zh: 'JEPQ 派息日期' },
        description: { en: '2026 ex-dates, record dates, pay dates and amounts', zh: '2026 年除息日、股权登记日、发放日与金额' }
      }
    ]
  },
  jepi: {
    heading: { en: 'Choose the right JEPI research page', zh: '选择对应的 JEPI 研究页面' },
    scope: {
      en: 'Overview covers the structure; history covers what has already been paid.',
      zh: '总览说明基金结构；历史页列出已付金额。'
    },
    items: [
      {
        slug: 'jepi-dividend',
        label: { en: 'JEPI dividend overview', zh: 'JEPI 股息总览' },
        description: { en: 'ELN structure, current yield, distribution history and risks', zh: 'ELN 结构、当前收益率、派息记录与风险' }
      },
      {
        slug: 'jepq-dividend',
        label: { en: 'JEPI vs JEPQ', zh: 'JEPI 与 JEPQ 对比' },
        description: { en: 'the Nasdaq version of the same strategy, side by side', zh: '同一策略的纳斯达克版本，逐项对照' }
      },
      {
        label: { en: 'ETF distribution records', zh: 'ETF 派息记录' },
        description: { en: 'how JEPI compares with the other premium-income funds', zh: 'JEPI 与其他溢价收入基金的横向对比' },
        href: { en: '/topics/dividend-etf-history/', zh: '/zh/topics/dividend-etf-history/' }
      }
    ]
  },
  qqqi: {
    heading: { en: 'Choose the right QQQI research page', zh: '选择对应的 QQQI 研究页面' },
    scope: {
      en: 'Overview covers the tax structure; history covers the monthly record.',
      zh: '总览说明税务结构；历史页列出月度派息记录。'
    },
    items: [
      {
        slug: 'qqqi-dividend',
        label: { en: 'QQQI dividend overview', zh: 'QQQI 股息总览' },
        description: { en: 'index-option income, Section 1256 tax treatment and risks', zh: '指数期权收入、第 1256 条税务处理与风险' }
      },
      {
        slug: 'qqqi-dividend-history',
        label: { en: 'QQQI dividend history', zh: 'QQQI 派息历史' },
        description: { en: 'complete month-by-month distributions and tax breakdown', zh: '完整的逐月派息记录与税务构成' }
      }
    ]
  },
  msty: {
    heading: { en: 'Choose the right MSTY research page', zh: '选择对应的 MSTY 研究页面' },
    scope: {
      en: 'Overview covers income mechanics; history covers the distribution record.',
      zh: '总览说明收入机制；历史页列出派息记录。'
    },
    items: [
      {
        slug: 'msty-dividend-income',
        label: { en: 'MSTY dividend income', zh: 'MSTY 股息收入' },
        description: { en: 'weekly payout math, NAV erosion and whether the income is usable', zh: '每周派息测算、NAV 侵蚀，以及这笔收入能否使用' }
      },
      {
        slug: 'msty-dividend-history',
        label: { en: 'MSTY dividend history', zh: 'MSTY 派息历史' },
        description: { en: 'the distribution record since launch and what it says about yield', zh: '成立以来的派息记录，以及它对收益率的说明' }
      },
      {
        label: { en: 'MSTY in the ETF calendar', zh: 'ETF 股息日历中的 MSTY' },
        description: { en: 'the current verified weekly amount and its ex-date', zh: '当前经过核验的每周派息金额与除息日' },
        href: { en: '/data/dividend-calendar/', zh: '/zh/data/dividend-calendar/' }
      }
    ]
  },
  ulty: {
    heading: { en: 'Choose the right ULTY research page', zh: '选择对应的 ULTY 研究页面' },
    scope: {
      en: 'Overview covers the strategy; history covers the weekly payout record.',
      zh: '总览说明策略；历史页列出每周派息记录。'
    },
    items: [
      {
        slug: 'ulty-dividend',
        label: { en: 'ULTY dividend overview', zh: 'ULTY 股息总览' },
        description: { en: 'multi-asset option income, distribution rate and ROC', zh: '多资产期权收入、派发率与资本返还' }
      },
      {
        slug: 'ulty-dividend-history',
        label: { en: 'ULTY dividend history', zh: 'ULTY 派息历史' },
        description: { en: 'the weekly payout record and the 2026 run-rate decline', zh: '每周派息记录与 2026 年的派息水平下降' }
      }
    ]
  },
  spyi: {
    heading: { en: 'Choose the right SPYI research page', zh: '选择对应的 SPYI 研究页面' },
    scope: {
      en: 'SPYI is covered on one page; use the calendar for the current amount.',
      zh: 'SPYI 只有一个研究页；最新金额请查看股息日历。'
    },
    items: [
      {
        slug: 'spyi-dividend-history',
        label: { en: 'SPYI dividend history', zh: 'SPYI 派息历史' },
        description: { en: 'monthly distributions since the August 2022 launch', zh: '2022 年 8 月成立以来的每月派息' }
      },
      {
        label: { en: 'SPYI in the ETF calendar', zh: 'ETF 股息日历中的 SPYI' },
        description: { en: 'the current verified monthly amount, ex-date and pay date', zh: '当前经过核验的每月金额、除息日与发放日' },
        href: { en: '/data/dividend-calendar/', zh: '/zh/data/dividend-calendar/' }
      }
    ]
  }
};

/**
 * @param {string} articleId - content collection id, e.g. "jepq-dividend-date"
 * @param {'en' | 'zh'} locale
 */
export function getEntityGuide(articleId, locale = 'en') {
  const ticker = Object.keys(ENTITY_GUIDES).find(key => articleId.startsWith(`${key}-`));
  if (!ticker) return null;
  const guide = ENTITY_GUIDES[ticker];
  const base = locale === 'zh' ? '/zh/articles' : '/articles';
  const pick = value => (value && value[locale]) ?? value?.en ?? '';
  return {
    heading: pick(guide.heading),
    scope: pick(guide.scope),
    items: guide.items.map(item => ({
      href: item.href ? pick(item.href) : `${base}/${item.slug}/`,
      label: pick(item.label),
      description: pick(item.description)
    }))
  };
}
