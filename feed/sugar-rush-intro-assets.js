/* Sugar Rush open intro assets and playback.
   Play starts unmuted inside the same user gesture as "Play Tutti Fruity Tour".
   If play() with sound is rejected, fall back to muted and unmute on the first touch.
   Every fresh open plays the 7 s Tutti Fruity Tour film with Shane's song (1.9.518-preview; old ~23 s film files kept). Resume plays no intro.
   The film is lazy-loaded and is not service-worker precached. song stays empty:
   audio is already in the video. */
(function (root) {
  const INTRO = {
    poster: 'img/sugar-rush/tutti-fruity-tour-intro-371aedaf-poster.jpg',
    webm: 'img/sugar-rush/tutti-fruity-tour-intro-3d3d9ea3.webm',
    mp4: 'img/sugar-rush/tutti-fruity-tour-intro-77a3783b.mp4',
    song: '',
    songMp3: '',
    videoHasAudio: true
  };
  root.SUGAR_INTRO = INTRO;

  const SHOP_INTRO = {
    poster: 'img/sugar-rush/sweet-shop-rush-intro-9030f05b-poster.jpg',
    webm: 'img/sugar-rush/sweet-shop-rush-intro-9030f05b.webm',
    mp4: 'img/sugar-rush/sweet-shop-rush-intro-82c6b0d0.mp4',
    song: '',
    songMp3: '',
    videoHasAudio: true
  };
  root.SUGAR_SHOP_INTRO = SHOP_INTRO;

  const MARKET_INTRO = {
    poster: 'img/sugar-rush/island-night-market-intro-9a01c1f8-poster.jpg',
    webm: 'img/sugar-rush/island-night-market-intro-9a01c1f8.webm',
    mp4: 'img/sugar-rush/island-night-market-intro-3ea8a05c.mp4',
    song: '',
    songMp3: '',
    videoHasAudio: true
  };
  root.SUGAR_MARKET_INTRO = MARKET_INTRO;

  const LEAVE_NZ_INTRO = {
    poster: 'img/sugar-rush/leaving-nz-intro-8b496564-poster.jpg',
    webm: 'img/sugar-rush/leaving-nz-intro-8b496564.webm',
    mp4: 'img/sugar-rush/leaving-nz-intro-e463533b.mp4',
    song: '',
    songMp3: '',
    videoHasAudio: true
  };
  root.SUGAR_LEAVE_NZ_INTRO = LEAVE_NZ_INTRO;


  // 1.9.397 Story films at major region gates. Lazy, hashed, not SW-precached.
  // Keys are the first level of the new region (played once on unlock, before the SVG trip).
  const STORY_INTROS = {
    20: { id: 'sydney', label: 'Arriving in Sydney', hash: '6f5ee1d9' },
    34: { id: 'saigon', label: 'Arriving in Saigon', hash: 'ec4ebe81' },
    38: { id: 'delhi', label: 'Arriving in Delhi', hash: 'b467c350' },
    52: { id: 'beijing', label: 'Arriving in Beijing', hash: '4134b57c' },
    67: { id: 'naha', label: 'Arriving in Naha', hash: '01c3c762' },
    71: { id: 'koror', label: 'Arriving in Koror', hash: 'e2c18bb2' },
    76: { id: 'vladivostok', label: 'Arriving in Vladivostok', hash: '605d07ae' },
    87: { id: 'muscat', label: 'Arriving in Muscat', hash: '3c5d1033' },
    // 1.9.501 Later-stage story beats (Rainbow Jar story, S11, S13, S14, S15, S17). Keyed by the level they unlock.
    66: { id: 'haikou-dragon', label: 'The Dragon Dance', hash: '4946d91f' },
    78: { id: 'irkutsk-lanterns', label: 'Lantern Lake', hash: 'ba9d5ee3' },
    84: { id: 'issykkul-sprites', label: "Twinkle's Family", hash: 'a9cd9cf4' },
    90: { id: 'dubai-sundae', label: 'Skyscraper Sundae', hash: '79a3281d' },
    96: { id: 'baghdad-bazaar', label: 'The Candy Bazaar', hash: 'a46d65c7' }
  };
  // 1.9.501 Films that play just BEFORE the film above for the same unlock (S12 before Vladivostok, S16 before Baghdad).
  const STORY_PRE = {
    76: { id: 'kiribati-crab', label: 'The Crab Who Kept the Sparkle', hash: '85d63616' },
    96: { id: 'buraidah-dates', label: 'The Pomegranate Festival', hash: '816f506a' }
  };
  const SUGAR_STORY_INTROS = {};
  Object.keys(STORY_INTROS).forEach(function (n) {
    const row = STORY_INTROS[n];
    const base = 'img/sugar-rush/story-' + row.id + '-' + row.hash;
    SUGAR_STORY_INTROS[n] = {
      poster: base + '-poster.jpg',
      webm: base + '.webm',
      mp4: base + '.mp4',
      song: '',
      songMp3: base + '.mp3',
      videoHasAudio: true,
      label: row.label,
      level: +n
    };
  });
  root.SUGAR_STORY_INTROS = SUGAR_STORY_INTROS;
  const SUGAR_STORY_PRE = {};
  Object.keys(STORY_PRE).forEach(function (n) {
    const row = STORY_PRE[n];
    const base = 'img/sugar-rush/story-' + row.id + '-' + row.hash;
    SUGAR_STORY_PRE[n] = {
      poster: base + '-poster.jpg',
      webm: base + '.webm',
      mp4: base + '.mp4',
      song: '',
      songMp3: base + '.mp3',
      videoHasAudio: true,
      label: row.label,
      level: +n,
      pre: true
    };
  });
  root.SUGAR_STORY_PRE = SUGAR_STORY_PRE;



  function pickIntro() {
    return {
      useLong: true,
      poster: INTRO.poster,
      webm: INTRO.webm,
      mp4: INTRO.mp4,
      song: INTRO.song,
      songMp3: INTRO.songMp3,
      videoHasAudio: !!INTRO.videoHasAudio
    };
  }
  root.sugarIntroPick = pickIntro;

  const STYLE_ID = 'sr-intro-style';
  const CSS = '#sr-open-intro{position:fixed;inset:0;z-index:20000;background:#16010c;display:flex;align-items:center;justify-content:center;color:#fff;overflow:hidden}'
    + '#sr-open-intro[hidden]{display:none!important}'
    + '#sr-open-intro.fade{opacity:0;transition:opacity .4s ease;pointer-events:none}'
    + '#sr-open-intro video,#sr-open-intro .sr-intro-poster{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#16010c}'
    + '#sr-open-intro video{transform:translateZ(0);-webkit-transform:translateZ(0);backface-visibility:hidden;-webkit-backface-visibility:hidden;z-index:0}'
    + '#sr-open-intro .sr-intro-poster{z-index:1}'
    + '#sr-intro-skip{position:absolute;top:max(12px,env(safe-area-inset-top,0px));right:max(12px,env(safe-area-inset-right,0px));z-index:2;min-height:44px;min-width:72px;padding:8px 16px;border:0;border-radius:22px;background:rgba(255,255,255,.92);color:#111;font-weight:800;font-size:16px;cursor:pointer}'
    + '#sr-open-intro audio{display:none}'
    + '#sr-open-intro.sr-intro-still video{visibility:hidden}'
    + '#sr-open-intro .sr-intro-caption{position:absolute;left:0;right:0;bottom:max(28px,env(safe-area-inset-bottom,0px));z-index:2;text-align:center;font-weight:800;font-size:22px;letter-spacing:.02em;text-shadow:0 2px 8px rgba(0,0,0,.55);padding:0 20px;pointer-events:none}';

  function ensureStyle(doc) {
    if (!doc || doc.getElementById(STYLE_ID)) return;
    const s = doc.createElement('style');
    s.id = STYLE_ID;
    s.textContent = CSS;
    (doc.head || doc.documentElement).appendChild(s);
  }

  function fillSources(video, songEl, pick) {
    if (video) {
      video.setAttribute('playsinline', '');
      video.setAttribute('webkit-playsinline', '');
      video.setAttribute('preload', 'auto');
      video.playsInline = true;
      video.poster = pick.poster || '';
      // 1.9.465 List H.264 first. Chrome on Samsung otherwise picks VP9 and
      // the hardware decoder can glitch the bottom half of the frame.
      // 1.9.466 Opening, shop, market and Leave NZ films are Constrained Baseline
      // H.264 with no B-frames (the old High-profile encodes could tear on some phones).
      video.innerHTML = (pick.mp4 ? '<source src="' + pick.mp4 + '" type="video/mp4">' : '')
        + (pick.webm ? '<source src="' + pick.webm + '" type="video/webm">' : '');
      try { video.load(); } catch (e) { }
    }
    if (songEl) {
      const src = (pick.song || '') + '|' + (pick.songMp3 || '');
      if (songEl.getAttribute('data-src') !== src) {
        songEl.setAttribute('data-src', src);
        songEl.innerHTML = (pick.song ? '<source src="' + pick.song + '" type="audio/mp4">' : '')
          + (pick.songMp3 ? '<source src="' + pick.songMp3 + '" type="audio/mpeg">' : '');
        if (!pick.song && !pick.songMp3) songEl.removeAttribute('src');
        try { songEl.load(); } catch (e) { }
      }
    }
  }

  function ensureOverlay(doc, host) {
    let el = doc.getElementById('sr-open-intro');
    if (!el) {
      el = doc.createElement('div');
      el.id = 'sr-open-intro';
      el.setAttribute('role', 'dialog');
      el.setAttribute('aria-label', (window.SR_GAME_NAME || 'Tutti Fruity Tour') + ' intro');
      el.innerHTML = '<video id="sr-intro-video" playsinline webkit-playsinline preload="auto"></video>'
        + '<img class="sr-intro-poster" alt="" aria-hidden="true">'
        + '<button type="button" id="sr-intro-skip">Skip</button>'
        + '<audio id="sr-intro-song" preload="auto"></audio>';
      (host || doc.body || doc.documentElement).appendChild(el);
    }
    return el;
  }

  function startUnmuted(media) {
    if (!media) return Promise.resolve();
    media.muted = false;
    media.defaultMuted = false;
    media.volume = 1;
    try { media.removeAttribute('muted'); } catch (e) { }
    const p = media.play();
    return p && p.catch ? p : Promise.resolve();
  }
  function startMuted(media) {
    if (!media) return Promise.resolve();
    media.muted = true;
    const p = media.play();
    return p && p.catch ? p.catch(function () { }) : Promise.resolve();
  }
  function armUnmute(doc, items) {
    function go() {
      items.forEach(function (m) {
        if (!m) return;
        m.muted = false;
        m.defaultMuted = false;
        m.volume = 1;
        if (m.paused) m.play().catch(function () { });
      });
      doc.removeEventListener('pointerdown', go, true);
      doc.removeEventListener('touchstart', go, true);
      doc.removeEventListener('click', go, true);
      doc.removeEventListener('keydown', go, true);
    }
    doc.addEventListener('pointerdown', go, true);
    doc.addEventListener('touchstart', go, { capture: true, passive: true });
    doc.addEventListener('click', go, true);
    doc.addEventListener('keydown', go, true);
  }
  function tryUnmuted(media) {
    return startUnmuted(media).then(function () { return true; }).catch(function () { return false; });
  }

  function evenPx(n) {
    n = Math.max(2, Math.round(n || 0));
    return n + (n % 2);
  }
  // Size the video box to even pixels that cover the overlay, then let
  // overflow:hidden clip it. Avoids object-fit:cover on the playing film,
  // which Samsung PWAs can tear or leave glitchy in the lower half.
  function fitIntroVideo(overlay, video, win) {
    if (!overlay || !video) return;
    const cw = (win && win.visualViewport && win.visualViewport.width) || overlay.clientWidth || (win && win.innerWidth) || 0;
    const ch = (win && win.visualViewport && win.visualViewport.height) || overlay.clientHeight || (win && win.innerHeight) || 0;
    const vw = video.videoWidth || 720;
    const vh = video.videoHeight || 1280;
    if (!cw || !ch || !vw || !vh) return;
    const scale = Math.max(cw / vw, ch / vh);
    let dw = evenPx(Math.ceil(vw * scale));
    let dh = evenPx(Math.ceil(vh * scale));
    if (dw < cw) dw += 2;
    if (dh < ch) dh += 2;
    video.style.position = 'absolute';
    video.style.inset = 'auto';
    video.style.objectFit = 'fill';
    video.style.width = dw + 'px';
    video.style.height = dh + 'px';
    video.style.left = Math.round((cw - dw) / 2) + 'px';
    video.style.top = Math.round((ch - dh) / 2) + 'px';
    video.style.right = 'auto';
    video.style.bottom = 'auto';
    video.style.transform = 'translateZ(0)';
    video.style.webkitTransform = 'translateZ(0)';
    video.style.backfaceVisibility = 'hidden';
    video.style.webkitBackfaceVisibility = 'hidden';
  }

  root.playSugarIntro = function (opts) {
    opts = opts || {};
    const doc = opts.doc || root.document;
    if (!doc) { if (opts.onDone) opts.onDone(); return { started: false }; }
    const pick = (opts && opts.pick) || pickIntro();
    ensureStyle(doc);
    const overlay = ensureOverlay(doc, opts.host);
    if (opts.label) overlay.setAttribute('aria-label', opts.label);
    const video = overlay.querySelector('video');
    const songEl = overlay.querySelector('audio');
    const poster = overlay.querySelector('.sr-intro-poster');
    const skip = overlay.querySelector('#sr-intro-skip');
    let caption = overlay.querySelector('.sr-intro-caption');
    if (!caption) {
      caption = doc.createElement('div');
      caption.className = 'sr-intro-caption';
      overlay.appendChild(caption);
    }

    let reduced = false;
    try { reduced = !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { }
    const still = !!(opts.honorReduced && (opts.still != null ? opts.still : reduced));
    const wantAudio = !still && opts.musicOn !== false && !opts.muted;
    const story = !!opts.story;

    fillSources(video, songEl, pick);
    if (poster) {
      poster.src = pick.poster || '';
      poster.hidden = !pick.poster;
    }
    if (caption) {
      const cap = still ? (opts.caption || opts.label || pick.label || '') : '';
      caption.textContent = cap;
      caption.hidden = !cap;
    }
    overlay.hidden = false;
    overlay.classList.remove('fade');
    overlay.classList.toggle('sr-intro-still', still);
    function applyFit() { fitIntroVideo(overlay, video, root); }
    try { video.addEventListener('loadedmetadata', applyFit); } catch (e) { }
    try { root.addEventListener('resize', applyFit); } catch (e) { }
    try { if (root.visualViewport) root.visualViewport.addEventListener('resize', applyFit); } catch (e) { }
    applyFit();
    try { video.pause(); video.currentTime = 0; } catch (e) { }
    try { if (songEl) { songEl.pause(); songEl.currentTime = 0; } } catch (e) { }

    const useSong = !still && !!( (pick.song || pick.songMp3) && songEl && !pick.videoHasAudio );
    let done = false;
    let safety = 0;
    function finish() {
      if (done) return;
      done = true;
      if (safety) try { root.clearTimeout(safety); } catch (e) { }
      overlay.classList.add('fade');
      overlay.classList.remove('sr-intro-still');
      try { video.removeEventListener('loadedmetadata', applyFit); } catch (e) { }
      try { root.removeEventListener('resize', applyFit); } catch (e) { }
      try { if (root.visualViewport) root.visualViewport.removeEventListener('resize', applyFit); } catch (e) { }
      try { video.pause(); } catch (e) { }
      try { if (songEl) songEl.pause(); } catch (e) { }
      try {
        root.setTimeout(function () {
          overlay.hidden = true;
          overlay.classList.remove('fade');
        }, 420);
      } catch (e) {
        overlay.hidden = true;
      }
      if (opts.onDone) opts.onDone();
    }

    if (skip) skip.onclick = function (e) { if (e) { e.preventDefault(); e.stopPropagation(); } finish(); };
    overlay.onclick = function (e) {
      if (e && e.target && (e.target.id === 'sr-intro-skip' || (e.target.closest && e.target.closest('#sr-intro-skip')))) return;
      if (story && wantAudio && video && video.muted) {
        startUnmuted(video);
        if (useSong) startUnmuted(songEl);
        return;
      }
      finish();
    };

    // 1.9.397 Story films: reduced-motion is a still poster card (tap or Skip to dismiss).
    if (still) {
      if (poster) poster.hidden = !pick.poster;
      safety = root.setTimeout(finish, opts.safetyMs || 5000);
      return { started: true, finish: finish, pick: pick, still: true };
    }

    video.onended = finish;
    video.onplaying = function () {
      applyFit();
      if (poster) poster.hidden = true;
      if (safety) try { root.clearTimeout(safety); } catch (e) { }
      const left = Math.max(2000, ((video.duration || 5) * 1000) + 2500);
      safety = root.setTimeout(finish, left);
    };
    video.onerror = function () {
      if (poster) poster.hidden = false;
      if (safety) try { root.clearTimeout(safety); } catch (e) { }
      safety = root.setTimeout(finish, pick.poster ? 1200 : 0);
    };

    safety = root.setTimeout(finish, opts.safetyMs || (story ? 12000 : 40000));

    if (!wantAudio) {
      startMuted(video);
      if (useSong) { try { songEl.pause(); } catch (e) { } }
      return { started: true, finish: finish, pick: pick };
    }

    const tasks = [tryUnmuted(video)];
    if (useSong) tasks.push(tryUnmuted(songEl));
    Promise.all(tasks).then(function (oks) {
      if (done) return;
      const ok = oks.every(Boolean) && video && !video.paused && !video.muted && (!useSong || (songEl && !songEl.muted && !songEl.paused));
      if (ok) return;
      startMuted(video);
      if (useSong) startMuted(songEl);
      if (!story) armUnmute(doc, useSong ? [video, songEl] : [video]);
    });

    return { started: true, finish: finish, pick: pick };
  };
})(typeof window !== 'undefined' ? window : this);
