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
 // A single clipped decoration behind the real header controls. No canvas, listeners per balloon, or external assets.
 function addHeaderBalloons(){
  const header=document.querySelector('.bu-site-header')||document.querySelector('body > header');
  if(!header||header.classList.contains('bu-2027-header'))return;
  header.classList.add('bu-2027-header');
  if(getComputedStyle(header).position==='static')header.classList.add('bu-2027-header-relative');
  const layer=document.createElement('div');layer.className='bu-2027-header-sky';layer.setAttribute('aria-hidden','true');
  const balloons=[
   [7,26,'#fa739f',7.4,-2.2,-13],[16,20,'#ffc865',6.9,-5.1,11],
   [28,29,'#52d9eb',8.1,-3.8,-12],[42,22,'#c49aff',7.5,-6.4,10],
   [58,26,'#ff80ad',7.8,-1.3,-16],[72,22,'#6de6b1',7.1,-4.5,13],
   [85,29,'#f8cb70',8.4,-2.8,-11],[94,22,'#9dd7ff',7.4,-5.7,10]
  ];
  balloons.forEach(([x,size,color,duration,delay,drift],i)=>{
   const b=document.createElement('i');b.className='bu-2027-header-balloon';b.style.setProperty('--x',x+'%');b.style.setProperty('--size',size+'px');b.style.setProperty('--color',color);b.style.setProperty('--duration',duration+'s');b.style.setProperty('--delay',delay+'s');b.style.setProperty('--drift',drift+'px');b.style.setProperty('--rest',((i%3)*18-5)+'px');layer.append(b);
  });
  for(const [x,y,delay] of [[4,21,-1],[22,10,-2],[51,20,-.4],[78,12,-2.6],[97,39,-1.6]]){
   const star=document.createElement('i');star.className='bu-2027-header-star';star.style.setProperty('--x',x+'%');star.style.setProperty('--y',y+'px');star.style.setProperty('--delay',delay+'s');layer.append(star);
  }
  header.prepend(layer);watch(header);
 }
 // Solid floating balloons with knots and strings; bright fireworks cycle around the card edges.
 function addHeroSparkles(){
  const hero=document.querySelector('body[data-bu-glass="home"] .hero')||document.querySelector('main > .hero');
  if(!hero||hero.querySelector('.bu-2027-hero-sky'))return;
  const layer=document.createElement('div');layer.className='bu-2027-hero-sky';layer.setAttribute('aria-hidden','true');
  const colors=['#ff6694','#ffd16d','#61dcef','#bd9bff','#6de6b1','#ff9774'];
  [[3,30,8.2,-3.2],[12,25,9.1,-6.2],[29,30,9,-1.4],[61,26,8.6,-7.5],[77,34,9.5,-5.4],[90,29,8.4,-2.8],[95,22,7.3,-6.7],[85,26,8.8,-8.1]].forEach(([x,size,dur,delay],n)=>{
   const track=document.createElement('span');track.className='bu-2027-hero-balloon-track';track.style.setProperty('--x',x+'%');track.style.setProperty('--size',size+'px');track.style.setProperty('--duration',dur+'s');track.style.setProperty('--delay',delay+'s');track.style.setProperty('--color',colors[n%colors.length]);track.style.setProperty('--drift',(n%2?14:-12)+'px');track.style.setProperty('--tilt',(n%2?7:-8)+'deg');
   const balloon=document.createElement('i');balloon.className='bu-2027-hero-balloon';track.append(balloon);layer.append(track);
  });
  [[84,17,-.25],[82,66,-2.05],[15,78,-3.85]].forEach(([x,y,delay],n)=>{
   const fire=document.createElement('span');fire.className='bu-2027-hero-firework';fire.style.setProperty('--x',x+'%');fire.style.setProperty('--y',y+'%');fire.style.setProperty('--delay',delay+'s');
   for(let j=0;j<12;j++){const ray=document.createElement('i');ray.style.setProperty('--angle',(j*30)+'deg');ray.style.setProperty('--spark-color',colors[(n+j)%colors.length]);fire.append(ray);}
   layer.append(fire);
  });
  hero.append(layer);watch(hero);
 }
 function addRibbon(){const home=document.querySelector('#new-year-2027');if(home){
  const hero=document.querySelector('.hero-content .hero-eyebrow');
  if(hero){const a=document.createElement('a');a.className='bu-2027-hero';a.href='#new-year-2027';a.setAttribute('aria-label','Welcome 2027, create a free New Year card');const txt=document.createElement('span'),sub=document.createElement('small');txt.textContent='WELCOME 2027';sub.className='bu-2027-hero-status';sub.textContent=Date.now()<midnight?'Coming soon · Celebrate with us':'Happy New Year · Celebrate with us';txt.append(sub);a.append(svg('friends','bu-2027-hero-art'),txt);hero.before(a);watch(a);document.querySelector('.hero')?.classList.add('bu-2027-hero-frame');}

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
 // January 1 IST only. One small celebration per visiting browser tab/session.
 const partyEnd=Date.parse('2027-01-02T00:00:00+05:30');let partyDone=false,partyTimer=0;
 // Before New Year, a short full-screen balloon welcome, just once per visiting tab.
 let entranceDone=false;
 function entrance(){
  const time=Date.now();if(entranceDone||time<start||time>=midnight||document.hidden)return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){entranceDone=true;return;}
  try{if(sessionStorage.getItem('bu-new-year-2027-entrance')==='1'){entranceDone=true;return;}sessionStorage.setItem('bu-new-year-2027-entrance','1');}catch(_){}
  entranceDone=true;
  const layer=document.createElement('div');layer.className='bu-2027-entrance';layer.setAttribute('aria-hidden','true');
  const colors=['#fa739f','#ffd16d','#52d9eb','#bda0ff','#6de6b1','#ff8e70'];
  const mobile=innerWidth<700,total=mobile?10:16;
  for(let n=0;n<total;n++){
   const b=document.createElement('i');b.className='bu-2027-entrance-balloon';b.style.setProperty('--x',(3+((n*41)%91))+'%');b.style.setProperty('--size',(mobile?28+(n%4)*6:40+(n%4)*9)+'px');b.style.setProperty('--color',colors[n%colors.length]);b.style.setProperty('--delay',(n%5*.12)+'s');b.style.setProperty('--drift',((n%2?1:-1)*(18+(n%4)*13))+'px');b.style.setProperty('--start',-(n%3)*35+'px');layer.append(b);
  }
  document.body.append(layer);setTimeout(()=>layer.remove(),4300);
 }
 function celebrate(){
  const time=Date.now();if(partyDone||time<midnight||time>=partyEnd||document.hidden)return;
  try{if(sessionStorage.getItem('bu-new-year-2027-party')==='1'){partyDone=true;return;}sessionStorage.setItem('bu-new-year-2027-party','1');}catch(_){}
  partyDone=true;
  const layer=document.createElement('div');layer.className='bu-2027-party';layer.setAttribute('aria-hidden','true');
  const message=document.createElement('div');message.className='bu-2027-party-message';message.textContent='Happy New Year 2027!';layer.append(message);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduced){
   const colors=['#ff73aa','#ffe077','#9ce7fd','#a7f0b2','#b9a2ff','#fd8e58'];const mobile=innerWidth<700;const total=mobile?26:44;
   for(let n=0;n<total;n++){const p=document.createElement('i');p.className='bu-2027-confetti';p.style.setProperty('--x',((n*37)%100)+'vw');p.style.setProperty('--d',((n%7)*.085)+'s');p.style.setProperty('--drift',((n%2?1:-1)*(22+(n%5)*23))+'px');p.style.setProperty('--spin',((n%2?1:-1)*(290+n*14))+'deg');p.style.background=colors[n%colors.length];p.style.borderRadius=n%3===0?'50%':'1px';layer.append(p);}
   for(let n=0;n<(mobile?4:7);n++){const p=document.createElement('div');p.className='bu-2027-balloon';p.style.setProperty('--x',(8+n*(mobile?26:14))+'vw');p.style.setProperty('--d',(n*.15)+'s');p.style.setProperty('--drift',(n%2?20:-20)+'px');p.style.setProperty('--balloon',colors[n%colors.length]);layer.append(p);}
   for(let n=0;n<3;n++){const p=document.createElement('div');p.className='bu-2027-firework';p.style.setProperty('--x',[17,78,51][n]+'vw');p.style.setProperty('--y',[27,33,17][n]+'vh');p.style.setProperty('--d',(n*.35)+'s');for(let j=0;j<10;j++){const q=document.createElement('i');q.style.setProperty('--angle',(j*36)+'deg');q.style.background=colors[(j+n)%colors.length];p.append(q);}layer.append(p);}
  }
  document.body.append(layer);setTimeout(()=>layer.remove(),reduced?1300:4200);
 }
 function scheduleParty(){clearTimeout(partyTimer);const wait=midnight-Date.now();if(wait<=0){celebrate();return;}partyTimer=setTimeout(scheduleParty,Math.min(wait,2147483647));}
 function boot(){addHeaderBalloons();addHeroSparkles();addRibbon();decorate();entrance();scheduleParty();document.addEventListener('visibilitychange',()=>{entrance();scheduleParty();});document.addEventListener('click',celebrate,{passive:true});document.querySelectorAll('h2').forEach(h=>{if(h.closest('#new-year-2027')||!h.matches('#states h2,#places h2,#stories h2,#explore h2'))return;const w=document.createElement('span');w.className='bu-2027-title';w.textContent='2027 ✦';w.setAttribute('aria-hidden','true');h.append(w);});
  // Date rollover while an open page remains active. One timer, no per-card intervals.
  const remove=()=>{if(Date.now()>=end){document.querySelectorAll('.bu-2027-ribbon,.bu-2027-mini,.bu-2027-decor,.bu-2027-title,.bu-2027-friends,.bu-2027-hero,.bu-2027-party,.bu-2027-header-sky,.bu-2027-entrance,.bu-2027-hero-sky').forEach(e=>e.remove());document.querySelectorAll('.bu-2027-region,.bu-2027-feature,.bu-2027-relative,.bu-2027-inview,.bu-2027-hero-frame,.bu-2027-header,.bu-2027-header-relative').forEach(e=>e.classList.remove('bu-2027-region','bu-2027-feature','bu-2027-relative','bu-2027-inview','bu-2027-hero-frame','bu-2027-header','bu-2027-header-relative'));document.querySelectorAll('.bu-2027-main-art').forEach(w=>{const art=w.querySelector('.ny-art');if(art)w.replaceWith(art);else w.remove();});visible?.disconnect();clearInterval(timer);}
   else if(Date.now()>=midnight){const k=document.querySelector('.bu-2027-kicker');if(k)k.textContent='Happy New Year';const h=document.querySelector('.bu-2027-hero-status');if(h)h.textContent='Happy New Year · Celebrate with us';}};
  const timer=setInterval(remove,60000);document.addEventListener('visibilitychange',remove);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
