import { cacheGet, cachePut, cacheDel } from './kvguard.js';
/* 2.23.97: Alarm.com (ADT NZ) status. Arm/disarm is a separate authenticated command path.
   Secrets: ADC_USERNAME, ADC_PASSWORD, ADC_MFA_COOKIE (trusted-device cookie). Session cookies cache in EVENTS_KV.
   Gated like Hue: allowed Origin + the phone's Hue key fingerprint. */

const B = 'https://www.alarm.com';
const KV = 'alarm-v1', CACHE_MS = 60000, SESS_MS = 20 * 60000;
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36';
async function hueOwners(env) { try { const r = await env.EVENTS_KV.get('hue-v1', { type: 'json' }); const out = []; if (r && typeof r.owner === 'string' && r.owner) out.push(r.owner); if (r && Array.isArray(r.owners)) for (const o of r.owners) if (typeof o === 'string' && o) out.push(o); return out; } catch (e) { return []; } }
async function keyOk(env, key) {
  if (typeof key !== 'string' || !/^[a-f0-9]{48}$/.test(key)) return false;
  const dig = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('hue-v1:' + key));
  const hex = [...new Uint8Array(dig)].map(b => b.toString(16).padStart(2, '0')).join('');
  return (await hueOwners(env)).includes(hex);
}
async function load(env) { try { return await env.EVENTS_KV.get(KV, { type: 'json' }) || {}; } catch (e) { return {}; } }
async function save(env, rec) { const { cache, ...keep } = rec || {}; await env.EVENTS_KV.put(KV, JSON.stringify(keep)); }
function takeCookies(jar, res) {
  let list = []; try { list = res.headers.getSetCookie ? res.headers.getSetCookie() : []; } catch (e) { }
  if (!list.length) { const one = res.headers.get('set-cookie'); if (one) list = one.split(/,(?=\s*[A-Za-z0-9_.-]+=)/); }
  for (const c of list) { const m = String(c).match(/^\s*([^=;\s]+)=([^;]*)/); if (m) jar[m[1]] = m[2]; }
}
const cookieStr = jar => Object.entries(jar).map(([k, v]) => k + '=' + v).join('; ');
async function req(f, jar, url, opt = {}) {
  let u = url, o = opt;
  for (let i = 0; i < 6; i++) {
    const r = await f(u, { ...o, redirect: 'manual', headers: { 'user-agent': UA, cookie: cookieStr(jar), ...(o.headers || {}) } });
    takeCookies(jar, r);
    if (r.status >= 300 && r.status < 400 && r.headers.get('location')) { u = new URL(r.headers.get('location'), u).toString(); o = { method: 'GET' }; continue; }
    return r;
  }
  throw new Error('too_many_redirects');
}
const CMD_MS = 55000;
async function reqFor(f, jar, url, opt, ms) {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), ms);
  try { return await req(f, jar, url, { ...opt, signal: ctl.signal }); }
  catch (e) { throw new Error(ctl.signal.aborted ? 'timeout' : String(e && e.message || e)); }
  finally { clearTimeout(t); }
}
async function login(env, f) {
  const jar = { twoFactorAuthenticationId: env.ADC_MFA_COOKIE };
  const r1 = await req(f, jar, B + '/login.aspx'); const html = await r1.text();
  const hv = n => { const m = html.match(new RegExp('name="' + n + '"[^>]*value="([^"]*)"')) || html.match(new RegExp('value="([^"]*)"[^>]*name="' + n + '"')); return m ? m[1].replace(/&amp;/g, '&') : ''; };
  const form = new URLSearchParams({ 'ctl00$ContentPlaceHolder1$loginform$txtUserName': env.ADC_USERNAME, txtPassword: env.ADC_PASSWORD, __VIEWSTATE: hv('__VIEWSTATE'), __VIEWSTATEGENERATOR: hv('__VIEWSTATEGENERATOR'), __EVENTVALIDATION: hv('__EVENTVALIDATION'), __PREVIOUSPAGE: hv('__PREVIOUSPAGE'), IsFromNewSite: '1' });
  if (!form.get('__VIEWSTATE')) throw new Error(r1.status === 403 ? 'blocked' : 'no_viewstate');
  const r2 = await req(f, jar, B + '/web/Default.aspx', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: form.toString() });
  await r2.text().catch(() => '');
  if (!jar.afg) throw new Error(r2.status === 403 ? 'blocked' : 'login_failed');
  const H = hdr(jar);
  const ri = await req(f, jar, B + '/web/api/identities', { headers: H }); if (!ri.ok) throw new Error('identities_' + ri.status);
  const ji = await ri.json(); const id = Array.isArray(ji.data) ? ji.data[0] : ji.data; const uid = id && id.id;
  try { const r2f = await req(f, jar, B + '/web/api/engines/twoFactorAuthentication/twoFactorAuthentications/' + uid, { headers: H }); if (r2f.ok) { const a = ((await r2f.json()).data || {}).attributes || {}; if (a.isCurrentDeviceTrusted === false && a.enabledTwoFactorTypes) throw new Error('2fa_required'); } } catch (e) { if (String(e.message) === '2fa_required') throw e; }
  return jar;
}
const hdr = jar => ({ ajaxrequestuniquekey: jar.afg || '', accept: 'application/vnd.api+json', referer: B + '/web/system/home' });
const PSTATE = { 0: 'unknown', 1: 'disarmed', 2: 'armed stay', 3: 'armed away', 4: 'armed night' };
function battLow(a) { const c = a.batteryLevelClassification; return c != null && c !== 0 && !/normal|good|full/i.test(String(c)); }
async function read(env, f) {
  const rec = await load(env);
  let jar = rec.jar && Date.now() - (rec.jarAt || 0) < SESS_MS ? rec.jar : null;
  for (let i = 0; i < 2; i++) {
    if (!jar) { jar = await login(env, f); rec.jar = jar; rec.jarAt = Date.now(); rec.fresh = true; }
    const rs = await req(f, jar, B + '/web/api/devices/sensors', { headers: hdr(jar) });
    if (rs.status === 401 || rs.status === 403 || rs.status === 409) { if (i === 0) { jar = null; continue; } throw new Error(rs.status === 409 ? '2fa_required' : 'auth_' + rs.status); }
    if (!rs.ok) throw new Error('sensors_' + rs.status);
    const js = await rs.json();
    const rp = await req(f, jar, B + '/web/api/devices/partitions', { headers: hdr(jar) }); const jp = rp.ok ? await rp.json() : { data: [] };
    const sensors = (js.data || []).map(d => { const a = d.attributes || {}; const t = a.deviceType;
      const kind = t === 1 ? 'contact' : t === 2 ? 'motion' : t === 5 ? 'smoke' : 'other';
      return { name: String(a.description || 'Sensor'), kind, state: String(a.displayStateText || ''), open: t === 1 && a.state === 2, fault: !!a.isMalfunctioning || a.state === 0, lowBatt: battLow(a) }; });
    let events = [];
    try { const rh = await req(f, jar, B + '/web/api/activity/historyEvents', { headers: hdr(jar) });
      if (rh.ok) { const jh = await rh.json(); events = (jh.data || []).map(d => { const a = d.attributes || {}; return { t: String(a.eventDate || ''), dev: String(a.deviceDescription || ''), what: String(a.description || ''), crit: !!a.isCritical, type: a.eventType ?? null }; }).filter(e => e.t && !/^idle$/i.test(e.what)).slice(0, 40); } } catch (e) { events = []; }
    const parts = (jp.data || []).map(d => { const a = d.attributes || {}; return { id: d.id ? String(d.id) : '', name: String(a.description || 'Alarm'), state: PSTATE[a.state] || 'unknown', canCommand: a.hasPermissionToChangeState === true }; });
    { const now = Date.now(), changed = JSON.stringify(rec.jar || null) !== JSON.stringify(jar);
      const fresh = rec.fresh; delete rec.fresh;
      if (fresh || rec.err || !rec.savedAt || (changed && now - rec.savedAt > 5 * 60000)) await save(env, { ...rec, jar, jarAt: rec.jarAt || now, err: null, savedAt: now }); }
    return { sensors, partitions: parts, events };
  }
  throw new Error('auth_failed');
}
const ACTIONS = { arm_stay: 'armStay', armstay: 'armStay', stay: 'armStay', arm_away: 'armAway', armaway: 'armAway', away: 'armAway', disarm: 'disarm' };
const ACTION_STATE = { armStay: 'armed stay', armAway: 'armed away', disarm: 'disarmed' };
function authErr(e) {
  const err = String(e && e.message || e).slice(0, 40);
  if (err === '2fa_required' || err === 'auth_409') return { status: 409, body: { ok: false, error: '2fa_required', needs: '2fa' } };
  if (err === 'login_failed' || err === 'blocked' || err === 'no_viewstate' || err === 'auth_failed' || /^auth_/.test(err) || /^identities_/.test(err)) return { status: 401, body: { ok: false, error: err === 'blocked' ? 'blocked' : 'session_refresh', needs: 'refresh', detail: err } };
  if (err === 'timeout') return { status: 504, body: { ok: false, error: 'timeout' } };
  return { status: 502, body: { ok: false, error: 'alarm_unavailable', detail: err } };
}
async function withSession(env, f, fn) {
  const rec = await load(env);
  let jar = rec.jar && Date.now() - (rec.jarAt || 0) < SESS_MS ? rec.jar : null;
  for (let i = 0; i < 2; i++) {
    if (!jar) { jar = await login(env, f); rec.jar = jar; rec.jarAt = Date.now(); rec.fresh = true; }
    try {
      const out = await fn(jar);
      const now = Date.now(), changed = JSON.stringify(rec.jar || null) !== JSON.stringify(jar);
      const fresh = rec.fresh; delete rec.fresh;
      if (fresh || rec.err || !rec.savedAt || (changed && now - rec.savedAt > 5 * 60000)) await save(env, { ...rec, jar, jarAt: rec.jarAt || now, err: null, savedAt: now });
      return out;
    } catch (e) {
      const msg = String(e && e.message || e);
      if (i === 0 && (msg === 'auth_401' || msg === 'auth_403' || msg === 'auth_409' || msg === '2fa_required')) { jar = null; if (msg === '2fa_required' || msg === 'auth_409') { /* retry login once with the trusted-device cookie */ } continue; }
      throw e;
    }
  }
  throw new Error('auth_failed');
}
async function partitions(f, jar) {
  const rp = await req(f, jar, B + '/web/api/devices/partitions', { headers: hdr(jar) });
  if (rp.status === 401 || rp.status === 403 || rp.status === 409) throw new Error(rp.status === 409 ? '2fa_required' : 'auth_' + rp.status);
  if (!rp.ok) throw new Error('partitions_' + rp.status);
  const jp = await rp.json();
  return (jp.data || []).map(d => { const a = d.attributes || {}; return { id: String(d.id || ''), name: String(a.description || 'Alarm'), state: PSTATE[a.state] || 'unknown', canCommand: a.hasPermissionToChangeState === true, raw: a }; });
}
async function command(env, f, body) {
  const rawAct = String(body.action || body.command || '').trim().toLowerCase().replace(/[\s-]+/g, '_');
  const act = ACTIONS[rawAct];
  if (!act) throw Object.assign(new Error('bad_action'), { client: 400 });
  return withSession(env, f, async jar => {
    const list = await partitions(f, jar);
    if (!list.length) throw Object.assign(new Error('no_partition'), { client: 404 });
    const want = body.partition != null && body.partition !== '' ? String(body.partition) : (body.id != null && body.id !== '' ? String(body.id) : '');
    const part = want ? list.find(p => p.id === want) : list[0];
    if (!part) throw Object.assign(new Error('bad_partition'), { client: 400 });
    if (part.raw && part.raw.hasPermissionToChangeState === false) throw Object.assign(new Error('no_permission'), { client: 403 });
    const payload = { statePollOnly: false };
    if (act !== 'disarm' && body.forceBypass === true) payload.forceBypass = true;
    if (act !== 'disarm' && body.noEntryDelay === true) payload.noEntryDelay = true;
    if (act !== 'disarm' && body.silentArming === true) payload.silentArming = true;
    // Alarm.com command bodies must be application/json; vnd.api+json is rejected with a 500. CSRF is the afg cookie echoed as ajaxrequestuniquekey.
    const rc = await reqFor(f, jar, B + '/web/api/devices/partitions/' + encodeURIComponent(part.id) + '/' + act, { method: 'POST', headers: { ...hdr(jar), 'content-type': 'application/json; charset=UTF-8' }, body: JSON.stringify(payload) }, CMD_MS);
    if (rc.status === 401 || rc.status === 403 || rc.status === 409) throw new Error(rc.status === 409 ? '2fa_required' : 'auth_' + rc.status);
    if (!rc.ok) throw new Error('command_' + rc.status);
    let state = ACTION_STATE[act];
    try { const jc = await rc.json(); const a = jc && jc.data && (Array.isArray(jc.data) ? jc.data[0] : jc.data); const st = a && a.attributes && a.attributes.state; if (st != null && PSTATE[st]) state = PSTATE[st]; } catch (e) { }
    try { const again = await partitions(f, jar); const now = again.find(p => p.id === part.id); if (now) state = now.state; } catch (e) { }
    await cacheDel('alarm-status');
    return { ok: true, action: rawAct === 'disarm' ? 'disarm' : (act === 'armStay' ? 'arm_stay' : 'arm_away'), partition: { id: part.id, name: part.name, state } };
  });
}
export async function alarmRoute(path, request, env, f, okOrigin, reply) {
  if (request.method !== 'POST') return reply(405, { error: 'post_only' });
  if (!okOrigin) return reply(403, { error: 'forbidden_origin' });
  if (!(env && env.EVENTS_KV && env.ADC_USERNAME && env.ADC_PASSWORD)) return reply(200, { setup: false, linked: false });
  let body = {}; try { const raw = await request.text(); if (raw.length > 2000) return reply(413, { error: 'too_large' }); body = raw ? JSON.parse(raw) : {}; } catch (e) { return reply(400, { error: 'bad_request' }); }
  if (!(await keyOk(env, body.key))) return reply(200, { setup: true, linked: false });
  if (path === '/alarm/command' || path === '/alarm/arm' || path === '/alarm/disarm') {
    if (path === '/alarm/arm' && !body.action && !body.command) body.action = 'arm_stay';
    if (path === '/alarm/disarm') body.action = 'disarm';
    try { return reply(200, { setup: true, linked: true, ...(await command(env, f, body)) }); }
    catch (e) {
      if (e && e.client) return reply(e.client, { ok: false, error: String(e.message || e) });
      const mapped = authErr(e);
      const rec = await load(env); rec.err = mapped.body.detail || mapped.body.error; if (mapped.body.needs) rec.jar = null; await save(env, rec).catch(() => { });
      return reply(mapped.status, { setup: true, linked: true, ...mapped.body });
    }
  }
  if (path !== '/alarm/status') return reply(404, { error: 'not_found' });
  try {
    const cc = await cacheGet('alarm-status');
    if (cc && Date.now() - cc.at < CACHE_MS) return reply(200, { setup: true, linked: true, at: cc.at, ...cc.data });
    const data = await read(env, f);
    const at = Date.now(); await cachePut('alarm-status', { at, data }, 3600); await cachePut('alarm-last', { at, data }, 86400);
    return reply(200, { setup: true, linked: true, at, ...data });
  } catch (e) {
    const err = String(e && e.message || e).slice(0, 40); const r3 = await load(env); r3.err = err; r3.jar = null; await save(env, r3).catch(() => { });
    const last = (await cacheGet('alarm-last')) || r3.cache;
    if (last) return reply(200, { setup: true, linked: true, stale: true, error: err, at: last.at, ...last.data });
    return reply(200, { setup: true, linked: true, error: err, sensors: [], partitions: [] });
  }
}
