/**
 * Single source of truth for the ETF distribution calendar.
 *
 * The JSON file stores only figures published by the issuing fund. Everything
 * derived (annualized distribution per share, distribution rate) is computed
 * here, so the HTML table, the JSON download and the CSV download can never
 * drift apart. The build-time validator uses the same functions.
 */

const round = (value, digits) => {
  if (value == null || Number.isNaN(value)) return null;
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
};

const isPositiveNumber = value => typeof value === 'number' && Number.isFinite(value);

/**
 * @param {object} schedule - parsed contents of src/data/etf-distribution-schedule.json
 * @param {{ baseUrl?: string }} [options]
 */
export function buildCalendar(schedule, options = {}) {
  const baseUrl = options.baseUrl || 'https://www.dividend01.com';
  const rows = schedule.records.map(record => {
    const declared = record.distributionDeclared !== false;
    const amount = isPositiveNumber(record.lastDistributionAmount) ? record.lastDistributionAmount : 0;
    const paymentsPerYear = isPositiveNumber(record.paymentsPerYear) ? record.paymentsPerYear : null;
    const referenceNav = isPositiveNumber(record.referenceNavUsd) ? record.referenceNavUsd : null;

    // A period with no declared distribution is never annualized.
    const annualizedDistributionPerShare = declared && paymentsPerYear
      ? round(amount * paymentsPerYear, 4)
      : null;

    const distributionRatePct = declared && annualizedDistributionPerShare != null && referenceNav
      ? round((annualizedDistributionPerShare / referenceNav) * 100, 2)
      : null;

    const locale = options.locale === 'zh' ? '/zh' : '';
    const articleLinks = [
      record.articleSlug && { label: 'overview', href: `${locale}/articles/${record.articleSlug}/` },
      record.historySlug && { label: 'dividend history', href: `${locale}/articles/${record.historySlug}/` },
      record.dateSlug && { label: 'dividend dates', href: `${locale}/articles/${record.dateSlug}/` }
    ].filter(Boolean);

    return {
      ticker: record.ticker,
      name: record.name,
      issuer: record.issuer,
      frequency: record.frequency,
      paymentsPerYear,
      lastExDate: record.lastExDate ?? null,
      lastRecordDate: record.lastRecordDate ?? null,
      lastPayDate: record.lastPayDate ?? null,
      lastDistributionAmount: declared ? round(amount, 5) : 0,
      distributionDeclared: declared,
      nextExDate: record.nextExDate ?? null,
      nextPayDate: record.nextPayDate ?? null,
      nextAmountDeclared: Boolean(record.nextAmountDeclared),
      annualizedDistributionPerShare,
      distributionRatePct,
      distributionRateBasis: distributionRatePct == null
        ? 'Not annualized: ' + (declared ? 'no verified reference NAV recorded for this fund.' : 'no distribution was declared for the period.')
        : `$${round(amount, 5).toFixed(5)} x ${paymentsPerYear} / $${referenceNav.toFixed(2)} reference NAV`,
      trailing12MonthYieldPct: isPositiveNumber(record.trailing12MonthYieldPct) ? record.trailing12MonthYieldPct : null,
      secYield30DayPct: isPositiveNumber(record.secYield30DayPct) ? record.secYield30DayPct : null,
      expenseRatioPct: isPositiveNumber(record.expenseRatioPct) ? record.expenseRatioPct : null,
      rocPct: isPositiveNumber(record.rocPct) ? record.rocPct : null,
      rocBasis: record.rocBasis ?? null,
      referenceNavUsd: referenceNav,
      note: record.note,
      officialSourceUrl: record.officialSourceUrl,
      officialSourceName: record.officialSourceName,
      sourceAccessedAt: record.sourceAccessedAt ?? null,
      crossCheckUrl: record.crossCheckUrl ?? null,
      articleLinks
    };
  });

  return {
    name: schedule.title,
    description: schedule.description,
    currency: schedule.currency,
    dataAsOf: schedule.dataAsOf,
    verifiedOn: schedule.verifiedOn,
    nextVerificationDue: schedule.nextVerificationDue ?? null,
    methodology: schedule.methodology,
    fieldDefinitions: schedule.fieldDefinitions ?? {},
    license: 'Free to use with attribution to Dividend Guide and the dataAsOf date.',
    canonicalUrl: `${baseUrl}${options.locale === 'zh' ? '/zh' : ''}/data/dividend-calendar/`,
    downloadUrls: {
      json: `${baseUrl}/data/dividend-calendar.json`,
      csv: `${baseUrl}/data/dividend-calendar.csv`
    },
    recordCount: rows.length,
    records: rows
  };
}

const CSV_COLUMNS = [
  ['ticker', row => row.ticker],
  ['name', row => row.name],
  ['issuer', row => row.issuer],
  ['frequency', row => row.frequency],
  ['payments_per_year', row => row.paymentsPerYear],
  ['last_ex_date', row => row.lastExDate],
  ['last_record_date', row => row.lastRecordDate],
  ['last_pay_date', row => row.lastPayDate],
  ['last_distribution_amount_usd', row => row.lastDistributionAmount],
  ['distribution_declared', row => row.distributionDeclared],
  ['next_ex_date', row => row.nextExDate],
  ['next_pay_date', row => row.nextPayDate],
  ['annualized_distribution_per_share_usd', row => row.annualizedDistributionPerShare],
  ['distribution_rate_pct', row => row.distributionRatePct],
  ['trailing_12_month_yield_pct', row => row.trailing12MonthYieldPct],
  ['sec_30_day_yield_pct', row => row.secYield30DayPct],
  ['expense_ratio_pct', row => row.expenseRatioPct],
  ['estimated_roc_pct', row => row.rocPct],
  ['reference_nav_usd', row => row.referenceNavUsd],
  ['data_as_of', row => row.sourceAccessedAt],
  ['official_source_url', row => row.officialSourceUrl]
];

const csvCell = value => {
  if (value == null || value === '') return '';
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

export function toCsv(calendar) {
  const header = CSV_COLUMNS.map(([column]) => column).join(',');
  const lines = calendar.records.map(row => CSV_COLUMNS.map(([, read]) => csvCell(read(row))).join(','));
  return [header, ...lines].join('\n') + '\n';
}

/**
 * Structural checks that must hold before the calendar is published.
 * Returns an array of human readable problems; empty means the data is clean.
 */
export function validateSchedule(schedule) {
  const problems = [];
  const isoDate = /^\d{4}-\d{2}-\d{2}$/;
  const allowedFrequencies = new Set(['Weekly', 'Monthly', 'Monthly (variable)', 'Quarterly']);
  const expectedPayments = { Weekly: 52, Monthly: 12, 'Monthly (variable)': 12, Quarterly: 4 };

  if (!schedule.dataAsOf || !isoDate.test(schedule.dataAsOf)) {
    problems.push('dataAsOf must be an ISO date (YYYY-MM-DD).');
  }
  if (!Array.isArray(schedule.records) || schedule.records.length === 0) {
    problems.push('records must be a non-empty array.');
    return problems;
  }

  const seen = new Set();
  for (const record of schedule.records) {
    const at = record.ticker;
    if (seen.has(at)) problems.push(`${at}: duplicate ticker.`);
    seen.add(at);

    if (!allowedFrequencies.has(record.frequency)) {
      problems.push(`${at}: frequency "${record.frequency}" is not one of ${[...allowedFrequencies].join(', ')}.`);
    }
    if (expectedPayments[record.frequency] !== record.paymentsPerYear) {
      problems.push(`${at}: paymentsPerYear ${record.paymentsPerYear} does not match frequency "${record.frequency}".`);
    }

    for (const field of ['lastExDate', 'lastRecordDate', 'lastPayDate']) {
      if (record[field] != null && !isoDate.test(record[field])) {
        problems.push(`${at}: ${field} "${record[field]}" is not an ISO date.`);
      }
    }
    for (const field of ['nextExDate', 'nextPayDate']) {
      if (record[field] != null && !isoDate.test(record[field])) {
        problems.push(`${at}: ${field} "${record[field]}" is not an ISO date.`);
      }
    }

    if (record.lastPayDate && record.lastExDate && record.lastPayDate < record.lastExDate) {
      problems.push(`${at}: lastPayDate ${record.lastPayDate} is earlier than lastExDate ${record.lastExDate}.`);
    }
    if (record.lastRecordDate && record.lastExDate && record.lastRecordDate < record.lastExDate) {
      problems.push(`${at}: lastRecordDate ${record.lastRecordDate} is earlier than lastExDate ${record.lastExDate}.`);
    }
    if (record.nextPayDate && record.nextExDate && record.nextPayDate < record.nextExDate) {
      problems.push(`${at}: nextPayDate ${record.nextPayDate} is earlier than nextExDate ${record.nextExDate}.`);
    }

    if (schedule.dataAsOf) {
      if (record.lastExDate && record.lastExDate > schedule.dataAsOf) {
        problems.push(`${at}: lastExDate ${record.lastExDate} is later than dataAsOf ${schedule.dataAsOf}.`);
      }
      // A declared distribution can pay after the verification date. The ex-date is what must already have arrived.
      if (record.sourceAccessedAt && record.sourceAccessedAt > schedule.dataAsOf) {
        problems.push(`${at}: sourceAccessedAt ${record.sourceAccessedAt} is later than dataAsOf ${schedule.dataAsOf}.`);
      }
    }

    if (typeof record.lastDistributionAmount !== 'number' || record.lastDistributionAmount < 0) {
      problems.push(`${at}: lastDistributionAmount must be a number >= 0.`);
    }
    if (record.distributionDeclared === false && record.lastDistributionAmount !== 0) {
      problems.push(`${at}: distributionDeclared is false but lastDistributionAmount is ${record.lastDistributionAmount}.`);
    }

    if (!record.officialSourceUrl || !/^https:\/\//.test(record.officialSourceUrl)) {
      problems.push(`${at}: officialSourceUrl must be an https URL.`);
    }
    if (!record.sourceAccessedAt || !isoDate.test(record.sourceAccessedAt)) {
      problems.push(`${at}: sourceAccessedAt must be an ISO date.`);
    }
    if (record.referenceNavUsd != null && !(record.referenceNavUsd > 0)) {
      problems.push(`${at}: referenceNavUsd must be a positive number or null.`);
    }

    // The two failure modes that caused the previous data incident.
    if (record.distributionDeclared === false && record.trailing12MonthYieldPct != null && record.secYield30DayPct != null) {
      // Not an error on its own; the rule is only that no rate is annualized from a zero amount.
    }
    if (record.ticker === 'MSTY' && record.frequency !== 'Weekly') {
      problems.push('MSTY: frequency must be Weekly (YieldMax changed MSTY from monthly to weekly distributions).');
    }
  }

  const calendar = buildCalendar(schedule);
  for (const row of calendar.records) {
    if (!row.distributionDeclared && row.distributionRatePct != null) {
      problems.push(`${row.ticker}: a distribution rate was annualized from a period with no declared distribution.`);
    }
    if (!row.distributionDeclared && row.annualizedDistributionPerShare != null) {
      problems.push(`${row.ticker}: an annualized amount was computed from a period with no declared distribution.`);
    }
    if (row.lastPayDate && row.lastExDate && row.lastPayDate < row.lastExDate) {
      problems.push(`${row.ticker}: pay date precedes ex-date in the rendered row.`);
    }
  }

  return problems;
}
