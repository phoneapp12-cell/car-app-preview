
import { handle } from '../src/relay.js';
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
async function sha(s) { const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('hue-v1:' + s)); return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join(''); }
const store = new Map(); const ttls = new Map();
const kv = { async get(k, o) { const v = store.has(k) ? store.get(k) : null; return v && o && (o.type === 'json' || o === 'json') ? JSON.parse(v) : v; }, async put(k, v, o) { store.set(k, v); if (o) ttls.set(k, o.expirationTtl); }, async delete(k) { store.delete(k); }, async list() { return { keys: [] }; } };
const env = { EVENTS_KV: kv, ALLOWED_ORIGIN: 'https://phoneapp12-cell.github.io', EXTRA_ORIGINS: 'https://shane-my-app.pages.dev', HUE_CLIENT_ID: 'id', HUE_CLIENT_SECRET: 'secret', ADC_USERNAME: 'u', ADC_PASSWORD: 'p', PANASONIC_EMAIL: 'e', PANASONIC_PASSWORD: 'p', MELCLOUD_EMAIL: 'e', MELCLOUD_PASSWORD: 'p', MELVIEW_EMAIL: 'e', MELVIEW_PASSWORD: 'p' };
let mode = 'ok';
const f = async (url, opts = {}) => {
  const u = String(url);
  if (u.includes('/v2/oauth2/token')) { if (mode === 'token') return new Response('{}', { status: 400 }); return new Response(JSON.stringify({ access_token: 'A', refresh_token: 'R', expires_in: 3600 })); }
  if (u.endsWith('/route/api/0/config')) return new Response('{}');
  if (u.endsWith('/route/api')) return new Response(JSON.stringify(mode === 'nokey' ? [{ error: {} }] : [{ success: { username: 'APPKEY' } }]));
  if (u.includes('/route/clip/')) return new Response(JSON.stringify({ data: [] }));
  throw new Error('unexpected');
};
const SH = 'https://smart-house.apps.grok.bot';
const post = (path, body, origin = SH) => handle(new Request('https://relay.example' + path, { method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/json' }, body: JSON.stringify(body) }), env, f);
const cb = q => handle(new Request('https://relay.example/hue/callback?' + q), env, f);
const MYKEY = 'a'.repeat(48);
store.set('hue-v1', JSON.stringify({ access: 'tok', refresh: 'ref', exp: Date.now() + 3600e3, appkey: 'app', owner: await sha(MYKEY) }));

let r = await handle(new Request('https://relay.example/hue/start', { method: 'OPTIONS', headers: { Origin: SH, 'Access-Control-Request-Method': 'POST' } }), env, f);
ok(r.status === 204 && r.headers.get('access-control-allow-origin') === SH, 'preflight from Smart House allowed');
r = await handle(new Request('https://relay.example/hue/start', { method: 'OPTIONS', headers: { Origin: 'https://evil.example' } }), env, f);
ok(r.status === 403, 'preflight from other origin refused');
r = await post('/hue/start', {}, 'https://shane-my-app.pages.dev');
ok(r.status === 200, 'My App origin still allowed');

// Smart House link
r = await post('/hue/start', { returnTo: SH + '/?tab=connections#lights' });
let j = await r.json();
ok(r.status === 200 && r.headers.get('access-control-allow-origin') === SH && /^[a-f0-9]{48}$/.test(j.key), 'Smart House /hue/start ok with CORS');
const SHKEY = j.key; const st = new URL(j.url).searchParams.get('state');
const saved = JSON.parse(store.get('hue-state:' + st));
ok(saved.owner === await sha(SHKEY) && saved.returnTo === SH + '/?tab=connections#lights' && ttls.get('hue-state:' + st) === 900, 'state stores owner + returnTo, ttl 900');
r = await handle(new Request('https://relay.example/hue/login?state=' + st), env, f);
ok(r.status === 302 && r.headers.get('location').startsWith('https://api.meethue.com/'), 'login accepts JSON state');
r = await cb('state=' + st + '&code=abc');
let loc = r.headers.get('location');
ok(r.status === 302 && loc === SH + '/?tab=connections&hue=linked#lights', 'callback returns to Smart House with hue=linked, hash kept: ' + loc);
let rec = JSON.parse(store.get('hue-v1'));
ok(rec.owner === await sha(MYKEY) && rec.owners.includes(await sha(MYKEY)) && rec.owners.includes(await sha(SHKEY)) && rec.owners.length === 2, 'owners merged, My App owner kept');
ok(!store.has('hue-state:' + st), 'state consumed');
for (const [k, key] of [['My App', MYKEY], ['Smart House', SHKEY]]) {
  r = await post('/hue/status', { key }, k === 'My App' ? 'https://shane-my-app.pages.dev' : SH); j = await r.json();
  ok(j.linked === true, k + ' key still linked for hue');
}
r = await post('/hue/status', { key: 'c'.repeat(48) }); j = await r.json();
ok(j.linked === false, 'unknown key not linked');

// bad returnTo ignored
for (const bad of ['https://evil.example/', 'https://smart-house.apps.grok.bot.evil.example/', 'http://smart-house.apps.grok.bot/', 'javascript:alert(1)', '//smart-house.apps.grok.bot/', 'https://smart-house.apps.grok.bot\\@evil.example', 'https://u:p@smart-house.apps.grok.bot/']) {
  r = await post('/hue/start', { returnTo: bad }); j = await r.json();
  const s2 = new URL(j.url).searchParams.get('state');
  ok(JSON.parse(store.get('hue-state:' + s2)).returnTo === null, 'rejected returnTo ' + bad);
}

// errors
r = await post('/hue/start', { returnTo: SH + '/' }); j = await r.json();
let st3 = new URL(j.url).searchParams.get('state');
r = await cb('state=' + st3 + '&error=access_denied'); loc = r.headers.get('location');
ok(loc === SH + '/?hue=error&reason=hue_access_denied', 'Hue denial surfaced to Smart House: ' + loc);
r = await post('/hue/start', { returnTo: SH + '/' }); j = await r.json(); st3 = new URL(j.url).searchParams.get('state');
mode = 'token'; r = await cb('state=' + st3 + '&code=x'); loc = r.headers.get('location'); mode = 'ok';
ok(loc === SH + '/?hue=error&reason=token_error', 'token error surfaced: ' + loc);
r = await post('/hue/start', { returnTo: SH + '/' }); j = await r.json(); st3 = new URL(j.url).searchParams.get('state');
mode = 'nokey'; r = await cb('state=' + st3 + '&code=x'); loc = r.headers.get('location'); mode = 'ok';
ok(loc === SH + '/?hue=error&reason=no_app_key', 'no_app_key surfaced: ' + loc);
r = await post('/hue/start', { returnTo: SH + '/' }); j = await r.json(); st3 = new URL(j.url).searchParams.get('state');
r = await cb('state=' + st3); loc = r.headers.get('location');
ok(loc === SH + '/?hue=error&reason=missing_code', 'missing code surfaced: ' + loc);
r = await cb('state=' + 'f'.repeat(48) + '&code=x'); loc = r.headers.get('location');
ok(r.status === 302 && /[?&]hue=error&reason=expired_state/.test(loc) && !loc.startsWith(SH), 'expired state -> error on default app: ' + loc);

// legacy plain state from My App
const legacySt = 'e'.repeat(48); store.set('hue-state:' + legacySt, await sha('d'.repeat(48)));
r = await cb('state=' + legacySt + '&code=x'); loc = r.headers.get('location');
ok(r.status === 302 && /hue=linked/.test(loc) && !loc.startsWith(SH), 'legacy state links and returns to My App: ' + loc);
rec = JSON.parse(store.get('hue-v1'));
ok(rec.owner === await sha(MYKEY) && rec.owners.includes(await sha('d'.repeat(48))) && rec.owners.includes(await sha(SHKEY)), 'legacy link keeps existing owners');

// heat / alarm accept both keys
for (const p of ['/heat/status', '/alarm/status']) {
  const a = await (await post(p, { key: MYKEY })).json();
  const b = await (await post(p, { key: SHKEY })).json();
  const c = await (await post(p, { key: 'c'.repeat(48) })).json();
  ok(a.linked !== false || a.error, p + ' My App key accepted: ' + JSON.stringify(a).slice(0, 120));
  ok(b.linked !== false || b.error, p + ' Smart House key accepted: ' + JSON.stringify(b).slice(0, 120));
  ok(c.linked === false, p + ' unknown key refused');
}
console.log(fails ? 'FAILURES ' + fails : 'ALL OK');
process.exit(fails ? 1 : 0);
