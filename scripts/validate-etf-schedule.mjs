import fs from 'node:fs/promises';
import path from 'node:path';
import { buildCalendar, toCsv, validateSchedule } from '../src/lib/dividend-calendar.mjs';

const root = process.cwd();
const dataFile = path.join(root, 'src', 'data', 'etf-distribution-schedule.json');
const schedule = JSON.parse(await fs.readFile(dataFile, 'utf8'));
const problems = validateSchedule(schedule);

const calendar = buildCalendar(schedule);
const csv = toCsv(calendar);
const csvLines = csv.trim().split('\n');

if (csvLines.length !== calendar.records.length + 1) {
  problems.push(`CSV should have ${calendar.records.length + 1} lines (header + rows), found ${csvLines.length}.`);
}
for (const line of csvLines) {
  const columns = line.split(',').length;
  if (columns !== csvLines[0].split(',').length && !/"/.test(line)) {
    problems.push(`CSV column count mismatch: ${line}`);
  }
}
for (const row of calendar.records) {
  if (!row.officialSourceUrl) problems.push(`${row.ticker}: missing official source URL in the rendered row.`);
  if (row.distributionRatePct != null && (row.distributionRatePct < 0 || row.distributionRatePct > 500)) {
    problems.push(`${row.ticker}: distribution rate ${row.distributionRatePct}% is outside a plausible range.`);
  }
  if (row.trailing12MonthYieldPct != null && row.secYield30DayPct != null && row.distributionRatePct != null) {
    // All three may legitimately differ; no assertion here, the point is they are separate fields.
  }
}

if (problems.length) {
  console.error(`ETF schedule validation failed with ${problems.length} problem(s):`);
  for (const problem of problems) console.error(`- ${problem}`);
  process.exit(1);
}

const rates = calendar.records
  .filter(row => row.distributionRatePct != null)
  .map(row => `${row.ticker} ${row.distributionRatePct}%`)
  .join(', ');
const suppressed = calendar.records
  .filter(row => row.distributionRatePct == null)
  .map(row => `${row.ticker} (${row.distributionDeclared ? 'no verified NAV' : 'no distribution declared'})`)
  .join(', ');

console.log(`ETF schedule OK — ${calendar.records.length} funds, dataAsOf ${schedule.dataAsOf}.`);
console.log(`  distribution rates: ${rates || 'none'}`);
if (suppressed) console.log(`  rate intentionally withheld: ${suppressed}`);
console.log(`  CSV rows: ${csvLines.length - 1}`);
