import type { APIRoute } from 'astro';
import { buildCalendar } from '../../../lib/dividend-calendar.mjs';
import schedule from '../../../data/etf-distribution-schedule.json';

export const GET: APIRoute = () =>
  new Response(JSON.stringify(buildCalendar(schedule), null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600'
    }
  });
