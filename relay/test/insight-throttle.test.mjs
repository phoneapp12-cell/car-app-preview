// 2026-12 KV fix: the owner-triggered insight must not be rebuilt and re-saved every minute while its request key stays set
import { runAkahuInsight, seal } from '../src/akahu.js';
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const store = new Map(); const puts = [];
const kv = { async get(k) { return store.has(k) ? store.get(k) : null; }, async put(k, v) { puts.push(k); store.set(k, v); }, async delete(k) { store.delete(k); } };
const env = { EVENTS_KV: kv, AKAHU_ENC_KEY: 'test-akahu-enc-key-0123456789abcdef0123456789' };
store.set('akahu-data-v1', await seal(env, { at: new Date().toISOString(), accounts: [{ id: 'a', name: 'X', bank: 'B', type: 'CHECKING', balance: 1 }], transactions: [] }));
for (const req of ['plan', 'card', 'orbit']) {
  store.set('akahu-insight-req', req); store.delete('akahu-insight-v1'); puts.length = 0;
  await runAkahuInsight(env);
  ok(puts.filter(k => k === 'akahu-insight-v1').length <= 1, req + ': first run builds the summary (at most one save)');
  const n = puts.length;
  for (let i = 0; i < 30; i++) await runAkahuInsight(env);
  ok(puts.length === n, req + ': 30 more minute runs while the summary exists write nothing');
  ok(store.get('akahu-insight-req') === req, req + ': request key left alone');
}
store.set('akahu-insight-req', 'plan'); store.delete('akahu-insight-v1'); puts.length = 0;
ok(await runAkahuInsight(env) === 'plan' && store.has('akahu-insight-v1'), 'after the summary expires (30 min) it is rebuilt once');
console.log(fails ? fails + ' FAILED' : 'all ok'); process.exit(fails ? 1 : 0);
