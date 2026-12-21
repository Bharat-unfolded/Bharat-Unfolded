/* Bharat Unfolded — iPhone keyboard jaisa halka "tak" click har tap par (koi audio file nahi) bu-tak-v2 */
(() => {
  'use strict';
  if (window.__buClickSound) return;
  window.__buClickSound = true;

  let ctx = null;
  let lastPlayed = 0;

  // In par menu ka apna tak sound hai (homepage menu), double na baje
  const OWN_SOUND = '#menuBtn, .mobile-menu a, .bu-menu-close, .bu-menu-backdrop';
  // region-ui.js wale pages par button/link/card par wahi tak bajta hai
  const INTERACTIVE = 'a,button,[role="button"],summary,input,select,textarea,[onclick],[tabindex]:not([tabindex="-1"]),.journey-card,.place-card,.card,.state-card,.state,.filter-chip,.search-chip,.filter,[data-click-sound]';

  function soundOff() {
    try { return localStorage.getItem('bu-ui-sound') === 'off'; } catch (_) { return false; }
  }

  // iPhone keyboard "tak": 35ms ka chhota high-frequency noise click,
  // halki volume, koi low pop/gat-gat nahi. Poori site par yahi ek sound.
  function tak() {
    const nowMs = Date.now();
    if (nowMs - lastPlayed < 60) return; // ek tap par ek hi baar
    lastPlayed = nowMs;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = ctx || new AC(); // pehle tap par hi banta hai (browser policy)
      if (ctx.state === 'suspended') ctx.resume();
      const t = ctx.currentTime;
      const dur = 0.035;
      const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.5);
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.value = 1800;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.12, t); // halki volume
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(t);
      // halki si body taaki tak saaf sune, bhari na lage
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(2100, t);
      oscGain.gain.setValueAtTime(0.012, t);
      oscGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.025);
      osc.connect(oscGain);
      oscGain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.03);
    } catch (_) {}
  }

  document.addEventListener('click', (event) => {
    if (soundOff()) return;
    const target = event.target;
    if (!target || !target.closest) return;
    if (target.closest(OWN_SOUND)) return;
    const hasRegionUI = window.__bharatUnfoldedRegionUI ||
      document.querySelector('script[src*="region-ui.js"]');
    if (hasRegionUI && target.closest(INTERACTIVE)) return; // wahan wahi tak pehle se hai
    tak();
  }, true);
})();
