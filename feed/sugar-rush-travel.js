/* Sugar Rush travel clip (1.9.367). One code-drawn template for the short trip between countries.
   No video files: every frame is SVG drawn from a few parameters, so a new stage only needs a row in ROUTES.
   Scenes: plane (sky + sea), boat (waves), balloon (mountains), train (hills + rails).
   Tap to skip. Plays once per stage unlock; replay from the map (Trip button). Reduced motion = short still card.
   Sound (optional): the existing slow swoosh only, low. */
(function (root) {
  'use strict';
  if (root.SugarRushTravel) return;
  var doc = root.document;
  var W = 390, H = 780, TILE = 390, DUR = 5200, uid = 0;

  /* ============ CONFIG TABLES (edit these to add or change a clip) ============
     COUNTRIES: flag + short name for the caption. Flag t: 'h' / 'v' stripes, 'disc', 'star', 'canton'.
       c = colours; m = [overlay, colour] ('star' | 'disc' | 'hoist') on top of stripes; mk = canton mark ('cross' | 'star').
     ROUTES: one row per DESTINATION country (or 'From>To' for one special route). Everything is optional.
       ride  : 'plane' | 'boat' | 'balloon' | 'train'      (picks the scene and the vehicle)
       time  : 'day' | 'sunset' | 'dawn' | 'night'          (sky colours)
       caption : text on the banner (default 'Next stop: <country>!')
       landmark: landmark id from the map art (default: that country's landmark)
       flag  : colours that paint the vehicle (default: from the flag)
       dur   : milliseconds (default 5200)   sound: false to keep it silent                     */
  var COUNTRIES = {
    'New Zealand': { t: 'star', c: ['#00247d', '#cc142b'] },
    'Cook Islands': { t: 'star', c: ['#00247d', '#ffffff'] },
    'Tonga': { t: 'canton', c: ['#c10000', '#ffffff', '#c10000'], mk: 'cross' },
    'Samoa': { t: 'canton', c: ['#ce1126', '#002b7f', '#ffffff'] },
    'Australia': { t: 'star', c: ['#00247d', '#ffffff'] },
    'Papua New Guinea': { t: 'h', c: ['#ce1126', '#171717'], m: ['star', '#fcd116'] },
    'Solomon Islands': { t: 'h', c: ['#0051ba', '#215b33'], m: ['star', '#ffffff'] },
    'Vanuatu': { t: 'h', c: ['#d21034', '#009543'], m: ['disc', '#fdce12'] },
    'Fiji': { t: 'canton', c: ['#68bfe5', '#012169', '#c8102e'] },
    'New Caledonia': { t: 'h', c: ['#0035ad', '#ed1c24', '#009543'], m: ['disc', '#fcd116'] },
    'Indonesia': { t: 'h', c: ['#e70011', '#ffffff'] },
    'Vietnam': { t: 'star', c: ['#da251d', '#ffff00'] },
    'Malaysia': { t: 'h', c: ['#cc0001', '#ffffff', '#cc0001', '#ffffff', '#cc0001'], m: ['star', '#ffcc00'] },
    'Thailand': { t: 'h', c: ['#a51931', '#f4f5f8', '#2d2a4a', '#f4f5f8', '#a51931'] },
    'Myanmar': { t: 'h', c: ['#fecb00', '#34b233', '#ea2839'], m: ['star', '#ffffff'] },
    'India': { t: 'h', c: ['#ff9933', '#ffffff', '#138808'], m: ['disc', '#000080'] },
    'Nepal': { t: 'star', c: ['#dc143c', '#ffffff'] },
    'Bangladesh': { t: 'disc', c: ['#006a4e', '#f42a41'] },
    'Sri Lanka': { t: 'canton', c: ['#8d153a', '#00534e', '#ffbe29'] },
    'Singapore': { t: 'h', c: ['#ef3340', '#ffffff'], m: ['disc', '#ffffff'] },
    'Cambodia': { t: 'h', c: ['#032ea1', '#e00025', '#032ea1'], m: ['disc', '#ffffff'] },
    'Philippines': { t: 'h', c: ['#0038a8', '#ce1126'], m: ['star', '#fcd116'] },
    'Laos': { t: 'h', c: ['#ce1126', '#002868', '#ce1126'], m: ['disc', '#ffffff'] },
    'Bhutan': { t: 'h', c: ['#ffd520', '#ff4e12'] },
    'Pakistan': { t: 'canton', c: ['#01411c', '#ffffff', '#01411c'] },
    'Afghanistan': { t: 'v', c: ['#111111', '#c8102e', '#009a00'] },
    'Iran': { t: 'h', c: ['#239f40', '#ffffff', '#da0000'] },
    'Uzbekistan': { t: 'h', c: ['#0099b5', '#ffffff', '#1eb53a'] },
    'Kazakhstan': { t: 'star', c: ['#00afca', '#fec50c'] },
    'China': { t: 'star', c: ['#de2910', '#ffde00'] },
    'Taiwan': { t: 'canton', c: ['#fe0000', '#000095', '#ffffff'] },
    'Japan': { t: 'disc', c: ['#ffffff', '#bc002d'] },
    'South Korea': { t: 'disc', c: ['#ffffff', '#cd2e3a'] },
    'Palau': { t: 'disc', c: ['#4aadd6', '#ffde00'] },
    'Federated States of Micronesia': { t: 'star', c: ['#75b2dd', '#ffffff'], short: 'Micronesia' },
    'Marshall Islands': { t: 'star', c: ['#003893', '#ffffff'] },
    'Nauru': { t: 'h', c: ['#002b7f', '#ffc61e', '#002b7f'], m: ['star', '#ffffff'] },
    'Kiribati': { t: 'h', c: ['#ce1126', '#003f87'], m: ['disc', '#fcd116'] },
    'Russia': { t: 'h', c: ['#ffffff', '#0039a6', '#d52b1e'] },
    'Mongolia': { t: 'v', c: ['#c4272f', '#015197', '#c4272f'] },
    'Kyrgyzstan': { t: 'disc', c: ['#e8112d', '#ffef00'] },
    'Oman': { t: 'h', c: ['#ffffff', '#db161b', '#008000'] },
    'United Arab Emirates': { t: 'h', c: ['#00732f', '#ffffff', '#000000'], m: ['hoist', '#ef3340'], short: 'the UAE' },
    'Saudi Arabia': { t: 'star', c: ['#006c35', '#ffffff'] }
  };
  var ROUTES = {
    'Cook Islands': { ride: 'plane', time: 'day' },
    'Tonga': { ride: 'boat', time: 'day', caption: 'Sailing to Tonga!' },
    'Samoa': { ride: 'boat', time: 'sunset' },
    'Australia': { ride: 'plane', time: 'day' },
    'Papua New Guinea': { ride: 'plane', time: 'dawn' },
    'Solomon Islands': { ride: 'boat', time: 'day' },
    'Vanuatu': { ride: 'boat', time: 'sunset' },
    'Fiji': { ride: 'plane', time: 'day' },
    'New Caledonia': { ride: 'boat', time: 'day' },
    'Indonesia': { ride: 'boat', time: 'dawn' },
    'Vietnam': { ride: 'plane', time: 'sunset' },
    'Malaysia': { ride: 'train', time: 'day' },
    'Thailand': { ride: 'train', time: 'sunset' },
    'Myanmar': { ride: 'train', time: 'day' },
    'India': { ride: 'plane', time: 'dawn' },
    'Nepal': { ride: 'balloon', time: 'day', caption: 'Up, up and away to Nepal!' },
    'Bangladesh': { ride: 'train', time: 'day' },
    'Sri Lanka': { ride: 'boat', time: 'day' },
    'Singapore': { ride: 'plane', time: 'night' },
    'Cambodia': { ride: 'balloon', time: 'dawn' },
    'Philippines': { ride: 'boat', time: 'day' },
    'Laos': { ride: 'train', time: 'day' },
    'Bhutan': { ride: 'balloon', time: 'dawn' },
    'Pakistan': { ride: 'train', time: 'sunset' },
    'Afghanistan': { ride: 'balloon', time: 'sunset' },
    'Iran': { ride: 'plane', time: 'night' },
    'Uzbekistan': { ride: 'train', time: 'day' },
    'Kazakhstan': { ride: 'train', time: 'dawn' },
    'China': { ride: 'train', time: 'sunset' },
    'Taiwan': { ride: 'boat', time: 'day' },
    'Japan': { ride: 'plane', time: 'dawn' },
    'South Korea': { ride: 'plane', time: 'day' },
    'Palau': { ride: 'boat', time: 'day' },
    'Federated States of Micronesia': { ride: 'boat', time: 'sunset' },
    'Marshall Islands': { ride: 'boat', time: 'day' },
    'Nauru': { ride: 'plane', time: 'day' },
    'Kiribati': { ride: 'boat', time: 'dawn' },
    'Russia': { ride: 'plane', time: 'night' },
    'Mongolia': { ride: 'train', time: 'day', caption: 'All aboard for Mongolia!' },
    'Kyrgyzstan': { ride: 'balloon', time: 'day' },
    'Oman': { ride: 'boat', time: 'sunset' },
    'United Arab Emirates': { ride: 'plane', time: 'night' },
    'Saudi Arabia': { ride: 'plane', time: 'sunset' }
  };
  var SCENE_OF = { plane: 'sky', boat: 'sea', balloon: 'peaks', train: 'rail' };
  var PAL = {
    day: { top: '#7fdcff', bot: '#e8fbff', sun: '#ffe66d', glow: '#fff6b8', cloud: '#ffffff', cloud2: '#e4f6ff', sea1: '#3cc4e6', sea2: '#1fa8d0', sea3: '#0f8fbd', foam: '#ffffff', far: '#b9d4f2', far2: '#d6e6fb', mid: '#8fd5a6', near: '#58c27f', near2: '#3fae6b', sunY: 190, moon: 0, ground: '#7bd88f' },
    sunset: { top: '#ff8fbf', bot: '#ffe3b8', sun: '#ffb347', glow: '#ffd9a0', cloud: '#fff0f6', cloud2: '#ffd2e4', sea1: '#58b4ea', sea2: '#3d93d8', sea3: '#2f78c4', foam: '#fff4f8', far: '#d5a0e0', far2: '#efc6f0', mid: '#a8d68a', near: '#74c372', near2: '#58ad63', sunY: 400, moon: 0, ground: '#8fd57c' },
    dawn: { top: '#b4a2ff', bot: '#ffe6f2', sun: '#fff0a6', glow: '#fff7d0', cloud: '#fff7fb', cloud2: '#e9defa', sea1: '#62bfec', sea2: '#459fe0', sea3: '#3584cf', foam: '#ffffff', far: '#c4b6f0', far2: '#e1d8fa', mid: '#a5dcae', near: '#6bc88b', near2: '#52b378', sunY: 380, moon: 0, ground: '#86d99a' },
    night: { top: '#6f7dff', bot: '#d6ccff', sun: '#fff7c2', glow: '#f2eeff', cloud: '#eef0ff', cloud2: '#cfd2fa', sea1: '#4a7de0', sea2: '#3a64c8', sea3: '#2c4fae', foam: '#e9edff', far: '#8e92e8', far2: '#b3b4f2', mid: '#74c9a2', near: '#4fb48b', near2: '#3b9c78', sunY: 190, moon: 1, ground: '#62c595' }
  };
  var FALLBACK = ['#ff4f93', '#22c3e6', '#ffd23f'];

  /* ================= helpers ================= */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function seg(p, a, b) { return clamp((p - a) / (b - a), 0, 1); }
  function eOut(q) { return 1 - Math.pow(1 - q, 3); }
  function eIO(q) { return q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2; }
  function eBack(q) { var c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(q - 1, 3) + c1 * Math.pow(q - 1, 2); }
  function lum(hex) { var n = parseInt(String(hex).replace('#', ''), 16); return (0.299 * (n >> 16 & 255) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255; }
  function shade(hex, k) {
    var n = parseInt(String(hex).replace('#', ''), 16), r = n >> 16 & 255, g = n >> 8 & 255, b = n & 255;
    function f(v) { return clamp(Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k), 0, 255); }
    return '#' + ((1 << 24) + (f(r) << 16) + (f(g) << 8) + f(b)).toString(16).slice(1);
  }
  function accents(colors) {
    var out = [];
    (colors || []).forEach(function (c) { var l = lum(c); if (l > .12 && l < .88 && out.indexOf(c) < 0) out.push(c); });
    for (var i = 0; out.length < 3 && i < FALLBACK.length; i++) if (out.indexOf(FALLBACK[i]) < 0) out.push(FALLBACK[i]);
    return out;
  }
  function starPts(cx, cy, r) {
    var pts = [];
    for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .42 : r; pts.push((cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1)); }
    return pts.join(' ');
  }
  function flagInner(f, w, h) {
    var s = '', c = f.c, i, n = c.length;
    if (f.t === 'h') for (i = 0; i < n; i++) s += '<rect x="0" y="' + (h * i / n).toFixed(1) + '" width="' + w + '" height="' + (h / n + .6).toFixed(1) + '" fill="' + c[i] + '"/>';
    else if (f.t === 'v') for (i = 0; i < n; i++) s += '<rect y="0" x="' + (w * i / n).toFixed(1) + '" height="' + h + '" width="' + (w / n + .6).toFixed(1) + '" fill="' + c[i] + '"/>';
    else if (f.t === 'disc') s += '<rect width="' + w + '" height="' + h + '" fill="' + c[0] + '"/><circle cx="' + w / 2 + '" cy="' + h / 2 + '" r="' + h * .3 + '" fill="' + c[1] + '"/>';
    else if (f.t === 'star') s += '<rect width="' + w + '" height="' + h + '" fill="' + c[0] + '"/><polygon points="' + starPts(w / 2, h / 2 + 1, h * .36) + '" fill="' + c[1] + '"/>';
    else if (f.t === 'canton') {
      var cw = w * .46, ch = h * .56;
      s += '<rect width="' + w + '" height="' + h + '" fill="' + c[0] + '"/><rect width="' + cw + '" height="' + ch + '" fill="' + c[1] + '"/>';
      if (f.mk === 'cross') s += '<rect x="' + (cw / 2 - 2) + '" y="3" width="4" height="' + (ch - 6) + '" fill="' + c[2] + '"/><rect x="4" y="' + (ch / 2 - 2) + '" width="' + (cw - 8) + '" height="4" fill="' + c[2] + '"/>';
      else s += '<polygon points="' + starPts(cw / 2, ch / 2 + .5, ch * .36) + '" fill="' + c[2] + '"/>';
    } else s += '<rect width="' + w + '" height="' + h + '" fill="#ffd1e3"/>';
    if (f.m) {
      if (f.m[0] === 'star') s += '<polygon points="' + starPts(w / 2, h / 2 + 1, h * .3) + '" fill="' + f.m[1] + '"/>';
      else if (f.m[0] === 'disc') s += '<circle cx="' + w / 2 + '" cy="' + h / 2 + '" r="' + h * .2 + '" fill="' + f.m[1] + '"/>';
      else if (f.m[0] === 'hoist') s += '<rect width="' + w * .26 + '" height="' + h + '" fill="' + f.m[1] + '"/>';
    }
    return s;
  }
  function flagSvg(f, x, y, w, h) {
    var id = 'srtvF' + (++uid);
    return '<g transform="translate(' + x + ' ' + y + ')"><clipPath id="' + id + '"><rect width="' + w + '" height="' + h + '" rx="4"/></clipPath><g clip-path="url(#' + id + ')">' + flagInner(f, w, h) + '</g><rect width="' + w + '" height="' + h + '" rx="4" fill="none" stroke="rgba(0,0,0,.22)" stroke-width="1.5"/></g>';
  }
  function cloud(x, y, s, col, col2) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-46 0 Q-58 0 -56 -12 Q-54 -24 -40 -22 Q-38 -40 -18 -38 Q-4 -52 14 -40 Q34 -46 38 -26 Q56 -26 56 -10 Q56 0 44 0 Z" fill="' + col + '"/><path d="M-46 0 Q-58 0 -56 -12 Q-52 -6 -30 -5 Q0 -3 30 -5 Q52 -6 56 -10 Q56 0 44 0 Z" fill="' + col2 + '"/></g>';
  }
  function wave(y, amp, cyc, ph, fill) {
    var d = 'M0 ' + y, x;
    for (x = 0; x <= TILE; x += 10) d += ' L' + x + ' ' + (y + amp * Math.sin(2 * Math.PI * cyc * x / TILE + ph) + amp * .35 * Math.sin(2 * Math.PI * (cyc * 2 + 1) * x / TILE + ph * 1.7)).toFixed(1);
    return '<path d="' + d + ' L' + TILE + ' ' + (H + 40) + ' L0 ' + (H + 40) + ' Z" fill="' + fill + '"/>';
  }
  function hills(y, amp, cyc, ph, fill) { return wave(y, amp, cyc, ph, fill); }
  function mountain(x, base, h, w, col, snow, shadeCol) {
    var top = base - h, cw = w * .5 * .34, yc = top + h * .34;
    return '<path d="M' + (x - w / 2) + ' ' + base + ' L' + x + ' ' + top + ' L' + (x + w / 2) + ' ' + base + ' Z" fill="' + col + '"/>' +
      '<path d="M' + x + ' ' + top + ' L' + (x + w / 2) + ' ' + base + ' L' + (x + w * .08) + ' ' + base + ' Z" fill="' + shadeCol + '" opacity=".35"/>' +
      '<path d="M' + (x - cw) + ' ' + yc + ' L' + x + ' ' + top + ' L' + (x + cw) + ' ' + yc + ' L' + (x + cw * .5) + ' ' + (yc + 8) + ' L' + (x + cw * .1) + ' ' + (yc + 1) + ' L' + (x - cw * .35) + ' ' + (yc + 9) + ' Z" fill="' + snow + '"/>';
  }
  function pine(x, y, s, col) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-2.5" y="-6" width="5" height="10" fill="#8a5a3b"/><path d="M-13 -4 L0 -30 L13 -4 Z M-11 -18 L0 -42 L11 -18 Z" fill="' + col + '"/></g>'; }
  function scrollLayer(speed, bob, inner, extra) {
    return '<g data-sp="' + speed + '" data-bob="' + (bob || 0) + '"' + (extra || '') + '><g>' + inner + '</g><g transform="translate(' + TILE + ' 0)">' + inner + '</g></g>';
  }
  function sparkle(x, y, s, i) { return '<path data-spk="' + i + '" transform="translate(' + x + ' ' + y + ')" d="M0 -' + 9 * s + ' Q1.5 -1.5 ' + 9 * s + ' 0 Q1.5 1.5 0 ' + 9 * s + ' Q-1.5 1.5 -' + 9 * s + ' 0 Q-1.5 -1.5 0 -' + 9 * s + ' Z" fill="#ffd23f" stroke="#fff" stroke-width="1.2" opacity="0"/>'; }

  /* ================= vehicles (origin = centre, facing right) ================= */
  var VEH = {
    plane: function (A) {
      return '<g data-trail="1"><circle cx="-84" cy="4" r="7" fill="#fff" opacity=".8"/><circle cx="-104" cy="5" r="6" fill="#fff" opacity=".6"/><circle cx="-122" cy="6" r="5" fill="#fff" opacity=".45"/><circle cx="-138" cy="6" r="4" fill="#fff" opacity=".3"/></g>' +
        '<path d="M-58 -6 L-74 -34 L-56 -34 L-30 -6 Z" fill="' + A[1] + '" stroke="' + shade(A[1], -.3) + '" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M-6 6 L-34 40 L-14 40 L26 6 Z" fill="' + shade(A[1], -.12) + '" stroke="' + shade(A[1], -.35) + '" stroke-width="2" stroke-linejoin="round"/>' +
        '<ellipse cx="0" cy="0" rx="64" ry="17" fill="#fff" stroke="#c9dbe6" stroke-width="2.2"/>' +
        '<path d="M-58 5 Q0 19 60 5 Q58 13 48 15 Q0 22 -50 13 Z" fill="' + A[0] + '"/>' +
        '<path d="M48 -10 Q72 -4 64 8 Q58 15 46 14 Z" fill="' + A[0] + '" stroke="' + shade(A[0], -.3) + '" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M26 -13 Q42 -15 50 -5 L26 -5 Z" fill="#8fe0ff" stroke="#fff" stroke-width="1.6"/>' +
        '<circle cx="-30" cy="-4" r="4.2" fill="#8fe0ff"/><circle cx="-14" cy="-4" r="4.2" fill="#8fe0ff"/><circle cx="2" cy="-4" r="4.2" fill="#8fe0ff"/>' +
        '<path d="M-14 -3 L-40 -26 L-24 -26 L8 -3 Z" fill="' + A[1] + '" stroke="' + shade(A[1], -.3) + '" stroke-width="2" stroke-linejoin="round" opacity=".0"/>' +
        '<ellipse data-prop="1" cx="70" cy="2" rx="3.4" ry="20" fill="#7d96a6" opacity=".55"/><circle cx="70" cy="2" r="3.6" fill="#47606e"/>';
    },
    boat: function (A) {
      return '<g data-trail="1"><ellipse cx="-70" cy="22" rx="16" ry="5" fill="#fff" opacity=".75"/><ellipse cx="-96" cy="24" rx="12" ry="4" fill="#fff" opacity=".55"/><ellipse cx="-118" cy="25" rx="9" ry="3" fill="#fff" opacity=".4"/></g>' +
        '<line x1="0" y1="-4" x2="0" y2="-104" stroke="#8a5a3b" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M5 -98 L5 -14 L56 -14 Z" fill="#fff" stroke="#dbe9f2" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M-5 -88 L-5 -14 L-46 -14 Z" fill="' + A[1] + '" stroke="' + shade(A[1], -.3) + '" stroke-width="2" stroke-linejoin="round"/>' +
        '<g transform="translate(0 -104)"><path d="M0 0 L26 7 L0 14 Z" fill="' + A[2] + '" stroke="' + shade(A[2], -.3) + '" stroke-width="1.6" stroke-linejoin="round"/></g>' +
        '<path d="M-64 -4 L62 -4 Q58 8 46 24 L-44 24 Q-58 10 -64 -4 Z" fill="' + A[0] + '" stroke="' + shade(A[0], -.3) + '" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<path d="M-60 4 L59 4 L55 10 L-55 10 Z" fill="#fff" opacity=".9"/>' +
        '<circle cx="-24" cy="14" r="4" fill="#fff" stroke="' + shade(A[0], -.3) + '" stroke-width="1.5"/><circle cx="-6" cy="14" r="4" fill="#fff" stroke="' + shade(A[0], -.3) + '" stroke-width="1.5"/><circle cx="12" cy="14" r="4" fill="#fff" stroke="' + shade(A[0], -.3) + '" stroke-width="1.5"/>';
    },
    balloon: function (A) {
      var env = 'M0 -80 C48 -80 58 -30 42 8 C36 22 20 34 9 42 L-9 42 C-20 34 -36 22 -42 8 C-58 -30 -48 -80 0 -80 Z', id = 'srtvB' + (++uid);
      return '<clipPath id="' + id + '"><path d="' + env + '"/></clipPath><path d="' + env + '" fill="' + A[0] + '"/>' +
        '<g clip-path="url(#' + id + ')"><rect x="-60" y="-90" width="26" height="140" fill="' + A[0] + '"/><rect x="-34" y="-90" width="22" height="140" fill="' + A[1] + '"/><rect x="-12" y="-90" width="24" height="140" fill="' + A[2] + '"/><rect x="12" y="-90" width="22" height="140" fill="' + A[1] + '"/><rect x="34" y="-90" width="26" height="140" fill="' + A[0] + '"/>' +
        '<ellipse cx="-22" cy="-42" rx="9" ry="26" fill="#fff" opacity=".28"/></g>' +
        '<path d="' + env + '" fill="none" stroke="' + shade(A[0], -.35) + '" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<path d="M-9 42 L-15 66 M9 42 L15 66 M-3 42 L-6 66 M3 42 L6 66" stroke="#7a5a3e" stroke-width="2" fill="none"/>' +
        '<ellipse data-flame="1" cx="0" cy="50" rx="4" ry="8" fill="#ffb02e" opacity=".95"/>' +
        '<rect x="-19" y="64" width="38" height="25" rx="5" fill="#d79a58" stroke="#8a5a3b" stroke-width="2.4"/><path d="M-19 72 H19 M-19 80 H19 M-7 64 V89 M7 64 V89" stroke="#b97a3e" stroke-width="1.6"/>';
    },
    train: function (A) {
      function wheel(x, y, r) { return '<g transform="translate(' + x + ' ' + y + ')"><g data-wheel="1"><circle r="' + r + '" fill="#3b4251" stroke="#222a36" stroke-width="2"/><circle r="' + r * .55 + '" fill="#8e98a8"/><path d="M0 -' + r * .9 + ' V' + r * .9 + ' M-' + r * .9 + ' 0 H' + r * .9 + '" stroke="#222a36" stroke-width="2.2"/></g></g>'; }
      function car(x, col) {
        return '<g transform="translate(' + x + ' 0)"><rect x="-34" y="-34" width="68" height="44" rx="7" fill="' + col + '" stroke="' + shade(col, -.3) + '" stroke-width="2.4"/><rect x="-34" y="-8" width="68" height="6" fill="#fff" opacity=".85"/>' +
          '<rect x="-27" y="-27" width="14" height="14" rx="3" fill="#bfeaff" stroke="#fff" stroke-width="1.6"/><rect x="-7" y="-27" width="14" height="14" rx="3" fill="#bfeaff" stroke="#fff" stroke-width="1.6"/><rect x="13" y="-27" width="14" height="14" rx="3" fill="#bfeaff" stroke="#fff" stroke-width="1.6"/>' +
          wheel(-20, 14, 9) + wheel(20, 14, 9) + '</g>';
      }
      return car(-170, A[2]) + '<rect x="-100" y="-6" width="12" height="5" fill="#444"/>' + car(-96, A[1]) + '<rect x="-60" y="-6" width="12" height="5" fill="#444"/>' +
        '<g data-smoke="1"><circle cx="40" cy="-70" r="8" fill="#fff" opacity=".8"/><circle cx="40" cy="-70" r="8" fill="#fff" opacity=".8"/><circle cx="40" cy="-70" r="8" fill="#fff" opacity=".8"/><circle cx="40" cy="-70" r="8" fill="#fff" opacity=".8"/></g>' +
        '<path d="M64 12 L84 14 L64 -4 Z" fill="#5b6575" stroke="#222a36" stroke-width="2" stroke-linejoin="round"/>' +
        '<rect x="-4" y="-32" width="66" height="40" rx="8" fill="' + A[0] + '" stroke="' + shade(A[0], -.3) + '" stroke-width="2.4"/>' +
        '<rect x="30" y="-58" width="14" height="28" fill="#3b4251"/><path d="M26 -58 H48 L44 -66 H30 Z" fill="#3b4251"/>' +
        '<circle cx="62" cy="-12" r="6" fill="#fff6c2" stroke="#d9b23b" stroke-width="2"/>' +
        '<rect x="-34" y="-56" width="38" height="66" rx="7" fill="' + A[1] + '" stroke="' + shade(A[1], -.3) + '" stroke-width="2.4"/><rect x="-40" y="-62" width="50" height="9" rx="4" fill="#3b4251"/>' +
        '<rect x="-26" y="-44" width="22" height="20" rx="4" fill="#bfeaff" stroke="#fff" stroke-width="1.6"/><rect x="-34" y="-14" width="96" height="5" fill="#fff" opacity=".85"/>' +
        wheel(-18, 14, 14) + wheel(14, 18, 10) + wheel(44, 18, 10);
    }
  };

  /* fallback landmark if the map art is not loaded */
  function fallbackLm() {
    return '<svg viewBox="0 0 56 72"><ellipse cx="28" cy="67" rx="19" ry="3.4" fill="#1d7d9c" opacity=".2"/><path d="M14 66 L14 32 L28 12 L42 32 L42 66 Z" fill="#ffd1e3" stroke="#e55e95" stroke-width="2"/><path d="M28 12 L28 2" stroke="#e55e95" stroke-width="2"/><path d="M28 2 L38 6 L28 10 Z" fill="#ff4f93"/><rect x="23" y="46" width="10" height="20" rx="5" fill="#e55e95"/></svg>';
  }
  function landmarkSvg(country, id) {
    try {
      var M = root.SugarRushMap;
      if (M && M.landmarkFor) { var s = M.landmarkFor(country, id); if (s) return s; }
    } catch (e) { }
    return fallbackLm();
  }

  /* ================= scenes ================= */
  function skyBase(P, o) {
    var s = '<defs><linearGradient id="srtvSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + P.top + '"/><stop offset="1" stop-color="' + P.bot + '"/></linearGradient>' +
      '<radialGradient id="srtvGlow"><stop offset="0" stop-color="' + P.glow + '" stop-opacity=".9"/><stop offset="1" stop-color="' + P.glow + '" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="' + W + '" height="' + H + '" fill="url(#srtvSky)"/>';
    if (P.moon) {
      for (var i = 0; i < 14; i++) s += '<circle data-star="' + i + '" cx="' + (24 + (i * 97) % 350) + '" cy="' + (190 + (i * 53) % 260) + '" r="' + (1.6 + (i % 3) * .7) + '" fill="#fff" opacity=".8"/>';
      s += '<g data-sun="1"><circle cx="300" cy="' + P.sunY + '" r="64" fill="url(#srtvGlow)"/><circle cx="300" cy="' + P.sunY + '" r="30" fill="' + P.sun + '"/><circle cx="312" cy="' + (P.sunY - 8) + '" r="26" fill="' + P.top + '" opacity=".0"/><circle cx="291" cy="' + (P.sunY + 8) + '" r="5" fill="#f0e29a"/><circle cx="310" cy="' + (P.sunY - 10) + '" r="3.4" fill="#f0e29a"/></g>';
    } else {
      s += '<g data-sun="1"><circle cx="300" cy="' + P.sunY + '" r="82" fill="url(#srtvGlow)"/><circle cx="300" cy="' + P.sunY + '" r="34" fill="' + P.sun + '"/><circle cx="300" cy="' + P.sunY + '" r="34" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="4"/></g>';
    }
    return s;
  }
  var SCENES = {
    sky: function (P, o) {
      return skyBase(P, o) +
        scrollLayer(.28, 2, cloud(60, 250, .8, P.cloud2, P.cloud2) + cloud(250, 330, .6, P.cloud2, P.cloud2) + cloud(340, 215, .5, P.cloud2, P.cloud2)) +
        '<rect y="560" width="' + W + '" height="' + (H - 560) + '" fill="' + P.sea1 + '"/>' +
        scrollLayer(.5, 1.5, '<g fill="' + shade(P.sea2, -.1) + '" opacity=".85"><path d="M30 575 q12 -16 26 0z"/><path d="M215 572 q14 -18 30 0z"/><ellipse cx="120" cy="560" rx="26" ry="5" fill="' + P.near2 + '" opacity=".7"/></g>') +
        '<rect y="590" width="' + W + '" height="' + (H - 590) + '" fill="' + P.sea2 + '"/>' +
        scrollLayer(.7, 1, '<g stroke="' + P.foam + '" stroke-width="3.4" stroke-linecap="round" fill="none" opacity=".75"><path d="M20 610 q8 -6 16 0 q8 6 16 0"/><path d="M160 628 q8 -6 16 0 q8 6 16 0"/><path d="M280 604 q8 -6 16 0 q8 6 16 0"/><path d="M80 660 q8 -6 16 0 q8 6 16 0"/><path d="M230 690 q8 -6 16 0 q8 6 16 0"/><path d="M340 664 q8 -6 16 0 q8 6 16 0"/></g>') +
        '<g data-dest="1">{{DEST}}</g>' +
        scrollLayer(1.3, 3, cloud(70, 700, 1.1, P.cloud, P.cloud2) + cloud(290, 430, .8, P.cloud, P.cloud2)) +
        '<g data-veh="1">{{VEH}}</g>' +
        scrollLayer(1.7, 4, cloud(150, 760, 1.4, P.cloud, P.cloud2) + cloud(350, 520, .9, P.cloud, P.cloud2));
    },
    sea: function (P, o) {
      return skyBase(P, o) +
        scrollLayer(.2, 0, cloud(80, 260, .8, P.cloud, P.cloud2) + cloud(280, 330, .65, P.cloud, P.cloud2)) +
        scrollLayer(.32, 0, '<g fill="' + P.far + '"><path d="M20 520 Q50 472 84 520 Z"/><path d="M230 520 Q268 468 312 520 Z"/></g><g fill="' + P.far2 + '"><path d="M140 520 Q160 496 186 520 Z"/></g>') +
        '<rect y="505" width="' + W + '" height="' + (H - 505) + '" fill="' + P.sea1 + '"/>' +
        scrollLayer(.5, 3, wave(526, 5, 3, 0, P.sea1) + '<g stroke="' + P.foam + '" stroke-width="3" stroke-linecap="round" fill="none" opacity=".7"><path d="M40 548 q8 -6 16 0 q8 6 16 0"/><path d="M230 560 q8 -6 16 0 q8 6 16 0"/></g>') +
        '<g data-dest="1">{{DEST}}</g>' +
        scrollLayer(.8, 4, wave(580, 7, 2, 1.2, P.sea2) + '<g stroke="' + P.foam + '" stroke-width="3.4" stroke-linecap="round" fill="none" opacity=".75"><path d="M110 606 q8 -6 16 0 q8 6 16 0"/><path d="M300 620 q8 -6 16 0 q8 6 16 0"/></g>') +
        '<g data-veh="1">{{VEH}}</g>' +
        scrollLayer(1.2, 5, wave(640, 9, 3, 2.1, P.sea3) + '<g stroke="' + P.foam + '" stroke-width="3.6" stroke-linecap="round" fill="none" opacity=".8"><path d="M60 676 q8 -6 16 0 q8 6 16 0"/><path d="M250 690 q8 -6 16 0 q8 6 16 0"/></g>') +
        scrollLayer(1.8, 7, wave(722, 10, 2, 3.3, shade(P.sea3, -.12)) + '<g stroke="' + P.foam + '" stroke-width="3.6" stroke-linecap="round" fill="none" opacity=".7"><path d="M150 750 q8 -6 16 0 q8 6 16 0"/></g>');
    },
    peaks: function (P, o) {
      var sh = shade(P.far, -.25);
      var far = mountain(70, 560, 250, 210, P.far, '#fff', sh) + mountain(250, 560, 300, 250, P.far, '#fff', sh) + mountain(355, 560, 190, 160, P.far2, '#fff', sh);
      var mid = mountain(30, 600, 170, 190, P.far2, '#fff', sh) + mountain(190, 600, 210, 220, shade(P.far2, -.06), '#fff', sh) + mountain(350, 600, 150, 170, P.far2, '#fff', sh);
      return skyBase(P, o) +
        scrollLayer(.22, 0, cloud(60, 290, .9, P.cloud, P.cloud2) + cloud(300, 250, .7, P.cloud, P.cloud2)) +
        scrollLayer(.28, 0, far) + scrollLayer(.5, 0, mid) +
        scrollLayer(.7, 0, hills(600, 14, 2, .5, P.mid) + pine(60, 626, 1, P.near2) + pine(230, 622, .8, P.near2)) +
        '<g data-dest="1">{{DEST}}</g>' +
        scrollLayer(1.0, 0, hills(650, 18, 1, 2.2, P.near) + pine(120, 690, 1.5, P.near2) + pine(310, 700, 1.9, P.near2) + pine(40, 720, 1.7, P.near2)) +
        scrollLayer(1.5, 2, '<g fill="#fff"><path d="M30 700 q6 -10 14 0 q6 -6 12 0 l-8 3z" opacity="0"/></g>' + cloud(210, 780, 1.2, P.cloud, P.cloud2)) +
        '<g data-veh="1">{{VEH}}</g>' +
        scrollLayer(1.1, 3, '<g fill="none" stroke="#3b4251" stroke-width="3" stroke-linecap="round"><path data-bird="0" d="M60 330 q8 -9 15 0 q7 -9 15 0"/><path data-bird="1" d="M300 440 q6 -7 12 0 q6 -7 12 0"/><path data-bird="2" d="M150 410 q5 -6 10 0 q5 -6 10 0"/></g>');
    },
    rail: function (P, o) {
      var poles = '';
      for (var i = 0; i < 3; i++) poles += '<g transform="translate(' + (50 + i * 130) + ' 0)"><rect x="-3" y="470" width="6" height="150" fill="#8a5a3b"/><rect x="-18" y="476" width="36" height="5" fill="#8a5a3b"/></g>';
      var sleepers = '';
      for (var j = 0; j < 26; j++) sleepers += '<rect x="' + (j * 15 + 3) + '" y="624" width="8" height="12" fill="#9a6b45"/>';
      return skyBase(P, o) +
        scrollLayer(.18, 0, cloud(90, 280, .9, P.cloud, P.cloud2) + cloud(300, 240, .7, P.cloud, P.cloud2)) +
        scrollLayer(.25, 0, hills(470, 30, 1, 0.4, P.far2)) +
        scrollLayer(.45, 0, hills(520, 24, 2, 1.6, P.far)) +
        scrollLayer(.7, 0, hills(566, 16, 2, 3.0, P.mid) + pine(50, 580, .9, P.near2) + pine(205, 578, .75, P.near2) + pine(330, 582, .9, P.near2)) +
        '<g data-dest="1">{{DEST}}</g>' +
        '<rect y="590" width="' + W + '" height="' + (H - 590) + '" fill="' + P.near + '"/>' +
        scrollLayer(1.3, 0, poles) +
        '<rect y="612" width="' + W + '" height="32" fill="' + shade(P.near2, -.1) + '"/>' +
        scrollLayer(1.0, 0, sleepers) +
        '<rect y="620" width="' + W + '" height="5" fill="#9aa4b4"/><rect y="633" width="' + W + '" height="5" fill="#9aa4b4"/>' +
        '<g data-veh="1">{{VEH}}</g>' +
        scrollLayer(1.5, 0, pine(60, 716, 2.2, P.near2) + pine(250, 740, 2.6, P.near2) + hills(742, 8, 2, 1.1, shade(P.near2, -.08)));
    }
  };
  /* where the vehicle sits (x range, y, bob) and where the destination stands, per scene */
  var LAYOUT = {
    sky: { vx0: -150, vx1: 140, vy: 300, bob: 9, rot: 4, dest: [262, 598], lm: 1.9 },
    sea: { vx0: -150, vx1: 130, vy: 572, bob: 6, rot: 3, dest: [268, 548], lm: 1.9 },
    peaks: { vx0: -120, vx1: 120, vy: 360, bob: 12, rot: 3, dest: [268, 626], lm: 2.0 },
    rail: { vx0: -330, vx1: 190, vy: 596, bob: 1.2, rot: 0, vs: .82, dest: [288, 574], lm: 1.9 }
  };

  /* ================= build + render ================= */
  function merge(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }
  function resolve(opt) {
    var to = opt.to, from = opt.from || '';
    var row = merge(merge({ ride: 'plane', time: 'day' }, ROUTES[to] || {}), ROUTES[from + '>' + to] || {});
    row = merge(row, opt.row || {});
    ['ride', 'time', 'caption', 'landmark', 'flag', 'dur', 'sound'].forEach(function (k) { if (opt[k] != null) row[k] = opt[k]; });
    var tc = COUNTRIES[to] || { t: '?', c: FALLBACK }, fc = COUNTRIES[from] || { t: '?', c: FALLBACK };
    row.to = to; row.from = from;
    row.toShort = tc.short || to; row.fromShort = fc.short || from;
    row.caption = row.caption || ('Next stop: ' + row.toShort + '!');
    if (!SCENE_OF[row.ride]) row.ride = 'plane';
    if (!PAL[row.time]) row.time = 'day';
    row.toFlag = tc; row.fromFlag = fc;
    row.colors = accents(row.flag || (COUNTRIES[to] && COUNTRIES[to].c) || []);
    row.dur = row.dur || DUR;
    return row;
  }
  function textFit(str, maxW, maxFs) { var fs = Math.min(maxFs, maxW / Math.max(1, String(str).length * .56)); return Math.round(fs * 10) / 10; }

  function build(opt) {
    var row = resolve(opt), scene = SCENE_OF[row.ride], P = PAL[row.time], L = LAYOUT[scene];
    var uidBase = ++uid;
    var lm = landmarkSvg(row.to, row.landmark);
    lm = lm.replace(/^<svg[^>]*>/, '<svg x="' + (-28 * L.lm) + '" y="' + (-72 * L.lm) + '" width="' + (56 * L.lm) + '" height="' + (72 * L.lm) + '" viewBox="0 0 56 72" overflow="visible">');
    var mound = '<ellipse cx="0" cy="6" rx="104" ry="22" fill="#f6dfa3" stroke="#e8c97e" stroke-width="2"/><ellipse cx="0" cy="-1" rx="92" ry="17" fill="' + P.ground + '" stroke="' + shade(P.ground, -.2) + '" stroke-width="2"/>';
    var pole = '<g transform="translate(52 -2)"><line x1="0" y1="0" x2="0" y2="-92" stroke="#8a5a3b" stroke-width="3.4" stroke-linecap="round"/><circle cx="0" cy="-94" r="3.6" fill="#ffd23f"/><g data-flag="1" transform="translate(2 -90)">' + flagSvg(row.toFlag, 0, 0, 38, 26) + '</g></g>';
    var dest = '<g data-destin="1" transform="translate(' + L.dest[0] + ' ' + L.dest[1] + ')" opacity="0">' + mound + '<g transform="translate(-6 -2)">' + lm + '</g>' + pole +
      sparkle(-52, -118, 1.1, 0) + sparkle(46, -140, 1, 1) + sparkle(-24, -168, .9, 2) + sparkle(84, -96, .8, 3) + '</g>';
    var veh = VEH[row.ride](row.colors);
    var body = SCENES[scene](P, row).replace('{{DEST}}', dest).replace('{{VEH}}', veh);
    var bw = 330, capFs = textFit(row.caption, bw - 36, 27);
    var banner = '<g data-ban="1"><rect x="' + (W / 2 - bw / 2) + '" y="38" width="' + bw + '" height="66" rx="22" fill="#ff4f93" stroke="#fff" stroke-width="5"/><rect x="' + (W / 2 - bw / 2 + 8) + '" y="44" width="' + (bw - 16) + '" height="22" rx="11" fill="#fff" opacity=".18"/>' +
      '<text x="' + W / 2 + '" y="81" text-anchor="middle" font-size="' + capFs + '" font-weight="900" fill="#fff" style="font-family:inherit;paint-order:stroke;stroke:#c92a6d;stroke-width:3px;stroke-linejoin:round">' + esc(row.caption) + '</text></g>';
    var fs2 = textFit(row.fromShort.length > row.toShort.length ? row.fromShort : row.toShort, 100, 14);
    var chip = '<g data-chip="1" opacity="0"><rect x="35" y="116" width="320" height="42" rx="21" fill="#fff" stroke="#ffc0da" stroke-width="3"/>' +
      (row.from ? flagSvg(row.fromFlag, 48, 124, 34, 24) + '<text x="88" y="142" font-size="' + fs2 + '" font-weight="800" fill="#7a2650" style="font-family:inherit">' + esc(row.fromShort) + '</text>' : '') +
      '<text x="' + W / 2 + '" y="143" text-anchor="middle" font-size="18" font-weight="900" fill="#ff4f93" style="font-family:inherit">➜</text>' +
      flagSvg(row.toFlag, 308, 124, 34, 24) + '<text x="300" y="142" text-anchor="end" font-size="' + fs2 + '" font-weight="800" fill="#7a2650" style="font-family:inherit">' + esc(row.toShort) + '</text></g>';
    var hint = '<g data-hint="1" opacity="0"><rect x="125" y="724" width="140" height="32" rx="16" fill="#fff" opacity=".92"/><text x="' + W / 2 + '" y="745" text-anchor="middle" font-size="14" font-weight="800" fill="#d6246e" style="font-family:inherit">Tap to skip ›</text></g>';
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-hidden="true" style="display:block;font-family:inherit">' + body + banner + chip + hint + '</svg>';
    return { row: row, scene: scene, L: L, svg: svg, P: P };
  }

  function mkOverlay(b) {
    var d = doc.createElement('div');
    d.id = 'srtv'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', b.row.caption);
    d.style.cssText = 'position:fixed;inset:0;z-index:100000;background:' + b.P.top + ';display:flex;justify-content:center;touch-action:manipulation;overflow:hidden;cursor:pointer;-webkit-tap-highlight-color:transparent;';
    d.innerHTML = '<div style="position:relative;width:100%;max-width:560px;height:100%;">' + b.svg + '<button type="button" id="srtvSkip" aria-label="Skip the trip" style="position:absolute;right:12px;top:calc(8px + env(safe-area-inset-top,0px));min-height:34px;padding:6px 14px;border:2px solid #fff;border-radius:18px;background:rgba(255,79,147,.92);color:#fff;font:900 13px/1 inherit;font-family:inherit;cursor:pointer;outline:none;">Skip</button></div>';
    return d;
  }

  function attach(d, b) {
    var Q = function (s) { return d.querySelector(s); }, QA = function (s) { return [].slice.call(d.querySelectorAll(s)); };
    var h = {
      layers: QA('[data-sp]'), veh: Q('[data-veh]'), dest: Q('[data-destin]'), flag: Q('[data-flag]'), ban: Q('[data-ban]'), chip: Q('[data-chip]'), hint: Q('[data-hint]'),
      sun: Q('[data-sun]'), spk: QA('[data-spk]'), stars: QA('[data-star]'), prop: Q('[data-prop]'), wheels: QA('[data-wheel]'), smoke: Q('[data-smoke]'), trail: Q('[data-trail]'),
      flame: Q('[data-flame]'), birds: QA('[data-bird]'), root: d
    };
    h.smokeC = h.smoke ? [].slice.call(h.smoke.children) : [];
    h.trailC = h.trail ? [].slice.call(h.trail.children) : [];
    h.trailO = h.trailC.map(function (c) { return parseFloat(c.getAttribute('opacity')) || .6; });
    return h;
  }
  function T(x, y, extra) { return 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')' + (extra || ''); }
  function render(h, b, p) {
    var L = b.L, t = p * b.row.dur / 1000, q = seg(p, .02, .86), S = 1050 * (1 - Math.pow(1 - q, 2));
    var i;
    h.layers.forEach(function (g) {
      var sp = parseFloat(g.getAttribute('data-sp')), bob = parseFloat(g.getAttribute('data-bob')) || 0, off = (S * sp) % TILE;
      g.setAttribute('transform', T(-off, bob * Math.sin(t * 1.7 + sp * 6)));
    });
    if (h.sun) h.sun.setAttribute('transform', T(0, 5 * Math.sin(t * .9)));
    h.stars.forEach(function (s, k) { s.setAttribute('opacity', (.45 + .45 * Math.sin(t * 3 + k * 1.7)).toFixed(2)); });
    // vehicle: glide in, decelerate, gentle bob
    var vq = eOut(seg(p, .02, .84)), vx = L.vx0 + (L.vx1 - L.vx0) * vq, bob = L.bob * Math.sin(t * 2.3) * (1 - .4 * vq), vy = L.vy + bob;
    var rot = L.rot * Math.sin(t * 2.3 + .8);
    if (b.scene === 'sky') { rot -= 4 * (1 - vq) - 2 * seg(p, .7, .9); }
    h.veh.setAttribute('transform', T(vx, vy, ' rotate(' + rot.toFixed(2) + ')' + (L.vs ? ' scale(' + L.vs + ')' : '')));
    if (h.prop) h.prop.setAttribute('transform', 'scale(1 ' + (Math.cos(t * 38) * .6 + .6).toFixed(2) + ') translate(0 0)');
    h.wheels.forEach(function (w) { w.setAttribute('transform', 'rotate(' + ((S * 2.2) % 360).toFixed(1) + ')'); });
    if (h.flame) h.flame.setAttribute('transform', 'translate(0 ' + (50) + ') scale(' + (.85 + .3 * Math.sin(t * 17)).toFixed(2) + ' ' + (.9 + .35 * Math.sin(t * 13 + 1)).toFixed(2) + ') translate(0 -50)');
    h.trailC.forEach(function (c, k) { c.setAttribute('opacity', (h.trailO[k] * (.7 + .3 * Math.sin(t * 4 - k))).toFixed(2)); c.setAttribute('transform', 'translate(' + (-4 * Math.sin(t * 3 + k)).toFixed(1) + ' ' + (3 * Math.sin(t * 2 + k)).toFixed(1) + ')'); });
    h.smokeC.forEach(function (c, k) { var u = ((t * .7 + k / h.smokeC.length) % 1); c.setAttribute('transform', 'translate(' + (-u * 120).toFixed(1) + ' ' + (-u * 30).toFixed(1) + ') scale(' + (.5 + u * 1.3).toFixed(2) + ')'); c.setAttribute('opacity', (.85 * (1 - u)).toFixed(2)); });
    h.birds.forEach(function (bd, k) { bd.setAttribute('transform', T(((t * 40 + k * 90) % 520) - 60 - (k * 90 % 90) * 0, 0, ' scale(1 ' + (.7 + .5 * Math.sin(t * 9 + k)).toFixed(2) + ')')); });
    // destination rises from the horizon
    var dq = seg(p, .52, .84), de = eBack(dq), sc = .55 + .45 * de;
    h.dest.setAttribute('transform', T(L.dest[0], L.dest[1] + (1 - Math.min(1, de)) * 130, ' scale(' + sc.toFixed(3) + ')'));
    h.dest.setAttribute('opacity', clamp(dq * 3, 0, 1).toFixed(2));
    if (h.flag) h.flag.setAttribute('transform', T(2, -90, ' skewY(' + (7 * Math.sin(t * 7)).toFixed(1) + ')'));
    var sk = seg(p, .8, .9);
    h.spk.forEach(function (s, k) {
      var tw = Math.max(0, Math.sin(t * 6 + k * 1.9)), op = sk * tw, tx = s.getAttribute('transform').replace(/ scale.*/, '');
      s.setAttribute('opacity', op.toFixed(2)); s.setAttribute('transform', tx + ' scale(' + (.5 + .7 * tw).toFixed(2) + ') rotate(' + (t * 40).toFixed(0) + ')');
    });
    // banner, route chip, hint
    var bq = eBack(seg(p, .03, .17));
    h.ban.setAttribute('transform', T(0, -120 * (1 - Math.min(bq, 1.0)) + (bq > 1 ? -2 * (bq - 1) * 30 : 0)));
    h.chip.setAttribute('opacity', seg(p, .14, .24).toFixed(2));
    h.hint.setAttribute('opacity', (seg(p, .1, .2) * (1 - seg(p, .84, .94)) * .95).toFixed(2));
  }

  /* ================= playback ================= */
  var current = null;
  function reduced() { try { return !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; } }
  function finishCurrent() { if (current) current.end(); }

  function play(opt) {
    opt = opt || {};
    if (!doc || !opt.to) return Promise.resolve(false);
    finishCurrent();
    var b = build(opt), d = mkOverlay(b), h = attach(d, b), still = opt.still != null ? opt.still : reduced();
    return new Promise(function (resolve) {
      var done = false, raf = 0, t0 = 0, timer = 0;
      function end() {
        if (done) return; done = true;
        try { if (root.SugarRush && root.SugarRush.stopTravelBed) root.SugarRush.stopTravelBed(); } catch (e) { }
        if (raf) root.cancelAnimationFrame(raf); if (timer) clearTimeout(timer);
        doc.removeEventListener('keydown', onKey, true);
        d.style.transition = still ? 'none' : 'opacity .22s'; d.style.opacity = '0';
        setTimeout(function () { try { d.remove(); } catch (e) { } if (current && current.d === d) current = null; resolve(true); }, still ? 0 : 230);
      }
      function onKey(e) { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); end(); } }
      current = { d: d, end: end, h: h, b: b };
      d.addEventListener('click', function (e) { e.preventDefault(); end(); });
      doc.addEventListener('keydown', onKey, true);
      doc.body.appendChild(d);
      if (opt.manual) { render(h, b, opt.p0 != null ? opt.p0 : 0); return; }   // test / capture: caller drives render
      if (b.row.sound !== false && (opt.soundOn == null ? true : opt.soundOn)) { try { if (root.PixFx) root.PixFx.play('swoosh', { soundOn: true, vol: 0.28 }); } catch (e) { } }
      if (opt.musicOn && root.SugarRush && root.SugarRush.startTravelBed) { try { root.SugarRush.startTravelBed(); } catch (e) { } }
      if (still) {
        render(h, b, .93); h.hint.setAttribute('opacity', '0');
        timer = setTimeout(end, opt.stillMs || 2600);
        return;
      }
      d.style.opacity = '0';
      function tick(ts) {
        if (done) return;
        if (!t0) t0 = ts;
        var p = clamp((ts - t0) / b.row.dur, 0, 1);
        d.style.opacity = String(Math.max(0, Math.min(1, p / .05, (1 - p) / .06)));
        render(h, b, p);
        if (p >= 1) { end(); return; }
        raf = root.requestAnimationFrame(tick);
      }
      raf = root.requestAnimationFrame(tick);
    });
  }

  /* ================= stage logic ================= */
  var SEEN_KEY = 'ib-sugar-travel-seen';
  function ls() { try { return root.localStorage; } catch (e) { return null; } }
  function seenMap(tag) { try { return JSON.parse(ls().getItem(SEEN_KEY + (tag || '')) || '{}') || {}; } catch (e) { return {}; } }
  function markSeen(tag, n) { try { var m = seenMap(tag); m[n] = 1; ls().setItem(SEEN_KEY + (tag || ''), JSON.stringify(m)); } catch (e) { } }
  function countryFor(n) { try { return root.SugarRush && root.SugarRush.countryForLevel ? root.SugarRush.countryForLevel(n) : ''; } catch (e) { return ''; } }
  function ctxNow() { try { return (root.SugarRush && root.SugarRush.travelCtx && root.SugarRush.travelCtx()) || {}; } catch (e) { return {}; } }

  /* Called from the win flow when the player moves from level fromN to toN. Plays only when this is a new country,
     the stage has just been unlocked, and the clip has not been seen. The Leaving New Zealand film keeps level 17 until seen. */
  function maybePlay(fromN, toN, ctx) {
    ctx = ctx || ctxNow();
    var from = countryFor(fromN), to = countryFor(toN);
    if (!from || !to || from === to) return Promise.resolve(false);
    if (ctx.open != null && toN < ctx.open) return Promise.resolve(false);
    var NZ = root.SugarRush && root.SugarRush.LEAVE_NZ_LEVEL;
    if (NZ && toN === NZ && ctx.leaveNzPending) return Promise.resolve(false);
    if (seenMap(ctx.tag)[toN]) return Promise.resolve(false);
    markSeen(ctx.tag, toN);
    return play({ from: from, to: to, soundOn: ctx.soundOn, musicOn: ctx.musicOn });
  }
  /* The latest trip the player has unlocked (or the first one if still in New Zealand). */
  function replay() {
    var ctx = ctxNow(), n = Math.max(1, ctx.open || 1), to = countryFor(n), i = n;
    if (!to) return Promise.resolve(false);
    while (i > 1 && countryFor(i - 1) === to) i--;
    // Still in New Zealand: keep the SVG preview of the first overseas hop (Leave NZ film stays on starting level 17).
    if (i <= 1) { var j = n; while (countryFor(j) === to && j < 400) j++; to = countryFor(j); if (!to) return Promise.resolve(false); return play({ from: countryFor(j - 1), to: to, soundOn: ctx.soundOn, musicOn: ctx.musicOn }); }
    // 1.9.397 Prefer the story film for this country's gate, then fall back to the SVG trip.
    if (root.SugarRush && typeof root.SugarRush.replayStoryAt === 'function') {
      return root.SugarRush.replayStoryAt(i).then(function (ok) {
        if (ok) return true;
        return play({ from: countryFor(i - 1), to: to, soundOn: ctx.soundOn, musicOn: ctx.musicOn });
      });
    }
    return play({ from: countryFor(i - 1), to: to, soundOn: ctx.soundOn, musicOn: ctx.musicOn });
  }

  /* Replay button: a small round clapper next to the country arrows on the map (a floating one if that bar never appears). */
  function addReplayButton(force) {
    if (!doc || doc.getElementById('srtvReplay')) return true;
    var nav = doc.getElementById('sr-nav');
    if (!nav && !force) return false;
    var st = doc.createElement('style');
    st.textContent = '#srtvReplay{flex:none;width:40px;height:40px;padding:0;border-radius:50%;border:2px solid #ff8ab8;background:#fff;color:#d6246e;font-size:18px;line-height:1;box-shadow:0 3px 0 #f4a0c4;cursor:pointer}' +
      '#srtvReplay.fl{position:fixed;right:12px;bottom:206px;z-index:21}body:not(.onmap) #srtvReplay.fl{display:none}';
    doc.head.appendChild(st);
    var bt = doc.createElement('button');
    bt.type = 'button'; bt.id = 'srtvReplay'; bt.textContent = '🎬'; bt.setAttribute('aria-label', 'Replay the travel clip'); bt.title = 'Replay trip';
    bt.addEventListener('click', function () { replay(); });
    if (nav) nav.appendChild(bt); else { bt.className = 'fl'; doc.body.appendChild(bt); }
    return true;
  }
  function initReplay() {
    if (addReplayButton(false)) return;
    var n = 0, iv = root.setInterval(function () { n++; if (addReplayButton(n > 30) || n > 40) root.clearInterval(iv); }, 500);
  }
  if (doc) { if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', initReplay); else initReplay(); }

  root.SugarRushTravel = {
    play: play, maybePlay: maybePlay, replay: replay, skip: finishCurrent,
    COUNTRIES: COUNTRIES, ROUTES: ROUTES, PALETTES: PAL, DURATION: DUR,
    // test / capture helpers: build a clip and draw any moment p (0..1)
    _seek: function (p) { if (current) render(current.h, current.b, clamp(p, 0, 1)); },
    _resolve: resolve, version: '1.9.367'
  };
})(window);
