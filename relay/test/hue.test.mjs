// Hue colour, warmth, and backward-compatible /hue/lights + /hue/set
import { handle } from '../src/relay.js';
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const O = 'https://phoneapp12-cell.github.io';
const KEY = 'a'.repeat(48);
const LIGHT = '11111111-1111-1111-1111-111111111111';
const GROUP = '22222222-2222-2222-2222-222222222222';
const ROOM = '33333333-3333-3333-3333-333333333333';
const ZONE = '44444444-4444-4444-4444-444444444444';
const SCENE = '55555555-5555-5555-5555-555555555555';
async function sha(s) { const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('hue-v1:' + s)); return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join(''); }
const store = new Map();
const kv = { async get(k, o) { const v = store.has(k) ? store.get(k) : null; return v && o && (o.type === 'json' || o === 'json') ? JSON.parse(v) : v; }, async put(k, v) { store.set(k, v); }, async delete(k) { store.delete(k); }, async list() { return { keys: [] }; } };
store.set('hue-v1', JSON.stringify({ access: 'tok', refresh: 'ref', exp: Date.now() + 3600e3, appkey: 'app', owner: await sha(KEY) }));
const env = { EVENTS_KV: kv, ALLOWED_ORIGIN: O, HUE_CLIENT_ID: 'id', HUE_CLIENT_SECRET: 'secret' };
const puts = [];
const CLIP = 'https://api.meethue.com/route/clip/v2/resource/';
const data = {
  room: [{ id: ROOM, metadata: { name: 'Lounge' }, services: [{ rid: GROUP, rtype: 'grouped_light' }] }],
  zone: [{ id: ZONE, metadata: { name: 'Kitchen' }, services: [{ rid: GROUP, rtype: 'grouped_light' }] }],
  grouped_light: [{ id: GROUP, on: { on: true }, dimming: { brightness: 40 }, color: { xy: { x: 0.4, y: 0.3 } }, color_temperature: { mirek: 366, mirek_valid: true } }],
  light: [
    { id: LIGHT, metadata: { name: 'Lamp' }, on: { on: true }, dimming: { brightness: 70 }, owner: { rid: 'dev' }, color: { xy: { x: 0.5, y: 0.4 } }, color_temperature: { mirek: 250, mirek_valid: false, mirek_schema: { mirek_minimum: 153, mirek_maximum: 500 } } },
    { id: '66666666-6666-6666-6666-666666666666', metadata: { name: 'White' }, on: { on: false }, dimming: { brightness: 10 }, owner: { rid: 'dev2' } }
  ],
  scene: [{ id: SCENE, metadata: { name: 'Relax' }, group: { rid: ROOM } }]
};
const f = async (url, opts = {}) => {
  const u = String(url);
  if (!u.startsWith(CLIP)) throw new Error('unexpected ' + u);
  const path = u.slice(CLIP.length);
  if ((opts.method || 'GET') === 'GET') return new Response(JSON.stringify({ data: data[path] || [] }), { status: 200 });
  puts.push({ path, body: opts.body ? JSON.parse(opts.body) : null, method: opts.method });
  return new Response(JSON.stringify({ data: [{}] }), { status: 200 });
};
const post = (path, body, origin = O) => handle(new Request('https://relay.example' + path, { method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/json' }, body: JSON.stringify(body) }), env, f);

let r = await handle(new Request('https://relay.example/hue/lights', { method: 'OPTIONS', headers: { Origin: O, 'Access-Control-Request-Method': 'POST' } }), env, f);
ok(r.status === 204 && r.headers.get('access-control-allow-origin') === O, 'Hue preflight CORS unchanged');
r = await post('/hue/lights', { key: KEY }, 'https://evil.example');
ok(r.status === 403, 'Hue lights from other origin refused');
r = await post('/hue/lights', { key: KEY });
let j = await r.json();
ok(r.status === 200 && j.linked && j.rooms[0].id === ROOM && j.rooms[0].on === true && j.rooms[0].bri === 40 && j.rooms[0].group === GROUP, 'rooms keep id/name/group/on/bri');
ok(j.rooms.some(x => x.id === ZONE && x.name === 'Kitchen'), 'zones still listed with rooms');
ok(j.lights[0].id === LIGHT && j.lights[0].on === true && j.lights[0].bri === 70 && j.lights[0].owner === 'dev', 'lights keep id/name/on/bri/owner');
ok(j.scenes[0].id === SCENE && j.scenes[0].room === ROOM, 'scenes keep id/name/room');
ok(j.lights[0].color && j.lights[0].color.x === 0.5 && j.lights[0].capabilities.color === true && j.lights[0].color_temperature.mirek === 250 && j.lights[0].capabilities.color_temperature === true, 'colour light reports xy, mirek and capabilities');
ok(j.lights[1].color === null && j.lights[1].capabilities.color === false && j.lights[1].color_temperature === null, 'white-only light reports no colour');
ok(j.rooms[0].color && j.rooms[0].color_temperature.mirek === 366, 'room grouped_light reports colour and warmth');

puts.length = 0;
r = await post('/hue/set', { key: KEY, type: 'light', id: LIGHT, on: true, bri: 55 });
j = await r.json();
ok(r.status === 200 && j.ok === true && puts[0].path === 'light/' + LIGHT && puts[0].body.on.on === true && puts[0].body.dimming.brightness === 55 && !puts[0].body.color, 'legacy on/bri set still works');
r = await post('/hue/set', { key: KEY, type: 'scene', id: SCENE });
ok(r.status === 200 && puts[1].path === 'scene/' + SCENE && puts[1].body.recall.action === 'active', 'scene recall unchanged');

puts.length = 0;
r = await post('/hue/set', { key: KEY, type: 'light', id: LIGHT, color: { x: 0.2, y: 0.3 } });
ok(r.status === 200 && puts[0].body.color.xy.x === 0.2 && puts[0].body.color.xy.y === 0.3, 'set CIE xy colour');
r = await post('/hue/set', { key: KEY, type: 'grouped_light', id: GROUP, color: '#ff0000' });
j = await r.json();
ok(r.status === 200 && puts[1].path === 'grouped_light/' + GROUP && puts[1].body.color.xy.x > 0.6 && puts[1].body.color.xy.y < 0.4, 'hex colour converted to CIE xy for a room group');
r = await post('/hue/set', { key: KEY, type: 'light', id: LIGHT, color_temperature: 250 });
ok(r.status === 200 && puts[2].body.color_temperature.mirek === 250, 'set mirek warmth');
r = await post('/hue/set', { key: KEY, type: 'light', id: LIGHT, color_temperature: { kelvin: 2700 } });
ok(r.status === 200 && puts[3].body.color_temperature.mirek === Math.round(1e6 / 2700), 'Kelvin converted to mirek');
r = await post('/hue/set', { key: KEY, type: 'light', id: LIGHT, kelvin: 4000 });
ok(r.status === 200 && puts[4].body.color_temperature.mirek === 250, 'top-level kelvin alias');
r = await post('/hue/set', { key: KEY, type: 'light', id: LIGHT, color: { x: 0.2, y: 0.2 }, color_temperature: 250 });
ok(r.status === 400 && (await r.json()).error === 'color_conflict', 'colour and warmth together refused');
r = await post('/hue/set', { key: KEY, type: 'light', id: LIGHT, color: 'nope' });
ok(r.status === 400 && (await r.json()).error === 'bad_color', 'bad colour refused');
r = await post('/hue/set', { key: KEY, type: 'light', id: LIGHT });
ok(r.status === 400 && (await r.json()).error === 'nothing_to_do', 'empty set still refused');
r = await post('/hue/set', { key: 'b'.repeat(48), type: 'light', id: LIGHT, on: false });
j = await r.json();
ok(r.status === 200 && j.linked === false, 'wrong Hue key still reports unlinked');

console.log(fails ? fails + ' FAILED' : 'ALL PASSED'); process.exit(fails ? 1 : 0);
