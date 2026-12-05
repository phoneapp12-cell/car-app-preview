// 2026-12 KV fix: GET /power must not refresh from SolarZero (and write KV) every couple of minutes
import { handle } from '../src/relay.js';
import { guardKV } from '../src/kvguard.js';
import { sha, seal } from '../src/akahu.js';
import { refreshSolarZero, powerRefreshDue, powerGapMin } from '../src/solarzero.js';
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const O = 'https://phoneapp12-cell.github.io', APPKEY = 'test-device-key-0123456789abcdef';
const store = new Map(); let puts = 0;
const kv = { async get(k, o) { const v = store.has(k) ? store.get(k) : null; return v && o && (o.type === 'json' || o === 'json') ? JSON.parse(v) : v; }, async put(k, v) { puts++; store.set(k, v); }, async delete(k) { store.delete(k); }, async list() { return { keys: [] }; } };
const env = { EVENTS_KV: kv, ALLOWED_ORIGIN: O, AKAHU_ENC_KEY: 'test-akahu-enc-key-0123456789abcdef0123456789', VAPID_PRIVATE_JWK: '{}' };
store.set('health-cred-v1', JSON.stringify({ tokHash: 'none', appKeyHash: await sha(APPKEY), created: '' }));
store.set('sz-sess-v3', await seal(env, { refresh_token: 'r1', session_id: 's1', remember: 'true' }));
const req = (h = {}, q = '') => new Request('https://relay.example/power' + q, { headers: { Origin: O, 'X-Cash-Key': APPKEY, ...h } });
let sessionCalls = 0, rotate = false;
const fakeFetch = async (url, init) => {
  if (String(url).endsWith('/auth/current/session')) {
    sessionCalls++;
    const h = new Headers(); if (rotate) h.append('set-cookie', 'refresh_token=r2; Path=/'); h.append('set-cookie', 'access_token=a' + sessionCalls + '; Path=/');
    return { ok: true, headers: { getSetCookie: () => h.getSetCookie() }, json: async () => ({ accessToken: 'a', idToken: 'i', sessionId: 's1' }) };
  }
  return { ok: true, json: async () => ({}) };
};
const mins = n => new Date(Date.now() - n * 60e3).toISOString();

// pure policy
ok(powerRefreshDue({ updatedAt: mins(3) }, false) === false, 'plain GET at 3 minutes old: no refresh');
ok(powerRefreshDue({ updatedAt: mins(20) }, false) === false, 'plain GET at 20 minutes old: no refresh');
ok(powerRefreshDue({ updatedAt: mins(400) }, false) === true, 'plain GET at 400 minutes old: refresh');
ok(powerRefreshDue({ updatedAt: mins(3) }, true) === false, 'Refresh tap at 3 minutes old: held (5 minute minimum)');
ok(powerRefreshDue({ updatedAt: mins(6) }, true) === true, 'Refresh tap at 6 minutes old: refreshes');
ok(powerRefreshDue(null, false) === true, 'no figures yet: refresh');
ok(powerGapMin(Date.parse('2026-12-05T02:00:00+13:00')) === 120 && powerGapMin(Date.parse('2026-12-05T12:00:00+13:00')) === 25, 'gap is 2 hours overnight, 25 minutes by day');

// 1,440 Home-screen polls in a day (one a minute): at most the refreshes the policy allows, not one every 2 minutes
const g = guardKV(env);
const now0 = Date.now(); let refreshes = 0;
const doc0 = { updatedAt: new Date(now0).toISOString(), source: 't', today: { date: '2099-01-01', usedKWh: 1 } };
store.set('power-v2', JSON.stringify(doc0));
for (let i = 0; i < 40; i++) { const before = sessionCalls; const r = await handle(req(), g, fakeFetch); ok(r.status === 200, 'poll ' + i + ' answered'); if (sessionCalls > before) refreshes++; }
ok(refreshes === 0, 'fresh figures: 40 minute-by-minute Home polls caused 0 SolarZero refreshes (got ' + refreshes + ')');
// stale doc (cron missed): one refresh, then polls reuse it
store.set('power-v2', JSON.stringify({ ...doc0, updatedAt: mins(500) }));
const putsBefore = puts; sessionCalls = 0;
for (let i = 0; i < 20; i++) await handle(req(), g, fakeFetch);
ok(sessionCalls <= 1, 'stale figures: 20 polls triggered at most 1 refresh attempt (got ' + sessionCalls + ')');
// Refresh taps: 10 quick taps
sessionCalls = 0; store.set('power-v2', JSON.stringify({ ...doc0, updatedAt: mins(1) }));
for (let i = 0; i < 10; i++) await handle(req({}, '?refresh=1'), g, fakeFetch);
ok(sessionCalls === 0, '10 Refresh taps within 5 minutes of the last update caused 0 refreshes');

// session save: only when the login changed
const writes = []; const kv2 = { ...kv, async put(k, v) { writes.push(k); store.set(k, v); } };
const env2 = { ...env, EVENTS_KV: kv2 };
sessionCalls = 0; rotate = false;
try { await refreshSolarZero(env2, fakeFetch, Date.now()); } catch (e) { }
ok(sessionCalls === 1 && !writes.includes('sz-sess-v3'), 'unchanged login: sz-sess-v3 not rewritten');
writes.length = 0; rotate = true;
try { await refreshSolarZero(env2, fakeFetch, Date.now()); } catch (e) { }
ok(writes.includes('sz-sess-v3'), 'rotated refresh token: sz-sess-v3 saved');
console.log(fails ? fails + ' FAILED' : 'all ok'); process.exit(fails ? 1 : 0);
