/* Bharat Unfolded — halka click sound har tap par (koi audio file nahi) */
(() => {
  'use strict';
  if (window.__buClickSound) return;
  window.__buClickSound = true;

  let ctx = null;
  let lastPlayed = 0;

  // In par pehle se apna pop sound hai (homepage menu), double na baje
  const OWN_SOUND = '#menuBtn, .mobile-menu a, .bu-menu-close, .bu-menu-backdrop';
  // region-ui.js wale pages par button/link/card par pehle se tick bajta hai
  const INTERACTIVE = 'a,button,[role="button"],summary,input,select,textarea,[onclick],[tabindex]:not([tabindex="-1"]),.journey-card,.place-card,.card,.state-card,.state,.filter-chip,.search-chip,.filter,[data-click-sound]';

  function soundOff() {
    try { return localStorage.getItem('bu-ui-sound') === 'off'; } catch (_) { return false; }
  }

  function pop() {
    const nowMs = Date.now();
    if (nowMs - lastPlayed < 80) return; // ek tap par ek hi baar
    lastPlayed = nowMs;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = ctx || new AC(); // pehle tap par hi banta hai (browser policy)
      if (ctx.state === 'suspended') ctx.resume();
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(760, t);
      osc.frequency.exponentialRampToValueAtTime(540, t + 0.07);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.045, t + 0.008); // halka volume
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.1);
    } catch (_) {}
  }

  document.addEventListener('click', (event) => {
    if (soundOff()) return;
    const target = event.target;
    if (!target || !target.closest) return;
    if (target.closest(OWN_SOUND)) return;
    const hasRegionUI = window.__bharatUnfoldedRegionUI ||
      document.querySelector('script[src*="region-ui.js"]');
    if (hasRegionUI && target.closest(INTERACTIVE)) return; // wahan tick pehle se hai
    pop();
  }, true);
})();
