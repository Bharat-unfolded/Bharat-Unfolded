/* Bharat Unfolded — iPhone keyboard jaisa naram "tock" click har tap par (koi audio file nahi) bu-tock-v3 */
(() => {
  'use strict';
  if (window.__buClickSound) return;
  window.__buClickSound = true;

  let ctx = null;
  let lastPlayed = 0;

  // In par menu ka apna tock sound hai (homepage menu), double na baje
  const OWN_SOUND = '#menuBtn, .mobile-menu a, .bu-menu-close, .bu-menu-backdrop';
  // region-ui.js wale pages par button/link/card par wahi tock bajta hai
  const INTERACTIVE = 'a,button,[role="button"],summary,input,select,textarea,[onclick],[tabindex]:not([tabindex="-1"]),.journey-card,.place-card,.card,.state-card,.state,.filter-chip,.search-chip,.filter,[data-click-sound]';

  function soundOff() {
    try { return localStorage.getItem('bu-ui-sound') === 'off'; } catch (_) { return false; }
  }

  // iPhone keyboard "tock" (bu-tock-v3): 55ms ka naram sample —
  // filtered noise burst + neeche wala sine thump (1050->520Hz),
  // lakdi par halki thap jaisa, tez chirchir nahi. Har phone par ek jaisa.
  const TOCK_B64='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';let tockBuf=null,tockLoading=false;
    function playTock(ctx){try{if(ctx.state==='suspended')ctx.resume();const play=()=>{const s=ctx.createBufferSource();s.buffer=tockBuf;const g=ctx.createGain();g.gain.value=.45;s.connect(g);g.connect(ctx.destination);s.start()};if(tockBuf){play();return}if(tockLoading)return;tockLoading=true;const bin=atob(TOCK_B64),bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);ctx.decodeAudioData(bytes.buffer.slice(0),b=>{tockBuf=b;tockLoading=false;play()},()=>{tockLoading=false})}catch(_){}}
  function tak() {
    const nowMs = Date.now();
    if (nowMs - lastPlayed < 60) return;
    lastPlayed = nowMs;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = ctx || new AC();
      playTock(ctx);
    } catch (_) {}
  }

  document.addEventListener('click', (event) => {
    if (soundOff()) return;
    const target = event.target;
    if (!target || !target.closest) return;
    if (target.closest(OWN_SOUND)) return;
    const hasRegionUI = window.__bharatUnfoldedRegionUI ||
      document.querySelector('script[src*="region-ui.js"]');
    if (hasRegionUI && target.closest(INTERACTIVE)) return; // wahan wahi tock pehle se hai
    tak();
  }, true);
})();
