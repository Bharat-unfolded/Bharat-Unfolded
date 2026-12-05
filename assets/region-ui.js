/* Bharat Unfolded — unified regional navigation, footer and click sound */
(()=> {
 'use strict';
 if(window.__bharatUnfoldedRegionUI)return;
 window.__bharatUnfoldedRegionUI=true;
 const home=(location.pathname.includes('/states/')||location.pathname.includes('/union-territories/'))?'../index.html':'index.html';
 const navItems=[
  ['Latest updates',home+'#updates'],['All states',home+'#states'],['Union Territories',home+'#union-territories'],
  ['Famous places',home+'#places'],['Explore more',home+'#discover'],['Contact',home+'#contact'],['Policies',home+'#policies']
 ];
 const header=document.createElement('header');
 header.className='bu-site-header';
 header.innerHTML='<a class="bu-brand" href="'+home+'" aria-label="Bharat Unfolded home"><span class="bu-brand-mark" aria-hidden="true">भ</span><span>BHARAT UNFOLDED<small>DISCOVER THE INCREDIBLE</small></span></a><nav class="bu-main-nav" aria-label="Main navigation">'+navItems.map(([label,url])=>'<a href="'+url+'">'+label+'</a>').join('')+'</nav><div class="bu-header-tools"><button class="bu-sound-toggle" type="button" data-sound-toggle aria-label="Mute click sounds" aria-pressed="true" title="Mute click sounds">♪ <span>Sound on</span></button><button class="bu-menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="bu-main-nav">☰</button></div>';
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
 footer.innerHTML='<div class="bu-footer-grid"><section><h2>Bharat Unfolded</h2><p>Discover the stories, landscapes, heritage and cultures of India — one destination at a time.</p><p><strong>Founder:</strong> Vikash Kumar</p></section><section><h3>Get in touch</h3><p><strong>Email</strong><br><a href="mailto:official@vezorex.shop">official@vezorex.shop</a></p><p><strong>Phone</strong><br><a href="tel:+919460411301">+91 94604 11301</a></p></section><section><h3>Explore & policies</h3><div class="bu-footer-links"><a href="'+home+'#updates">Latest updates</a><a href="'+home+'#states">All states</a><a href="'+home+'#union-territories">Union Territories</a><a href="'+home+'#places">Famous places</a><a href="../terms.html">Terms & Conditions</a><a href="../privacy-policy.html">Privacy Policy</a><a href="../disclaimer.html">Disclaimer</a></div></section></div><div class="bu-footer-bottom"><span>© <span data-bu-year></span> Bharat Unfolded. All rights reserved.</span><a href="'+home+'">Back to Bharat Unfolded ↗</a></div>';
 footer.querySelector('[data-bu-year]').textContent=new Date().getFullYear();
 document.body.insertBefore(header,document.body.firstChild);
 document.body.appendChild(footer);
 if(pageNote)footer.before(pageNote);
 function enhanceSearchAndGrids(){
  document.querySelectorAll('input[type="search"]').forEach(input=>{
   const host=input.closest('form,.bu-glass-search,.searchbox,.search,.search-panel,.jh-search,.ap-search');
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
 function tick(){
  if(!soundOn)return;
  try{
   const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
   audioContext=audioContext||new AC();
   if(audioContext.state==='suspended')audioContext.resume();
   const now=audioContext.currentTime;
   [[0,1320,.025,.028],[.035,1760,.012,.024]].forEach(([delay,freq,volume,duration])=>{
    const osc=audioContext.createOscillator(),gain=audioContext.createGain();
    osc.type='sine';osc.frequency.setValueAtTime(freq,now+delay);
    gain.gain.setValueAtTime(.0001,now+delay);
    gain.gain.exponentialRampToValueAtTime(volume,now+delay+.004);
    gain.gain.exponentialRampToValueAtTime(.0001,now+delay+duration);
    osc.connect(gain);gain.connect(audioContext.destination);
    osc.start(now+delay);osc.stop(now+delay+duration+.005);
   });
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
})();