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
// Search aliases for common Hindi names. English queries keep the existing ranker.
const hindiAliases={
 'जयपुर':'jaipur','कोटा':'kota','पटना':'patna','गया':'gaya','बोध गया':'bodh gaya','दरभंगा':'darbhanga','नालंदा':'nalanda','राजगीर':'rajgir','निर्मली':'nirmali','वाराणसी':'varanasi','बनारस':'varanasi','आगरा':'agra','उदयपुर':'udaipur','जोधपुर':'jodhpur','मनाली':'manali','शिमला':'shimla','काशी':'varanasi','अयोध्या':'ayodhya',
 'बिहार':'bihar','राजस्थान':'rajasthan','दिल्ली':'delhi','नई दिल्ली':'delhi','गोवा':'goa','गुजरात':'gujarat','केरल':'kerala','उत्तर प्रदेश':'uttar pradesh','मध्य प्रदेश':'madhya pradesh','महाराष्ट्र':'maharashtra','पंजाब':'punjab','हरियाणा':'haryana','उत्तराखंड':'uttarakhand','झारखंड':'jharkhand','छत्तीसगढ़':'chhattisgarh','ओडिशा':'odisha','असम':'assam','पश्चिम बंगाल':'west bengal','हिमाचल प्रदेश':'himachal pradesh','तमिलनाडु':'tamil nadu','कर्नाटक':'karnataka','तेलंगाना':'telangana','आंध्र प्रदेश':'andhra pradesh','अरुणाचल प्रदेश':'arunachal pradesh','मणिपुर':'manipur','मेघालय':'meghalaya','मिजोरम':'mizoram','नागालैंड':'nagaland','सिक्किम':'sikkim','त्रिपुरा':'tripura',
 'अंडमान और निकोबार द्वीपसमूह':'andaman and nicobar islands','चंडीगढ़':'chandigarh','जम्मू और कश्मीर':'jammu and kashmir','लद्दाख':'ladakh','लक्षद्वीप':'lakshadweep','पुडुचेरी':'puducherry','दादरा और नगर हवेली और दमन और दीव':'dadra and nagar haveli and daman and diu',
 'ताज महल':'taj mahal','ताजमहल':'taj mahal','हवा महल':'hawa mahal','आमेर किला':'amer fort','जल महल':'jal mahal','कुतुब मीनार':'qutub minar','महाबोधि मंदिर':'mahabodhi temple','जगन्नाथ मंदिर':'jagannath temple','निर्मल बाबा मंदिर':'nirmal baba mandir','मंदिर':'temple','बिहार के मंदिर':'bihar temple','जयपुर के मंदिर':'jaipur temple'
};
const translatedQuery=value=>{const key=norm(value);return Object.hasOwn(hindiAliases,key)?hindiAliases[key]:key;};
const regionEntries=regions.map(([name,slug,folder])=>({name,state:name,city:'',href:folder+'/'+slug+'.html',region:true}));
const templeRx=/temple|mandir|shrine|math|monastery|gurudwara|gurdwara|mosque|church|dargah|jyotirlinga|mahavir|mahaveer|मंदिर|धाम/i;
let destinations=[],loaded=false,loading=false,loadError=false,submitted=false;
function score(q,v){
 const text=norm(v);if(!text)return 0;
 if(text===q)return 100;
 if(text.startsWith(q))return 85;
 if(text.includes(q))return 65;
 const terms=q.split(' ').filter(Boolean);
 return terms.every(term=>text.split(' ').some(w=>w.startsWith(term)))?45:0;
}
async function loadIndex(){
 if(loaded||loading)return;loading=true;
 try{
  const response=await fetch('assets/destination-index.json?v=20261207',{cache:'force-cache'});
  if(!response.ok)throw Error('Index HTTP '+response.status);
  const data=await response.json();
  if(!data||!Array.isArray(data.places)||data.regions?.length!==36)throw Error('Incomplete destination index');
  destinations=data.places.filter(p=>p&&p.n&&p.h).map(p=>({name:p.n,state:p.s||'',city:p.c||'',href:p.h,isTemple:templeRx.test(p.n),region:false}));
  loaded=true;
 }catch(err){loadError=true;console.warn('[Bharat Unfolded search] Index unavailable',err);}
 finally{loading=false;if(input.value.trim().length>=2)render(input.value,submitted);submitted=false;}
}
function clear(){submitted=false;input.value='';panel.hidden=true;panel.replaceChildren();input.focus();}
function render(value,submit=false){
 const q=translatedQuery(value);
 if(q.length<2){panel.hidden=true;panel.replaceChildren();return;}
 const exactRegion=regionEntries.find(r=>norm(r.name)===q||({mp:'madhya pradesh',up:'uttar pradesh',orissa:'odisha',pondicherry:'puducherry'})[q]===norm(r.name));
 if(exactRegion&&submit){location.assign(exactRegion.href);return;}
 if(submit&&!loaded&&!loadError){submitted=true;loadIndex();}
 let source=[...regionEntries,...destinations];
 const templeFilter=/(^|\s)(temple|mandir|mandirs|temples)(\s|$)/.test(q);
 if(templeFilter)source=source.filter(p=>p.isTemple);
 let found=source.map(p=>({p,rank:Math.max(score(q,p.name)*2,score(q,p.city)*1.4,score(q,p.state)*.7,score(q,p.name+' '+p.city+' '+p.state))})).filter(v=>v.rank>0);
 found.sort((a,b)=>b.rank-a.rank||a.p.name.localeCompare(b.p.name));
 const unique=new Map();for(const hit of found)if(!unique.has(hit.p.href))unique.set(hit.p.href,hit.p);
 const matches=[...unique.values()].slice(0,80);
 if(submit&&loaded&&matches.length===1){location.assign(matches[0].href);return;}
 panel.hidden=false;
 const header='<div class="bu-search-results-head"><span>'+escapeHtml(matches.length+' matching places')+'</span><button class="bu-search-clear" type="button" data-clear>Clear ×</button></div>';
 let body;
 if(matches.length)body='<div class="bu-search-list">'+matches.map(p=>'<a class="bu-search-card" href="'+escapeHtml(p.href)+'"><strong>'+escapeHtml(p.name)+'</strong><span>'+escapeHtml([p.city,p.state].filter(Boolean).join(' · '))+'</span></a>').join('')+'</div>';
 else body='<div class="bu-search-empty">'+(!loaded&&!loadError?'Loading local destination index…':loadError?'Destination index is temporarily unavailable. Try a state name or <a href="destinations.html">browse destinations</a>.':'No match for “'+escapeHtml(value)+'”. Try a state, city, temple or attraction.')+'</div>';
 panel.innerHTML=header+body;
 panel.querySelector('[data-clear]')?.addEventListener('click',clear);
}
input.addEventListener('input',()=>{submitted=false;render(input.value,false);if(input.value.trim().length>=2)loadIndex();});
form.addEventListener('submit',event=>{event.preventDefault();submitted=true;render(input.value,true);});
form.addEventListener('keydown',event=>{if(event.key==='Escape'&&!panel.hidden){panel.hidden=true;event.preventDefault();}});
document.addEventListener('click',event=>{if(!panel.contains(event.target)&&!form.contains(event.target))panel.hidden=true;});
})();