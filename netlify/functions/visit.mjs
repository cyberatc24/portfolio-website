// Visitor log for AMIT.OS (Netlify only).
// GET /api/visit returns the visitor's IP and approximate location (from Netlify's own edge data, no third-party lookup)
// and emails the site owner at most once per IP per day.
//
// Environment variables (Netlify > Site configuration > Environment variables). Never put these in the repo.
//   RESEND_API_KEY    your Resend API key (re_...). Without it, no email is sent; the page still shows the IP.
//   VISIT_EMAIL_TO    where the alerts go, e.g. you@example.com
//   VISIT_EMAIL_FROM  optional sender. Default "AMIT.OS <onboarding@resend.dev>", which Resend only delivers
//                     to the address you signed up to Resend with. Verify a domain in Resend to use your own.

const clean = (v, max = 120) => String(v ?? '').replace(/[\u0000-\u001f\u007f<>]/g, '').slice(0, max).trim();

async function notify(info, req) {
  const key = process.env.RESEND_API_KEY, to = process.env.VISIT_EMAIL_TO;
  if (!key || !to || !info.ip) return;
  const day = new Date().toISOString().slice(0, 10);
  const where = [info.city, info.region, info.country].filter(Boolean).join(', ') || 'Unknown';
  const text = [
    'New visitor on ' + clean(new URL(req.url).host),
    '',
    'IP:        ' + info.ip,
    'Location:  ' + where + (info.postal ? ' ' + info.postal : ''),
    'Country:   ' + (info.cc || '?'),
    'Timezone:  ' + (info.tz || '?'),
    'Lat/Long:  ' + (info.lat != null ? info.lat + ', ' + info.lon : '?') + ' (approximate)',
    'Browser:   ' + clean(req.headers.get('user-agent'), 300),
    'Referrer:  ' + (clean(req.headers.get('referer'), 300) || 'direct'),
    'Date:      ' + day + ' (UTC)',
    '',
    'You get one email per IP per day.'
  ].join('\n');
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + key,
      'Content-Type': 'application/json',
      // Resend keeps idempotency keys for 24 hours, so a second visit from this IP today sends nothing.
      'Idempotency-Key': ('visit/' + info.ip + '/' + day).slice(0, 256)
    },
    body: JSON.stringify({
      from: process.env.VISIT_EMAIL_FROM || 'AMIT.OS <onboarding@resend.dev>',
      to: [to],
      subject: 'Visitor ' + info.ip + ' from ' + where,
      text
    }),
    signal: AbortSignal.timeout(5000)
  }).catch(e => ({ ok: false, status: 0, text: async () => String(e) }));
  // 409 means "already emailed about this IP today", which is expected.
  if (!res.ok && res.status !== 409) console.log('visit email failed', res.status, (await res.text()).slice(0, 200));
}

export default async (req, context) => {
  if (req.method !== 'GET') return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET' } });
  const g = context.geo || {};
  const info = {
    ip: clean(context.ip, 45),
    city: clean(g.city, 60),
    region: clean(g.subdivision?.name, 60),
    country: clean(g.country?.name, 60),
    cc: clean(g.country?.code, 2),
    tz: clean(g.timezone, 60),
    postal: clean(g.postalCode, 12),
    lat: typeof g.latitude === 'number' ? Math.round(g.latitude * 100) / 100 : null,
    lon: typeof g.longitude === 'number' ? Math.round(g.longitude * 100) / 100 : null
  };
  const job = notify(info, req).catch(e => console.log('visit email error', String(e)));
  if (context.waitUntil) context.waitUntil(job); else await job;
  return Response.json(
    { ip: info.ip, city: info.city, region: info.region, cc: info.cc },
    { headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } }
  );
};

export const config = {
  path: '/api/visit',
  method: 'GET',
  // Stops anyone from hammering the endpoint (and your email quota): 10 calls a minute per IP.
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ['ip', 'domain'] }
};
