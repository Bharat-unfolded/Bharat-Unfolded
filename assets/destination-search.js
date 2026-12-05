/* Bharat Unfolded — reliable homepage destination search */
(()=>{'use strict';
const regions=[
["Andhra Pradesh","andhra-pradesh","states"],["Arunachal Pradesh","arunachal-pradesh","states"],["Assam","assam","states"],["Bihar","bihar","states"],["Chhattisgarh","chhattisgarh","states"],["Goa","goa","states"],["Gujarat","gujarat","states"],["Haryana","haryana","states"],["Himachal Pradesh","himachal-pradesh","states"],["Jharkhand","jharkhand","states"],["Karnataka","karnataka","states"],["Kerala","kerala","states"],["Madhya Pradesh","madhya-pradesh","states"],["Maharashtra","maharashtra","states"],["Manipur","manipur","states"],["Meghalaya","meghalaya","states"],["Mizoram","mizoram","states"],["Nagaland","nagaland","states"],["Odisha","odisha","states"],["Punjab","punjab","states"],["Rajasthan","rajasthan","states"],["Sikkim","sikkim","states"],["Tamil Nadu","tamil-nadu","states"],["Telangana","telangana","states"],["Tripura","tripura","states"],["Uttar Pradesh","uttar-pradesh","states"],["Uttarakhand","uttarakhand","states"],["West Bengal","west-bengal","states"],
["Andaman and Nicobar Islands","andaman-and-nicobar-islands","union-territories"],["Chandigarh","chandigarh","union-territories"],["Dadra and Nagar Haveli and Daman and Diu","dadra-nagar-haveli-and-daman-and-diu","union-territories"],["Delhi","delhi","union-territories"],["Jammu and Kashmir","jammu-and-kashmir","union-territories"],["Ladakh","ladakh","union-territories"],["Lakshadweep","lakshadweep","union-territories"],["Puducherry","puducherry","union-territories"]];
const form=document.getElementById('siteSearch'),input=document.getElementById('searchInput');
if(!form||!input)return;
const panel=document.createElement('section');panel.id='buSearchResults';panel.className='bu-search-results';panel.hidden=true;panel.setAttribute('aria-live','polite');panel.setAttribute('aria-label','Search results');form.insertAdjacentElement('afterend',panel);
const style=document.createElement('style');style.textContent=`
.bu-search-results{position:relative;z-index:30;width:min(760px,90%);margin:14px auto;padding:14px;border:1px solid rgba(229,196,119,.4);border-radius:20px;background:rgba(20,18,13,.97);box-shadow:0 20px 65px #0007;backdrop-filter:blur(22px);color:#fffaf0}.bu-search-results[hidden]{display:none!important}.bu-search-results-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:0 0 10px;color:#e5c477;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}.bu-search-clear{border:1px solid #e5c47777;border-radius:30px;background:#e5c47718;color:#f7edcf;padding:7px 12px}.bu-search-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;max-height:420px;overflow:auto}.bu-search-card{display:block;padding:13px;border:1px solid #e5c47733;border-radius:13px;background:#ffffff0b;color:#fffaf0;text-decoration:none}.bu-search-card strong{display:block;color:#f4d895;font:600 16px Georgia,serif;margin-bottom:5px}.bu-search-card span{color:#d3c7ad;font-size:11px;line-height:1.5}.bu-search-empty{padding:15px 5px;color:#e5dac3;font-size:13px;line-height:1.7}@media(max-width:600px){.bu-search-results{width:100%}.bu-search-list{grid-template-columns:1fr;max-height:55vh}}`;document.head.appendChild(style);
const norm=s=>String(s||'').toLowerCase().normalize('NFC').replace(/&amp;/g,'&').replace(/[^\p{L}\p{N}\p{M}]+/gu,' ').trim().replace(/\s+/g,' ');
const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function score(q,v){q=norm(q);v=norm(v);if(!q||!v)return 0;if(q===v)return 100;if(v.startsWith(q))return 90;if(v.includes(q))return 80;const words=v.split(' '),parts=q.split(' ');if(parts.every(p=>words.some(w=>w.startsWith(p)||w.includes(p))))return 65;return 0;}
const templeWords=/temple|mandir|devalaya|devasthan|jyotirlinga|shrine|matha|math|gurudwara|gurdwara|harmandir|jagannath|amarnath|vaishno|badrinath|kedarnath|somnath|meenakshi|brihadeeswarar|lingaraj|kamakhya|mahakaleshwar|omkareshwar|tirupati|venkateswara|rameswaram|ramanathaswamy|kashi vishwanath|golden temple|akshardham|ram janmabhoomi|bodh gaya|mahavir mandir/i;
const regionEntries=regions.map(([state,slug,prefix])=>({name:state,state,city:'',href:prefix+'/'+slug+'.html',region:true,tags:''}));
let destinations=[],loaded=false,loadError=false,pendingSubmit=false;
function parsePage(html,state,slug,prefix){
 const doc=new DOMParser().parseFromString(html,'text/html'),cards=[...doc.querySelectorAll('.place-card,article.card,.destination-card,article.place,[data-place-name]')],out=[],seen=new Set();
 for(const card of cards){
  const heading=card.querySelector('.place-copy h2,h2,h3,[data-place-name]');
  const name=String(card.dataset.place||card.dataset.placeName||card.dataset.name||heading?.textContent||'').replace(/\s+/g,' ').trim();
  if(!name)continue;
  const id=card.id||'',key=norm(name)+'|'+id;if(seen.has(key))continue;seen.add(key);
  const loc=card.dataset.city||card.querySelector('.location,.loc,.meta,.kicker,[data-location]')?.textContent||'';
  const desc=card.querySelector('.place-copy p,.description,.desc,p')?.textContent||'';
  const tags=[card.dataset.search,card.dataset.tags,card.dataset.keywords,card.dataset.category,card.dataset.type,loc,desc].filter(Boolean).join(' ');
  const parts=loc.split(/[·,]/).map(x=>x.trim()).filter(Boolean);
  out.push({name,state,city:parts[0]||state,slug,id,tags,isTemple:templeWords.test(name),href:prefix+'/'+slug+'.html'+(id?'#'+encodeURIComponent(id):'#bu-place='+encodeURIComponent(name))});
 }
 const dynamic=html.match(/const places\s*=\s*(\[[\s\S]*?\]);/);if(dynamic){try{for(const p of JSON.parse(dynamic[1]))if(p.n)out.push({name:p.n,state,city:p.loc||state,tags:p.desc||'',isTemple:templeWords.test(p.n),href:prefix+'/'+slug+'.html?place='+encodeURIComponent(p.n)});}catch{}}
 return out;
}
async function fetchRegion(region){
 const [state,slug,prefix]=region;
 try{
  const url=new URL(prefix+'/'+slug+'.html',document.baseURI);
  const res=await fetch(url.href,{cache:'no-cache'});
  if(!res.ok)throw new Error('HTTP '+res.status);
  return parsePage(await res.text(),state,slug,prefix);
 }catch(err){console.warn('[Bharat Unfolded search] Could not load '+state,err);return[];}
}
async function loadAll(){
 const batches=[];
 for(let i=0;i<regions.length;i+=12)batches.push(regions.slice(i,i+12));
 for(const batch of batches){
  const group=await Promise.all(batch.map(fetchRegion));
  destinations.push(...group.flat());
  if(input.value.trim().length>=2)render(input.value,false);
 }
 loaded=true;loadError=destinations.length===0;
 if(input.value.trim().length>=2)render(input.value,pendingSubmit);pendingSubmit=false;
}
function clear(){pendingSubmit=false;input.value='';panel.hidden=true;panel.innerHTML='';input.focus();}
function render(raw,submit=false){
 if(submit&&!loaded){pendingSubmit=true;submit=false;}
 const q=norm(raw);if(q.length<2){panel.hidden=true;panel.innerHTML='';return;}
 panel.hidden=false;
 const exactRegion=regionEntries.find(d=>norm(d.name)===q||({mp:'madhya pradesh',up:'uttar pradesh',odisha:'odisha',orissa:'odisha',uttaranchal:'uttarakhand',pondicherry:'puducherry'})[q]===norm(d.name));if(exactRegion){pendingSubmit=false;if(submit){location.assign(exactRegion.href);return;}panel.innerHTML='<div class="bu-search-results-head"><span>Matching state or territory · 1</span><button class="bu-search-clear" type="button" data-clear>Clear ×</button></div><div class="bu-search-list"><a class="bu-search-card" href="'+exactRegion.href+'"><strong>'+escapeHtml(exactRegion.name)+'</strong><span>Open region guide ↗</span></a></div>';panel.querySelector('[data-clear]').addEventListener('click',clear);return;}
 if(!loaded&&!exactRegion&&!destinations.length){if(submit)pendingSubmit=true;panel.innerHTML='<div class="bu-search-empty">Loading destination guides…</div>';return;}
 const templeQuery=/(^|\s)(temple|mandir|mandirs|temples)(\s|$)/.test(q);
 let source=templeQuery?destinations.filter(d=>d.isTemple):[...regionEntries,...destinations];
 let hits=source.map(d=>({d,s:d===exactRegion?300:Math.max(score(q,d.name)*2,score(q,d.name+' '+d.city+' '+d.state)*1.15,score(q,d.city)*.9,score(q,d.tags)*.35)})).filter(x=>x.s>0);if(exactRegion)hits=[{d:exactRegion,s:300},...hits.filter(x=>x.d!==exactRegion)];
 hits.sort((a,b)=>b.s-a.s||a.d.name.localeCompare(b.d.name));
 const unique=new Map();for(const h of hits)if(!unique.has(h.d.href))unique.set(h.d.href,h.d);
 const results=[...unique.values()].slice(0,100);if(submit&&results.length){const exact=results.filter(d=>norm(d.name)===q);if(exact.length===1){location.assign(exact[0].href);return;}if(results.length===1){location.assign(results[0].href);return;}}
 if(!results.length){panel.innerHTML='<div class="bu-search-empty">“'+escapeHtml(raw)+'” ke liye result nahi mila. Place, city, state ya temple ka naam try karo. <button class="bu-search-clear" type="button" data-clear>Clear</button></div>';panel.querySelector('[data-clear]').addEventListener('click',clear);return;}
 const label=templeQuery?'Only matching temples': 'Matching destinations';
 panel.innerHTML='<div class="bu-search-results-head"><span>'+label+' · '+results.length+'</span><button class="bu-search-clear" type="button" data-clear>Clear ×</button></div><div class="bu-search-list">'+results.map(d=>'<a class="bu-search-card" href="'+d.href+'"><strong>'+escapeHtml(d.name)+'</strong><span>'+escapeHtml([d.city,d.state].filter(Boolean).join(' · '))+'</span></a>').join('')+'</div>';
 panel.querySelector('[data-clear]').addEventListener('click',clear);
}
input.addEventListener('input',()=>{pendingSubmit=false;if(input.value.trim().length>=2)ensureLoaded();render(input.value);});
form.addEventListener('submit',e=>{e.preventDefault();ensureLoaded();render(input.value,true);});
document.addEventListener('click',e=>{if(!panel.contains(e.target)&&!form.contains(e.target))panel.hidden=true;});
let loading=false;
function ensureLoaded(){if(loaded||loading)return;loading=true;loadAll();}
})();