function unavailable(status) {
  return new Response('Analytics is temporarily unavailable.', {
    status,
    headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' },
  });
}

export async function onRequest({ request, env }) {
  if (env.UMAMI_BACKEND) {
    try {
      return await env.UMAMI_BACKEND.fetch(request);
    } catch {
      return unavailable(502);
    }
  }

  const incoming = new URL(request.url);
  const privateOrigin = env.UMAMI_VPC;
  const origin = privateOrigin ? new URL('http://127.0.0.1:13000') : URL.parse(env.UMAMI_ORIGIN ?? '');

  if (!origin || (!privateOrigin && origin.protocol !== 'https:') || origin.host === incoming.host ||
      origin.pathname !== '/' || origin.username || origin.password || origin.search || origin.hash) {
    return unavailable(503);
  }

  const upstream = new URL(origin);
  upstream.pathname = incoming.pathname;
  upstream.search = incoming.search;

  const headers = new Headers(request.headers);
  for (const name of ['host', 'cookie', 'forwarded', 'x-real-ip', 'x-forwarded-for',
    'x-forwarded-protocol', 'cf-access-jwt-assertion', 'cf-access-authenticated-user-email']) {
    headers.delete(name);
  }
  headers.set('x-forwarded-host', incoming.host);
  headers.set('x-forwarded-proto', incoming.protocol.slice(0, -1));
  const clientIp = request.headers.get('cf-connecting-ip');
  if (clientIp) headers.set('x-forwarded-for', clientIp);

  const tracker = incoming.pathname === '/analytics/script.js';
  const collector = incoming.pathname === '/analytics/api/send';
  const publicAsset = tracker || incoming.pathname.startsWith('/analytics/_next/static/');
  if (publicAsset || collector) headers.delete('authorization');

  try {
    const outgoing = new Request(new Request(upstream, request), {
      headers,
      redirect: 'manual',
      ...(publicAsset ? {} : { cache: 'no-store' }),
    });
    const response = privateOrigin ? await privateOrigin.fetch(outgoing) : await fetch(outgoing);
    const responseHeaders = new Headers(response.headers);
    responseHeaders.delete('set-cookie');
    responseHeaders.set('X-Robots-Tag', 'noindex');
    if (!publicAsset) responseHeaders.set('Cache-Control', 'no-store');

    const location = responseHeaders.get('location');
    const redirect = location && URL.parse(location, upstream);
    if (redirect?.origin === origin.origin) {
      responseHeaders.set('location', `${redirect.pathname}${redirect.search}${redirect.hash}`);
    }

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: responseHeaders,
    });
  } catch {
    return unavailable(502);
  }
}
