/* Info Book 1.9.360 — shared Pixabay sounds and pictures for Scrabble, Tetris and Sugar Rush.
   Soft, low and brief. Each game passes its own sound-on flag. Pictures are short overlays
   and are shown still (no motion) when the phone asks for reduced motion.
   Sounds and pictures from Pixabay (content licence, free use). */
(function (root) {
  'use strict';
  const d = root.document;
  const BASE = (function () {
    try {
      const s = d && d.currentScript && d.currentScript.src;
      if (s) return s.replace(/[^/]+(?:\?.*)?$/, 'pixfx/');
    } catch (e) { }
    return 'pixfx/';
  })();
  const CLIPS = { whoosh: 'air-whoosh', swoosh: 'slow-swoosh', pop: 'soft-pop', uipop: 'ui-pop' };
  const PIC = { glitter: 'glitter.webp', balloons: 'balloons.webp', cannon: 'confetti-cannon.webp', frame: 'heart-star.webp' };
  const canOgg = (function () {
    try {
      const a = d && d.createElement('audio');
      return !!(a && a.canPlayType && a.canPlayType('audio/ogg; codecs=vorbis'));
    } catch (e) { return false; }
  })();
  const last = { pop: 0, whoosh: 0, swoosh: 0, glitter: 0, celebrate: 0, frame: 0 };
  const GAP = { pop: 240, whoosh: 420, swoosh: 900, glitter: 1400, celebrate: 2000, frame: 2600 };

  function reduced() {
    try { return !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; }
  }
  function gate(key, gap) {
    const t = Date.now();
    if (t - (last[key] || 0) < (gap != null ? gap : (GAP[key] || 300))) return false;
    last[key] = t;
    return true;
  }
  function src(name) { return BASE + CLIPS[name] + (canOgg ? '.ogg' : '.mp3'); }
  function soundOn(opt) {
    if (!opt) return true;
    if (opt.muted) return false;
    if (typeof opt.soundOn === 'boolean') return opt.soundOn;
    return true;
  }
  function play(name, opt) {
    opt = opt || {};
    if (!soundOn(opt) || !CLIPS[name]) return;
    if (name === 'pop' || name === 'uipop') { if (!gate('pop', opt.gap)) return; }
    else if (!gate(name, opt.gap)) return;
    try {
      const a = new root.Audio(src(name));
      const def = (name === 'pop' || name === 'uipop') ? 0.36 : 0.30;
      a.volume = Math.max(0, Math.min(1, opt.vol != null ? opt.vol : def));
      const p = a.play();
      if (p && p.catch) p.catch(function () { });
    } catch (e) { }
  }
  function layer(host) {
    if (!d) return null;
    if (host) {
      let l = host.querySelector(':scope > .pixfx-host');
      if (!l) {
        l = d.createElement('div');
        l.className = 'pixfx-host';
        l.setAttribute('aria-hidden', 'true');
        l.style.cssText = 'position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:1;';
        host.insertBefore(l, host.firstChild);
      }
      return l;
    }
    let l = d.getElementById('pixfxl');
    if (!l) {
      l = d.createElement('div');
      l.id = 'pixfxl';
      l.setAttribute('aria-hidden', 'true');
      l.style.cssText = 'position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:240;';
      (d.body || d.documentElement).appendChild(l);
    }
    return l;
  }
  function img(file, css) {
    const el = d.createElement('img');
    el.src = BASE + file;
    el.alt = '';
    el.draggable = false;
    el.style.cssText = 'position:absolute;pointer-events:none;user-select:none;-webkit-user-select:none;' + css;
    return el;
  }
  function animate(el, frames, opt) {
    const host = layer(opt && opt.host); if (!host || !el) return;
    host.appendChild(el);
    const done = function () { if (el && el.parentNode) el.parentNode.removeChild(el); };
    const reduce = reduced();
    if (reduce || !el.animate) {
      el.style.opacity = '1';
      setTimeout(done, (opt && opt.reduceMs) || 700);
      return;
    }
    try {
      const a = el.animate(frames, Object.assign({ fill: 'forwards' }, opt));
      a.onfinish = done; a.oncancel = done;
    } catch (e) { setTimeout(done, 800); }
  }
  function glitter(opt) {
    opt = opt || {};
    if (!gate('glitter', opt.gap) || !d) return;
    const el = img(PIC.glitter, 'left:50%;top:44%;width:min(100vw,520px);transform:translate(-50%,-50%);opacity:0;');
    animate(el, [
      { opacity: 0, transform: 'translate(-50%,-50%) scale(.92)' },
      { opacity: 0.92, transform: 'translate(-50%,-52%) scale(1)', offset: 0.2 },
      { opacity: 0.75, offset: 0.62 },
      { opacity: 0, transform: 'translate(-50%,-54%) scale(1.05)' }
    ], { duration: reduced() ? 200 : 1600, easing: 'ease-out', reduceMs: 700 });
  }
  function celebrate(opt) {
    opt = opt || {};
    if (!gate('celebrate', opt.gap) || !d) return;
    const hostOpt = { duration: reduced() ? 400 : 2200, easing: 'ease-out', reduceMs: 800, host: opt.host };
    if (opt.balloons !== false) {
      const b = img(PIC.balloons, 'left:50%;bottom:-6%;width:min(92vw,420px);transform:translateX(-50%);opacity:0;');
      animate(b, [
        { opacity: 0, transform: 'translateX(-50%) translateY(16px) scale(.94)' },
        { opacity: 1, transform: 'translateX(-50%) translateY(-8px) scale(1)', offset: 0.18 },
        { opacity: 1, transform: 'translateX(-50%) translateY(-30px)', offset: 0.7 },
        { opacity: 0, transform: 'translateX(-50%) translateY(-56px) scale(1.04)' }
      ], hostOpt);
    }
    if (opt.cannon === false) return;
    const right = opt.side === 'right';
    const flip = right ? 'scaleX(-1) ' : '';
    const c = img(PIC.cannon, (right ? 'right:-2%;' : 'left:-2%;') + 'bottom:7%;width:min(62vw,280px);opacity:0;transform:' + flip + 'translate(0,0);');
    animate(c, [
      { opacity: 0, transform: flip + 'translate(14px,16px) rotate(-6deg)' },
      { opacity: 1, transform: flip + 'translate(0,0) rotate(0deg)', offset: 0.16 },
      { opacity: 1, transform: flip + 'translate(-8px,-6px) rotate(-4deg)', offset: 0.3 },
      { opacity: 1, offset: 0.72 },
      { opacity: 0, transform: flip + 'translate(0,12px) rotate(0deg)' }
    ], { duration: reduced() ? 400 : 2000, easing: 'ease-out', delay: reduced() ? 0 : 70, reduceMs: 800, host: opt.host });
  }
  function bestFrame(opt) {
    opt = opt || {};
    if (!gate('frame', opt.gap) || !d) return;
    const wrap = d.createElement('div');
    wrap.style.cssText = 'position:absolute;inset:0;pointer-events:none;display:flex;align-items:center;justify-content:center;';
    const el = img(PIC.frame, 'position:relative;left:auto;top:auto;width:min(88vw,360px);opacity:1;');
    wrap.appendChild(el);
    if (opt.text) {
      const t = d.createElement('div');
      t.textContent = opt.text;
      t.style.cssText = 'position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font:800 20px/1.2 ui-sans-serif,system-ui,sans-serif;color:#3b1d0a;background:rgba(255,252,244,.88);border-radius:999px;padding:8px 14px;text-align:center;max-width:46vw;box-shadow:0 2px 10px rgba(40,20,0,.18);';
      wrap.appendChild(t);
    }
    animate(wrap, [
      { opacity: 0, transform: 'scale(.86)' },
      { opacity: 1, transform: 'scale(1.04)', offset: 0.2 },
      { opacity: 1, transform: 'scale(1)', offset: 0.58 },
      { opacity: 0, transform: 'scale(1.03)' }
    ], { duration: reduced() ? 500 : 2400, easing: 'cubic-bezier(.22,.8,.3,1)', reduceMs: 900 });
  }
  function preload() {
    try {
      Object.keys(CLIPS).forEach(function (k) { const a = new root.Audio(); a.preload = 'auto'; a.src = src(k); });
      Object.keys(PIC).forEach(function (k) { const i = new root.Image(); i.src = BASE + PIC[k]; });
    } catch (e) { }
  }
  if (root.addEventListener) {
    const once = function () { preload(); };
    try {
      root.addEventListener('pointerdown', once, { once: true, passive: true });
      root.addEventListener('keydown', once, { once: true, passive: true });
    } catch (e) { }
  }

  root.PixFx = { play: play, glitter: glitter, celebrate: celebrate, bestFrame: bestFrame, preload: preload, reduced: reduced, version: '1.9.465' };
})(typeof window !== 'undefined' ? window : this);
