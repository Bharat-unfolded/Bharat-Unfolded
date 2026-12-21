/* Bharat Unfolded — unified regional navigation, footer and click sound */
(()=> {
 'use strict';
 if(window.__bharatUnfoldedRegionUI)return;
 window.__bharatUnfoldedRegionUI=true;
 if(!document.querySelector('link[rel="icon"]')){const icon=document.createElement('link');icon.rel='icon';icon.href='/favicon-20261221.png';icon.type='image/png';icon.setAttribute('sizes','96x96');document.head.appendChild(icon);}
 const home=(location.pathname.includes('/states/')||location.pathname.includes('/union-territories/'))?'../index.html':'index.html';
 const navItems=[
  ['Latest updates',home+'#updates'],['All states',home+'#states'],['Union Territories',home+'#union-territories'],
  ['Famous places',home+'#places'],['Explore more',home+'#discover'],['Contact',home+'#contact'],['Policies',home+'#policies']
 ];
 const header=document.createElement('header');
 header.className='bu-site-header';
 header.innerHTML='<a class="bu-brand" href="'+home+'" aria-label="Bharat Unfolded home"><span class="bu-brand-mark" aria-hidden="true" style="padding:0;overflow:hidden"><img src="/assets/bharat-logo-v9.svg" alt="" width="40" height="40" style="display:block;width:100%;height:100%;object-fit:cover;border-radius:inherit"></span><span>BHARAT UNFOLDED<small>DISCOVER THE INCREDIBLE</small></span></a><nav class="bu-main-nav" aria-label="Main navigation">'+navItems.map(([label,url])=>'<a href="'+url+'">'+label+'</a>').join('')+'</nav><div class="bu-header-tools"><button class="bu-sound-toggle" type="button" data-sound-toggle aria-label="Mute click sounds" aria-pressed="true" title="Mute click sounds">♪ <span>Sound on</span></button><button class="bu-menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="bu-main-nav">☰</button></div>';
 const nav=header.querySelector('.bu-main-nav');nav.id='bu-main-nav';
 const menu=header.querySelector('.bu-menu-toggle');
 menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');menu.textContent=open?'×':'☰';nav.classList.toggle('open',open);});
 nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰';}});
 function hideLegacyChrome(){
  document.querySelectorAll('body > nav, .top, .bu-glass-nav, nav.nav, header.ap-nav, .ap-nav').forEach(el=>{
   if(!el.classList.contains('bu-site-header')&&!el.closest('.bu-site-header'))el.classList.add('bu-legacy-nav');
  });
 }
 hideLegacyChrome();
 document.addEventListener('DOMContentLoaded',hideLegacyChrome);

 const legacyFooter=document.querySelector('body footer');
 let pageNote=null;
 if(legacyFooter){
  const noteText=(legacyFooter.textContent||'').replace(/←\s*Back to Bharat Unfolded|←\s*Back to explore India|Explore more of India/gi,'').trim();
  if(noteText.length>45){pageNote=document.createElement('aside');pageNote.className='bu-page-note';pageNote.innerHTML=legacyFooter.innerHTML;}
  legacyFooter.remove();
 }
 const footer=document.createElement('footer');
 footer.className='bu-site-footer';
 footer.innerHTML='<div class="bu-footer-grid"><section><h2><img src="/assets/bharat-logo-v9.svg" alt="" width="36" height="36" style="vertical-align:middle;border-radius:8px;margin-right:8px">Bharat Unfolded</h2><p>Discover the stories, landscapes, heritage and cultures of India — one destination at a time.</p><p><strong>Founder:</strong> Vikash Kumar</p></section><section><h3>Get in touch</h3><p><strong>Email</strong><br><a href="mailto:official@vezorex.shop">official@vezorex.shop</a></p><p><strong>Phone</strong><br><a href="tel:+919460411301">+91 94604 11301</a></p></section><section><h3>Explore & policies</h3><div class="bu-footer-links"><a href="'+home+'#updates">Latest updates</a><a href="'+home+'#states">All states</a><a href="'+home+'#union-territories">Union Territories</a><a href="'+home+'#places">Famous places</a><a href="../terms.html">Terms & Conditions</a><a href="../privacy-policy.html">Privacy Policy</a><a href="../disclaimer.html">Disclaimer</a></div></section></div><div class="bu-footer-bottom"><span>© <span data-bu-year></span> Bharat Unfolded. All rights reserved.</span><a href="'+home+'">Back to Bharat Unfolded ↗</a></div>';
 footer.querySelector('[data-bu-year]').textContent=new Date().getFullYear();
 document.body.insertBefore(header,document.body.firstChild);
 document.body.appendChild(footer);
 if(pageNote)footer.before(pageNote);
 function enhanceSearchAndGrids(){
  document.querySelectorAll('input[type="search"]').forEach(input=>{
   const host=input.closest(' .bu-bihar-tools,form,.bu-glass-search,.searchbox,.search,.search-panel,.jh-search,.ap-search,label');
   if(!host||host.querySelector('button'))return;
   const button=document.createElement('button');button.type='button';button.className='bu-search-button';button.textContent='Search ↗';button.setAttribute('aria-label','Search destinations');
   button.addEventListener('click',()=>{
    input.focus();
    input.dispatchEvent(new Event('input',{bubbles:true}));
    if(input.form&&input.form.requestSubmit)input.form.requestSubmit();
   });
   if(host.tagName==='LABEL'){
    const row=document.createElement('div');row.className='bu-search-row';
    host.parentNode.insertBefore(row,host);row.append(host,button);
   }else host.appendChild(button);
  });
  const cardSelector='.place-card,article.card,.destination-card,article.place';
  const groups=new Map();
  document.querySelectorAll(cardSelector).forEach(card=>{
   const parent=card.parentElement;if(!parent)return;
   groups.set(parent,(groups.get(parent)||0)+1);
  });
  groups.forEach((count,parent)=>{if(count>1)parent.classList.add('bu-destination-grid');});
 }
 function openSearchTarget(){if(!location.hash.startsWith('#bu-place='))return;let name;try{name=decodeURIComponent(location.hash.slice(10))}catch{return}const norm=s=>String(s||'').toLowerCase().replace(/\s+/g,' ').trim();const cards=[...document.querySelectorAll('.place-card,article.card,.destination-card,article.place,[data-place-name]')];const card=cards.find(c=>norm(c.dataset.place||c.dataset.placeName||c.dataset.name||c.querySelector('.place-copy h2,h2,h3')?.textContent)===norm(name));if(card){card.hidden=false;card.scrollIntoView({block:'start'});card.style.scrollMarginTop='100px';card.setAttribute('tabindex','-1');card.focus({preventScroll:true});}}
 enhanceSearchAndGrids();
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',openSearchTarget);else openSearchTarget();window.addEventListener('hashchange',openSearchTarget);
 document.addEventListener('DOMContentLoaded',enhanceSearchAndGrids);

 let soundOn=true;
 try{soundOn=localStorage.getItem('bu-ui-sound')!=='off';}catch(_){}
 const soundButton=header.querySelector('[data-sound-toggle]');
 let audioContext=null;
 function renderSoundButton(){soundButton.innerHTML=(soundOn?'🔊':'🔇')+' <span>'+(soundOn?'Sound on':'Muted')+'</span>';soundButton.setAttribute('aria-pressed',String(soundOn));soundButton.setAttribute('aria-label',soundOn?'Mute click sounds':'Enable click sounds');soundButton.title=soundOn?'Mute click sounds':'Enable click sounds';}
 const TOCK_B64='UklGRpwJAABXQVZFZm10IBAAAAABAAEAIlYAAESsAAACABAAZGF0YXgJAAAAAFcAQQZ+BRwNBg/lAw4GQe9X6MHJoauTqinAgaj+n7K0XdqA5kXr0BN1AxQnjyTuG6ITUBXyLIYY+xiSFiUCkvdu1Ny4XKsQuZq4E7Y+xbzOntMC864JKQmWGnYmuT6BSOk5IEpoLGUfmh+bAR/27Nfb2dnd2diM4k7VMd545L7sX/JzCbkhYSSvL4giBjFbOCBINErONCclxB8qAef2R+J5z6q+KMp1veO5dr6E1BrOV9l76JUBtRRjJrYiaSXHJTo1w0BxLjQfoRIiBvAA0/yO7fHYP9SWzu3POdxE39zeDuRx7Enl0/mBCD8Y0yN2I28kBh5DJsocYRSADyUIJwRa9/zpPeF116vUo8l81FjW9M2vyx/OodJT02zmBPqK/2kGKgVcBlgNRhFxH1MbWhQKIMcdLhL3DgMAXvzq/yz+JPii6mji7Ni93fXdGOR24rfh8e0p/HMGQw/BFyEeUxvpHggfhBnRFE0U+xE9FX4ZOhJIEs0QIA2+/5nyUOj73xXaYtzW4sfnuecA7CfzcfCr+AQEQgxXEw8W+hTWHI8cJSKWJ/MiSh4nIMccdxHdBqr9dP4w/FHxqPBU8b7twedN5l/hw91353LscPCj+ZL8LwVuDGcM9Q1REO8RzBalFpcXcBTZGAAVtRHiDkAOYAefBen+I/nt88jqxucy45HeC+Ny4R3kkOlu7cLvtfQp+oMBaAIVCIQKOA2pEzsWWBj9GlodWxphGM0U3RDwDYQIzwOx/kj9dvk+95T1L+/I7BHuxe4c62Lph+vP64juwvC798f+wAXsBksMbBB/EHAVbBlFF74ZVBc4FasV0xM5DdMI5wTb/1D6F/aS9OLuce2Z6/7nb+cf6Wbqw+k47ynzGfhL+Hn6Bvz3AZMEiAYFClwP7hLDEu4RphRXFP4T/w8FDAkLBAgkA34Co/9n/dP3lPbC8XTxW+9y7T/tG+9J7uDtFPBv8eXyMvVx96b6Tv65AaIG6QjAC9AMSA4DDmgOZw24DkkO3wtHCtAJnQUjBNMA0/0Q/Kj4FfZ29Av0lfGD8U3xUvEj8XvxkfGy8jP0OPiD+rz85/5rA1sHFQpKC0cMOQ1RDg4OVQ6QDVoOQw5LDEcJNwjiBNIB8v12+0/5U/e/9GTzC/EC8PnuQe/67jzvrvA28tv0X/d0+jX9CgAeA9cEeAaFCTMKJAxvDQgNRA76DooO9A0fDYQKwQi+Bj8FZwNyAfL+Mv0O+yn5pfZP9MjyLvJ08Y3yNfNE9I/1Lfei+H75KPyg/pgAowLSBNUFBQgMCaYJcAqxC5gLGwx9DJQLQQrnCKgHRQZuBIoCxf9a/Uz7HfpN+CL3W/UZ9Ijz0vNH9OT0M/Ut9lD3rfjD+SH8f/0FAEoCNwPXBMoGngh1CewJLgolC8cKsQrGCSoJwwgLBxEGewQ7A5wBcP8n/mL8SPp9+In3sfbo9Tv1GPUu9Q/2MPZu99n4ovl5+xX96f4aAHwB5QLSBBsGCQfqB3sIrgjLCF4JEgkkCUAIPgdOBukEmwOxAoQBLgCt/nf9T/zq+t35ePj192X3UvdX91D3Zfdx+Pj4AfoT+z781P2M/6sAHgI9A34EgQU9BtwGXwcrCF4ILAhDCBwIVwc+Bh0F2QOyAlEBCADC/rH90fza+8L61Pkj+Yj4HPi/98L3W/iS+Dn5Fvou+/z7+PwJ/j7/eQDvATUDXgT1BIcFXAYTB1oHhQc4BwIH4QZ4BuIFMQUFBMUCiwF/AH//mP6V/Zn8wvvj+jj6fflM+QD5Mvlj+Zj56vl5+lT7SPwP/e39C/8rAC8BGwIgA9EDkAQ+BfUFWAaoBqEGYQYGBssFSgWFBJQDwwLvAfUA6/8J/z7+O/1E/Ij77/qJ+hf6/vn8+Qf6Ifqh+gP7sPtE/PX85P21/sH/oQBpATEC/ALEA4ME5QRCBXUFvQWgBWIFDAWxBFcE2AMxA4cCxQHRANz/H/9W/mz9xfwe/JL7IPvF+oT6efqR+ur6Jvu0+yf8vfyA/Uv+Bv+0/4AAQgEYArQCTAPsA0EElwTkBAwF7wS8BHMEPATDA04DyAIUAlQBsQD2/yz/gP7L/SX9iPwm/Nz7mvt/+1T7V/uB+9n7RPyp/B/9sf1T/g7/rf9oABoBxwFlAu0CWgO2AwAEQgRPBEsEQwQNBLoDVAPvAm4C9QFoAdMAIABs/8L+L/6u/TD9vPxk/Cj8Avz1+wH8HPw//JH85PxT/cz9XP7k/nX/CQCbAD8BzAFHArYCJQNwA6ADzAPbA9sDrAN2AzUD4AJ8AvIBagHXAEUAx/88/77+Of7N/WL9Bf3I/KD8d/xx/IH8m/zO/A/9ZP3J/UL+w/4//73/QgDMAEUBuQEgAoYC1QIIAy0DRgNNA0IDGAPfAqECTQLpAXsBEgGUABoAnP8j/7f+U/7t/ZP9Uv0X/ev84/zi/Pn8Gv1U/ZT93/00/p7+D/+I//X/agDYAEQBogH5AUgCjgK3AtgC7ALvAtYCrgKDAkgC+AGZAT8B1QBvAAIAmv8r/8v+a/4Y/tf9of1w/VD9RP1I/Vr9ef2o/er9OP6E/uD+RP+i/wwAawDPACwBggHLAQsCQQJnAoICjAKHAnACUgIlAukBqAFdAQcBqgBNAOz/jP8z/9z+j/5L/gz+3/25/ab9oP2k/bL90v39/Tj+dP7B/hP/aP/A/xMAbgDAABIBXQGZAdIBAQIdAjACOwIzAiUCBgLgAaoBbgEtAeEAkABAAO3/mf9K///+v/6E/lP+J/4J/vT98P34/Qr+Kv5R/oH+u/72/jz/gv/I/xAAVACaANgADwFBAWoBiAGhAawBsgGqAZwBhgFlAT4BDgHZAKEAZwAuAPX/vP+I/1P/Jf/+/tv+wP6t/qL+oP6k/rL+x/7g/gH/Jv9O/3v/qf/W/wMAMgBfAIcAqwDKAOMA+QAIARABEwEPAQYB9wDhAMkAqwCLAGkARAAfAP3/2f+5/5v/fv9m/1L/Qv84/zL/MP8y/zr/Rf9W/2n/f/+W/7D/y//m/wAAGgAyAEgAXABuAHwAiACQAJUAlgCTAI0AhQB6AGwAXABLADkAJgAUAAEA8P/f/9D/w/+3/63/pv+h/5//n/+h/6X/q/+z/7z/xv/R/93/6P/0////CAASABsAIgApAC4AMQAzADQANAAyAC8AKwAnACIAHAAWABEACwAGAAEA/f/6//f/9P/z//L/8v/y//P/9P/2//j/+v/8//7///8=';let tockBuf=null,tockLoading=false;
  function playTock(ctx){try{if(ctx.state==='suspended')ctx.resume();const play=()=>{const s=ctx.createBufferSource();s.buffer=tockBuf;const g=ctx.createGain();g.gain.value=.45;s.connect(g);g.connect(ctx.destination);s.start()};if(tockBuf){play();return}if(tockLoading)return;tockLoading=true;const bin=atob(TOCK_B64),bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);ctx.decodeAudioData(bytes.buffer.slice(0),b=>{tockBuf=b;tockLoading=false;play()},()=>{tockLoading=false})}catch(_){}}
 function tick(){
  if(!soundOn)return;
  try{
   const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
   audioContext=audioContext||new AC();
   playTock(audioContext); /* bu-tock-v3 iPhone naram tock */
  }catch(_){}
 }
 soundButton.addEventListener('click',()=>{soundOn=!soundOn;try{localStorage.setItem('bu-ui-sound',soundOn?'on':'off');}catch(_){}renderSoundButton();});
 renderSoundButton();
 document.addEventListener('click',event=>{
  const target=event.target.closest('a,button,[role="button"],summary,input,select,textarea,[onclick],[tabindex]:not([tabindex="-1"]),.journey-card,.place-card,.card,.state-card,.state,.filter-chip,.search-chip,.filter,[data-click-sound]');
  if(!target)return;
  if(target.closest('[data-sound-toggle]')){tick();return;}
  tick();
 },true);

 function regionalGlass(){
 if(!/^\/(?:states|union-territories)\//.test(location.pathname)||location.pathname.endsWith('/jharkhand.html'))return;
 const selector='.place-card,article.card,.destination-card,article.place,[data-place-name]';
 const cards=[...document.querySelectorAll(selector)].filter(c=>c.querySelector('h2,h3'));
 const hero=document.querySelector('.hero,.ap-hero,.history-hero,.page-hero,.region-hero,section[class*="hero"]');
 document.body.classList.add('bu-regional-liquid');
 const style=document.createElement('style');style.textContent=`
body.bu-regional-liquid{isolation:isolate;background:#203b34!important}
.bu-regional-liquid .bu-region-backdrop{position:fixed;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(120deg,#142e29b0,#142e2955);overflow:hidden}
.bu-region-backdrop img{width:100%;height:100%;object-fit:cover;filter:blur(9px);transform:scale(1.04);opacity:.62}
.bu-regional-liquid .bu-site-header{background:rgba(15,35,30,.38)!important;backdrop-filter:blur(18px) saturate(160%)!important;-webkit-backdrop-filter:blur(18px) saturate(160%)!important;border:1px solid #ffffff99!important;box-shadow:inset 0 1px 2px #ffffff80,0 10px 30px #0003!important;border-radius:24px!important}
.bu-regional-liquid .bu-site-header a,.bu-regional-liquid .bu-site-header button,.bu-regional-liquid .bu-brand small{color:#ffe4a7!important}
.bu-regional-liquid .bu-region-hero{background:linear-gradient(115deg,#102c27b0,#102c2744)!important;backdrop-filter:blur(4px) saturate(145%)!important;-webkit-backdrop-filter:blur(4px) saturate(145%)!important;border:1px solid #ffffff99!important;border-radius:30px!important;box-shadow:inset 0 1px 2px #ffffff88,0 16px 40px #0003!important}
.bu-region-hero h1,.bu-region-hero h2,.bu-region-hero small{color:#ffe2a0!important;text-shadow:0 2px 8px #0007}
.bu-region-hero p{color:#fff!important}
.bu-regional-liquid .place-card,.bu-regional-liquid article.card,.bu-regional-liquid .destination-card,.bu-regional-liquid article.place{background:#fffaf0e8!important;border:1px solid #ffffffb0!important;backdrop-filter:blur(12px);border-radius:24px!important}
.bu-regional-liquid .bu-local-search{display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:10px;margin:18px 0;border:1px solid #ffffffa0;border-radius:24px;background:#ffffff24;backdrop-filter:blur(12px);box-shadow:inset 0 1px 1px #ffffff88}
.bu-local-search input{flex:1 1 180px;min-width:0;background:#fffaf0ed!important;color:#30271a!important;border:1px solid #ffffffa0!important;border-radius:18px;padding:12px 15px;font:600 15px system-ui}
.bu-local-search button{border:1px solid #fff3cc;border-radius:999px;padding:12px 18px;background:linear-gradient(135deg,#ffe7a5,#c99b46);color:#30210e;font-weight:800;cursor:pointer}
.bu-local-search output{flex-basis:100%;color:#fff5df;font:600 13px system-ui}
.bu-regional-liquid .bu-local-hidden{display:none!important}
.bu-regional-liquid .bu-site-header a,.bu-regional-liquid .bu-site-header button,.bu-local-search button{transition:transform .45s cubic-bezier(.2,1.6,.45,1)!important}
.bu-regional-liquid .bu-site-header a:active,.bu-regional-liquid .bu-site-header button:active,.bu-local-search button:active{transform:scale(.92)!important}
@media(prefers-reduced-motion:reduce){.bu-regional-liquid .bu-site-header a,.bu-regional-liquid .bu-site-header button,.bu-local-search button{transition:none!important;transform:none!important}}
@media(prefers-reduced-transparency:reduce){.bu-region-backdrop{display:none}.bu-regional-liquid .bu-region-hero,.bu-regional-liquid .bu-site-header,.bu-local-search{background:#203b34!important;backdrop-filter:none!important}}
 
.bu-regional-liquid h1{color:#ffe3a0!important;text-shadow:0 2px 5px #000!important}
.bu-regional-liquid h1+p,.bu-regional-liquid h1+div:not(.place-card){color:#fff!important;text-shadow:0 1px 4px #000}
.bu-regional-liquid .bu-region-backdrop{background:#142e29!important}
.bu-regional-liquid .bu-region-backdrop img{opacity:.32!important}
.bu-regional-liquid .bu-region-hero p{color:#fff!important;text-shadow:0 1px 4px #000}
.bu-regional-liquid .place-card h1,.bu-regional-liquid .place-card h2,.bu-regional-liquid .place-card h3{color:#63451a!important;text-shadow:none!important}
.bu-regional-liquid .place-card p{color:#30271a!important;text-shadow:none!important}
\nbody.bu-has-shared-search .bu-glass-search:not(.bu-local-search){display:none!important}\n`;document.head.append(style);
 if(hero)hero.classList.add('bu-region-hero');
 const backdrop=document.createElement('div');backdrop.className='bu-region-backdrop';backdrop.setAttribute('aria-hidden','true');document.body.prepend(backdrop);
 const photo=cards.map(c=>c.querySelector('img[src]')).find(i=>i&&/^https?:|^\.\.\/assets\//.test(i.getAttribute('src')));
 if(photo){const img=document.createElement('img');img.alt='';img.src=photo.src;img.decoding='async';img.onerror=()=>img.remove();backdrop.append(img);}
 if(!cards.length||document.getElementById('biharDirectSearch'))return;
 const norm=s=>String(s||'').normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}\p{M}]+/gu,' ').trim();
 const entries=cards.map(card=>{const h=card.querySelector('.place-copy h2,h2,h3'),hi=h?.querySelector('.hindi-name');return {card,name:norm(card.dataset.place||card.dataset.placeName||card.dataset.name||h?.textContent),en:norm([...h?.childNodes||[]].filter(n=>n.nodeType===3).map(n=>n.textContent).join(' ')),hi:norm(hi?.textContent),city:norm(card.dataset.city||card.querySelector('.number,.location,.city')?.textContent)}});

 document.body.classList.add('bu-has-shared-search');
 const old=[...document.querySelectorAll('input[type="search"],input[id$="Query"],input[id="biharDirectQuery"]')].filter(i=>!i.closest('.bu-site-header')&&!i.closest('.bu-local-search'));
 const form=document.createElement('form');form.className='bu-local-search bu-regional-search';form.setAttribute('role','search');form.setAttribute('aria-label','Find a place on this page');
 form.innerHTML='<input type="search" aria-label="Search places on this page" placeholder="Find a tourist place, temple or city…" autocomplete="off"><button type="submit">Find place ↗</button><output aria-live="polite"></output>';
 const input=form.querySelector('input'),out=form.querySelector('output');
 // Keep legacy elements in the DOM: their page scripts may still reference them.
 // Hide only the legacy control, never remove a section, script or photo hero.
 for(const previous of old){
  const wrapper=previous.closest('form,.bu-glass-search,.jh-search,.ap-search,.searchbox,.search-panel,.bu-search-row,.search-form')||previous;
  if(wrapper===hero||wrapper.contains(cards[0]))continue;
  if(wrapper.tagName==='FORM'||wrapper!==previous){
   wrapper.setAttribute('hidden','');wrapper.style.setProperty('display','none','important');wrapper.setAttribute('aria-hidden','true');
  }else{previous.setAttribute('hidden','');previous.style.setProperty('display','none','important');previous.setAttribute('tabindex','-1');}
 }
 // Search must not be placed inside image/gradient heroes: overflow and overlays intercept it.
 const cardParent=cards[0].parentElement;
 const anchor=cardParent&&cardParent.matches('main,body,.wrap')?cards[0]:cardParent||cards[0];
 anchor.before(form);
 form.style.cssText='position:relative;z-index:5;isolation:isolate;width:min(760px,100%);max-width:100%;margin:20px auto 26px;background:rgba(16,55,45,.92);box-shadow:0 12px 32px #041b1745;';
 form.classList.add('bu-search-live');
 function filter(go){
  const q=norm(input.value),words=q.split(' ').filter(Boolean);
  const exact=q?entries.filter(e=>[e.name,e.en,e.hi].includes(q)):[];
  const found=!q?entries:exact.length?exact:entries.filter(e=>words.every(w=>(e.name+' '+e.en+' '+e.hi+' '+e.city).includes(w)));
  const foundSet=new Set(found.map(e=>e.card));
  for(const e of entries){const match=foundSet.has(e.card);e.card.classList.toggle('bu-local-hidden',!match);e.card.hidden=!match;if(match)e.card.style.removeProperty('display');}
  out.textContent=found.length?found.length+' matching '+(found.length===1?'destination':'destinations'):'No matching place — try a different name or city';
  if(go&&q&&found.length){const target=found[0].card;target.style.scrollMarginTop='110px';target.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
 }

 input.addEventListener('input',()=>filter(false));form.addEventListener('submit',e=>{e.preventDefault();filter(true)});form.querySelector('button').addEventListener('click',e=>{e.preventDefault();filter(true)});input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();filter(true)}});const initial=new URLSearchParams(location.search);input.value=initial.get('place')||initial.get('city')||'';filter(false);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',regionalGlass,{once:true});else regionalGlass();

})();