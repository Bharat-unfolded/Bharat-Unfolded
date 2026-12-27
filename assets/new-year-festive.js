/* Welcome 2027: one lightweight local SVG sprite, no extra photo/video or autoplay sound. */
(()=>{'use strict';
 const start=Date.parse('2026-12-27T00:00:00+05:30'), end=Date.parse('2027-01-08T00:00:00+05:30'), midnight=Date.parse('2027-01-01T00:00:00+05:30');
 const now=Date.now();if(now<start||now>=end||document.documentElement.dataset.buNewYear==='on')return;
 document.documentElement.dataset.buNewYear='on';
 const NS='http://www.w3.org/2000/svg',href='/assets/new-year-festive.svg?v=20261227',motifs=['girl-wave','boy-wave','balloons','gift','friends'];
 const svg=(kind,cls)=>{const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox',kind==='friends'?'0 0 240 144':'0 0 144 144');s.setAttribute('aria-hidden','true');s.setAttribute('focusable','false');if(cls)s.setAttribute('class',cls);const u=document.createElementNS(NS,'use');u.setAttribute('href',href+'#'+kind);s.append(u);return s;};
 const visible=('IntersectionObserver' in window)?new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('bu-2027-inview',e.isIntersecting)),{rootMargin:'25px'}):null;
 const watch=el=>{if(visible)visible.observe(el);};
 const greeting=['New year, new adventures','New year, new destinations','Here’s to beautiful memories','Travel, smile and explore','A fresh start, a brighter journey'];
 const path=location.pathname,seed=Array.from(path).reduce((a,c)=>a+c.charCodeAt(0),0);let i=0;
 function addRibbon(){const home=document.querySelector('#new-year-2027');if(home){
  const art=home.querySelector('.ny-art');if(art){const wrap=document.createElement('div');wrap.className='bu-2027-main-art';art.before(wrap);wrap.append(art,svg('friends','bu-2027-friends'));watch(wrap);}
  const badge=home.querySelector('#ny-badge');if(badge&&Date.now()<midnight)badge.textContent='✦ Welcome 2027 · Coming soon';
  return;
 }
 // Avoid changing tool forms, share/export templates and site navigation. Add before the first meaningful H1.
 const h=document.querySelector('main h1, .wrap h1, h1');if(!h)return;
 const anchor=document.createElement('a');anchor.className='bu-2027-ribbon';anchor.href='/new-year.html';anchor.setAttribute('aria-label','Welcome 2027, create your free New Year wishes card');
 const c=document.createElement('div'),k=document.createElement('span'),b=document.createElement('strong'),p=document.createElement('small');k.className='bu-2027-kicker';k.textContent=now<midnight?'2027 · Coming soon':'Happy New Year';b.textContent='Welcome 2027 ✨';p.textContent=greeting[seed%greeting.length]+' · Make your wishes card ↗';c.append(k,b,p);anchor.append(c,svg(motifs[seed%motifs.length],'bu-2027-art'));
 const host=h.closest('section,article')||h;host.before(anchor);watch(anchor);
 }
 function decorate(){
  // Preserve every existing region icon and its search/arrow layout.
  document.querySelectorAll('#stateGrid .state,#utGrid .state').forEach((e,j)=>{if(e.classList.contains('bu-2027-region'))return;e.classList.add('bu-2027-region');const s=document.createElement('span');s.className='bu-2027-mini';s.setAttribute('aria-hidden','true');s.append(svg(motifs[j%motifs.length]));e.append(s);});
  // Decorative art on media, never on text, controls, forms, map or Drone Art canvas.
  document.querySelectorAll('.feature,.place,.place-card,.destination-card,.topic').forEach(e=>{
   if(e.classList.contains('bu-2027-feature')||e.closest('#new-year-2027,form,.bu-drone-card,#india-map'))return;
   const media=e.querySelector(':scope > img, :scope > .card-video-wrap, :scope > .place-image, :scope > .place-media, :scope > picture');
   if(!media)return;const parent=media.matches('img,picture')?e:media;
   if(getComputedStyle(parent).position==='static')parent.classList.add('bu-2027-relative');
   e.classList.add('bu-2027-feature');const d=document.createElement('span'),kind=motifs[(seed+i++)%motifs.length];d.className='bu-2027-decor';d.dataset.motif=kind;d.setAttribute('aria-hidden','true');d.append(svg(kind));parent.append(d);watch(parent);
  });
 }
 function boot(){addRibbon();decorate();document.querySelectorAll('h2').forEach(h=>{if(h.closest('#new-year-2027')||!h.matches('#states h2,#places h2,#stories h2,#explore h2'))return;const w=document.createElement('span');w.className='bu-2027-title';w.textContent='2027 ✦';w.setAttribute('aria-hidden','true');h.append(w);});
  // Date rollover while an open page remains active. One timer, no per-card intervals.
  const remove=()=>{if(Date.now()>=end){document.querySelectorAll('.bu-2027-ribbon,.bu-2027-mini,.bu-2027-decor,.bu-2027-title,.bu-2027-friends').forEach(e=>e.remove());document.querySelectorAll('.bu-2027-region,.bu-2027-feature,.bu-2027-relative,.bu-2027-inview').forEach(e=>e.classList.remove('bu-2027-region','bu-2027-feature','bu-2027-relative','bu-2027-inview'));document.querySelectorAll('.bu-2027-main-art').forEach(w=>{const art=w.querySelector('.ny-art');if(art)w.replaceWith(art);else w.remove();});visible?.disconnect();clearInterval(timer);}
   else if(Date.now()>=midnight){const k=document.querySelector('.bu-2027-kicker');if(k)k.textContent='Happy New Year';}};
  const timer=setInterval(remove,60000);document.addEventListener('visibilitychange',remove);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
