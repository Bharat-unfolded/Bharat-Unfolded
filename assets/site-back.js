(()=>{'use strict';
 if(window.__buBackReady)return;window.__buBackReady=true;
 if(location.pathname==='/'||location.pathname==='/index.html')return;
 const start=()=>{
  const style=document.createElement('style');style.id='bu-premium-back-style';style.textContent="/* A compact, accessible liquid-glass back control */\n.bu-back-bar{display:flex;justify-content:flex-start;align-items:center;width:min(100%,1240px);padding:10px clamp(14px,4vw,34px) 5px;box-sizing:border-box;margin:0 auto}\nbody .bu-premium-back{display:inline-flex!important;align-items:center!important;justify-content:center;gap:8px;min-height:42px;padding:9px 16px!important;box-sizing:border-box;width:max-content;max-width:100%;border:1px solid #e6cb8c80!important;border-radius:999px!important;background:linear-gradient(145deg,#ffffff1c,#ffffff06),#1b3b31!important;color:#fff3d3!important;font:650 13px/1.15 system-ui,sans-serif!important;letter-spacing:.01em!important;text-decoration:none!important;box-shadow:inset 0 1px #ffffff30,0 4px 13px #0b191633!important;cursor:pointer;transition:transform .19s ease,background .19s ease,border-color .19s ease,box-shadow .19s ease!important;-webkit-tap-highlight-color:transparent;touch-action:manipulation}\n.bu-premium-back svg{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;transition:transform .19s ease}\n@media(hover:hover) and (pointer:fine){body .bu-premium-back:hover{border-color:#f5dc9c!important;background:linear-gradient(135deg,#ffffff24,#ffffff0a),#245043!important;transform:translateY(-2px);box-shadow:0 7px 17px #101d1940,inset 0 1px #ffffff45!important}.bu-premium-back:hover svg{transform:translateX(-2px)}}\nbody .bu-premium-back:active,body .bu-premium-back.bu-back-pressed{transform:scale(.94)!important;background:#375b48!important}\nbody .bu-premium-back:focus-visible{outline:2px solid #f4d58c!important;outline-offset:3px}\n@media(prefers-reduced-motion:reduce){body .bu-premium-back,.bu-premium-back svg{transition:none!important;transform:none!important}}\n";document.head.append(style);
  const visible=el=>el.getClientRects().length>0&&getComputedStyle(el).visibility!=='hidden'&&!el.closest('.bu-legacy-nav,[hidden]');
  const prior=()=>{try{const u=new URL(document.referrer);return u.origin===location.origin&&u.pathname!==location.pathname&&history.length>1}catch(_){return false}};
  function decorate(a){
   a.classList.add('bu-premium-back');
   a.setAttribute('aria-label','Go back to the previous page, or home');
   const svg='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19 12H5m7 7-7-7 7-7"/></svg>';
   a.innerHTML=svg+'<span>Back</span>';
   a.addEventListener('click',e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button>0)return;
    const fallback=a.href||location.origin+'/';
    e.preventDefault();a.classList.add('bu-back-pressed');
    const go=()=>{if(prior())history.back();else location.assign(fallback);};
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)go();else setTimeout(go,95);
   });
  }
  const existing=[...document.querySelectorAll('a[href]')].find(a=>{
   if(!visible(a)||a.closest('footer,.bu-site-footer,.bu-page-note,.crumb,.breadcrumb,.breadcrumbs'))return false;
   const t=(a.textContent||'').replace(/\s+/g,' ').trim(),aria=a.getAttribute('aria-label')||'';
   return a.matches('.back,.bu-back,.back-link,.back-btn,.back-button')||/^←\s*(?:Home|Back(?:\s+to\s+(?:Home(?:page)?|Bharat Unfolded|Explore India))?)$/i.test(t)||/^Back to (?:Home(?:page)?|Bharat Unfolded)$/i.test(t)||/^Go to homepage$/i.test(t)||/^Back to (?:home|homepage)$/i.test(aria);
  });
  if(existing){decorate(existing);return}
  const row=document.createElement('div');row.className='bu-back-bar';
  const a=document.createElement('a');a.href='/';decorate(a);row.append(a);
  const chrome=[...document.body.children].find(el=>el.matches('.bu-site-header, header:not(.hero):not(.bu-page-head), .top, nav.nav, nav.top')&&visible(el));
  if(chrome)chrome.after(row);
  else{
   const content=[...document.body.children].find(el=>el.matches('main,header.hero,section,.wrap,.container')&&visible(el));
   if(content)content.before(row);else document.body.prepend(row);
  }
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();