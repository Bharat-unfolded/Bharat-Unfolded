/* Seasonal site decoration; stable asset URL keeps all public pages in sync. */
(()=>{'use strict';
 const start=Date.parse('2027-01-02T00:00:00+05:30');
 const greeting=Date.parse('2027-01-14T00:00:00+05:30');
 const end=Date.parse('2027-01-16T00:00:00+05:30');
 const now=Date.now();if(now<start||now>=end||document.documentElement.dataset.buSankranti==='on')return;
 document.documentElement.dataset.buSankranti='on';
 const art='<svg class="bu-sankranti-art" viewBox="0 0 250 170" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><defs><radialGradient id="bu-sk-sun"><stop stop-color="#ffec9a"/><stop offset="1" stop-color="#efad36"/></radialGradient><linearGradient id="bu-sk-gud" x2="1" y2="1"><stop stop-color="#b96a35"/><stop offset="1" stop-color="#854420"/></linearGradient></defs><circle cx="180" cy="49" r="35" fill="url(#bu-sk-sun)" opacity=".95"/><g stroke="#d98a31" stroke-width="2.4" stroke-linecap="round" opacity=".75"><path d="M180 6V0M180 96v-6M137 49h-7M223 49h7M150 19l-6-6M210 19l6-6M150 79l-6 6M210 79l6 6"/></g><g fill="none" stroke="#806138" stroke-width="1.1" opacity=".7"><path d="M59 66Q73 88 48 111T34 163M112 43Q123 76 95 108T95 166M202 89Q219 121 188 161"/></g><g class="bu-sankranti-kite"><path d="M59 10L90 40 59 78 27 40Z" fill="#dc5b42" stroke="#8e3c28" stroke-width="1.8"/><path d="M59 10L59 78 27 40Z" fill="#fac34b"/><path d="M27 40Q59 21 90 40M59 10v68" fill="none" stroke="#fff4ce" stroke-width="1.4"/><path d="M59 77l-9 11 10-3 6 6z" fill="#bc4a37"/></g><g class="bu-sankranti-kite"><path d="M116 0L139 24 112 57 92 27Z" fill="#137e78" stroke="#176760" stroke-width="1.6"/><path d="M116 0L112 57 92 27Z" fill="#58c4a7"/><path d="M92 27Q116 13 139 24M116 0l-4 57" fill="none" stroke="#e8fff2" stroke-width="1.2"/><path d="M112 57l-6 8 7-2 6 5z" fill="#137e78"/></g><g class="bu-sankranti-kite"><path d="M203 33L230 61 202 100 175 62Z" fill="#9c55c8" stroke="#613582" stroke-width="1.8"/><path d="M203 33L202 100 175 62Z" fill="#ec829f"/><path d="M175 62Q203 44 230 61M203 33l-1 67" fill="none" stroke="#ffe5f5" stroke-width="1.3"/><path d="M202 100l-8 10 10-4 7 7z" fill="#8050ac"/></g><ellipse cx="154" cy="150" rx="67" ry="15" fill="#ac732c" opacity=".19"/><ellipse cx="154" cy="145" rx="67" ry="19" fill="#a85826"/><ellipse cx="154" cy="141" rx="64" ry="16" fill="#f9cf78" stroke="#d99b3c" stroke-width="2"/><g fill="url(#bu-sk-gud)" stroke="#8c4f29" stroke-width="1.2"><circle cx="126" cy="135" r="17"/><circle cx="151" cy="131" r="20"/><circle cx="175" cy="137" r="18"/></g><g fill="#ffe4a5" opacity=".87"><ellipse cx="120" cy="128" rx="2.6" ry="1.2" transform="rotate(-30 120 128)"/><ellipse cx="130" cy="138" rx="2" ry="1.1"/><ellipse cx="143" cy="123" rx="2.8" ry="1.2"/><ellipse cx="155" cy="129" rx="2.2" ry="1.1" transform="rotate(40 155 129)"/><ellipse cx="147" cy="138" rx="2.2" ry="1"/><ellipse cx="169" cy="130" rx="2.5" ry="1.2"/><ellipse cx="181" cy="140" rx="2.4" ry="1"/><ellipse cx="175" cy="144" rx="2" ry="1"/><ellipse cx="158" cy="117" rx="2.5" ry="1"/><ellipse cx="116" cy="138" rx="2.2" ry="1"/></g></svg>';
 let banner=null,wrap=null,chip=null,headerMark=null,header=null,observer=null,timer=0;
 function update(){
  clearTimeout(timer);
  const t=Date.now();if(t>=end){wrap?.remove();banner?.remove();chip?.remove();headerMark?.remove();header?.classList.remove('bu-sankranti-header-relative');observer?.disconnect();delete document.documentElement.dataset.buSankranti;document.documentElement.classList.remove('bu-sankranti-paused');document.removeEventListener('visibilitychange',visibility);return;}
  const festive=t>=greeting;
  banner.querySelector('.bu-sankranti-kicker').textContent=festive?'Festival of the sun · 14–15 January':'Upcoming festival · 14–15 January';
  banner.querySelector('.bu-sankranti-heading').textContent=festive?'Happy Makar Sankranti!':'Makar Sankranti is coming!';
  if(chip)chip.querySelector('span').textContent=festive?'Happy Makar Sankranti · 14–15 Jan':'Coming soon · Makar Sankranti · 14–15 Jan';
  timer=setTimeout(update,Math.max(1,Math.min((festive?end:greeting)-t,2147483647)));
 }
 function visibility(){document.documentElement.classList.toggle('bu-sankranti-paused',document.hidden);update();}
 function boot(){
  if(Date.now()>=end||document.querySelector('.bu-sankranti-banner'))return;
  // Fetch the revisioned stylesheet for pages whose older stylesheet is still cached.
  if(!document.querySelector('link[href="/assets/new-year-festive.css?v=20270102-sankranti"]')){const link=document.createElement('link');link.rel='stylesheet';link.href='/assets/new-year-festive.css?v=20270102-sankranti';document.head.append(link);}
  const home=document.querySelector('body[data-bu-glass="home"] .hero');
  const title=document.querySelector('main h1, .wrap h1, h1');
  if(!home&&!title)return;
  banner=document.createElement('a');banner.href='/festival-calendar.html';banner.className='bu-sankranti-banner'+(home?'':' bu-sankranti-ribbon');
  banner.innerHTML='<span class="bu-sankranti-copy"><span class="bu-sankranti-kicker"></span><span class="bu-sankranti-heading"></span><span class="bu-sankranti-desc">'+(home?'Golden skies, colourful kites and the sweetness of til-gud. Discover India’s harvest traditions.':'Colourful kites, sunshine and sweet til-gud.')+'</span><span class="bu-sankranti-link">Explore festival traditions ↗</span></span>'+art;
  if(home){wrap=document.createElement('div');wrap.className='bu-sankranti-home';wrap.append(banner);const stories=document.querySelector('#stories');(stories||home).insertAdjacentElement(stories?'beforebegin':'afterend',wrap);}
  else title.before(banner);
  if(home){
   const eyebrow=home.querySelector('.hero-eyebrow');
   if(eyebrow){chip=document.createElement('a');chip.href='#bu-sankranti-festival';chip.className='bu-sankranti-chip';chip.innerHTML='<svg viewBox="0 0 26 30" aria-hidden="true"><path d="M13 1L24 11 13 24 2 11Z" fill="#e36b4f" stroke="#fff0be"/><path d="M13 1v23L2 11Z" fill="#ffd263"/><path d="M2 11Q13 5 24 11M13 1v23M13 24q-7 4 0 6" fill="none" stroke="#fff3cb" stroke-width="1"/></svg><span></span>';wrap.id='bu-sankranti-festival';eyebrow.before(chip);}
  }
  header=document.querySelector('.bu-site-header')||document.querySelector('body > header');
  if(header){if(getComputedStyle(header).position==='static')header.classList.add('bu-sankranti-header-relative');headerMark=document.createElement('div');headerMark.className='bu-sankranti-header-mark';headerMark.setAttribute('aria-hidden','true');header.append(headerMark);}
  banner.classList.add('bu-sankranti-visible');
  if('IntersectionObserver' in window){observer=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('bu-sankranti-visible',e.isIntersecting)),{rootMargin:'20px'});observer.observe(banner);}
  document.addEventListener('visibilitychange',visibility);visibility();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
