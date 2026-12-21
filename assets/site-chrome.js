/* Bharat Unfolded — har page par search bar + footer links (21 Dec 2026) */
(()=>{'use strict';
const script=document.currentScript;
const base=script?script.src.replace(/assets\/site-chrome\.js.*$/,''):'/';
const $=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstElementChild};
/* --- Search bar --- */
const wrap=$('<div class="bu-dg-searchwrap"><form class="bu-dg-search" role="search"><span aria-hidden="true">🔍</span><input type="search" placeholder="Search places — Taj Mahal, Rajgir, Bihar…" aria-label="Search places" autocomplete="off"><button type="submit">Search</button></form><div class="bu-dg-results" hidden></div></div>');
const header=document.querySelector('header:not(.bu-page-head)');
if(header){header.insertAdjacentElement('afterend',wrap)}
else{
  const bar=$('<div class="bu-dg-topbar"><a href="'+base+'">BHARAT UNFOLDED</a></div>');
  bar.appendChild(wrap);document.body.insertBefore(bar,document.body.firstChild);
}
const form=wrap.querySelector('form'),input=wrap.querySelector('input'),box=wrap.querySelector('.bu-dg-results');
let data=null,loading=null,results=[];
function load(){
  if(data)return Promise.resolve(data);
  if(!loading)loading=fetch(base+'assets/destination-index.json').then(r=>r.json()).then(d=>{
    data=[...(d.regions||[]).map(x=>({n:x.n,s:'State / UT',h:x.h})),
          ...(d.places||[]).map(x=>({n:x.n,s:x.c?x.c+', '+x.s:x.s,h:x.h}))];
    return data;}).catch(()=>{data=[];return data});
  return loading;
}
input.addEventListener('focus',load);
function esc(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
async function search(){
  const q=input.value.trim().toLowerCase();
  if(q.length<2){box.hidden=true;results=[];return}
  const all=await load();
  results=all.filter(x=>(x.n+' '+x.s).toLowerCase().includes(q))
    .sort((a,b)=>(b.n.toLowerCase().startsWith(q)-a.n.toLowerCase().startsWith(q))||a.n.length-b.n.length)
    .slice(0,8);
  box.innerHTML=results.length
    ?results.map(x=>'<a href="'+base+x.h+'"><span>'+esc(x.n)+'</span><small>'+esc(x.s)+'</small></a>').join('')
    :'<div class="bu-dg-noresult">No place found for “'+esc(input.value.trim())+'”. <a href="'+base+'destinations.html">See all destinations →</a></div>';
  box.hidden=false;
}
let timer;input.addEventListener('input',()=>{clearTimeout(timer);timer=setTimeout(search,120)});
form.addEventListener('submit',e=>{e.preventDefault();
  if(results.length)location.href=base+results[0].h;
  else search().then(()=>{if(results.length)location.href=base+results[0].h;else location.href=base+'destinations.html'});});
document.addEventListener('click',e=>{if(!wrap.contains(e.target))box.hidden=true});
input.addEventListener('keydown',e=>{if(e.key==='Escape')box.hidden=true});
/* --- Footer links --- */
const links='<nav class="bu-dg-footlinks" aria-label="Footer"><a href="'+base+'about.html">About</a><a href="'+base+'contact.html">Contact</a><a href="'+base+'privacy-policy.html">Privacy Policy</a><a href="'+base+'terms.html">Terms</a><a href="'+base+'destinations.html">All Destinations</a></nav>';
const footer=document.querySelector('footer,.foot');
if(footer){if(!footer.querySelector('.bu-dg-footlinks'))footer.insertAdjacentHTML('beforeend',links)}
else document.body.insertAdjacentHTML('beforeend','<footer class="bu-dg-footer">© 2026 Bharat Unfolded'+links+'</footer>');
})();
