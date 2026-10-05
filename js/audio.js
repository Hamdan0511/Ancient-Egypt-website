/* ═══════════════════════════════════════════════════════════════
   KEMET — global audio engine
   One AudioContext for the whole site. Each route has its own
   procedural soundscape (Web Audio); Home keeps its original drone.
   Preference + volume persist in localStorage. Autoplay-safe.
═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const K = window.KEMET;
  const AC = window.AudioContext || window.webkitAudioContext;

  let ctx = null, master = null, bus = null, verb = null, verbSend = null;
  let enabled = K.store.get('sound', 'off') === 'on';
  let volume = parseFloat(K.store.get('volume', '0.55'));
  if (!(volume >= 0 && volume <= 1)) volume = 0.55;
  let current = null;           // { name, out, stop() }
  let noiseBuf = null, brownBuf = null, homeBuf = null, homeBufP = null;
  const MAX = 0.42;             // ceiling so ambience never “blasts”

  /* ─── CONTEXT ─── */
  function ensureCtx() {
    if (ctx || !AC) return ctx;
    try {
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = 0;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -18; comp.knee.value = 12; comp.ratio.value = 3;
      master.connect(comp); comp.connect(ctx.destination);
      bus = ctx.createGain(); bus.connect(master);
      verb = ctx.createConvolver(); verb.buffer = impulse(3.2, 2.6);
      verbSend = ctx.createGain(); verbSend.gain.value = 0.6;
      verbSend.connect(verb); verb.connect(master);
      noiseBuf = makeNoise('white'); brownBuf = makeNoise('brown');
    } catch (e) { console.warn('[KEMET audio] unavailable', e); ctx = null; }
    return ctx;
  }
  function makeNoise(type) {
    const len = ctx.sampleRate * 4, b = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = b.getChannelData(c); let last = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        if (type === 'brown') { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.2; } else d[i] = w;
      }
      // crossfade loop seam
      for (let i = 0; i < 2048; i++) { const t = i / 2048; d[len - 2048 + i] = d[len - 2048 + i] * (1 - t) + d[i] * t; }
    }
    return b;
  }
  function impulse(sec, decay) {
    const len = Math.floor(ctx.sampleRate * sec), b = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay); }
    return b;
  }

  /* ─── BUILDING BLOCKS ─── */
  const R = (a, b) => a + Math.random() * (b - a);
  function src(buf, rate) { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.playbackRate.value = rate || 1; s.loopStart = Math.random() * 3; s.start(0, Math.random() * 3); return s; }
  function filt(type, f, q) { const n = ctx.createBiquadFilter(); n.type = type; n.frequency.value = f; if (q != null) n.Q.value = q; return n; }
  function gain(v) { const g = ctx.createGain(); g.gain.value = v; return g; }
  function lfo(target, rate, depth, offset) {
    const o = ctx.createOscillator(); o.frequency.value = rate;
    const g = gain(depth); o.connect(g); g.connect(target);
    if (offset != null) target.value = offset;
    o.start(); return o;
  }
  function chain(...nodes) { for (let i = 0; i < nodes.length - 1; i++) nodes[i].connect(nodes[i + 1]); return nodes[nodes.length - 1]; }

  // Scene object: everything feeds `out`; timers & nodes are cleaned on stop
  function scene(name) {
    const out = gain(0); out.connect(bus);
    const wet = gain(0); wet.connect(verbSend);
    const nodes = [], timers = [];
    const sc = {
      name, out, wet,
      add(n) { nodes.push(n); return n; },
      every(minS, maxS, fn) {
        const tick = () => { if (sc.dead) return; try { fn(); } catch (e) { /* ignore */ } timers.push(setTimeout(tick, R(minS, maxS) * 1000)); };
        timers.push(setTimeout(tick, R(minS * 0.3, maxS * 0.6) * 1000));
      },
      stop(fade) {
        sc.dead = true;
        const t = ctx.currentTime;
        out.gain.cancelScheduledValues(t); out.gain.setValueAtTime(out.gain.value, t); out.gain.linearRampToValueAtTime(0, t + fade);
        wet.gain.cancelScheduledValues(t); wet.gain.setValueAtTime(wet.gain.value, t); wet.gain.linearRampToValueAtTime(0, t + fade);
        timers.forEach(clearTimeout);
        setTimeout(() => { nodes.forEach(n => { try { n.stop && n.stop(); } catch (e) { /* */ } try { n.disconnect(); } catch (e) { /* */ } }); try { out.disconnect(); wet.disconnect(); } catch (e) { /* */ } }, fade * 1000 + 200);
      },
    };
    return sc;
  }

  // Wind: brown noise through a slowly wandering band-pass
  function wind(sc, level, center, pan) {
    const s = sc.add(src(brownBuf, R(0.8, 1.1)));
    const bp = filt('bandpass', center || 500, 0.7);
    const g = gain(level);
    const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    chain(s, bp, g); if (p) { p.pan.value = pan || 0; g.connect(p); p.connect(sc.out); } else g.connect(sc.out);
    sc.add(lfo(bp.frequency, R(0.03, 0.07), (center || 500) * 0.45, center || 500));
    sc.add(lfo(g.gain, R(0.05, 0.11), level * 0.55, level));
    return g;
  }
  // Water: lapping river — filtered noise with irregular swells
  function water(sc, level) {
    const s = sc.add(src(noiseBuf, 1));
    const lp = filt('lowpass', 900, 0.4), hp = filt('highpass', 160);
    const g = gain(level * 0.6);
    chain(s, hp, lp, g, sc.out);
    sc.add(lfo(lp.frequency, 0.13, 260, 900));
    sc.every(0.35, 1.4, () => {
      const t = ctx.currentTime, peak = level * R(0.6, 1.25);
      g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(peak, t, R(0.08, 0.25)); g.gain.setTargetAtTime(level * R(0.35, 0.6), t + R(0.3, 0.8), 0.4);
    });
    // close droplets / ripples
    sc.every(0.6, 2.2, () => blip(sc, R(700, 1400), R(0.01, 0.025) * level * 6, 0.09, R(-0.6, 0.6), true));
  }
  function blip(sc, f, amp, dur, pan, wetToo) {
    const t = ctx.currentTime, o = ctx.createOscillator(), g = gain(0);
    o.type = 'sine'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 0.55, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(amp, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    o.connect(g); if (p) { p.pan.value = pan || 0; g.connect(p); p.connect(sc.out); if (wetToo) p.connect(sc.wet); } else { g.connect(sc.out); if (wetToo) g.connect(sc.wet); }
    o.start(t); o.stop(t + dur + 0.05);
  }
  // Birds: short sweeping chirp phrases at random positions
  function birds(sc, level, minS, maxS) {
    sc.every(minS || 3, maxS || 9, () => {
      const n = Math.floor(R(2, 6)), base = R(2200, 3800), pan = R(-0.9, 0.9);
      for (let i = 0; i < n; i++) {
        const t = ctx.currentTime + i * R(0.09, 0.16), o = ctx.createOscillator(), g = gain(0);
        o.type = 'sine'; o.frequency.setValueAtTime(base * R(0.9, 1.05), t); o.frequency.exponentialRampToValueAtTime(base * R(1.15, 1.5), t + 0.06);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(level, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
        const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
        o.connect(g); if (p) { p.pan.value = pan; g.connect(p); p.connect(sc.out); p.connect(sc.wet); } else g.connect(sc.out);
        o.start(t); o.stop(t + 0.12);
      }
    });
  }
  // Drone: soft tonal bed (low ceremonial atmosphere)
  function drone(sc, freqs, level, cutoff) {
    const lp = filt('lowpass', cutoff || 700, 0.5); const g = gain(level);
    chain(lp, g, sc.out); g.connect(sc.wet);
    freqs.forEach((f, i) => {
      const o = sc.add(ctx.createOscillator()); o.type = i % 2 ? 'triangle' : 'sine'; o.frequency.value = f; o.detune.value = R(-6, 6);
      const og = gain(1 / freqs.length); o.connect(og); og.connect(lp); o.start();
      sc.add(lfo(og.gain, R(0.03, 0.09), 0.35 / freqs.length, 1 / freqs.length));
    });
    sc.add(lfo(g.gain, 0.04, level * 0.35, level));
  }
  // Rustle: papyrus / reeds / cloth
  function rustle(sc, level, lo, hi, dur) {
    const t = ctx.currentTime, s = ctx.createBufferSource(); s.buffer = noiseBuf; s.playbackRate.value = R(0.8, 1.2);
    const bp = filt('bandpass', R(lo, hi), 1.2), g = gain(0);
    const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    chain(s, bp, g); if (p) { p.pan.value = R(-0.7, 0.7); g.connect(p); p.connect(sc.out); p.connect(sc.wet); } else g.connect(sc.out);
    const d = dur || R(0.25, 0.7);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(level, t + d * 0.3); g.gain.linearRampToValueAtTime(level * 0.4, t + d * 0.6); g.gain.linearRampToValueAtTime(0, t + d);
    s.start(t, Math.random() * 3); s.stop(t + d + 0.05);
  }
  // Knock: wood / stone percussive, distant
  function knock(sc, f, level, wetAmt) {
    const t = ctx.currentTime, o = ctx.createOscillator(), g = gain(0);
    o.type = 'triangle'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 0.6, t + 0.12);
    g.gain.setValueAtTime(level, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    o.connect(g); g.connect(sc.out); if (wetAmt) { const w = gain(wetAmt); g.connect(w); w.connect(sc.wet); }
    o.start(t); o.stop(t + 0.2);
  }
  // Murmur: distant crowd — band noise with syllabic gating
  function murmur(sc, level) {
    for (let v = 0; v < 3; v++) {
      const s = sc.add(src(noiseBuf, R(0.9, 1.1)));
      const bp = filt('bandpass', R(380, 900), 2.2), g = gain(0);
      const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      chain(s, bp, filt('lowpass', 1400), g); if (p) { p.pan.value = R(-0.8, 0.8); g.connect(p); p.connect(sc.out); p.connect(sc.wet); } else g.connect(sc.out);
      sc.every(0.12, 0.32, () => { const t = ctx.currentTime; g.gain.setTargetAtTime(Math.random() < 0.35 ? 0 : level * R(0.4, 1), t, 0.05); bp.frequency.setTargetAtTime(R(380, 950), t, 0.08); });
    }
  }
  // Bell: small metallic tone (expedition camp)
  function bell(sc, f, level) {
    const t = ctx.currentTime;
    [1, 2.76, 5.4].forEach((m, i) => {
      const o = ctx.createOscillator(), g = gain(0); o.frequency.value = f * m;
      g.gain.setValueAtTime(level / (i + 1), t); g.gain.exponentialRampToValueAtTime(0.0001, t + 2.2 / (i + 1));
      o.connect(g); g.connect(sc.out); g.connect(sc.wet); o.start(t); o.stop(t + 2.4);
    });
  }

  /* ─── SOUNDSCAPES ─── */
  const SCAPES = {
    home(sc) {
      if (!homeBuf) return;
      const s = sc.add(ctx.createBufferSource()); s.buffer = homeBuf; s.loop = true;
      const g = gain(0.5); s.connect(g); g.connect(sc.out); s.start();
      wind(sc, 0.05, 420, 0);
    },
    history(sc) { water(sc, 0.12); wind(sc, 0.06, 380, -0.3); wind(sc, 0.04, 700, 0.4); birds(sc, 0.012, 6, 14); },
    pharaohs(sc) {
      drone(sc, [55, 82.4, 110, 164.8], 0.11, 520); wind(sc, 0.025, 300, 0);
      sc.wet.gain.value = 0.6;
      // torch crackle
      sc.every(0.08, 0.5, () => rustle(sc, R(0.004, 0.012), 1800, 4200, R(0.02, 0.06)));
      sc.every(9, 18, () => knock(sc, R(90, 140), 0.05, 0.9));
    },
    'pyramid-secrets'(sc) {
      wind(sc, 0.07, 260, -0.2); wind(sc, 0.035, 820, 0.3);
      drone(sc, [41.2, 61.7, 82.4], 0.08, 260);
      sc.every(5, 12, () => blip(sc, R(900, 1500), 0.03, 0.12, R(-0.5, 0.5), true));
      sc.every(12, 24, () => knock(sc, R(55, 80), 0.08, 1.2));
    },
    hieroglyphics(sc) {
      const s = sc.add(src(noiseBuf, 0.6)); chain(s, filt('lowpass', 380), gain(0.018), sc.out);
      drone(sc, [98, 146.8], 0.03, 400);
      sc.every(2.5, 7, () => rustle(sc, 0.03, 2500, 6000));
      sc.every(4, 10, () => { for (let i = 0; i < 3; i++) setTimeout(() => !sc.dead && rustle(sc, 0.012, 5000, 9000, 0.12), i * 140); });
    },
    'daily-life'(sc) { water(sc, 0.09); murmur(sc, 0.03); birds(sc, 0.018, 2, 6); wind(sc, 0.03, 600, 0); sc.every(3, 8, () => knock(sc, R(180, 320), 0.025, 0.5)); },
    exploration(sc) {
      wind(sc, 0.09, 340, -0.4); wind(sc, 0.06, 900, 0.5);
      sc.every(6, 14, () => rustle(sc, 0.05, 150, 500, R(0.4, 1.0)));   // canvas flap
      sc.every(14, 30, () => bell(sc, R(880, 1100), 0.012));
    },
    gallery(sc) {
      const s = sc.add(src(brownBuf, 1)); chain(s, filt('lowpass', 420), gain(0.05), sc.out);
      const hum = sc.add(ctx.createOscillator()); hum.frequency.value = 50; chain(hum, gain(0.006), sc.out); hum.start();
      sc.every(7, 16, () => { knock(sc, R(70, 95), 0.02, 1.4); setTimeout(() => !sc.dead && knock(sc, R(70, 95), 0.016, 1.4), 520); });
      sc.wet.gain.value = 0.5;
    },
    mysteries(sc) {
      drone(sc, [36.7, 55, 73.4], 0.1, 220); wind(sc, 0.05, 240, 0.2);
      sc.every(3, 9, () => blip(sc, R(1000, 1700), 0.035, 0.1, R(-0.6, 0.6), true));
      sc.every(15, 30, () => knock(sc, R(45, 70), 0.09, 1.5));
    },
  };

  function loadHome() {
    if (homeBuf || homeBufP || !ctx) return homeBufP;
    homeBufP = fetch('./assets/audio/ambient-home.wav').then(r => r.arrayBuffer()).then(a => new Promise((res, rej) => ctx.decodeAudioData(a, res, rej)))
      .then(b => { homeBuf = b; if (current && current.name === 'home') { const n = current.name; current.stop(0.4); current = null; play(n); } })
      .catch(e => console.warn('[KEMET audio] home ambience failed to load', e));
    return homeBufP;
  }

  function play(name) {
    if (!ctx || ctx.state !== 'running') return;
    if (current && current.name === name) return;
    if (current) current.stop(1.6);
    const fn = SCAPES[name] || SCAPES.history;
    const sc = scene(name);
    if (name === 'home') loadHome();
    try { fn(sc); } catch (e) { console.warn('[KEMET audio] scene', e); }
    const t = ctx.currentTime;
    sc.out.gain.setValueAtTime(0, t); sc.out.gain.linearRampToValueAtTime(1, t + 2.2);
    if (sc.wet.gain.value === 0) sc.wet.gain.value = 0.25;
    const wv = sc.wet.gain.value; sc.wet.gain.setValueAtTime(0, t); sc.wet.gain.linearRampToValueAtTime(wv, t + 2.2);
    current = sc;
  }

  function fadeMaster(to, ms) {
    if (!ctx) return;
    const t = ctx.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setValueAtTime(master.gain.value, t);
    master.gain.linearRampToValueAtTime(to, t + ms / 1000);
  }

  const routeScene = () => (K.route ? K.route : 'home');

  async function start() {
    if (!ensureCtx()) { setUI('unsupported'); return; }
    try { if (ctx.state !== 'running') await ctx.resume(); } catch (e) { /* blocked */ }
    if (ctx.state !== 'running') { setUI('blocked'); return; }
    play(routeScene());
    fadeMaster(volume * MAX, 700);
    setUI('on');
  }
  function stop() {
    fadeMaster(0, 500);
    setUI('off');
    setTimeout(() => { if (!enabled && ctx && ctx.state === 'running') { if (current) { current.stop(0.1); current = null; } ctx.suspend().catch(() => {}); } }, 650);
  }

  /* ─── UI ─── */
  function setUI(state) {
    const btn = document.getElementById('audio-btn'), lbl = document.getElementById('audio-label');
    if (!btn) return;
    const on = state === 'on';
    btn.classList.toggle('playing', on);
    btn.classList.toggle('pending', state === 'blocked');
    btn.setAttribute('aria-pressed', String(enabled));
    btn.setAttribute('aria-label', on ? 'Sound on. Turn ambient sound off' : state === 'blocked' ? 'Sound enabled, waiting for interaction to start' : 'Sound off. Turn ambient sound on');
    const ico = btn.querySelector('.ab-ico');
    if (ico) ico.innerHTML = on
      ? '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9.5h3.2L12 5.5v13L7.2 14.5H4z" fill="currentColor"/><path d="M15.5 8.8a4.6 4.6 0 0 1 0 6.4M18 6.4a8 8 0 0 1 0 11.2" stroke="currentColor" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>'
      : '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9.5h3.2L12 5.5v13L7.2 14.5H4z" fill="currentColor"/><path d="M16 9.5l5 5m0-5l-5 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
    if (lbl) { lbl.textContent = on ? 'SOUND ON' : state === 'blocked' ? 'SOUND · TAP TO START' : state === 'unsupported' ? 'SOUND UNAVAILABLE' : 'SOUND OFF'; lbl.classList.add('show'); }
  }

  window.toggleAudio = () => {
    enabled = !enabled;
    K.store.set('sound', enabled ? 'on' : 'off');
    if (enabled) start(); else stop();
  };

  function initUI() {
    const btn = document.getElementById('audio-btn');
    if (!btn) return;
    btn.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); window.toggleAudio(); } });
    const vol = document.getElementById('audio-vol');
    if (vol) {
      vol.value = String(Math.round(volume * 100));
      vol.addEventListener('input', () => {
        volume = vol.value / 100; K.store.set('volume', String(volume));
        if (enabled && ctx && ctx.state === 'running') fadeMaster(volume * MAX, 120);
      });
    }
    setUI(enabled ? 'blocked' : 'off');
    // Browser autoplay policy: resume on the first valid gesture if the user opted in earlier
    const gesture = e => {
      if (e.target && e.target.closest && e.target.closest('#audio-btn')) return; // the toggle handles itself
      if (enabled && (!ctx || ctx.state !== 'running')) start();
    };
    // click / keyup / touchend are the events every browser accepts for starting audio
    ['click', 'keyup', 'touchend'].forEach(ev => window.addEventListener(ev, gesture, { passive: true }));
    // Never create the AudioContext before a gesture (avoids the browser's autoplay warning);
    // if this page already has user activation (e.g. bfcache restore), start straight away.
    if (enabled && navigator.userActivation && navigator.userActivation.hasBeenActive) start();
    K.on('route', () => { if (enabled && ctx && ctx.state === 'running') play(routeScene()); });
    document.addEventListener('visibilitychange', () => {
      if (!ctx || !enabled) return;
      if (document.hidden) fadeMaster(0, 300); else if (ctx.state === 'running') fadeMaster(volume * MAX, 600);
    });
  }
  K.audio = {
    init: initUI,
    get enabled() { return enabled; },
    // read-only diagnostics (used by QA): context state, active soundscape, master gain
    get state() { return { context: ctx ? ctx.state : 'none', scene: current ? current.name : null, gain: master ? +master.gain.value.toFixed(3) : 0, volume }; },
  };
})();
