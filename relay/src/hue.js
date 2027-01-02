import { cacheGet, cachePut } from './kvguard.js';
/* Philips Hue (Remote Hue API, cloud). Added with app 2.23.79.
   Client id and secret are Worker secrets HUE_CLIENT_ID / HUE_CLIENT_SECRET (HUE_APP_ID optional), never in the repo.
   Only the app can use it: every call needs the allowed Origin AND the phone's own Hue key (random, made by the relay
   at /hue/start, stored on the phone). The relay keeps only a SHA-256 of that key next to the Hue tokens in EVENTS_KV.
   Flow: app POST /hue/start -> opens /hue/login?state=… -> Hue sign-in -> /hue/callback (code -> tokens, remote
   link button + whitelist -> bridge app key) -> back to the app. Tokens refresh themselves before they expire. */
const HUE = 'https://api.meethue.com';
const KV_KEY = 'hue-v1';
const APP_URL_OLD = 'https://phoneapp12-cell.github.io/car-app-preview/#lights', APP_URL_NEW = 'https://shane-my-app.pages.dev/#lights';
import { movedAt } from './move.js';
const appUrl = async env => (await movedAt(env)) ? APP_URL_NEW : APP_URL_OLD; // 2.27.47: back to whichever address he uses

// Smart House link fix: where to send the browser back after Hue sign-in.
const RETURN_ORIGINS = ['https://smart-house.apps.grok.bot', 'https://shane-my-app.pages.dev'];
function safeReturnTo(raw) {
  if (typeof raw !== 'string' || !raw || raw.length > 500 || /[\s\\<>"'`\u0000-\u001f\u007f]/.test(raw)) return null;
  let u; try { u = new URL(raw); } catch (e) { return null; }
  if (u.protocol !== 'https:' || !RETURN_ORIGINS.includes(u.origin) || u.username || u.password) return null;
  if (!raw.startsWith(u.origin + '/') && raw !== u.origin) return null; // no odd prefix tricks
  return u.origin + u.pathname + u.search + u.hash;
}
function parseHueState(raw) {
  if (typeof raw !== 'string' || !raw) return null;
  if (/^[a-f0-9]{64}$/.test(raw)) return { owner: raw, returnTo: null }; // legacy: plain owner hash
  try { const j = JSON.parse(raw); if (j && typeof j.owner === 'string' && /^[a-f0-9]{64}$/.test(j.owner)) return { owner: j.owner, returnTo: safeReturnTo(j.returnTo) }; } catch (e) { }
  return null;
}
function hueRedirect(base, params) {
  const u = new URL(base);
  for (const [k, v] of Object.entries(params)) u.searchParams.set(k, v);
  return Response.redirect(u.toString(), 302);
}
function ownerHashes(rec) {
  const out = [];
  if (rec && typeof rec.owner === 'string' && rec.owner) out.push(rec.owner);
  if (rec && Array.isArray(rec.owners)) for (const o of rec.owners) if (typeof o === 'string' && o && !out.includes(o)) out.push(o);
  return out;
}

const ready = env => !!(env && env.HUE_CLIENT_ID && env.HUE_CLIENT_SECRET && env.EVENTS_KV);
async function sha(s) { const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('hue-v1:' + s)); return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join(''); }
function rand(n = 24) { const a = new Uint8Array(n); crypto.getRandomValues(a); return [...a].map(b => b.toString(16).padStart(2, '0')).join(''); }
const basic = env => 'Basic ' + btoa(env.HUE_CLIENT_ID + ':' + env.HUE_CLIENT_SECRET);

async function tokenCall(env, form, f) {
  const r = await f(HUE + '/v2/oauth2/token', { method: 'POST', headers: { Authorization: basic(env), 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(form).toString() });
  if (!r.ok) throw new Error('token_' + r.status);
  const j = await r.json();
  return { access: j.access_token, refresh: j.refresh_token, exp: Date.now() + (Number(j.expires_in) || 3600) * 1000 };
}
async function load(env) { try { return await env.EVENTS_KV.get(KV_KEY, { type: 'json' }); } catch (e) { return null; } }
async function access(env, rec, f) {
  if (rec.exp - Date.now() > 120000) return rec.access;
  const t = await tokenCall(env, { grant_type: 'refresh_token', refresh_token: rec.refresh }, f);
  Object.assign(rec, t, { refresh: t.refresh || rec.refresh });
  await env.EVENTS_KV.put(KV_KEY, JSON.stringify(rec));
  return rec.access;
}
async function clip(env, rec, f, method, path, body) {
  const tok = await access(env, rec, f);
  const r = await f(HUE + '/route/clip/v2/resource/' + path, { method, headers: { Authorization: 'Bearer ' + tok, 'hue-application-key': rec.appkey, 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  if (!r.ok) throw new Error('hue_' + r.status);
  return r.json();
}

// CIE xy from sRGB hex, plus mirek helpers. CLIP v2 colour is xy; warmth is mirek (153–500).
const MIREK_MIN = 153, MIREK_MAX = 500;
const clampMirek = n => Math.max(MIREK_MIN, Math.min(MIREK_MAX, Math.round(n)));
function hexToXy(hex) {
  let h = String(hex || '').trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(h)) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  if (!/^[0-9a-fA-F]{6}$/.test(h)) return null;
  const lin = c => { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
  const r = lin(parseInt(h.slice(0, 2), 16)), g = lin(parseInt(h.slice(2, 4), 16)), b = lin(parseInt(h.slice(4, 6), 16));
  const X = r * 0.4124 + g * 0.3576 + b * 0.1805, Y = r * 0.2126 + g * 0.7152 + b * 0.0722, Z = r * 0.0193 + g * 0.1192 + b * 0.9505, s = X + Y + Z;
  if (!(s > 0)) return { x: 0.3127, y: 0.3290 };
  return { x: Math.round((X / s) * 1e4) / 1e4, y: Math.round((Y / s) * 1e4) / 1e4 };
}
function parseXy(color, hex) {
  if (typeof hex === 'string' && hex) { const xy = hexToXy(hex); if (xy) return xy; }
  if (typeof color === 'string') return hexToXy(color);
  if (color && typeof color === 'object') {
    if (typeof color.hex === 'string') return hexToXy(color.hex);
    const src = color.xy && typeof color.xy === 'object' ? color.xy : color;
    const x = +src.x, y = +src.y;
    if (Number.isFinite(x) && Number.isFinite(y) && x >= 0 && x <= 1 && y >= 0 && y <= 1) return { x, y };
  }
  return null;
}
function kelvinToMirek(k) { const n = +k; if (!Number.isFinite(n) || n < 1000 || n > 20000) return null; return clampMirek(1e6 / n); }
function parseMirek(body) {
  const ct = body.color_temperature;
  if (ct == null && body.mirek == null && body.kelvin == null) return undefined;
  if (ct && typeof ct === 'object') {
    if (ct.mirek != null && ct.mirek !== '') { const n = +ct.mirek; return Number.isFinite(n) ? clampMirek(n) : null; }
    if (ct.kelvin != null && ct.kelvin !== '') return kelvinToMirek(ct.kelvin);
    return null;
  }
  if (ct != null && ct !== '') {
    const n = +ct; if (!Number.isFinite(n)) return null;
    if (n >= MIREK_MIN && n <= MIREK_MAX) return Math.round(n);
    if (n >= 1000) return kelvinToMirek(n);
    return null;
  }
  if (body.mirek != null && body.mirek !== '') { const n = +body.mirek; return Number.isFinite(n) ? clampMirek(n) : null; }
  if (body.kelvin != null && body.kelvin !== '') return kelvinToMirek(body.kelvin);
  return null;
}
function xyOf(src) { const xy = src && src.color && src.color.xy; return xy && Number.isFinite(+xy.x) && Number.isFinite(+xy.y) ? { x: +xy.x, y: +xy.y } : null; }
function ctOf(src) {
  const c = src && src.color_temperature; if (!c) return null;
  const schema = c.mirek_schema || {}, mirek = Number.isFinite(+c.mirek) ? Math.round(+c.mirek) : null;
  return { mirek, valid: c.mirek_valid !== false && mirek != null, mirek_min: Number.isFinite(+schema.mirek_minimum) ? +schema.mirek_minimum : MIREK_MIN, mirek_max: Number.isFinite(+schema.mirek_maximum) ? +schema.mirek_maximum : MIREK_MAX, kelvin: mirek ? Math.round(1e6 / mirek) : null };
}
function lightState(src) {
  const color = xyOf(src), ct = ctOf(src);
  return { color, color_temperature: ct, capabilities: { color: !!(src && src.color), color_temperature: !!(src && src.color_temperature) } };
}

export async function hueRoute(path, request, env, f, okOrigin, reply) {
  const url = new URL(request.url);
  if (path === '/hue/login') { // opened in the browser, not fetch: guarded by a one-time state from /hue/start
    if (!ready(env)) return new Response('Philips Hue is not set up yet.', { status: 503 });
    const st = url.searchParams.get('state') || '';
    if (!/^[a-f0-9]{48}$/.test(st) || !(await env.EVENTS_KV.get('hue-state:' + st))) return new Response('This link has expired. Go back to My App and tap Connect again.', { status: 400 });
    const q = new URLSearchParams({ client_id: env.HUE_CLIENT_ID, response_type: 'code', state: st });
    if (env.HUE_APP_ID) { q.set('appid', env.HUE_APP_ID); q.set('deviceid', 'myapp-relay'); q.set('devicename', 'My App'); }
    return Response.redirect(HUE + '/v2/oauth2/authorize?' + q, 302);
  }
  if (path === '/hue/callback') {
    if (!ready(env)) return new Response('Philips Hue is not set up yet.', { status: 503 });
    const st = url.searchParams.get('state') || '', code = url.searchParams.get('code') || '';
    const rawState = /^[a-f0-9]{48}$/.test(st) ? await env.EVENTS_KV.get('hue-state:' + st) : null;
    const state = parseHueState(rawState);
    const base = (state && state.returnTo) || (await appUrl(env));
    const fail = reason => hueRedirect(base, { hue: 'error', reason });
    if (!rawState) return fail('expired_state');
    if (!state) return fail('bad_state');
    await env.EVENTS_KV.delete('hue-state:' + st);
    const hueErr = url.searchParams.get('error');
    if (hueErr) return fail(/^[a-z0-9_]{1,40}$/i.test(hueErr) ? 'hue_' + hueErr.toLowerCase() : 'hue_denied');
    if (!code) return fail('missing_code');
    const owner = state.owner;
    try {
      let t;
      try { t = await tokenCall(env, { grant_type: 'authorization_code', code }, f); } catch (e) { return fail('token_error'); }
      const h = { Authorization: 'Bearer ' + t.access, 'Content-Type': 'application/json' };
      await f(HUE + '/route/api/0/config', { method: 'PUT', headers: h, body: JSON.stringify({ linkbutton: true }) }); // remote "press the link button"
      const r = await f(HUE + '/route/api', { method: 'POST', headers: h, body: JSON.stringify({ devicetype: 'myapp#relay' }) });
      const j = await r.json();
      const appkey = j && j[0] && j[0].success && j[0].success.username;
      if (!appkey) return fail('no_app_key');
      // Keep every app that has linked: merge this owner into owners alongside the existing owner(s).
      const prev = await load(env);
      const owners = ownerHashes(prev);
      if (!owners.includes(owner)) owners.push(owner);
      const primary = (prev && typeof prev.owner === 'string' && prev.owner) || owner;
      await env.EVENTS_KV.put(KV_KEY, JSON.stringify({ ...t, appkey, owner: primary, owners, linkedAt: new Date().toISOString() }));
      return hueRedirect(base, { hue: 'linked' });
    } catch (e) { return fail('callback_failed'); }
  }
  // Everything else is called by the app: POST, allowed Origin, JSON body with the phone's key.
  if (request.method !== 'POST') return reply(405, { error: 'post_only' });
  if (!okOrigin) return reply(403, { error: 'forbidden_origin' });
  if (!ready(env)) return reply(200, { setup: false, linked: false, message: 'Philips Hue is not set up yet.' });
  let body = {}; try { const raw = await request.text(); if (raw.length > 4000) return reply(413, { error: 'too_large' }); body = raw ? JSON.parse(raw) : {}; } catch (e) { return reply(400, { error: 'bad_request' }); }
  if (path === '/hue/start') {
    const key = rand(24), st = rand(24);
    const returnTo = safeReturnTo(body.returnTo);
    await env.EVENTS_KV.put('hue-state:' + st, JSON.stringify({ owner: await sha(key), returnTo }), { expirationTtl: 900 });
    return reply(200, { setup: true, key, url: new URL('/hue/login?state=' + st, request.url).toString() });
  }
  const rec = await load(env);
  const mine = rec && typeof body.key === 'string' && /^[a-f0-9]{48}$/.test(body.key) && ownerHashes(rec).includes(await sha(body.key));
  if (path === '/hue/status') return reply(200, { setup: true, linked: !!mine });
  if (!mine) return reply(200, { setup: true, linked: false });
  try {
    if (path === '/hue/lights') {
      // 2.23.87: include zones (e.g. Kitchen spotlights) alongside rooms so Kitchen can toggle every kitchen-named group
      const [rooms, zones, lights, groups, scenes] = await Promise.all(['room', 'zone', 'light', 'grouped_light', 'scene'].map(p => clip(env, rec, f, 'GET', p).then(x => x.data || []).catch(() => [])));
      const gl = Object.fromEntries(groups.map(g => [g.id, g]));
      const mapGroup = r => { const g = (r.services || []).find(s => s.rtype === 'grouped_light'), G = g && gl[g.rid]; return { id: r.id, name: r.metadata && r.metadata.name, group: g && g.rid, on: !!(G && G.on && G.on.on), bri: G && G.dimming ? Math.round(G.dimming.brightness) : null, ...lightState(G) }; };
      return reply(200, { setup: true, linked: true,
        rooms: [...rooms.map(mapGroup), ...zones.map(mapGroup)],
        lights: lights.map(l => ({ id: l.id, name: l.metadata && l.metadata.name, on: !!(l.on && l.on.on), bri: l.dimming ? Math.round(l.dimming.brightness) : null, owner: l.owner && l.owner.rid, ...lightState(l) })),
        scenes: scenes.map(s => ({ id: s.id, name: s.metadata && s.metadata.name, room: s.group && s.group.rid })) });
    }
    if (path === '/hue/sensors') { // added with app 2.23.80: one entry per sensor device
      const get = t => clip(env, rec, f, 'GET', t).then(x => x.data || []).catch(() => []);
      const T = ['device', 'room', 'motion', 'temperature', 'light_level', 'device_power', 'contact', 'button', 'relative_rotary'];
      const [devices, rooms, ...rest] = await Promise.all(T.map(get)), R = Object.fromEntries(T.slice(2).map((t, i) => [t, rest[i]]));
      const roomOf = {}; rooms.forEach(r => (r.children || []).forEach(c => { if (c.rtype === 'device') roomOf[c.rid] = r.metadata && r.metadata.name; }));
      const out = {}, dev = id => out[id] || (out[id] = (() => { const d = devices.find(x => x.id === id) || {}; return { id, name: (d.metadata && d.metadata.name) || (d.product_data && d.product_data.product_name) || 'Sensor', product: d.product_data && d.product_data.product_name || '', room: roomOf[id] || '' }; })());
      const own = x => x.owner && x.owner.rid;
      R.motion.forEach(x => { const m = x.motion || {}, r = m.motion_report || {}; dev(own(x)).motion = { on: r.motion !== undefined ? !!r.motion : !!m.motion, changed: r.changed || null, enabled: x.enabled !== false }; });
      R.temperature.forEach(x => { const t = x.temperature || {}, r = t.temperature_report || {}; const v = r.temperature !== undefined ? r.temperature : t.temperature; if (typeof v === 'number') dev(own(x)).temp = { c: Math.round(v * 10) / 10, changed: r.changed || null }; });
      R.light_level.forEach(x => { const l = x.light || {}, r = l.light_level_report || {}; const v = r.light_level !== undefined ? r.light_level : l.light_level; if (typeof v === 'number') dev(own(x)).light = { lux: Math.round(Math.pow(10, (v - 1) / 10000)), changed: r.changed || null }; });
      R.device_power.forEach(x => { const p = x.power_state || {}; if (typeof p.battery_level === 'number') dev(own(x)).battery = { pct: p.battery_level, state: p.battery_state || '' }; });
      R.contact.forEach(x => { const r = x.contact_report || {}; if (r.state) dev(own(x)).contact = { open: r.state === 'no_contact', changed: r.changed || null }; });
      R.button.forEach(x => { const b = x.button || {}, r = b.button_report || {}; const ev = r.event || b.last_event; if (!ev) return; const d = dev(own(x)), when = r.updated || null; if (!d.button || (when && (!d.button.when || when > d.button.when))) d.button = { event: ev, n: x.metadata && x.metadata.control_id || null, when }; });
      R.relative_rotary.forEach(x => { const q = x.relative_rotary || {}, r = q.rotary_report || q.last_event || {}; const rot = r.rotation || {}; if (r.action || rot.direction) dev(own(x)).rotary = { action: r.action || '', direction: rot.direction || '', steps: rot.steps || null, when: r.updated || null }; });
      delete out.undefined;
      // 2.26.17: devices (lights, sensors, switches) the bridge can't reach right now. Read-only; cached 10 min in the Cache API, no KV.
      let offline = null;
      try { const cc = await cacheGet('hue-conn'); if (cc && Array.isArray(cc.list)) offline = cc.list; } catch (e) { }
      if (!offline) { try { const zc = await get('zigbee_connectivity'); offline = zc.filter(z => z && z.status && z.status !== 'connected').map(z => { const id = own(z), d = devices.find(x => x.id === id) || {}; return { id, name: (d.metadata && d.metadata.name) || (d.product_data && d.product_data.product_name) || 'Device', product: (d.product_data && d.product_data.product_name) || '', room: roomOf[id] || '', status: z.status }; }).filter(x => !/bridge/i.test(x.product)); await cachePut('hue-conn', { list: offline }, 600); } catch (e) { offline = null; } }
      Object.values(out).forEach(d => { if (offline && offline.some(o => o.id === d.id)) d.offline = true; });
      return reply(200, { setup: true, linked: true, offline, sensors: Object.values(out).filter(d => d.motion || d.temp || d.light || d.contact || d.button || d.rotary || (d.battery && !/bridge/i.test(d.product))) });
    }
    if (path === '/hue/alloff') { // 2.23.81: every light off through the bridge's whole-home group
      const homes = await clip(env, rec, f, 'GET', 'bridge_home').then(x => x.data || []);
      const ids = homes.flatMap(h => (h.services || []).filter(x => x.rtype === 'grouped_light').map(x => x.rid));
      if (!ids.length) return reply(200, { ok: false, error: 'no_home_group' });
      for (const id of ids) await clip(env, rec, f, 'PUT', 'grouped_light/' + id, { on: { on: false } });
      return reply(200, { ok: true });
    }
    if (path === '/hue/set') {
      const id = String(body.id || '');
      if (!/^[0-9a-f-]{36}$/.test(id)) return reply(400, { error: 'bad_id' });
      if (body.type === 'scene') { await clip(env, rec, f, 'PUT', 'scene/' + id, { recall: { action: 'active' } }); return reply(200, { ok: true }); }
      if (body.type !== 'light' && body.type !== 'grouped_light') return reply(400, { error: 'bad_type' });
      const p = {}; if (typeof body.on === 'boolean') p.on = { on: body.on };
      if (Number.isFinite(+body.bri) && body.bri !== null && body.bri !== undefined) p.dimming = { brightness: Math.max(1, Math.min(100, +body.bri)) };
      const wantsColor = body.color != null || (typeof body.hex === 'string' && body.hex);
      const mirek = parseMirek(body);
      if (wantsColor && mirek !== undefined) return reply(400, { error: 'color_conflict' });
      if (wantsColor) { const xy = parseXy(body.color, body.hex); if (!xy) return reply(400, { error: 'bad_color' }); p.color = { xy }; }
      if (mirek !== undefined) { if (mirek == null) return reply(400, { error: 'bad_color_temperature' }); p.color_temperature = { mirek }; }
      if (!Object.keys(p).length) return reply(400, { error: 'nothing_to_do' });
      await clip(env, rec, f, 'PUT', body.type + '/' + id, p); return reply(200, { ok: true });
    }
    if (path === '/hue/unlink') { await env.EVENTS_KV.delete(KV_KEY); return reply(200, { ok: true, linked: false }); }
  } catch (e) { return reply(502, { error: 'hue_unavailable', detail: String(e && e.message || e).slice(0, 80) }); }
  return reply(404, { error: 'not_found' });
}
