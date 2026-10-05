/* ═══════════════════════════════════════════════════════════════
   KEMET — core runtime
   Router · theme · cinematic transitions · shared visual helpers
   Classic script (works from file:// and any static host).
═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const K = (window.KEMET = window.KEMET || {});
  K.pages = K.pages || {};

  /* ─── ENVIRONMENT / PERFORMANCE TIER ─── */
  const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  const cores = navigator.hardwareConcurrency || 4;
  const mem = navigator.deviceMemory || 4;
  const small = Math.min(window.innerWidth, window.innerHeight) < 600;
  K.env = {
    reduced: mqReduce.matches,
    touch: isTouch,
    mobile: small || isTouch,
    tier: (cores <= 4 || mem <= 2 || small) ? 'low' : (cores <= 8 ? 'mid' : 'high'),
  };
  K.env.dpr = Math.min(window.devicePixelRatio || 1, K.env.tier === 'high' ? 1.75 : K.env.tier === 'mid' ? 1.5 : 1.25);
  mqReduce.addEventListener && mqReduce.addEventListener('change', e => { K.env.reduced = e.matches; document.documentElement.classList.toggle('k-reduced', e.matches); });
  document.documentElement.classList.toggle('k-reduced', K.env.reduced);
  document.documentElement.classList.toggle('k-touch', isTouch);

  /* ─── EVENTS ─── */
  const listeners = {};
  K.on = (ev, fn) => ((listeners[ev] = listeners[ev] || []).push(fn), () => K.off(ev, fn));
  K.off = (ev, fn) => { listeners[ev] = (listeners[ev] || []).filter(f => f !== fn); };
  K.emit = (ev, data) => (listeners[ev] || []).slice().forEach(fn => { try { fn(data); } catch (e) { console.warn('[KEMET]', ev, e); } });

  /* ─── SMALL UTILITIES ─── */
  K.$ = (sel, root) => (root || document).querySelector(sel);
  K.$$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  K.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  K.lerp = (a, b, t) => a + (b - a) * t;
  K.smooth = t => t * t * (3 - 2 * t);
  K.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  K.store = {
    get(k, d) { try { const v = localStorage.getItem('kemet.' + k); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('kemet.' + k, v); } catch (e) { /* private mode */ } },
  };
  K.wait = ms => new Promise(r => setTimeout(r, ms));
  K.yearLabel = y => (y < 0 ? `${Math.abs(Math.round(y)).toLocaleString('en-US')} BCE` : `${Math.round(y)} CE`);

  /* ─── SINGLE ANIMATION LOOP ─── */
  const tasks = new Set();
  let rafId = 0, last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    tasks.forEach(t => { if (t.active) { try { t.fn(dt, now / 1000); } catch (e) { console.warn('[KEMET] loop', e); t.active = false; } } });
    rafId = tasks.size ? requestAnimationFrame(frame) : 0;
  }
  K.loop = fn => {
    const t = { fn, active: true };
    tasks.add(t);
    if (!rafId) { last = performance.now(); rafId = requestAnimationFrame(frame); }
    return { start() { t.active = true; if (!rafId) { last = performance.now(); rafId = requestAnimationFrame(frame); } }, stop() { t.active = false; }, kill() { tasks.delete(t); }, get active() { return t.active; } };
  };

  /* ─── VISIBILITY (render expensive scenes only when on screen) ─── */
  K.whenVisible = (el, onChange, margin) => {
    if (!('IntersectionObserver' in window)) { onChange(true); return () => {}; }
    const io = new IntersectionObserver(es => es.forEach(e => onChange(e.isIntersecting)), { rootMargin: margin || '100px' });
    io.observe(el);
    return () => io.disconnect();
  };

  /* ─── REVEAL ON SCROLL ─── */
  K.reveal = root => {
    const els = K.$$('[data-reveal]:not(.is-in)', root);
    if (!('IntersectionObserver' in window) || K.env.reduced) { els.forEach(e => e.classList.add('is-in')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(e => io.observe(e));
  };

  /* ─── THEME (day / night) ─── */
  K.isDay = () => document.body.classList.contains('day-mode');
  function applyTheme(day, silent) {
    window.isDayMode = day;
    document.body.classList.toggle('day-mode', day);
    const lbl = document.getElementById('dn-label');
    if (lbl) lbl.textContent = day ? 'DAY' : 'NIGHT';
    const dn = document.getElementById('daynight');
    if (dn) { dn.setAttribute('aria-pressed', String(day)); dn.setAttribute('aria-label', day ? 'Day mode active. Switch to night mode' : 'Night mode active. Switch to day mode'); }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', day ? '#E9DCC0' : '#060D1A');
    ['video-night', 'video-day'].forEach(id => { const v = document.getElementById(id); if (v && homeActive()) v.play().catch(() => {}); });
    if (!silent) K.store.set('theme', day ? 'day' : 'night');
    K.emit('theme', day);
  }
  // Global used by the Home markup (onclick="toggleDayNight()")
  window.toggleDayNight = () => applyTheme(!K.isDay());
  K.setTheme = applyTheme;

  /* ─── ROUTES ─── */
  const ROUTES = {
    '': { id: 'home-page', label: 'Home', loader: null },
    'history': { id: 'history-page', label: 'History', loader: ['The Chronicle', 'Following the river of time'] },
    'pharaohs': { id: 'pharaohs-page', label: 'Pharaohs', loader: ['The Royal Archive', 'Kings of the Two Lands'] },
    'pyramid-secrets': { id: 'secrets-page', label: 'Pyramid Secrets', loader: ['Entering the Great Monument', 'Giza · Fourth Dynasty'] },
    'hieroglyphics': { id: 'hiero-page', label: 'Hieroglyphics', loader: ['Deciphering the Wall', 'Medu netjer · the words of the gods'] },
    'daily-life': { id: 'life-page', label: 'Daily Life', loader: ['The Nile Valley', 'One day on the river'] },
    'exploration': { id: 'explore-page', label: 'Exploration', loader: ['Preparing the Expedition', 'Alexandria to Abu Simbel'] },
    'gallery': { id: 'gallery-page', label: 'Gallery', loader: ['Opening the Collection', 'Objects from the world’s museums'] },
    'mysteries': { id: 'facts-page', label: 'Mysteries', loader: ['Beyond the Known', 'Evidence · theory · the unknown'] },
  };
  K.ROUTES = ROUTES;
  const idToRoute = Object.fromEntries(Object.entries(ROUTES).map(([r, v]) => [v.id, r]));
  const routeFromHash = () => {
    const h = (location.hash || '').replace(/^#\/?/, '').split(/[?#]/)[0].toLowerCase();
    return ROUTES[h] ? h : '';
  };
  K.route = null;
  const homeActive = () => K.route === '' || K.route === null;

  // Back-compat: Home markup calls showPage('history-page', event)
  window.showPage = (id, e) => {
    if (e && e.preventDefault) e.preventDefault();
    const r = idToRoute[id] != null ? idToRoute[id] : '';
    K.go(r);
  };
  K.go = r => {
    const target = '#/' + r;
    if (location.hash === target || (r === '' && (location.hash === '' || location.hash === '#/' || location.hash === '#'))) {
      if (r !== K.route) navigate(r);
      else window.scrollTo({ top: 0, behavior: K.env.reduced ? 'auto' : 'smooth' });
      return;
    }
    location.hash = target;
  };

  /* ─── CINEMATIC TRANSITION ─── */
  const pt = () => document.getElementById('pt');
  let navToken = 0;
  async function navigate(r, initial) {
    const token = ++navToken;
    const info = ROUTES[r];
    const prev = K.route;
    const overlay = pt();
    const reduce = K.env.reduced;
    if (overlay) {
      overlay.querySelector('.pt-title').textContent = info.loader ? info.loader[0] : 'KEMET';
      overlay.querySelector('.pt-sub').textContent = info.loader ? info.loader[1] : 'The Black Land';
      overlay.classList.remove('pt-out');
      overlay.classList.add('pt-in');
      overlay.setAttribute('aria-hidden', 'false');
    }
    if (!initial) await K.wait(reduce ? 120 : 380);
    if (token !== navToken) return;

    // leave previous
    if (prev != null && prev !== r) {
      const pm = K.pages[prev];
      try { pm && pm.mounted && pm.leave && pm.leave(); } catch (e) { console.warn('[KEMET] leave', e); }
      if (prev === '') pauseHome();
    }
    if (prev == null && r !== '') pauseHome();
    // swap visible page
    Object.values(ROUTES).forEach(v => { const el = document.getElementById(v.id); if (el) el.style.display = 'none'; });
    const el = document.getElementById(info.id);
    if (el) el.style.display = 'block';
    document.body.classList.toggle('kp-internal', r !== '');
    document.body.dataset.route = r || 'home';
    window.scrollTo(0, 0);
    K.route = r;
    updateNav(r);
    document.title = r ? `${info.label} — KEMET · Ancient Egypt` : 'KEMET — Ancient Egypt & The Great Pyramid';

    let ready = Promise.resolve();
    const mod = K.pages[r];
    if (r === '') { resumeHome(); if (typeof window.initInView === 'function') window.initInView(); }
    else if (mod) {
      try {
        if (!mod.mounted) { mod.mounted = true; ready = Promise.resolve(mod.mount(el)); }
        ready = Promise.resolve(ready).then(() => mod.enter && mod.enter());
      } catch (e) { console.error('[KEMET] page mount failed', r, e); }
    }
    K.emit('route', r);
    // hold the curtain only briefly while the page prepares (never block navigation)
    await Promise.race([Promise.resolve(ready).catch(e => console.error(e)), K.wait(initial ? 900 : 520)]);
    if (token !== navToken) return;
    if (el) K.reveal(el);
    if (overlay) {
      overlay.classList.remove('pt-in');
      overlay.classList.add('pt-out');
      overlay.setAttribute('aria-hidden', 'true');
    }
    // move focus to page heading for screen readers / keyboard users
    if (!initial && el) {
      const h = el.querySelector('h1');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    }
  }

  function updateNav(r) {
    K.$$('nav .nav-links a').forEach(a => {
      const on = r !== '' && a.dataset.route === r;   // Home keeps its original, unmarked nav
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.body.classList.remove('nav-open');
    const b = document.getElementById('kn-burger'); if (b) b.setAttribute('aria-expanded', 'false');
  }

  function pauseHome() { K.$$('#home-page video').forEach(v => v.pause()); window.__homeParticlesPaused = true; }
  function resumeHome() {
    K.$$('#home-page video').forEach(v => {
      if (v.dataset.kemetDeferred) { delete v.play; delete v.dataset.kemetDeferred; v.preload = 'auto'; v.autoplay = true; v.load(); }
      v.play().catch(() => {});
    });
    window.__homeParticlesPaused = false;
  }

  /* ─── WEBGL FULLSCREEN-QUAD HELPER ─── */
  // Small, dependency-free shader canvas. Returns null when WebGL is unavailable.
  K.glQuad = (canvas, frag, opts) => {
    opts = opts || {};
    let gl = null;
    try { gl = canvas.getContext('webgl', { antialias: false, alpha: !!opts.alpha, premultipliedAlpha: false, powerPreference: 'high-performance' }); } catch (e) { gl = null; }
    if (!gl) return null;
    const vs = 'attribute vec2 p;varying vec2 vUv;void main(){vUv=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
    // KHR_parallel_shader_compile lets the driver compile in the background, so a large
    // shader never freezes the page; drawing simply starts once the program is ready.
    const par = gl.getExtension('KHR_parallel_shader_compile');
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const v = sh(gl.VERTEX_SHADER, vs), f = sh(gl.FRAGMENT_SHADER, 'precision highp float;\n' + frag);
    const prog = gl.createProgram(); gl.attachShader(prog, v); gl.attachShader(prog, f); gl.linkProgram(prog);
    let ready = false, failed = false;
    const pending = [];
    const finalize = () => {
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        failed = true;
        console.warn('[KEMET] shader', gl.getShaderInfoLog(f) || gl.getProgramInfoLog(prog));
        return false;
      }
      gl.useProgram(prog);
      const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      ready = true;
      pending.splice(0).forEach(fn => fn());
      return true;
    };
    const poll = () => { if (ready) return true; if (failed) return false; if (par && !gl.getProgramParameter(prog, par.COMPLETION_STATUS_KHR)) return false; return finalize(); };
    if (!par && !finalize()) return null;
    const uCache = {};
    const U = n => (n in uCache ? uCache[n] : (uCache[n] = gl.getUniformLocation(prog, n)));
    let scale = opts.scale || 1;
    let w = 0, h = 0, lost = false;
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; });
    const api = {
      gl, prog,
      resize() {
        const r = canvas.getBoundingClientRect();
        const d = K.env.dpr * scale;
        const nw = Math.max(1, Math.round(r.width * d)), nh = Math.max(1, Math.round(r.height * d));
        if (nw !== w || nh !== h) { w = canvas.width = nw; h = canvas.height = nh; gl.viewport(0, 0, w, h); }
        return [w, h];
      },
      set(name, ...vals) {
        if (!ready) return;
        const l = U(name); if (l == null) return;
        if (vals.length === 1) gl.uniform1f(l, vals[0]);
        else if (vals.length === 2) gl.uniform2f(l, vals[0], vals[1]);
        else if (vals.length === 3) gl.uniform3f(l, vals[0], vals[1], vals[2]);
        else gl.uniform4f(l, vals[0], vals[1], vals[2], vals[3]);
      },
      texture(name, unit, source, params) {
        params = params || {};
        const t = gl.createTexture();
        gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
        const pot = (source.width & (source.width - 1)) === 0 && (source.height & (source.height - 1)) === 0;
        if (pot && params.mip !== false) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); }
        else gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        const wrap = params.wrap === 'mirror' && pot ? gl.MIRRORED_REPEAT : params.wrap === 'repeat' && pot ? gl.REPEAT : gl.CLAMP_TO_EDGE;
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
        const assign = () => { gl.useProgram(prog); gl.uniform1i(U(name), unit); };
        if (ready) assign(); else pending.push(assign);
        const bind = () => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); };
        return {
          update(src) { bind(); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); if (pot && params.mip !== false) gl.generateMipmap(gl.TEXTURE_2D); },
          // partial upload (y measured from the top of the source image)
          sub(x, y, src) { bind(); gl.texSubImage2D(gl.TEXTURE_2D, 0, x, source.height - y - src.height, gl.RGBA, gl.UNSIGNED_BYTE, src); if (pot && params.mip !== false) gl.generateMipmap(gl.TEXTURE_2D); },
        };
      },
      get ready() { return poll(); },
      draw() { if (lost || !poll()) return; gl.useProgram(prog); gl.uniform2f(U('uRes'), w, h); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); },
      get lost() { return lost; },
      get scale() { return scale; },
      setScale(v) { scale = v; },
      dispose() { try { gl.getExtension('WEBGL_lose_context')?.loseContext(); } catch (e) { /* ignore */ } },
    };
    api.resize();
    return api;
  };

  /* ─── ADAPTIVE RESOLUTION ───
     Keeps full-screen shaders near 60 fps by adjusting their render scale
     (the animation never stops; only pixel density adapts). */
  K.adaptive = (glq, min, max) => {
    let acc = 0, n = 0, cool = 0;
    return dt => {
      if (!glq) return;
      acc += dt; n++; cool -= dt;
      if (acc < .75 || cool > 0) return;
      const avg = acc / n * 1000; acc = 0; n = 0;
      const sc = glq.scale;
      if (avg > 21 && sc > min) { glq.setScale(Math.max(min, sc * .82)); cool = 1.2; }
      else if (avg < 15.5 && sc < max) { glq.setScale(Math.min(max, sc * 1.1)); cool = 2.5; }
    };
  };

  /* ─── ATMOSPHERIC DUST (GPU-friendly 2D canvas motes) ─── */
  K.dust = (canvas, opts) => {
    opts = Object.assign({ count: 70, rise: 0.12, drift: 0.18, size: [0.4, 1.8], dayColor: '255,226,160', nightColor: '190,205,235', warm: false, mouse: true }, opts || {});
    const n = Math.round(opts.count * (K.env.tier === 'low' ? 0.45 : K.env.tier === 'mid' ? 0.75 : 1));
    const ctx = canvas.getContext('2d');
    let W = 0, H = 0, mx = -9999, my = -9999;
    const P = [];
    const res = K.env.tier === 'low' ? .75 : 1;  // soft motes: 1× resolution is visually identical and much cheaper
    const resize = () => { const r = canvas.getBoundingClientRect(); W = canvas.width = Math.max(1, Math.round(r.width * res)); H = canvas.height = Math.max(1, Math.round(r.height * res)); };
    resize();
    for (let i = 0; i < n; i++) P.push({ x: Math.random() * W, y: Math.random() * H, z: Math.random(), ph: Math.random() * 6.28, a: Math.random() });
    const onMove = e => { const r = canvas.getBoundingClientRect(); const s = W / r.width; mx = (e.clientX - r.left) * s; my = (e.clientY - r.top) * s; };
    if (opts.mouse && !K.env.touch) window.addEventListener('pointermove', onMove, { passive: true });
    const ro = 'ResizeObserver' in window ? new ResizeObserver(resize) : null; ro && ro.observe(canvas);
    let visible = true;
    const unvis = K.whenVisible(canvas, v => (visible = v));
    const task = K.loop((dt, t) => {
      if (!visible || canvas.offsetParent === null) return;
      ctx.clearRect(0, 0, W, H);
      const day = K.isDay();
      const col = opts.warm ? '255,190,110' : (day ? opts.dayColor : opts.nightColor);
      const sp = K.env.reduced ? 0.25 : 1;
      for (const p of P) {
        const sz = (opts.size[0] + (opts.size[1] - opts.size[0]) * p.z) * (W / 1400 + 0.6);
        p.x += (Math.sin(t * 0.3 + p.ph) * opts.drift + opts.drift * 0.6) * (0.4 + p.z) * sp * 60 * dt;
        p.y -= opts.rise * (0.3 + p.z) * sp * 60 * dt;
        const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
        if (d2 < 14000) { const f = (1 - d2 / 14000) * 1.6; p.x += dx * 0.02 * f; p.y += dy * 0.02 * f; }
        if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
        if (p.x > W + 10) p.x = -10; if (p.x < -10) p.x = W + 10;
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * (0.4 + p.a) + p.ph));
        ctx.globalAlpha = (0.15 + 0.55 * p.z) * tw * (day ? 0.8 : 1);
        ctx.fillStyle = `rgb(${col})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, sz, 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1;
    });
    return { stop: () => task.stop(), start: () => task.start(), dispose() { task.kill(); unvis(); ro && ro.disconnect(); window.removeEventListener('pointermove', onMove); } };
  };

  /* ─── 3D TILT + LIGHT REFLECTION ─── */
  K.tilt = (el, max) => {
    if (K.env.touch || K.env.reduced) return;
    max = max || 8;
    let raf = 0;
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--rx', (-y * max).toFixed(2) + 'deg');
        el.style.setProperty('--ry', (x * max).toFixed(2) + 'deg');
        el.style.setProperty('--gx', ((x + 0.5) * 100).toFixed(1) + '%');
        el.style.setProperty('--gy', ((y + 0.5) * 100).toFixed(1) + '%');
      });
    });
    el.addEventListener('pointerleave', () => { cancelAnimationFrame(raf); el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
  };

  /* ─── IMAGES (local WebP, responsive, blur placeholder, graceful failure) ─── */
  K.media = k => (window.KEMET_MEDIA || {})[k];
  K.img = (key, o) => {
    o = o || {};
    const m = K.media(key);
    if (!m) return '';
    const alt = K.esc(o.alt || m.title || (m.description || '').split('.')[0] || key);
    return `<span class="k-img ${o.cls || ''}" style="--lqip:url('${m.lqip}');--ar:${m.w}/${m.h}">` +
      `<img src="assets/img/${key}-sm.webp" srcset="assets/img/${key}-sm.webp 640w, assets/img/${key}.webp 1400w" sizes="${o.sizes || '(max-width:700px) 100vw, 50vw'}" ` +
      `alt="${alt}" ${o.eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" width="${m.w}" height="${m.h}" ` +
      `onload="this.parentNode.classList.add('is-loaded')" onerror="this.parentNode.classList.add('is-failed')"></span>`;
  };
  K.credit = key => {
    const m = K.media(key); if (!m) return '';
    if (m.src === 'met') return `${K.esc(m.title)} · The Metropolitan Museum of Art, ${K.esc(m.accession)} · Public Domain`;
    return `Photo: ${K.esc(m.author)} · ${K.esc(m.license)} · Wikimedia Commons`;
  };
  K.creditLink = key => {
    const m = K.media(key); if (!m) return '';
    return `<a class="k-credit" href="${K.esc(m.url)}" target="_blank" rel="noopener">${K.credit(key)}</a>`;
  };

  /* ─── STATUS TAGS (fact / evidence / theory / interpretation / unresolved) ─── */
  const TAGS = { fact: 'Fact', known: 'Known', evidence: 'Archaeological evidence', theory: 'Current theory', interp: 'Interpretation', unresolved: 'Unresolved', estimate: 'Estimate', debated: 'Debated' };
  K.tag = (type, label) => `<span class="k-tag k-tag--${type}">${K.esc(label || TAGS[type] || type)}</span>`;

  /* ─── SOURCES BLOCK ─── */
  K.sources = (list, title) => `<aside class="k-sources" aria-label="Sources"><div class="k-sources__inner" data-reveal>
    <p class="k-eyebrow">${K.esc(title || 'Sources & further reading')}</p>
    <ol>${list.map(s => `<li>${s.url ? `<a href="${K.esc(s.url)}" target="_blank" rel="noopener">${K.esc(s.t)}</a>` : K.esc(s.t)}${s.d ? ` <span>— ${K.esc(s.d)}</span>` : ''}</li>`).join('')}</ol>
    <p class="k-sources__note">Dates follow the conventional chronology of <em>The Oxford History of Ancient Egypt</em> (ed. I. Shaw). Early dates carry margins of several decades.</p>
  </div></aside>`;

  /* ─── PAGE FOOTER (internal pages) ─── */
  K.footer = (nextA, nextB) => {
    const link = r => `<a class="k-next" href="#/${r}"><span class="k-eyebrow">Continue the journey</span><span class="k-next__t">${K.esc(ROUTES[r].label)}</span><span class="k-next__s">${K.esc(ROUTES[r].loader[0])}</span></a>`;
    return `<div class="k-continue" role="navigation" aria-label="Continue exploring">${nextA ? link(nextA) : ''}${nextB ? link(nextB) : ''}</div>
      <footer class="k-footer"><p>KEMET — AN IMMERSIVE JOURNEY INTO <strong>ANCIENT EGYPT</strong></p><p>Images: The Metropolitan Museum of Art (Open Access) and Wikimedia Commons contributors, credited where shown.</p></footer>`;
  };

  /* ─── FOCUS TRAP FOR DIALOGS ─── */
  K.trap = (root, onClose) => {
    const prevFocus = document.activeElement;
    const sel = 'a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])';
    const onKey = e => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); return; }
      if (e.key !== 'Tab') return;
      const f = K.$$(sel, root).filter(x => x.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    };
    root.addEventListener('keydown', onKey);
    setTimeout(() => { const f = K.$(sel, root); f && f.focus(); }, 30);
    return () => { root.removeEventListener('keydown', onKey); prevFocus && prevFocus.focus && prevFocus.focus(); };
  };

  /* ─── THREE.JS (lazy, only for pages that need real 3D geometry) ─── */
  let threeP = null;
  // Local copy first (works offline when served); CDN as fallback (e.g. when opened via file://)
  const THREE_LOCAL = new URL('assets/vendor/three.module.min.js', document.baseURI).href;
  const THREE_CDN = 'https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.min.js';
  K.three = () => threeP || (threeP = import(THREE_LOCAL).catch(() => import(THREE_CDN)).catch(e => { threeP = null; throw e; }));
  K.webglOK = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl') || c.getContext('experimental-webgl')); } catch (e) { return false; } })();

  /* ─── NAV: mobile menu + scroll state ─── */
  function initNav() {
    const b = document.getElementById('kn-burger');
    if (b) b.addEventListener('click', () => {
      const open = !document.body.classList.contains('nav-open');
      document.body.classList.toggle('nav-open', open);
      b.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('nav-open')) { document.body.classList.remove('nav-open'); b && b.setAttribute('aria-expanded', 'false'); } });
    const dn = document.getElementById('daynight');
    if (dn) dn.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); window.toggleDayNight(); } });
  }

  /* ─── BOOT ─── */
  K.boot = () => {
    initNav();
    const saved = K.store.get('theme', 'night');
    if (saved === 'day') applyTheme(true, true); else K.emit('theme', false);
    window.addEventListener('hashchange', () => { const r = routeFromHash(); if (r !== K.route) navigate(r); });
    const r = routeFromHash();
    if (r === '') { K.route = ''; updateNav(''); document.body.dataset.route = 'home'; }
    else navigate(r, true);
  };
})();
