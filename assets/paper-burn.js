/* Hero-only realistic paper burn (~2.6s). Layered flame tongues, embers,
   smoke, ash flakes and a glowing charred edge on one light canvas.
   No external media, no layout changes, stops on any interaction. */
(() => {
  'use strict';
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  function start() {
    if (motion.matches || document.hidden || scrollY > 8 || document.querySelector('.bu-paper-burn')) return;
    const hero = document.querySelector('body[data-bu-glass="home"] .hero');
    if (!hero) return;
    const width = hero.clientWidth, height = hero.clientHeight;
    if (width < 50 || height < 50) return;
    const canvas = document.createElement('canvas'), c = canvas.getContext('2d', { alpha: true });
    if (!c) return;
    const mobile = width <= 720;
    const ratio = Math.min(devicePixelRatio || 1, mobile ? 1.25 : 1.5, 1400 / width, 1000 / height);
    canvas.width = Math.ceil(width * ratio); canvas.height = Math.ceil(height * ratio);
    canvas.className = 'bu-paper-burn'; canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:90;pointer-events:none;display:block;border-radius:inherit;contain:strict;';
    c.setTransform(ratio, 0, 0, ratio, 0, 0);
    let seed = 7283;
    const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);

    /* ---- paper surface, prepared once ---- */
    const surface = document.createElement('canvas'), s = surface.getContext('2d');
    if (!s) return;
    surface.width = Math.ceil(width * ratio); surface.height = Math.ceil(height * ratio);
    s.setTransform(ratio, 0, 0, ratio, 0, 0);
    const base = s.createLinearGradient(0, 0, width, height);
    base.addColorStop(0, '#b69a70'); base.addColorStop(.22, '#e1cba5');
    base.addColorStop(.55, '#f2dfb8'); base.addColorStop(1, '#c4a778');
    s.fillStyle = base; s.fillRect(0, 0, width, height);
    // age stains
    for (let i = 0; i < 26; i++) {
      const x = rand() * width, y = rand() * height, r = 24 + rand() * 110;
      const g = s.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(146,102,52,' + (.05 + rand() * .09) + ')');
      g.addColorStop(1, 'rgba(146,102,52,0)');
      s.fillStyle = g; s.fillRect(x - r, y - r, r * 2, r * 2);
    }
    // fine fibres / grain
    for (let i = 0; i < Math.min(13000, width * height / 20); i++) {
      const x = rand() * width, y = rand() * height, l = .4 + rand() * 3;
      s.fillStyle = rand() < .5 ? 'rgba(94,62,28,.075)' : 'rgba(255,249,219,.15)';
      s.fillRect(x, y, l, .5 + rand() * .6);
    }
    const vignette = s.createRadialGradient(width * .5, height * .46, Math.min(width, height) * .17, width * .5, height * .46, Math.hypot(width, height) * .56);
    vignette.addColorStop(0, 'rgba(255,240,207,0)'); vignette.addColorStop(1, 'rgba(68,39,19,.25)');
    s.fillStyle = vignette; s.fillRect(0, 0, width, height);
    s.textAlign = 'center'; s.textBaseline = 'middle'; s.fillStyle = '#765137';
    s.font = '600 ' + Math.min(24, Math.max(15, width * .044)) + 'px Georgia, serif';
    s.fillText('BHARAT UNFOLDED', width * .5, height * .45);
    s.font = 'italic ' + Math.min(14, Math.max(10, width * .028)) + 'px Georgia, serif';
    s.fillText('Discover the incredible', width * .5, height * .45 + 26);

    /* ---- particles / flame anchors (fixed pools, no per-frame allocation) ---- */
    const noise = Array.from({ length: Math.ceil(height / 3) + 4 }, () => rand() * 2 - 1);
    const flames = Array.from({ length: Math.min(mobile ? 30 : 42, Math.ceil(height / 13)) },
      (_, i) => ({ i, a: rand(), b: rand(), d: rand(), f: rand(), big: rand() < .18 }));
    const embers = Array.from({ length: mobile ? 34 : 48 },
      () => ({ a: rand(), b: rand(), d: rand(), f: rand(), sp: .7 + rand() * .9 }));
    const smokes = Array.from({ length: mobile ? 10 : 15 },
      () => ({ a: rand(), b: rand(), f: rand() }));
    const ashes = Array.from({ length: mobile ? 12 : 18 },
      () => ({ a: rand(), b: rand(), d: rand(), f: rand() }));
    const cracks = Array.from({ length: 26 }, () => ({ a: rand(), b: rand(), f: rand() }));

    let ended = false, frame = 0, timer = 0;
    const begin = performance.now(), DURATION = 2600;
    const events = ['pointerdown', 'keydown', 'wheel', 'touchstart', 'resize', 'scroll', 'pagehide'];
    const cleanup = () => {
      if (ended) return; ended = true; cancelAnimationFrame(frame); clearTimeout(timer); canvas.remove();
      events.forEach(e => window.removeEventListener(e, cleanup, true));
      document.removeEventListener('visibilitychange', visibility);
      motion.removeEventListener?.('change', cleanup);
    };
    const visibility = () => { if (document.hidden) cleanup(); };

    function paint(timestamp) {
      if (ended) return;
      const t = Math.max(0, Math.min(1, (timestamp - begin) / DURATION));
      if (t >= 1) { cleanup(); return; }
      const sec = (timestamp - begin) / 1000;
      // slow ignition, then steady burn across, easing out at the end
      const p = t < .07 ? t * .5 : .035 + Math.pow((t - .07) / .93, .92) * .965;
      const travel = -80 + (width + 160) * p;
      const edge = y => {
        const yy = Math.max(0, Math.min(height, y)) / 3, k = Math.floor(yy), f = yy - k;
        return travel + (y / height - .51) * Math.min(width * .20, 105)
          + 17 * Math.sin(y * .036 + sec * 2.6) + 8 * Math.sin(y * .093 - sec * 4.6)
          + 3 * Math.sin(y * .21 + sec * 6.8) + 4.5 * (noise[k] * (1 - f) + noise[k + 1] * f);
      };
      const trace = (offset = 0) => {
        c.beginPath(); c.moveTo(edge(0) + offset, 0);
        for (let y = 3; y < height; y += 3) c.lineTo(edge(y) + offset, y);
        c.lineTo(edge(height) + offset, height);
      };
      c.clearRect(0, 0, width, height);

      /* paper that is still unburnt (right of the edge) */
      c.save(); trace(); c.lineTo(width + 80, height); c.lineTo(width + 80, 0); c.closePath(); c.clip();
      c.drawImage(surface, 0, 0, width, height);
      // scorched band: black char -> brown -> toasted amber, feathered
      for (let y = 0; y < height; y += 3) {
        const x = edge(y + 1.5);
        const spread = 22 + 8 * Math.sin(y * .071 + sec * 1.6) + 5 * Math.sin(y * .23 + sec * 3.1);
        const g = c.createLinearGradient(x, y, x + spread, y);
        g.addColorStop(0, '#160a05'); g.addColorStop(.10, '#2b1206');
        g.addColorStop(.30, '#4d220c'); g.addColorStop(.55, 'rgba(110,52,15,.85)');
        g.addColorStop(.80, 'rgba(160,88,26,.38)'); g.addColorStop(1, 'rgba(170,96,30,0)');
        c.fillStyle = g; c.fillRect(x - 3, y, spread + 3, 3.2);
      }
      c.restore();

      if (t > .02 && t < .99) {
        /* wide warm halo + heat shimmer band hugging the edge */
        c.save(); c.globalCompositeOperation = 'lighter';
        trace(-6); c.strokeStyle = 'rgba(255,90,10,.16)'; c.lineWidth = 34;
        c.lineJoin = 'round'; c.shadowColor = '#ff6a14'; c.shadowBlur = 34; c.stroke();
        trace(0); c.strokeStyle = 'rgba(255,120,26,.38)'; c.lineWidth = 9; c.shadowBlur = 20; c.stroke();
        c.restore();

        /* smoke wisps rising off the burn line */
        for (const m of smokes) {
          const age = (sec * .34 + m.f) % 1;
          const y0 = m.a * height, y = y0 - age * (70 + 90 * m.b);
          const x = edge(Math.max(0, Math.min(height, y0))) - 8 - age * (26 + 40 * m.b)
            + Math.sin(sec * 1.4 + m.f * 9) * 9 * age;
          if (y < -40 || x < -60 || x > width + 40) continue;
          const r = 13 + age * 44;
          const g = c.createRadialGradient(x, y, 0, x, y, r);
          g.addColorStop(0, 'rgba(66,54,48,' + (.20 * (1 - age) * Math.min(1, age * 5)) + ')');
          g.addColorStop(1, 'rgba(66,54,48,0)');
          c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
        }

        /* layered flame tongues: deep orange shell, orange body, pale core */
        const step = height / flames.length;
        c.save(); c.globalCompositeOperation = 'lighter';
        for (const fl of flames) {
          const y = (fl.i + .5 + (fl.a - .5) * .7) * step;
          const x = edge(y);
          if (x < -60 || x > width + 40) continue;
          const flick = .45 + .55 * Math.abs(Math.sin(sec * 9.5 + fl.f * 21) * .6 + Math.sin(sec * 23 + fl.f * 47) * .4);
          const gust = .75 + .45 * Math.sin(sec * 1.7 + fl.a * 6.28);
          const h = (fl.big ? 44 + 38 * fl.b : 16 + 26 * fl.b) * flick * gust;
          const lean = 6 + 16 * fl.d + Math.sin(sec * 3.2 + fl.i) * 4;
          const sway = Math.sin(sec * 11 + fl.i * 1.7) * 5 + Math.sin(sec * 27 + fl.f * 30) * 2.4;
          const wdt = (fl.big ? 15 : 10) * (.7 + .5 * flick);
          const layers = [
            [1, 'rgba(214,52,4,', .50], [.68, 'rgba(248,110,14,', .75], [.40, 'rgba(255,196,64,', .95], [.18, 'rgba(255,244,196,', .98]
          ];
          for (const [sc, col, al] of layers) {
            const hh = h * (0.55 + .45 * sc), ww = wdt * sc, ln = lean * sc;
            const g = c.createLinearGradient(x, y + 4, x - ln, y - hh);
            g.addColorStop(0, col + al + ')'); g.addColorStop(.55, col + (al * .55) + ')');
            g.addColorStop(1, col + '0)');
            c.fillStyle = g; c.beginPath();
            c.moveTo(x + ww * .55, y + 6);
            c.bezierCurveTo(x - ww, y - hh * .18, x - ln * .7 + sway * .4, y - hh * .62, x - ln + sway, y - hh);
            c.bezierCurveTo(x - ln * .25 + sway * .5, y - hh * .66, x + ww * .8, y - hh * .30, x + ww * .55, y + 6);
            c.fill();
          }
        }
        c.restore();

        /* glowing cracks in the char, flickering like live coals */
        c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
        for (const cr of cracks) {
          const y = cr.a * height, x = edge(y) + 2 + cr.b * 9;
          if (x < 0 || x > width) continue;
          const glow = .35 + .65 * Math.abs(Math.sin(sec * 6 + cr.f * 26));
          c.strokeStyle = 'rgba(255,' + Math.round(120 + 90 * glow) + ',30,' + (.75 * glow) + ')';
          c.lineWidth = 1.4; c.shadowColor = '#ff7a1c'; c.shadowBlur = 7;
          c.beginPath(); c.moveTo(x, y);
          c.lineTo(x + 5 + cr.b * 9, y + (cr.f - .5) * 12); c.stroke();
        }
        c.restore();

        /* bright molten edge line */
        c.save(); c.globalCompositeOperation = 'lighter';
        trace(0); c.strokeStyle = 'rgba(255,140,40,.85)'; c.lineWidth = 2.6;
        c.lineJoin = 'round'; c.shadowColor = '#ff641c'; c.shadowBlur = 13; c.stroke();
        trace(0); c.shadowBlur = 0; c.strokeStyle = 'rgba(255,226,160,.95)'; c.lineWidth = .9; c.stroke();
        c.restore();

        /* embers: rising, wobbling, twinkling, with short trails */
        c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
        for (const e of embers) {
          const age = (sec * .42 * e.sp + e.f) % 1;
          const y0 = e.a * height, rise = age * (55 + 105 * e.b);
          const y = y0 - rise;
          const x = edge(Math.max(0, Math.min(height, y0))) - age * (30 + 85 * e.d)
            + Math.sin(sec * 5 + e.f * 40) * 6 * age;
          if (x < 0 || x > width || y < 0 || y > height) continue;
          const tw = .45 + .55 * Math.abs(Math.sin(sec * 14 + e.f * 60));
          const alpha = (1 - age) * tw;
          c.strokeStyle = 'rgba(255,150,50,' + (alpha * .5) + ')'; c.lineWidth = 1;
          c.beginPath(); c.moveTo(x + 3, y + 7); c.lineTo(x, y); c.stroke();
          c.globalAlpha = alpha; c.fillStyle = e.b > .55 ? '#fff3b0' : '#ff9a3c';
          c.shadowColor = '#ff922c'; c.shadowBlur = 6;
          c.beginPath();
          c.ellipse(x, y, .6 + e.b * 1.2, .8 + e.d * 1.4, -.3, 0, Math.PI * 2); c.fill();
          c.globalAlpha = 1;
        }
        c.restore();

        /* ash flakes peeling off and drifting away */
        for (const a of ashes) {
          const age = (sec * .30 + a.f) % 1;
          const y0 = a.a * height;
          const y = y0 - age * (26 + 46 * a.b) + Math.sin(sec * 3 + a.f * 20) * 5;
          const x = edge(Math.max(0, Math.min(height, y0))) - 4 - age * (38 + 60 * a.d);
          if (x < 0 || x > width || y < 0 || y > height) continue;
          c.save(); c.translate(x, y); c.rotate(sec * (1 + a.b * 2) + a.f * 6);
          c.globalAlpha = (1 - age) * .8;
          c.fillStyle = a.b > .5 ? '#4a3a30' : '#6e5a49';
          const w = 2.4 + a.d * 3.4;
          c.beginPath(); c.ellipse(0, 0, w, w * .45, 0, 0, Math.PI * 2); c.fill();
          c.restore();
        }
      }
      frame = requestAnimationFrame(paint);
    }
    hero.append(canvas);
    events.forEach(e => window.addEventListener(e, cleanup, { capture: true, passive: true }));
    document.addEventListener('visibilitychange', visibility);
    motion.addEventListener?.('change', cleanup, { once: true });
    timer = setTimeout(cleanup, DURATION + 250);
    paint(begin);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
