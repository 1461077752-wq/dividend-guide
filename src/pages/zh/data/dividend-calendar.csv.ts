import type { APIRoute } from 'astro';
import { buildCalendar, toCsv } from '../../../lib/dividend-calendar.mjs';
import schedule from '../../../data/etf-distribution-schedule.json';

export const GET: APIRoute = () =>
  new Response(toCsv(buildCalendar(schedule)), {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
      'Content-Disposition': 'inline; filename="dividend-calendar.csv"'
    }
  });
