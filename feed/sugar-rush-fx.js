/* Info Book 1.9.598 – Tutti Fruity Tour FX (vine whip + seed shower replace lightning; small tap-tap fruit hammer; fruit-specific pops and a regional sky): an additive overlay canvas over the board (requestAnimationFrame, capped particles).
   Hooks live in sugar-rush.js as one-liners (every call is wrapped in try/catch there). Everything here is drawn, no new audio:
   pops, striped beams, wrapped double bursts, colour-bomb lightning, combo flashes, hammer swing, flying goal items,
   Sugar Crush move-orbs, star stardust, and a slow ambient bubble/light-ray layer behind the board.
   Reduced motion: no shake, no flashes, no heavy particles (score numbers still show, without floating). */
(function (root) {
  'use strict';
  const doc = root.document;
  if (!doc) return;
  const reduce = !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const PCAP = 150, ECAP = 120;           // particle and effect caps (mid-range phones)
  let cv = null, cx = null, DPR = 1, VW = 0, VH = 0;
  const E = [];                          // effects: { t0, dur, mode, draw(ctx, p, now) }
  const P = [];                          // particles
  let raf = 0, lastFlashAt = -1e9, N = 8, COL = [['#ff6b88'], ['#ffb347'], ['#ffe566'], ['#5dff7a'], ['#6ed0ff'], ['#d894ff']];
  const now = function () { return root.performance ? root.performance.now() : Date.now(); };
  // 1.9.434 Krea effect sprites. Fail open to the current drawn FX.
  const FXART = {};
  const FXFILES = {
    bolt: 'img/sugar-rush/fx-bolt-5bd28708.webp',
    spark: 'img/sugar-rush/fx-spark-db2a1b33.webp',
    ring: 'img/sugar-rush/fx-ring-d9342137.webp',
    burst: 'img/sugar-rush/fx-burst-5aa9545b.webp'
  };
  function fxReady(k) { const im = FXART[k]; return !!(im && im.complete && im.naturalWidth > 0 && !im._fail); }
  (function bootFxArt() {
    Object.keys(FXFILES).forEach(function (k) {
      const im = new Image();
      im.decoding = 'sync';
      im.onload = function () {
        const go = function () {
          if (root.createImageBitmap) root.createImageBitmap(im).then(function (bmp) { im._bmp = bmp; }).catch(function () { });
        };
        if (im.decode) im.decode().then(go).catch(go); else go();
      };
      im.onerror = function () { im._fail = true; };
      im.src = FXFILES[k];
      FXART[k] = im;
    });
  })();
  function blit(c, key, x, y, w, h, a, rot) {
    if (!fxReady(key) || a <= 0 || w <= 0) return false;
    const im = FXART[key];
    c.save();
    c.globalAlpha = Math.max(0, Math.min(1, a));
    c.translate(x, y);
    if (rot) c.rotate(rot);
    c.drawImage(im._bmp || im, -w / 2, -h / 2, w, h);
    c.restore();
    return true;
  }

  const clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  const easeOut = function (x) { return 1 - Math.pow(1 - x, 3); };
  const easeIn = function (x) { return x * x; };

  // ---------- canvas ----------
  function ensure() {
    if (cv) return true;
    cv = doc.createElement('canvas');
    cv.id = 'srfx'; cv.setAttribute('aria-hidden', 'true');
    // 1.9.435 Use inset/100% (not 100vw/100vh) so this overlay cannot create a scrollbar and fire resize, which used to clear the board canvas.
    cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:61;pointer-events:none;';
    doc.body.appendChild(cv);
    cx = cv.getContext('2d');
    fit();
    root.addEventListener('resize', fit);
    return !!cx;
  }
  function fit() {
    if (!cv) return;
    const dpr = Math.min(1.5, root.devicePixelRatio || 1);
    const w = root.innerWidth, h = root.innerHeight;
    const nw = Math.round(w * dpr), nh = Math.round(h * dpr);
    if (nw === cv.width && nh === cv.height && dpr === DPR && w === VW && h === VH) return;
    DPR = dpr; VW = w; VH = h;
    cv.width = nw; cv.height = nh;
  }
  function board() { return doc.getElementById('board'); }
  function geo() {
    const b = board(); if (!b) return null;
    const r = b.getBoundingClientRect();
    if (!r.width) return null;
    const cw = r.width / N, ch = (r.height || r.width) / N;
    return { x: r.left, y: r.top, w: r.width, h: r.height || r.width, cw: cw, ch: ch, cs: Math.min(cw, ch) };
  }
  function cell(g, r, c) { return [g.x + (c + .5) * (g.cw || g.cs), g.y + (r + .5) * (g.ch || g.cs)]; }

  // ---------- glow sprites (pre-rendered, cheap to draw additively) ----------
  const glowCache = {};
  function glow(col) {
    if (glowCache[col]) return glowCache[col];
    const c = doc.createElement('canvas'); c.width = c.height = 64;
    const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(.22, col); gr.addColorStop(.6, col.length === 7 ? col + '55' : col); gr.addColorStop(1, col.length === 7 ? col + '00' : 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    return (glowCache[col] = c);
  }
  const white = '#ffffff';
  function blob(ctx, x, y, rad, col, a) { if (a <= 0 || rad <= 0) return; ctx.globalAlpha = Math.min(1, a); ctx.drawImage(glow(col), x - rad, y - rad, rad * 2, rad * 2); }
  function lighten(hex) { return hex; }

  // ---------- 1.9.521 Tutti Fruity Tour: VINE WHIP + SEED SHOWER (replace the lightning / zap look) ----------
  // Krea sprites (vines, wreath, leaves, seeds, juice splat, hammer, crack). Fail open to simple drawn vines.
  const FX2 = {"hammer": "img/sugar-rush/sr564-juicer-f0509815.webp", "crack": "img/sugar-rush/fx2-crack-34b445ce.webp", "splat": "img/sugar-rush/fx2-splat-613aa05f.webp", "chunks": "img/sugar-rush/fx2-chunks-79357b62.webp", "wreath": "img/sugar-rush/fx2-wreath-0c6a43c4.webp", "bud": "img/sugar-rush/fx2-bud-bbf9374d.webp", "vine": "img/sugar-rush/fx2-vine-017828aa.webp", "leaves": "img/sugar-rush/fx2-leaves-a0c187a0.webp", "seeds": "img/sugar-rush/fx2-seeds-34aa714b.webp"};
  Object.keys(FX2).forEach(function (k) {
    const im = new Image(); im.decoding = 'async';
    im.onload = function () { if (root.createImageBitmap) root.createImageBitmap(im).then(function (b) { im._bmp = b; }).catch(function () { }); };
    im.onerror = function () { im._fail = true; }; im.src = FX2[k]; FXART['v_' + k] = im;
  });
  function ok2(k) { return fxReady('v_' + k); }
  function img2(k) { const im = FXART['v_' + k]; return im._bmp || im; }
  const NAVY = '#16224f', tintCache = {};
  let recentSplats = [];
  function tinted(k, col) {
    const key = k + col; if (tintCache[key]) return tintCache[key]; if (!ok2(k)) return null;
    const im = FXART['v_' + k], c = doc.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight;
    const g = c.getContext('2d'); g.drawImage(im, 0, 0); g.globalCompositeOperation = 'multiply'; g.fillStyle = col; g.fillRect(0, 0, c.width, c.height);
    g.globalCompositeOperation = 'destination-in'; g.drawImage(im, 0, 0);
    return (tintCache[key] = c);
  }
  function cellBlit(c, k, idx, n, x, y, s, a, rot) {
    if (!ok2(k) || a <= 0) return false;
    const im = FXART['v_' + k], cw = im.naturalWidth / n, chh = im.naturalHeight;
    c.save(); c.globalAlpha = clamp(a, 0, 1); c.translate(x, y); if (rot) c.rotate(rot);
    c.drawImage(img2(k), idx * cw, 0, cw, chh, -s / 2, -s / 2 * chh / cw, s, s * chh / cw); c.restore(); return true;
  }
  function rng2(seed) { let s = Math.abs(Math.floor(seed)) % 233280; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
  // SEED SHOWER: a juice splat tinted to the fruit's colour, juice drops and pips / seeds flying like confetti.
  function seedShower(x, y, col, cs, opt) {
    if (reduce || !ensure()) return;
    opt = opt || {};
    // keep it readable when lots of fruit burst at once: past ~12 splats in 300ms, later ones are seeds + drops only
    const tn = now(); recentSplats = recentSplats.filter(function (q) { return tn - q < 300; });
    const noSplat = !!opt.noSplat || recentSplats.length >= 12; if (!noSplat) recentSplats.push(tn);
    const big = opt.big || 1, R = rng2(x * 7 + y * 13 + (opt.salt || 0)), n = Math.round((opt.n || 9) * Math.min(1.6, big));
    const seeds = [];
    for (let i = 0; i < n; i++) { const a = R() * Math.PI * 2, v = cs * (2.0 + R() * 2.6) * Math.sqrt(big); seeds.push({ vx: Math.cos(a) * v, vy: Math.sin(a) * v - cs * 2.4, idx: Math.floor(R() * 13), rot: R() * 6, spin: (R() - .5) * 12, s: cs * (.22 + R() * .12) }); }
    const drops = [];
    for (let i = 0; i < 6; i++) { const a = R() * Math.PI * 2; drops.push({ a: a, d: cs * (.55 + R() * .75) * big, s: cs * (.07 + R() * .07) }); }
    const leaves = [];
    if (opt.leaf) for (let i = 0; i < 2; i++) { const a = R() * Math.PI * 2; leaves.push({ vx: Math.cos(a) * cs * 2.2, vy: Math.sin(a) * cs * 2.2 - cs * 1.5, idx: Math.floor(R() * 6), rot: R() * 6, spin: (R() - .5) * 6 }); }
    const dur = opt.dur || 560, rot0 = R() * 6, chunks = !!opt.chunks;
    add({ mode: 'src', t0: now() + (opt.delay || 0), dur: dur, draw: function (c, p) {
      const t = p * dur / 1000, sk = easeOut(clamp(p / .22, 0, 1)), sa = p < .45 ? 1 : 1 - (p - .45) / .55;
      const sp = noSplat ? null : tinted('splat', col);
      if (noSplat) { } else if (sp) { c.save(); c.globalAlpha = .9 * sa; c.translate(x, y); c.rotate(rot0); const S = cs * 1.3 * big * (.45 + .65 * sk); c.drawImage(sp, -S / 2, -S / 2, S, S); c.restore(); }
      else { c.globalAlpha = .8 * sa; c.fillStyle = col; c.beginPath(); c.arc(x, y, cs * .55 * big * sk, 0, Math.PI * 2); c.fill(); }
      if (chunks) { const ch = tinted('chunks', col); if (ch) { c.save(); c.globalAlpha = clamp(1.2 - p * 1.2, 0, 1); c.translate(x, y + cs * .6 * p * p); c.rotate(-rot0 * .3 + p); const S = cs * (.6 + 1.1 * easeOut(p)) * big; c.drawImage(ch, -S / 2, -S / 2, S, S); c.restore(); } }
      c.lineWidth = Math.max(1, cs * .035); c.strokeStyle = NAVY; c.fillStyle = col;
      drops.forEach(function (d) {
        const k = easeOut(clamp(p / .5, 0, 1)), dx = x + Math.cos(d.a) * d.d * k, dy = y + Math.sin(d.a) * d.d * k + cs * .8 * p * p;
        c.globalAlpha = clamp(1 - Math.max(0, p - .55) / .45, 0, 1); c.beginPath(); c.arc(dx, dy, d.s * (1 - .4 * p), 0, Math.PI * 2); c.fill(); c.stroke();
      });
      const g = cs * 13, sa2 = p < .7 ? 1 : 1 - (p - .7) / .3;
      seeds.forEach(function (q) {
        const sx = x + q.vx * t, sy = y + q.vy * t + .5 * g * t * t;
        if (!cellBlit(c, 'seeds', q.idx, 13, sx, sy, q.s, sa2, q.rot + q.spin * t)) { c.globalAlpha = sa2; c.fillStyle = '#2a1a10'; c.beginPath(); c.ellipse(sx, sy, q.s * .22, q.s * .34, q.rot + q.spin * t, 0, Math.PI * 2); c.fill(); }
      });
      leaves.forEach(function (q) { cellBlit(c, 'leaves', q.idx, 6, x + q.vx * t, y + q.vy * t + .5 * g * .6 * t * t, cs * .42, sa2, q.rot + q.spin * t); });
    } });
  }
  // VINE WHIP: a vine grows from (x0,y0) to (x1,y1), then (optionally) wraps the target fruit and squeezes it.
  function vineLine(x0, y0, x1, y1, cs, opt) {
    if (reduce || !ensure()) return;
    opt = opt || {};
    const dur = opt.dur || 520, wrap = opt.wrap !== false, th = cs * (opt.th || .36), grow = opt.grow || .45;
    const ang = Math.atan2(y1 - y0, x1 - x0), len = Math.hypot(x1 - x0, y1 - y0) || 1;
    add({ mode: 'src', t0: now() + (opt.delay || 0), dur: dur, draw: function (c, p) {
      const reach = easeOut(clamp(p / grow, 0, 1)), a = clamp(p < .8 ? 1 : 1 - (p - .8) / .2, 0, 1), L = len * reach;
      c.save(); c.globalAlpha = a; c.translate(x0, y0); c.rotate(ang);
      if (ok2('vine')) {
        const im = FXART.v_vine, iw = im.naturalWidth, ih = im.naturalHeight, seg = th * iw / ih;
        if (L <= seg * 2.2) c.drawImage(img2('vine'), 0, 0, iw * Math.min(1, L / seg), ih, 0, -th / 2, L, th);
        else { let px = 0; while (px < L - 1) { const w = Math.min(seg, L - px); c.drawImage(img2('vine'), 0, 0, iw * (w / seg), ih, px, -th / 2, w, th); px += seg * .94; } }
      } else {
        c.lineCap = 'round'; c.strokeStyle = NAVY; c.lineWidth = th * .62; c.beginPath(); c.moveTo(0, 0); c.lineTo(L, 0); c.stroke();
        c.strokeStyle = '#3fcf3a'; c.lineWidth = th * .4; c.stroke();
      }
      if (reach < 1 && ok2('bud')) { const im = FXART.v_bud, bs = th * 1.7; c.drawImage(img2('bud'), L - bs * .3, -bs * .5, bs, bs * im.naturalHeight / im.naturalWidth); }
      c.restore();
      if (wrap && reach >= 1) {
        const q = clamp((p - grow) / (1 - grow), 0, 1), sq = 1 - .2 * Math.sin(clamp((q - .25) / .5, 0, 1) * Math.PI);
        const S = cs * 1.2 * (q < .25 ? .55 + 1.8 * q : 1) * sq;
        if (ok2('wreath')) { c.save(); c.globalAlpha = a; c.translate(x1, y1); c.rotate(q * .7); c.drawImage(img2('wreath'), -S / 2, -S / 2, S, S); c.restore(); }
        else { c.globalAlpha = a; c.strokeStyle = NAVY; c.lineWidth = cs * .14; c.beginPath(); c.arc(x1, y1, S * .4, 0, Math.PI * 2); c.stroke(); c.strokeStyle = '#3fcf3a'; c.lineWidth = cs * .08; c.stroke(); }
      }
    } });
  }
  function seedsAt(r, c, col, opt) { if (reduce || !ensure()) return; const g = geo(); if (!g) return; const [x, y] = cell(g, r, c); seedShower(x, y, col || '#ff8a1a', g.cs, opt); }

  // ---------- loop ----------
  function add(e) { if (reduce && !e.always) return; if (E.length >= ECAP) E.shift(); e.t0 = e.t0 || now(); E.push(e); kick(); return e; }
  function spark(p) { if (P.length >= PCAP) P.shift(); p.t0 = p.t0 || now(); P.push(p); kick(); }
  function kick() { if (!raf && cv) raf = root.requestAnimationFrame(loop); }
  function loop(ts) {
    raf = 0;
    const t = now();
    cx.setTransform(DPR, 0, 0, DPR, 0, 0);
    cx.clearRect(0, 0, VW, VH);
    cx.globalAlpha = 1;
    // effects
    for (let i = E.length - 1; i >= 0; i--) {
      const e = E[i], p = (t - e.t0) / e.dur;
      if (p >= 1) { if (e.done) { try { e.done(); } catch (x) { } } E.splice(i, 1); continue; }
      if (p < 0) continue;
      cx.save();
      cx.globalCompositeOperation = e.mode === 'src' ? 'source-over' : 'lighter';
      try { e.draw(cx, p, t); } catch (x) { }
      cx.restore();
    }
    // particles (additive glow sprites)
    cx.save(); cx.globalCompositeOperation = 'lighter';
    const dt = 1 / 60;
    for (let i = P.length - 1; i >= 0; i--) {
      const q = P[i], age = t - q.t0;
      if (age < 0) continue;
      if (age >= q.life) { P.splice(i, 1); continue; }
      const u = age / q.life, s = age / 1000;
      const x = q.x + q.vx * s, y = q.y + q.vy * s + 0.5 * (q.g || 0) * s * s;
      let a = u < .15 ? u / .15 : 1 - (u - .15) / .85; a = Math.max(0, a) * (q.a || 1);
      const sz = q.size * (q.shrink === false ? 1 : (1 - u * .6));
      if (q.star) {
        if (!blit(cx, 'spark', x, y, sz * 2.2, sz * 2.2, a, (q.rot || 0) + s * (q.spin || 0))) {
          cx.globalAlpha = Math.min(1, a); cx.fillStyle = q.col;
          cx.save(); cx.translate(x, y); cx.rotate((q.rot || 0) + s * (q.spin || 0)); starPath(cx, sz * .5, sz * .2); cx.fill(); cx.restore();
        }
        blob(cx, x, y, sz * .9, q.col, a * .5);
      } else if (!(q.shard && blit(cx, 'spark', x, y, sz * 1.8, sz * 1.8, a, q.rot || 0))) blob(cx, x, y, sz, q.col, a);
    }
    cx.restore();
    if (E.length || P.length) kick(); else cx.clearRect(0, 0, VW, VH);
  }
  function starPath(c, R, r) { c.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 - Math.PI / 2, rr = i % 2 ? r : R; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.closePath(); }

  function colOf(i) { return (COL[i] && COL[i][0]) || '#ffffff'; }
  function deep(i) { return (COL[i] && (COL[i][1] || COL[i][0])) || '#ffffff'; }
  function burst(x, y, n, col, speed, size, life, opt) {
    if (reduce) return;
    opt = opt || {};
    // 1.9.521 juice splat in the fruit's own colour (was the pink candy-crystal burst sprite)
    if (ok2('splat')) {
      const tc = Array.isArray(col) ? col[0] : col, r0 = Math.random() * 6;
      add({ mode: 'src', dur: Math.min(480, life || 480), draw: function (c, p) {
        const sp = tinted('splat', tc); if (!sp) return;
        const S = size * (2.2 + 2.4 * easeOut(p));
        c.globalAlpha = (1 - p) * .7; c.translate(x, y); c.rotate(r0 + p * .5); c.drawImage(sp, -S / 2, -S / 2, S, S);
      } });
    } else if (fxReady('burst')) {
      add({ dur: Math.min(520, life || 480), draw: function (c, p) {
        const s = size * (3.2 + 3.8 * easeOut(p));
        blit(c, 'burst', x, y, s * 2, s * 2, (1 - p) * .85, p * 0.5);
      } });
    }
    for (let k = 0; k < n; k++) {
      const a = (opt.even ? k / n * Math.PI * 2 : Math.random() * Math.PI * 2) + (opt.off || 0), v = speed * (.55 + Math.random() * .6);
      spark({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (opt.up || 0), g: opt.g == null ? 260 : opt.g, size: size * (.7 + Math.random() * .6), life: life * (.75 + Math.random() * .5), col: Array.isArray(col) ? col[k % col.length] : col, star: !!opt.star, rot: Math.random() * 6, spin: (Math.random() - .5) * 8, a: opt.a || 1 });
    }
  }
  // soft white flash: rises quickly, fades slowly, and never strobes (min gap between big flashes)
  function flash(x, y, rad, ms, a, col) {
    if (reduce) return;
    add({ dur: ms, draw: function (c, p) { const k = p < .15 ? p / .15 : 1 - (p - .15) / .85; blob(c, x, y, rad * (.7 + .5 * p), col || white, a * k); } });
  }
  function bigFlash(a, ms, col) {
    const t = now(); if (reduce || t - lastFlashAt < 700) return; lastFlashAt = t;
    add({ dur: ms, draw: function (c, p) { const k = p < .22 ? p / .22 : 1 - (p - .22) / .78; c.globalAlpha = Math.min(.5, a) * k; c.fillStyle = col || '#fff6e0'; c.fillRect(0, 0, VW, VH); } });
  }
  function ringWave(x, y, r0, r1, ms, col, w, a, delay) {
    add({ t0: now() + (delay || 0), dur: ms, draw: function (c, p) {
      const r = r0 + (r1 - r0) * easeOut(p);
      const al = (a || .8) * (1 - p);
      if (!blit(c, 'ring', x, y, r * 2.2, r * 2.2, al, p * 0.4)) {
        c.globalAlpha = al; c.strokeStyle = col; c.lineWidth = (w || 6) * (1 - p * .6); c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
      }
    } });
  }

  // ---------- screen shake (on the tray, via the independent `translate` property) ----------
  let shakeUntil = 0;
  function shake(level, ms) {
    if (reduce || !level) return;
    const tray = doc.querySelector('#game .tray'); if (!tray || !tray.animate) return;
    const t = now(); if (t < shakeUntil && level < 3) return;
    if (/shk[123]/.test(tray.className) && level < 3) return;
    const A = [0, 3, 5, 8][Math.min(3, level)], d = ms || 300; shakeUntil = t + d;
    const kf = []; for (let i = 0; i <= 8; i++) { const k = 1 - i / 8; kf.push({ translate: (i === 8 ? 0 : (i % 2 ? -1 : 1) * A * k) + 'px ' + (i === 8 ? 0 : ((i + 1) % 3 - 1) * A * .6 * k) + 'px' }); }
    try { tray.animate(kf, { duration: d, easing: 'linear' }); } catch (e) { }
  }

  // ---------- score numbers (bubbly, float up and fade over 1s) ----------
  function score(text, x, y, colHex, size) {
    const g = geo(); if (!ensure()) return false;
    const px = size || 34;
    add({ always: true, mode: 'src', dur: 1000, draw: function (c, p) {
      const pop = p < .18 ? .6 + .55 * easeOut(p / .18) - .15 * Math.sin(p / .18 * Math.PI * .5) * 0 : 1.05 - .05 * clamp((p - .18) / .2, 0, 1);
      const rise = reduce ? 0 : easeOut(p) * (g ? g.cs * 1.4 : 50);
      c.globalAlpha = p < .6 ? 1 : 1 - (p - .6) / .4;
      c.font = '900 ' + Math.round(px * pop) + 'px ui-rounded, "SF Pro Rounded", system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.lineJoin = 'round'; c.lineWidth = px * .3; c.strokeStyle = 'rgba(255,255,255,.96)'; c.strokeText(text, x, y - rise);
      c.lineWidth = px * .1; c.strokeStyle = 'rgba(120,20,70,.45)'; c.strokeText(text, x, y - rise + 2);
      c.fillStyle = colHex; c.fillText(text, x, y - rise);
    } });
    return true;
  }

  // ---------- beams (striped candies) ----------
  function beam(g, dir, r, c, col, thick, ms) {
    // 1.9.521 VINE WHIP: vines shoot both ways along the striped line (was a bright zap beam).
    if (reduce) return;
    const [x0, y0] = cell(g, r, c), total = ms || 400, half = dir === 'col' ? (g.h || g.w) : g.w, th = .36 * (1 + (Math.max(1, thick) - 1) * .45);
    [1, -1].forEach(function (sgn) { const x1 = dir === 'row' ? x0 + sgn * half : x0, y1 = dir === 'row' ? y0 : y0 + sgn * half; vineLine(x0, y0, x1, y1, g.cs, { dur: total, grow: .5, wrap: false, th: th }); });
  }
  function hitFlashes(g, cells, x0, y0) {
    // 1.9.521 SEED SHOWER on each fruit the vine reaches (was a white flash).
    if (reduce) return;
    cells.slice(0, 6).forEach(function (q, k) {
      const [x, y] = cell(g, q.r, q.c), d = Math.hypot(x - x0, y - y0) / g.w;
      seedShower(x, y, deep(q.color >= 0 ? q.color : 0), g.cs, { delay: d * 200, n: 4, dur: 420, salt: k, noSplat: k % 2 === 1 });
    });
  }

  // ---------- lightning (colour bomb) ----------
  function jag(x0, y0, x1, y1, seed, amp) {
    const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len, segs = Math.max(4, Math.min(12, Math.round(len / (amp * 1.2))));
    let s = seed * 9301 + 49297; const rnd = function () { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    const pts = [[x0, y0]];
    for (let k = 1; k < segs; k++) { const u = k / segs, j = (rnd() - .5) * 2 * amp * Math.sin(Math.PI * u + .2); pts.push([x0 + dx * u + nx * j, y0 + dy * u + ny * j]); }
    pts.push([x1, y1]); return pts;
  }
  // 1.9.599 Rainbow / colour-bomb: a short electric-juice arc jumps to each target. One curve, no extra particles.
  function zapArc(x0, y0, x1, y1, col, delay, cs) {
    if (reduce || !ensure()) return;
    const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    const bend = (cs || 18) * (0.28 + ((Math.abs((x0 * 3 + y1) | 0) % 5) / 5) * 0.35);
    const flip = (((x0 + y0) | 0) % 2) ? 1 : -1;
    const cxp = (x0 + x1) / 2 + nx * bend * flip, cyp = (y0 + y1) / 2 + ny * bend * flip;
    add({ t0: now() + (delay || 0), dur: 360, draw: function (c, p) {
      const u = easeOut(clamp(p / 0.7, 0, 1));
      const fade = p < 0.62 ? 1 : 1 - (p - 0.62) / 0.38;
      c.beginPath();
      const steps = 7;
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * u;
        const ix = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cxp + t * t * x1;
        const iy = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cyp + t * t * y1;
        if (i === 0) c.moveTo(ix, iy); else c.lineTo(ix, iy);
      }
      c.lineCap = 'round';
      c.globalAlpha = 0.38 * fade;
      c.strokeStyle = col;
      c.lineWidth = (cs || 18) * 0.26;
      c.stroke();
      c.globalAlpha = 0.92 * fade;
      c.strokeStyle = '#fff';
      c.lineWidth = Math.max(1.2, (cs || 18) * 0.055);
      c.stroke();
    } });
  }
  // 1.9.599 Striped + wrapped (and stripe + stripe): a cross of soft bloom with a bright core. Drawn, not a particle storm.
  function crossWave(g, r, c, colA, colB, scale) {
    if (reduce || !ensure() || !g) return;
    scale = scale || 1;
    const [x, y] = cell(g, r, c), cs = g.cs;
    const halfW = g.w || 0, halfH = g.h || g.w || 0;
    add({ dur: 500, draw: function (c2, p) {
      const reach = easeOut(clamp(p * 1.35, 0, 1));
      const fade = p < 0.52 ? 1 : 1 - (p - 0.52) / 0.48;
      const hw = halfW * reach, hh = halfH * reach;
      const band = cs * 0.46 * scale, core = cs * 0.05;
      c2.globalAlpha = 0.72 * fade;
      c2.fillStyle = colA;
      c2.fillRect(x - hw, y - band, hw * 2, band * 2);
      c2.fillStyle = colB;
      c2.fillRect(x - band, y - hh, band * 2, hh * 2);
      c2.globalAlpha = 0.95 * fade;
      c2.fillStyle = '#fffaf0';
      c2.fillRect(x - hw, y - core, hw * 2, core * 2);
      c2.fillRect(x - core, y - hh, core * 2, hh * 2);
      blob(c2, x, y, cs * (0.7 + 0.45 * p) * scale, '#fff6c8', 0.5 * fade);
    } });
    burst(x, y, 8, [colA, colB, '#fff'], cs * 2.1, cs * 0.2, 400, { even: true, g: 30, a: 0.85 });
  }
  function bolts(f, targets) {
    // 1.9.599 Electric-juice arcs jump from the colour bomb to each fruit, then that fruit bursts into seeds.
    if (reduce || !ensure()) return;
    const g = geo(); if (!g) return;
    const [x0, y0] = cell(g, f.r, f.c);
    const list = targets.slice(0, 16);
    list.forEach(function (q, k) {
      const [x1, y1] = cell(g, q.r, q.c), col = deep(q.color >= 0 ? q.color : k % 6);
      zapArc(x0, y0, x1, y1, col, k * 14, g.cs);
      seedShower(x1, y1, col, g.cs, { delay: 250 + k * 14, n: 5, dur: 400, salt: k });
    });
    seedShower(x0, y0, '#7ed957', g.cs, { delay: 0, n: 6, dur: 420, leaf: true, big: 1.2 });
  }

  // ---------- one cleared move (called from showStep after the bolts) ----------
  function step(s, i, env) {
    if (!ensure()) return;
    if (env) { N = env.N || N; if (env.COL) COL = env.COL; }
    const g = geo(); if (!g) return;
    const combo = s.combo, comboOwns = combo === 'crisscross' || combo === 'bigcross' || combo === 'bigblast';
    const popped = s.popped || [], many = popped.length;
    const per = many > 24 ? 3 : many > 12 ? 5 : 8, budget = many > 24 ? 70 : 120;
    let used = 0, cxs = 0, cys = 0, n = 0;
    popped.forEach(function (q, k) {
      const [x, y] = cell(g, q.r, q.c); cxs += x; cys += y; n++;
      // flash white for 50ms, then glow particles in the candy's colour
      if (!reduce && k < 24) add({ dur: 130, draw: function (c, p) { blob(c, x, y, g.cs * .7, white, p < .4 ? .6 : .6 * (1 - (p - .4) / .6)); } });
      if (q.color >= 0 && used < budget) { const m = Math.min(per, budget - used); used += m; const col = colOf(q.color); burst(x, y, m, [col, white, col], g.cs * 3.2, g.cs * .34, 600, { up: g.cs * .6, g: g.cs * 5 }); }
    });
    // striped blasts
    (s.fired || []).forEach(function (f) {
      const col = f.s === 'b' ? white : deep((popped.find(function (q) { return q.r === f.r && q.c === f.c; }) || {}).color >= 0 ? popped.find(function (q) { return q.r === f.r && q.c === f.c; }).color : (f.color >= 0 ? f.color : 0));
      const [fx0, fy0] = cell(g, f.r, f.c);
      if ((f.s === 'row' || f.s === 'col') && !comboOwns) {
        beam(g, f.s, f.r, f.c, col, 1);
        hitFlashes(g, popped.filter(function (q) { return f.s === 'row' ? q.r === f.r : q.c === f.c; }), fx0, fy0);
      } else if (f.s === 'w' && combo !== 'bigblast') wrapped(g, f, col);
    });
    // score number, bubbly, in the colour of the biggest match
    if (n && s.points) {
      const c0 = popped.find(function (q) { return q.color >= 0; });
      score('+' + s.points, cxs / n, cys / n, c0 ? (COL[c0.color][1] || '#ff4f9a') : '#ff4f9a', clamp(26 + Math.min(12, many), 26, 40));
    }
    return true;
  }
  // wrapped: swell + white flash, 3x3 burst, a pause, a second 3x3 burst, 300ms shake
  function wrapped(g, f, col) {
    if (reduce) return;
    const [x, y] = cell(g, f.r, f.c), big = f.big ? 1.5 : 1;
    flash(x, y, g.cs * 1.1, 160, .6);
    [0, 1].forEach(function (k) {
      const dly = 150 + k * 300;   // burst, pause, burst
      add({ t0: now() + dly, dur: 300, draw: function (c, p) {
        const R = g.cs * 1.5 * big * (.5 + .5 * easeOut(p)), a = 1 - p;
        const gr = c.createRadialGradient(x, y, 0, x, y, R * 1.3); gr.addColorStop(0, 'rgba(255,255,255,.8)'); gr.addColorStop(.45, col + 'cc'); gr.addColorStop(1, col + '00');
        c.globalAlpha = .75 * a; c.fillStyle = gr; c.fillRect(x - R * 1.3, y - R * 1.3, R * 2.6, R * 2.6);
      } });
      seedShower(x, y, col, g.cs, { delay: dly, big: 1.5 * big, n: 12, dur: 520, leaf: k === 1, chunks: k === 0, salt: k }); // 1.9.521 SEED SHOWER
      ringWave(x, y, g.cs * .4, g.cs * 1.9 * big, 420, k ? white : col, g.cs * .16, .7, dly);
    });
    setTimeout(function () { shake(2, 300); }, 150);
  }

  // ---------- big combos ----------
  function combo(k, at, env) {
    if (reduce || !ensure()) return;
    if (env) { N = env.N || N; if (env.COL) COL = env.COL; }
    const g = geo(); if (!g) return;
    const a = at || { r: (N / 2) | 0, c: (N / 2) | 0 }, [x, y] = cell(g, a.r, a.c), col = '#ffd45c';
    if (k === 'crisscross') { crossWave(g, a.r, a.c, '#ff8ad8', '#6ed0ff', 1); flash(x, y, g.cs * 1.6, 420, .5); shake(2, 320); }
    else if (k === 'bigcross') { crossWave(g, a.r, a.c, '#ffb347', '#fff1a8', 1.35); flash(x, y, g.cs * 2.2, 460, .5); ringWave(x, y, g.cs, g.cs * 4, 520, white, g.cs * .3, .6); shake(3, 420); }
    else if (k === 'bigblast') { wrapped(g, { r: a.r, c: a.c, big: true }, '#ff9a4a'); flash(x, y, g.cs * 2.6, 520, .5); shake(3, 420); }
    else if (k === 'sugarstorm') {
      bigFlash(.36, 520);
      for (let w = 0; w < 3; w++) ringWave(x, y, g.cs, g.w * 1.05, 720, ['#ffffff', '#ffd45c', '#7ed957'][w], g.cs * .5, .6, w * 110);
      for (let s2 = 0; s2 < 6; s2++) seedShower(g.x + g.w * (.2 + .6 * ((s2 * 37) % 10) / 10), g.y + g.h * (.2 + .6 * ((s2 * 53) % 10) / 10), colOf(s2), g.cs, { delay: s2 * 70, n: 8, dur: 520, salt: s2 });
      flash(x, y, g.cs * 3, 620, .45); shake(3, 520);
    } else { flash(x, y, g.cs * 2.2, 440, .5, colOf(0)); ringWave(x, y, g.cs, g.cs * 4.4, 520, white, g.cs * .25, .6); }
  }

  // ---------- 1.9.521 small fruit hammer: tap (crack) ... tap (smash) ----------
  function hammer(r, c, opt) {
    return new Promise(function (resolve) {
      if (reduce || !ensure()) return resolve();
      const g = geo(); if (!g) return resolve();
      opt = opt || {};
      const [x, y] = cell(g, r, c), cs = g.cs, total = 620, hit1 = 190, hit2 = 400, S = cs * 1.15;
      const col = opt.color >= 0 ? deep(opt.color) : '#ffb020';
      // 1.9.566 Juicer: the juicer art presses straight down onto the fruit twice (was a swinging hammer).
      const jw = cs * 1.05, jh = jw * (272 / 260);
      const pressAt = function (tt) {            // 0 = lifted, 1 = pressed onto the fruit
        if (tt < hit1) return Math.pow(tt / hit1, 2);
        if (tt < hit1 + 80) return 1 - .55 * easeOut((tt - hit1) / 80);
        if (tt < hit2) return .45 + .55 * Math.pow((tt - hit1 - 80) / (hit2 - hit1 - 80), 2);
        return 1 - .35 * easeOut(clamp((tt - hit2) / 160, 0, 1));
      };
      const snd = function (v) { try { if (opt.sound !== false && root.PixFx) root.PixFx.play('pop', { soundOn: opt.soundOn !== false, vol: v, gap: 100 }); } catch (e) { } };
      let done = false, h1 = false;
      add({ mode: 'src', dur: total, draw: function (cc, p) {
        const tt = p * total;
        if (tt >= hit1 && tt < hit2 + 70 && ok2('crack')) {
          const k = easeOut(clamp((tt - hit1) / 70, 0, 1)), a = tt > hit2 ? 1 - (tt - hit2) / 70 : 1, Sz = cs * .95 * (.7 + .3 * k);
          cc.save(); cc.globalAlpha = clamp(a, 0, 1); cc.drawImage(img2('crack'), x - Sz / 2, y - Sz / 2, Sz, Sz); cc.restore();
        }
        const out = tt > hit2 + 90 ? 1 - (tt - hit2 - 90) / (total - hit2 - 90) : 1;
        const a = clamp(Math.min(out, tt / 60), 0, 1);
        const k = pressAt(tt), lift = (1 - k) * cs * .55;
        const sq = k > .92 ? 1 - (k - .92) * .6 : 1;   // small squash on contact
        cc.save(); cc.globalAlpha = a; cc.translate(x, y + cs * .46 - lift);
        cc.rotate((1 - k) * -.12);
        cc.scale(1 + (1 - sq) * .5, sq);
        if (ok2('hammer')) cc.drawImage(img2('hammer'), -jw / 2, -jh, jw, jh);
        else { cc.fillStyle = '#ff8a1f'; cc.beginPath(); cc.ellipse(0, -jh * .25, jw * .45, jh * .22, 0, 0, Math.PI * 2); cc.fill(); cc.fillStyle = '#ffe08a'; cc.beginPath(); cc.moveTo(0, -jh); cc.lineTo(jw * .3, -jh * .45); cc.lineTo(-jw * .3, -jh * .45); cc.closePath(); cc.fill(); }
        cc.restore();
        if (tt >= hit1 && !h1) { h1 = true; snd(.2); shake(1, 120); }
        if (tt >= hit2 && !done) impact();
      } });
      function impact() {
        done = true;
        seedShower(x, y, col, cs, { big: 1.25, n: 10, dur: 540, chunks: true, leaf: false });
        shake(2, 260);
        snd(.28);
        resolve();
      }
      setTimeout(function () { if (!done) { done = true; resolve(); } }, hit2 + 60);
    });
  }

  // ---------- orbs that fly along a curve and trail sparkles ----------
  function fly(x0, y0, x1, y1, col, ms, bend, onArrive, delay, size) {
    if (reduce) { if (onArrive) onArrive(); return; }
    const cxp = (x0 + x1) / 2 + bend, cyp = (y0 + y1) / 2 - Math.abs(bend) * .6 - 30;
    let last = 0;
    add({ t0: now() + (delay || 0), dur: ms, done: onArrive, draw: function (c, p, t) {
      const u = easeIn(p) * .5 + p * .5, ix = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * cxp + u * u * x1, iy = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * cyp + u * u * y1;
      blob(c, ix, iy, (size || 18) * (1 - p * .3), col, .95); blob(c, ix, iy, (size || 18) * .5, white, .9);
      if (t - last > 34) { last = t; spark({ x: ix, y: iy, vx: (Math.random() - .5) * 40, vy: (Math.random() - .5) * 40 + 20, g: 60, size: (size || 18) * .6, life: 420, col: Math.random() < .5 ? col : white, star: Math.random() < .4, rot: Math.random() * 6, spin: 4 }); }
    } });
  }
  function el(q) { const e = doc.querySelector(q); if (!e) return null; const r = e.getBoundingClientRect(); return r.width ? [r.left + r.width / 2, r.top + r.height / 2] : null; }
  // cleared goal items fly to the goal counter in the HUD
  function goal(items, env) {
    if (reduce || !items || !items.length || !ensure()) return;
    if (env) { N = env.N || N; if (env.COL) COL = env.COL; }
    const g = geo(); if (!g) return;
    const to = el('.cd-item[data-kind="collect"] .cd-icon') || el('.cd-item .cd-icon') || el('#cditems');
    if (!to) return;
    items.slice(0, 5).forEach(function (q, k) {
      const [x, y] = cell(g, q.r, q.c), col = q.col || colOf(q.color);
      fly(x, y, to[0], to[1], col, 620 + k * 30, (k % 2 ? 1 : -1) * 50 + (to[0] - x) * .15, function () { flash(to[0], to[1], 22, 260, .7, col); burst(to[0], to[1], 4, [col, white], 70, 10, 360, { g: 80 }); }, k * 55, 16);
    });
  }
  // Sugar Crush: a leftover move leaves the Moves counter and turns a candy into a special
  function grant(r, c, col) {
    if (reduce || !ensure()) return;
    const g = geo(), from = el('#movecount') || el('#moves'); if (!g || !from) return;
    const [x, y] = cell(g, r, c);
    fly(from[0], from[1], x, y, col || '#ffd45c', 360, (x - from[0]) * .25 + 40, function () { flash(x, y, g.cs * 1.2, 300, .8, col || '#ffd45c'); burst(x, y, 10, [col || '#ffd45c', white], g.cs * 3, g.cs * .28, 460, { even: true, star: true }); }, 0, 20);
  }
  // star on the end card: soft white flash + 360 degree stardust
  function star(elm) {
    if (reduce || !ensure() || !elm) return;
    const r = elm.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    flash(x, y, 46, 320, .8, '#fff4c2');
    burst(x, y, 20, ['#ffe066', white, '#ffb3d1', '#ffd45c'], 210, 16, 780, { even: true, star: true, g: 120 });
    ringWave(x, y, 8, 54, 420, '#fff4c2', 4, .7);
  }

  // ---------- ambient layer: regional sky behind the board, two parallax depths ----------
  let am = null, actx = null, bub = [], amLast = 0, amRaf = 0;
  const AMB_RAY = {
    blossom: 'rgba(255,214,230,.16)',
    snow: 'rgba(230,244,255,.18)',
    coast: 'rgba(190,245,255,.16)',
    sun: 'rgba(255,236,170,.18)',
    meadow: 'rgba(255,248,214,.16)'
  };
  function ambSky() {
    const sky = doc.body && doc.body.dataset && doc.body.dataset.sky598;
    return AMB_RAY[sky] ? sky : 'meadow';
  }
  function ambInit() {
    if (am || reduce) return;
    am = doc.createElement('canvas'); am.id = 'srfxamb'; am.setAttribute('aria-hidden', 'true');
    am.style.cssText = 'position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:1;pointer-events:none;display:none;';
    doc.body.appendChild(am); actx = am.getContext('2d');
    am.width = Math.round((root.innerWidth || 360) / 2); am.height = Math.round((root.innerHeight || 700) / 2);   // half resolution is plenty for soft shapes
    for (let k = 0; k < 14; k++) bub.push({ x: Math.random(), y: Math.random(), r: 4 + Math.random() * 11, v: .01 + Math.random() * .016, ph: Math.random() * 6, z: k % 3 === 0 ? 0 : 1 });
    root.addEventListener('resize', function () { am.width = Math.round(root.innerWidth / 2); am.height = Math.round(root.innerHeight / 2); });
  }
  function ambOn() { return doc.body.classList.contains('ingame') && !doc.hidden && (doc.getElementById('game') || {}).hidden === false; }
  function ambMote(theme, b, x, y, r, t) {
    const far = b.z === 0, a = (far ? .55 : 1) * (theme === 'snow' ? .8 : 1);
    if (theme === 'blossom') {
      actx.save(); actx.translate(x, y); actx.rotate(Math.sin(t * .6 + b.ph) + b.ph);
      actx.globalAlpha = .42 * a; actx.fillStyle = far ? '#ffd0e2' : '#ff8fb8';
      actx.beginPath(); actx.ellipse(0, 0, r * .85, r * .38, 0, 0, 6.3); actx.fill();
      actx.globalAlpha = .7 * a; actx.fillStyle = '#fff';
      actx.beginPath(); actx.ellipse(-r * .15, -r * .05, r * .22, r * .1, -.4, 0, 6.3); actx.fill();
      actx.restore();
    } else if (theme === 'snow') {
      actx.globalAlpha = .55 * a; actx.fillStyle = '#fff';
      actx.beginPath(); actx.arc(x, y, r * .42, 0, 6.3); actx.fill();
      if (!far) {
        actx.globalAlpha = .35 * a; actx.strokeStyle = '#fff'; actx.lineWidth = 1;
        actx.beginPath(); actx.moveTo(x - r * .7, y); actx.lineTo(x + r * .7, y); actx.moveTo(x, y - r * .7); actx.lineTo(x, y + r * .7); actx.stroke();
      }
    } else if (theme === 'coast') {
      const tw = .55 + .45 * Math.sin(t * 2.2 + b.ph);
      actx.globalAlpha = .28 * a * tw; actx.fillStyle = far ? 'rgba(255,255,255,.7)' : '#e8fbff';
      actx.beginPath(); actx.arc(x, y, r * .55, 0, 6.3); actx.fill();
      actx.globalAlpha = .8 * a * tw; actx.fillStyle = '#fff';
      actx.beginPath(); actx.arc(x, y, Math.max(1, r * .16), 0, 6.3); actx.fill();
    } else if (theme === 'sun' && !far && (b.ph > 4)) {
      actx.globalAlpha = .22 * (.6 + .4 * Math.sin(t * 3 + b.ph)); actx.fillStyle = '#ffe08a';
      actx.beginPath(); actx.arc(x, y, r * 1.15, 0, 6.3); actx.fill();
      actx.globalAlpha = .85; actx.fillStyle = '#fff8d0';
      actx.beginPath(); actx.arc(x, y, r * .28, 0, 6.3); actx.fill();
    } else {
      actx.globalAlpha = .22 * a; actx.fillStyle = theme === 'sun' ? 'rgba(255,220,120,.75)' : 'rgba(255,255,255,.4)';
      actx.beginPath(); actx.arc(x, y, r * .48, 0, 6.3); actx.fill();
      actx.globalAlpha = .65 * a; actx.fillStyle = '#fff';
      actx.beginPath(); actx.arc(x - r * .12, y - r * .12, r * .12, 0, 6.3); actx.fill();
    }
  }
  function ambTick(ts) {
    amRaf = 0; if (typeof ts !== 'number') ts = now();
    if (!ambOn()) { if (am) am.style.display = 'none'; amRaf = root.setTimeout(ambTick, 900); return; }
    am.style.display = 'block';
    amRaf = root.requestAnimationFrame(ambTick);
    if (ts - amLast < 40) return; amLast = ts;
    const w = am.width, h = am.height, t = ts / 1000, theme = ambSky();
    const fall = theme === 'blossom' || theme === 'snow';
    actx.clearRect(0, 0, w, h);
    actx.save(); actx.globalCompositeOperation = 'lighter';
    const ray = AMB_RAY[theme];
    for (let k = 0; k < 3; k++) {
      const sway = Math.sin(t * (theme === 'coast' ? .07 : .09) + k * 2) * .08;
      const x = (k * .38 + .1 + sway) * w, gr = actx.createLinearGradient(x, 0, x + w * .35, h);
      gr.addColorStop(0, ray); gr.addColorStop(1, 'rgba(255,248,214,0)');
      actx.fillStyle = gr; actx.beginPath(); actx.moveTo(x, 0); actx.lineTo(x + w * .16, 0); actx.lineTo(x + w * .5, h); actx.lineTo(x + w * .2, h); actx.closePath(); actx.fill();
    }
    actx.restore();
    bub.forEach(function (b) {
      const speed = b.v * (b.z === 0 ? .55 : 1) / 22;
      b.y += fall ? speed : -speed;
      if (b.y < -.08) { b.y = 1.06; b.x = Math.random(); }
      if (b.y > 1.08) { b.y = -.06; b.x = Math.random(); }
      const drift = Math.sin(t * (.25 + b.z * .15) + b.ph) * (b.z === 0 ? .012 : .03);
      const x = (b.x + drift) * w, y = b.y * h, r = b.r * (b.z === 0 ? .72 : 1) / 2.15;
      ambMote(theme, b, x, y, r, t);
    });
    actx.globalAlpha = 1;
  }
  function ambient() { if (reduce || am) return; ambInit(); if (am) ambTick(0); }

  // ---------- CSS: elastic Sweet / Tasty / Divine text (0.5 -> 1.2 -> 1.0, hover, then drift up and fade) ----------
  (function css() {
    if (!doc.head) return;
    const s = doc.createElement('style'); s.id = 'srfx-css';
    s.textContent = '@keyframes srfxSpring{0%{transform:translate(-50%,-50%) scale(.5);opacity:0}16%{transform:translate(-50%,-50%) scale(1.2);opacity:1}28%{transform:translate(-50%,-50%) scale(.95)}38%{transform:translate(-50%,-50%) scale(1.04)}46%{transform:translate(-50%,-50%) scale(1)}74%{transform:translate(-50%,-52%) scale(1.01);opacity:1}100%{transform:translate(-50%,-110%) scale(1);opacity:0}}' +
      '.saypop.pop{animation:srfxSpring 1.1s cubic-bezier(.3,.6,.4,1) both}' +
      '@media (prefers-reduced-motion: reduce){.saypop.pop{animation:none}}';
    doc.head.appendChild(s);
  })();

  function start() { try { ambient(); } catch (e) { } }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start); else start();

  // pop curve used by the sprite renderer: flash for ~50ms, then shrink to nothing
  function popScale(p) { if (reduce) return 1 + .3 * p; return p < .22 ? 1 + .1 * (p / .22) : 1.1 * Math.max(0, 1 - (p - .22) / .78); }
  function popAlpha(p) { if (reduce) return 1 - p; return p < .8 ? 1 : 1 - (p - .8) / .2; }

  // ===== 1.9.598 Fruit-specific pops, still inside the 1.9.580 budget: berry droplets, citrus mist
  // rings, melon seeds. One splat and one droplet group per fruit, capped so a phone stays smooth. =====
  let shake580At = -1e9;
  function popKind598(idx) {
    idx = idx | 0;
    if (idx === 1 || idx === 2) return 'citrus';
    if (idx === 3) return 'melon';
    return 'berry';
  }
  function juice580(x, y, col, cs, n, spread, kind) {
    kind = kind || 'berry';
    const drops = [];
    for (let k = 0; k < n; k++) {
      const a = Math.random() * Math.PI * 2;
      const sp = kind === 'citrus' ? (.7 + Math.random() * 1.1) : kind === 'melon' ? (1.3 + Math.random() * 1.8) : (1.6 + Math.random() * 2.2);
      const v = cs * sp * (spread || 1);
      drops.push({
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v - cs * (kind === 'citrus' ? .35 : 1.15),
        r: cs * (kind === 'citrus' ? (.03 + Math.random() * .035) : kind === 'melon' ? (.045 + Math.random() * .04) : (.05 + Math.random() * .07)),
        seed: kind === 'melon' || (kind === 'berry' && k % 3 === 2)
      });
    }
    const grav = kind === 'citrus' ? cs * 2.2 : cs * 9;
    add({ mode: 'src', dur: kind === 'citrus' ? 420 : 520, draw: function (c, p) {
      const t = p * (kind === 'citrus' ? .42 : .52);
      drops.forEach(function (d) {
        const dx = x + d.vx * t, dy = y + d.vy * t + .5 * grav * t * t;
        c.globalAlpha = (1 - p) * (d.seed ? .95 : .88);
        if (d.seed && kind !== 'citrus') {
          c.fillStyle = kind === 'melon' ? '#2a1408' : '#4a1020';
          c.beginPath(); c.ellipse(dx, dy, d.r * .55, d.r * 1.35, Math.atan2(d.vy, d.vx), 0, Math.PI * 2); c.fill();
        } else if (kind === 'citrus') {
          c.fillStyle = 'rgba(255,255,255,.92)';
          c.beginPath(); c.arc(dx, dy, d.r * (1.4 - p * .4), 0, Math.PI * 2); c.fill();
          c.globalAlpha = (1 - p) * .5; c.fillStyle = col;
          c.beginPath(); c.arc(dx, dy, d.r * 2.1, 0, Math.PI * 2); c.fill();
        } else {
          c.fillStyle = col;
          c.beginPath(); c.ellipse(dx, dy, d.r * .72, d.r * 1.35, Math.atan2(d.vy + grav * t, d.vx) + Math.PI / 2, 0, Math.PI * 2); c.fill();
        }
      });
    } });
  }
  function splat580(x, y, col, cs, big, kind) {
    kind = kind || 'berry';
    add({ mode: 'src', dur: big ? 460 : 340, draw: function (c, p) {
      if (kind === 'citrus') {
        const R = cs * (big ? 1.15 : .72) * (.35 + .85 * easeOut(Math.min(1, p * 1.6)));
        c.globalAlpha = (1 - p) * .75;
        c.strokeStyle = col; c.lineWidth = Math.max(1.25, cs * (big ? .09 : .06) * (1 - p * .5));
        c.beginPath(); c.arc(x, y, R, 0, Math.PI * 2); c.stroke();
        c.globalAlpha = (1 - p) * .28; c.fillStyle = '#fff';
        c.beginPath(); c.arc(x, y, R * .72, 0, Math.PI * 2); c.fill();
        return;
      }
      const R0 = cs * (big ? .62 : .40) * (.5 + .7 * easeOut(Math.min(1, p * 2.2)));
      c.globalAlpha = (1 - p) * (kind === 'melon' ? .45 : (big ? .75 : .6));
      c.fillStyle = kind === 'melon' ? '#fff6d8' : col;
      c.beginPath(); c.ellipse(x, y, R0 * (kind === 'melon' ? 1.25 : 1.15), R0 * .78, 0, 0, Math.PI * 2); c.fill();
      const n = kind === 'melon' ? 4 : 5;
      for (let k = 0; k < n; k++) {
        const a = k * (Math.PI * 2 / n) + .4, d = R0 * (1.05 + .45 * p);
        if (kind === 'melon') {
          c.globalAlpha = (1 - p) * .9; c.fillStyle = '#2a1408';
          c.beginPath(); c.ellipse(x + Math.cos(a) * d, y + Math.sin(a) * d * .75, R0 * .1, R0 * .18, a, 0, Math.PI * 2); c.fill();
        } else {
          c.fillStyle = col;
          c.beginPath(); c.arc(x + Math.cos(a) * d, y + Math.sin(a) * d * .8, R0 * .22 * (1 - p * .5), 0, Math.PI * 2); c.fill();
        }
      }
    } });
  }
  function squashStep580(s, i, env) {
    try {
      if (reduce || !ensure()) return;
      if (env) { N = env.N || N; if (env.COL) COL = env.COL; }
      const g = geo(); if (!g) return;
      const popped = s.popped || [], cs = g.cs;
      const many = popped.length, per = many > 18 ? 2 : 3;
      popped.slice(0, 20).forEach(function (q) {
        if (!(q.color >= 0)) return;
        const [x, y] = cell(g, q.r, q.c), col = colOf(q.color), kind = popKind598(q.color);
        splat580(x, y, col, cs, false, kind);
        juice580(x, y, col, cs, per, 1, kind);
      });
      const fired = s.fired || [];
      fired.slice(0, 6).forEach(function (f) {
        const [x, y] = cell(g, f.r, f.c);
        const q0 = popped.find(function (q) { return q.r === f.r && q.c === f.c && q.color >= 0; }) || popped.find(function (q) { return q.color >= 0; });
        const col = q0 ? colOf(q0.color) : '#ffb020';
        const kind = q0 ? popKind598(q0.color) : 'citrus';
        splat580(x, y, col, cs, true, kind);
        juice580(x, y, col, cs, kind === 'citrus' ? 8 : 10, 1.6, kind);
        ringWave(x, y, cs * .6, cs * (f.s === 'w' || f.s === 'b' ? 3.4 : 2.6), 460, col, cs * .22, .7);
      });
      const combo = s.combo, cas = (s.cascade | 0) || ((i | 0) + 1);
      const big = !!combo || fired.length >= 2 || many >= 12 || cas >= 3;
      const t = now();
      if (big && t - shake580At > 450) { shake580At = t; shake(combo || many >= 16 ? 2 : 1, 260); }
    } catch (e) { }
  }
  root.SugarRushFX = { squashStep580: squashStep580, on: true, version: '1.9.599', step: step, combo: combo, bolts: bolts, hammer: hammer, seedsAt: seedsAt, seedShower: seedShower, vineLine: vineLine, zapArc: zapArc, crossWave: crossWave, goal: goal, grant: grant, star: star, score: score, shake: shake, popScale: popScale, popAlpha: popAlpha, ambient: ambient,
    _count: function () { return { e: E.length, p: P.length }; } };
})(window);
