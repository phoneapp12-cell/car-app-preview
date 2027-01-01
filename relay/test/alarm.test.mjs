// Alarm.com status stays read-compatible; arm/disarm uses the saved session and afg CSRF header
import { handle } from '../src/relay.js';
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const O = 'https://phoneapp12-cell.github.io';
const KEY = 'c'.repeat(48);
async function sha(s) { const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('hue-v1:' + s)); return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join(''); }
const store = new Map();
const kv = { async get(k, o) { const v = store.has(k) ? store.get(k) : null; return v && o && (o.type === 'json' || o === 'json') ? JSON.parse(v) : v; }, async put(k, v) { store.set(k, v); }, async delete(k) { store.delete(k); }, async list() { return { keys: [] }; } };
store.set('hue-v1', JSON.stringify({ owner: await sha(KEY) }));
const jar = { afg: 'csrf-token', ASPXAUTH: 'sess' };
store.set('alarm-v1', JSON.stringify({ jar, jarAt: Date.now(), savedAt: Date.now() }));
const env = { EVENTS_KV: kv, ALLOWED_ORIGIN: O, ADC_USERNAME: 'user', ADC_PASSWORD: 'pass', ADC_MFA_COOKIE: 'mfa' };
const calls = [];
let partState = 1, cmdStatus = 200, force2fa = false, login2fa = false;
const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/vnd.api+json' } });
const f = async (url, opts = {}) => {
  const u = String(url), method = opts.method || 'GET', headers = opts.headers || {};
  calls.push({ u, method, headers, body: opts.body || '' });
  if (u.includes('/login.aspx')) return new Response('<input name="__VIEWSTATE" value="vs"><input name="__VIEWSTATEGENERATOR" value="vg"><input name="__EVENTVALIDATION" value="ev"><input name="__PREVIOUSPAGE" value="pp">', { status: 200 });
  if (u.includes('/web/Default.aspx')) return new Response('', { status: 302, headers: { Location: 'https://www.alarm.com/web/system/home', 'Set-Cookie': 'afg=csrf-token' } });
  if (u.includes('/web/system/home')) return new Response('ok', { status: 200 });
  if (u.includes('/web/api/identities')) return json({ data: [{ id: 'user-1' }] });
  if (u.includes('/twoFactorAuthentications/')) return json({ data: { attributes: { isCurrentDeviceTrusted: !login2fa, enabledTwoFactorTypes: login2fa ? 1 : 0 } } });
  if (force2fa && u.includes('/web/api/')) return json({ errors: [{ status: '409' }] }, 409);
  if (u.includes('/web/api/devices/sensors')) return json({ data: [{ attributes: { description: 'Front door', deviceType: 1, displayStateText: 'Closed', state: 1 } }] });
  if (u.includes('/web/api/activity/historyEvents')) return json({ data: [] });
  if (u.endsWith('/web/api/devices/partitions')) return json({ data: [{ id: '123-1', attributes: { description: 'Home', state: partState, hasPermissionToChangeState: true } }] });
  const m = u.match(/\/web\/api\/devices\/partitions\/([^/]+)\/(armStay|armAway|disarm)$/);
  if (m && method === 'POST') {
    if (cmdStatus !== 200) return json({ errors: [{ status: String(cmdStatus) }] }, cmdStatus);
    partState = m[2] === 'disarm' ? 1 : m[2] === 'armStay' ? 2 : 3;
    return json({ data: { id: m[1], attributes: { state: partState } } });
  }
  throw new Error('no route ' + method + ' ' + u);
};
const post = (path, body, origin = O) => handle(new Request('https://relay.example' + path, { method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/json' }, body: JSON.stringify(body) }), env, f);

let r = await post('/alarm/status', { key: KEY }, 'https://evil.example');
ok(r.status === 403, 'alarm status from other origin refused');
r = await post('/alarm/status', { key: KEY });
let j = await r.json();
ok(r.status === 200 && j.linked && j.sensors[0].name === 'Front door' && j.partitions[0].state === 'disarmed' && Array.isArray(j.events), 'status keeps sensors/partitions/events');
ok(j.partitions[0].id === '123-1' && j.partitions[0].name === 'Home', 'status partitions keep name/state and add id');
ok(r.headers.get('access-control-allow-origin') === O && r.headers.get('cache-control') === 'no-store', 'status CORS and no-store unchanged');

calls.length = 0; partState = 1;
r = await post('/alarm/command', { key: KEY, action: 'arm_stay' });
j = await r.json();
const cmd = calls.find(c => /\/armStay$/.test(c.u));
ok(r.status === 200 && j.ok === true && j.action === 'arm_stay' && j.partition.state === 'armed stay', 'arm_stay command succeeds');
ok(cmd && cmd.headers.ajaxrequestuniquekey === 'csrf-token' && /csrf-token/.test(cmd.headers.cookie || '') && /application\/json/.test(cmd.headers['content-type'] || ''), 'command echoes afg as ajaxrequestuniquekey and uses application/json');
ok(cmd && JSON.parse(cmd.body).statePollOnly === false, 'command body asks Alarm.com to change state');

r = await post('/alarm/arm', { key: KEY, action: 'arm_away' });
j = await r.json();
ok(r.status === 200 && j.action === 'arm_away' && j.partition.state === 'armed away', '/alarm/arm arm_away works');
r = await post('/alarm/disarm', { key: KEY });
j = await r.json();
ok(r.status === 200 && j.action === 'disarm' && j.partition.state === 'disarmed', '/alarm/disarm works');

r = await post('/alarm/command', { key: KEY, action: 'explode' });
ok(r.status === 400 && (await r.json()).error === 'bad_action', 'unknown action refused');
r = await post('/alarm/command', { key: 'd'.repeat(48), action: 'disarm' });
j = await r.json();
ok(r.status === 200 && j.linked === false, 'wrong key cannot arm or disarm');

force2fa = true;
r = await post('/alarm/command', { key: KEY, action: 'disarm' });
j = await r.json();
ok(r.status === 409 && j.error === '2fa_required' && j.needs === '2fa', '2FA required is a structured command error');
force2fa = false;

store.set('alarm-v1', JSON.stringify({ jar: null, jarAt: 0 }));
login2fa = true;
r = await post('/alarm/command', { key: KEY, action: 'arm_stay' });
j = await r.json();
ok(r.status === 409 && j.needs === '2fa', 'login that needs 2FA is reported on command');
login2fa = false;

store.set('alarm-v1', JSON.stringify({ jar: null, jarAt: 0 }));
r = await post('/alarm/status', { key: KEY });
j = await r.json();
ok(r.status === 200 && j.linked && (j.sensors || []).length >= 0, 'status still answers 200 after a command auth problem');

cmdStatus = 500; partState = 1;
store.set('alarm-v1', JSON.stringify({ jar, jarAt: Date.now(), savedAt: Date.now() }));
r = await post('/alarm/command', { key: KEY, action: 'arm_stay' });
j = await r.json();
ok(r.status === 502 && j.error === 'alarm_unavailable', 'upstream command failure is structured');

console.log(fails ? fails + ' FAILED' : 'ALL PASSED'); process.exit(fails ? 1 : 0);
