/* Bharat Unfolded Nearby Tourist Places — user initiated OSM queries only */
(() => {
'use strict';
const byId = id => document.getElementById(id);
const status = byId('status'), summary=byId('summary'), results=byId('results');
const locate=byId('locate'),citySearch=byId('citySearch'),city=byId('city'),radius=byId('radius');
const filters=[...document.querySelectorAll('.filter')];
const radiusHelp=byId('radiusHelp');
function showRadiusStatus(mode){
 if(!radiusHelp)return;
 radiusHelp.dataset.mode=mode;
 radiusHelp.textContent=mode==='guide'
  ? 'Radius not applied to these guide suggestions. Search another city or use your location for live results.'
  : mode==='unavailable'
  ? 'Live map unavailable, so this radius was not applied.'
  : mode==='catalog'
  ? 'Applies to the coordinate-checked guide places. Distances are straight-line, not driving distances.'
  : 'Applies when place coordinates are available. Distances are approximate and straight-line.';
}
let places=[],kind='all',working=false,searchNumber=0,center=null,usingJaipurGuide=false,usingKotaGuide=false;
// Published Jaipur city reference point, not the visitor's location.
// https://www.wikidata.org/wiki/Q66485 (26°54′54″N, 75°49′12″E).
const jaipurCenter={lat:26.915,lon:75.82};
const jaipurLandmarks=[
 {
  "name": "Hawa Mahal",
  "lat": 26.924,
  "lon": 75.82672,
  "source": "https://commons.wikimedia.org/wiki/File:Hawa_Mahal_--_Jaipur.jpg"
 },
 {
  "name": "Jaipur City Palace",
  "lat": 26.92583,
  "lon": 75.82361,
  "source": "https://en.wikipedia.org/wiki/City_Palace,_Jaipur"
 },
 {
  "name": "Jantar Mantar, Jaipur",
  "lat": 26.92428,
  "lon": 75.82186,
  "source": "https://whc.unesco.org/uploads/nominations/1338.pdf#page=2"
 },
 {
  "name": "Albert Hall Museum",
  "lat": 26.90806,
  "lon": 75.81806,
  "source": "https://www.wikidata.org/wiki/Q4710411"
 },
 {
  "name": "Nahargarh Fort",
  "lat": 26.9375,
  "lon": 75.81583,
  "source": "https://www.wikidata.org/wiki/Q2723401"
 },
 {
  "name": "Amer (Amber) Fort",
  "lat": 26.9859,
  "lon": 75.8507,
  "source": "https://www.wikidata.org/wiki/Q97119519"
 }
];
// Kota heritage coordinates from Rajasthan's Mukundra Hills zonal master plan.
const kotaSources='https://environment.rajasthan.gov.in/content/dam/environment/Env/ZMP/ZMP_MHTR.pdf#page=77';
const decimal=(d,m,s)=>d+m/60+s/3600;
const kotaLandmarks=[
 ['Seven Wonders Park','nature',10,48.33,50,55.60],
 ['Chambal Riverfront','attraction',10,43.81,49,49.48],
 ['Kota Garh (Laal Burj)','heritage',10,39.79,50,11.09],
 ['Bheetariya Kund','temple',9,18.51,49,5.12],
 ['Geparnath Temple','temple',8,31.97,48,12.44],
 ['Garadiya Mahadev Temple','temple',7,2.46,43,46.76]
].map(([name,kind,latMin,latSec,lonMin,lonSec])=>({name,kind,lat:decimal(25,latMin,latSec),lon:decimal(75,lonMin,lonSec),source:kotaSources}));
// Community Overpass instances may rate-limit or become unavailable. No API key or server proxy.
const endpoints=['https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter','https://overpass.private.coffee/api/interpreter'];
const classify=t=>{
 if(t.amenity==='place_of_worship'||t.building==='temple'||t.religion||t.historic==='wayside_shrine')return 'temple';
 if(t.historic||['museum','gallery'].includes(t.tourism))return 'heritage';
 if(['park','nature_reserve','garden'].includes(t.leisure)||['viewpoint','picnic_site'].includes(t.tourism)||['waterfall','peak','beach','cave_entrance'].includes(t.natural))return 'nature';
 return 'attraction';
};
const categoryName={temple:'Temple & worship',heritage:'Heritage',nature:'Nature & park',attraction:'Tourist attraction'};
const deg = n=>n*Math.PI/180;
function distance(a,b,c,d){const deltaLat=deg(c-a),deltaLon=deg(d-b);const h=Math.sin(deltaLat/2)**2+Math.cos(deg(a))*Math.cos(deg(c))*Math.sin(deltaLon/2)**2;return 6371*2*Math.atan2(Math.sqrt(h),Math.sqrt(1-h));}
function setStatus(message,error=false){status.textContent=message;status.classList.toggle('error',error);}
function setBusy(on){working=on;locate.disabled=on;citySearch.disabled=on;radius.disabled=on;citySearch.textContent=on?'Searching…':'🔎 Search this city';}
function errorResults(message){results.replaceChildren();const p=document.createElement('p');p.className='empty';p.textContent=message;results.append(p);summary.textContent='No results to display.';}
// Read only existing, human-curated destination cards when external map services fail.
const guideCities={
 'patna':['bihar','bihar'], 'पटना':['bihar','bihar'], 'gaya':['bihar','bihar'], 'bodh gaya':['bihar','bihar'],
 'nalanda':['bihar','bihar'], 'rajgir':['bihar','bihar'], 'darbhanga':['bihar','bihar'],
 'kota':['rajasthan','rajasthan'], 'कोटा':['rajasthan','rajasthan'],
 'jaipur':['rajasthan','rajasthan'], 'jodhpur':['rajasthan','rajasthan'], 'udaipur':['rajasthan','rajasthan'],
 'jaisalmer':['rajasthan','rajasthan'], 'ajmer':['rajasthan','rajasthan'], 'pushkar':['rajasthan','rajasthan'],
 'bhopal':['madhya-pradesh','madhya pradesh'], 'indore':['madhya-pradesh','madhya pradesh'],
 'ujjain':['madhya-pradesh','madhya pradesh'], 'gwalior':['madhya-pradesh','madhya pradesh'],
 'delhi':['delhi','delhi','union-territories'], 'नई दिल्ली':['delhi','delhi','union-territories'],
 'agra':['uttar-pradesh','uttar pradesh'], 'varanasi':['uttar-pradesh','uttar pradesh'],
 'lucknow':['uttar-pradesh','uttar pradesh'], 'prayagraj':['uttar-pradesh','uttar pradesh'],
 'mumbai':['maharashtra','maharashtra'], 'pune':['maharashtra','maharashtra'],
 'kolkata':['west-bengal','west bengal'], 'chennai':['tamil-nadu','tamil nadu'],
 'hyderabad':['telangana','telangana'], 'bengaluru':['karnataka','karnataka'],
 'bangalore':['karnataka','karnataka'], 'kochi':['kerala','kerala'],
 'amritsar':['punjab','punjab'], 'chandigarh':['chandigarh','chandigarh','union-territories'],
 'srinagar':['jammu-and-kashmir','jammu and kashmir','union-territories']
};
const normCity=value=>String(value||'').toLowerCase().trim().replace(/\s+/g,' ');
/* Direct city suggestions from existing Bharat Unfolded guides. No live distance claims. */
const curatedCityPlaces={
 patna:[
 ['Buddha Smriti Park (Buddha Memorial Park)','Fraser Road, near Patna Junction','nature'],
 ['Bihar Museum','Bailey Road, Patna','heritage'],
 ['Golghar','Near Gandhi Maidan, Patna','heritage'],
 ['Mahavir Mandir (Patna)','Fraser Road, beside Patna Junction','temple'],
 ['Takhat Shri Harimandir Ji Patna Sahib','Harimandir Gali, Patna City','temple'],
 ['Shri Badi Patan Devi Temple, Patna','Sadikpur, Patna City','temple']
 ],
 kota:[
 ['Seven Wonders Park','Kota, Rajasthan','nature'],
 ['Chambal Riverfront','Kota, Rajasthan','attraction']
 ]
};
const curatedAliases={'पटना':'patna','कोटा':'kota'};
let directCity=null;
let gpsRequest=0;
// Published Kota reference point (25°11′N, 75°50′E), never the visitor's location.
const kotaCenter={name:'kota',lat:decimal(25,11,0),lon:decimal(75,50,0),label:'Kota city centre'};
const knownCityCenters=[kotaCenter,{name:'patna',lat:25.61,lon:85.14}];
function closeCity(lat,lon){const candidate=knownCityCenters.map(c=>({...c,km:distance(lat,lon,c.lat,c.lon)})).sort((a,b)=>a.km-b.km)[0];return candidate&&candidate.km<=25?candidate.name:null;}
function directCityName(q){
 const clean=normCity(q),first=clean.split(',')[0].trim();
 return curatedAliases[first]||(['patna','kota'].includes(first)?first:null);
}
function showDirectCity(q,options={}){
 const name=directCityName(q);
 if(!name)return false;
 directCity=name;places=[];if(!options.preserveGPS)center=null;
 showRadiusStatus('guide');
 const region=name==='patna'?'bihar':'rajasthan';
 const entries=curatedCityPlaces[name].filter(item=>kind==='all'||item[2]===kind);
 results.replaceChildren();
 const box=document.createElement('div');box.className='empty';
 const heading=document.createElement('h2');heading.className='guide-results-title';heading.textContent='Suggested places in '+name[0].toUpperCase()+name.slice(1);box.append(heading);
 const note=document.createElement('p');note.textContent='From our city guide, not a live radius search. Distances and opening hours are not verified.';box.append(note);
 const list=document.createElement('div');list.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px;margin-top:15px';
 for(const item of entries){
  const card=document.createElement('article');card.className='card';
  const tag=document.createElement('span');tag.className='category';tag.textContent=categoryName[item[2]];
  const h=document.createElement('h2');h.textContent=item[0];
  const p=document.createElement('p');p.textContent=item[1];
  const link=document.createElement('a');link.href='states/'+region+'.html#bu-place='+encodeURIComponent(item[0]);link.textContent='View full guide ↗';
  const map=document.createElement('a');map.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(item[0]+' '+name);map.rel='noopener noreferrer';map.target='_blank';map.textContent=' Find on map ↗';
  card.append(tag,h,p,link,map);list.append(card);
 }
 if(!entries.length){const empty=document.createElement('p');empty.textContent='No city suggestions for this category. Try All places.';box.append(empty);}
 box.append(list);
 const all=document.createElement('a');all.href='states/'+region+'.html';all.textContent='Open complete '+region+' guide ↗';box.append(all);
 results.append(box);
 summary.textContent=entries.length+' of '+curatedCityPlaces[name].length+' city-guide suggestions · not a live radius search.';
 setStatus('Showing '+name+' suggestions from Bharat Unfolded. Live nearby distances are not verified.');
 return true;
}

function cityGuide(label){
 const text=normCity(label);
 const key=Object.keys(guideCities).sort((a,b)=>b.length-a.length).find(city=>
   text===city||text.startsWith(city+',')||text.startsWith(city+' ')||text.includes(', '+city+','));
 return key?{city:key,slug:guideCities[key][0],region:guideCities[key][1],folder:guideCities[key][2]||'states'}:null;
}
async function localGuideFallback(label){
 const guide=cityGuide(label);
 if(!guide)return false;
 try{
  const url=guide.folder+'/'+guide.slug+'.html';
  const response=await withTimeout(url,{cache:'default'},9500);
  if(!response.ok)throw Error('Guide not available');
  const doc=new DOMParser().parseFromString(await response.text(),'text/html');
  const cards=[...doc.querySelectorAll('.place-card,article.card,.destination-card,article.place,[data-place-name]')];
  const matches=[],seen=new Set();
  for(const card of cards){
   const name=String(card.dataset.place||card.dataset.placeName||card.querySelector('.place-copy h2,h2,h3')?.textContent||'').replace(/\s+/g,' ').trim();
   const location=String(card.dataset.city||card.querySelector('.facts,.location,.loc,.meta,[data-location]')?.textContent||'').replace(/\s+/g,' ').trim();
   const phrase=normCity(name+' '+location);
   if(!name||!phrase.includes(guide.city)||seen.has(normCity(name)))continue;
   seen.add(normCity(name));
   matches.push({name,location:location.slice(0,140),id:card.id});
  }
  if(!matches.length)return false;
  results.replaceChildren();
  const box=document.createElement('div');box.className='empty';
  const heading=document.createElement('h2');heading.className='guide-results-title';heading.textContent='Suggested places in '+label.split(',')[0].trim();box.append(heading);
  const expl=document.createElement('p');expl.textContent='Live map unavailable. These are city-guide suggestions, not results within your selected radius.';box.append(expl);
  const list=document.createElement('div');list.className='results';list.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px;margin-top:15px;padding:0';
  for(const match of matches.slice(0,18)){
   const card=document.createElement('article');card.className='card';
   const heading=document.createElement('h2');heading.textContent=match.name;card.append(heading);
   const cityTag=document.createElement('p');cityTag.textContent=match.location||label;card.append(cityTag);
   const link=document.createElement('a');link.href=url+(match.id?'#'+encodeURIComponent(match.id):'#bu-place='+encodeURIComponent(match.name));link.textContent='View in Bharat Unfolded guide ↗';card.append(link);list.append(card);
  }
  box.append(list);
  const more=document.createElement('a');more.href=url;more.textContent='See all '+guide.region+' attractions ↗';box.append(more);
  results.append(box);summary.textContent=matches.length+' places from the existing '+guide.region+' guide (no live distance data).';
  return true;
 }catch(error){console.warn('[Nearby] Own guide not available',error);return false;}
}
async function mapFallback(lat,lon,label,message){
 places=[];results.replaceChildren();summary.textContent='Live map unavailable; checking our destination guides…';
 const nearbyCity=Number.isFinite(lat)&&Number.isFinite(lon)?closeCity(lat,lon):null;
 if(nearbyCity==='kota'){
  showKotaGuide(lat,lon,label);
  return;
 }
 const shown=nearbyCity?showDirectCity(nearbyCity,{preserveGPS:true}):await localGuideFallback(label);
 if(shown){showRadiusStatus('guide');setStatus('Showing city-guide suggestions for '+label+'. Your selected radius was not applied.');}
 else{
  showRadiusStatus('unavailable');
  results.replaceChildren();const box=document.createElement('div');box.className='empty';
  const p=document.createElement('p');p.textContent=message;box.append(p);results.append(box);
  summary.textContent='Live listings unavailable. Use map search or our destination guides below.';
 }
 const box=results.firstElementChild||results;
 const query=Number.isFinite(lat)&&Number.isFinite(lon)?'tourist attractions near '+lat.toFixed(5)+','+lon.toFixed(5):'tourist attractions near '+label;
 const a=document.createElement('a');a.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(query);
 a.target='_blank';a.rel='noopener noreferrer';a.textContent='🔎 Search nearby on Google Maps ↗';
 a.style.cssText='display:inline-block;margin:14px 8px 8px 0;padding:13px 16px;border-radius:99px;background:#e5c477;color:#163629;font-weight:850;text-decoration:none';
 box.append(a);
 const guide=document.createElement('a');guide.href='destinations.html';guide.textContent='All Bharat Unfolded guides ↗';box.append(guide);
}
function showJaipurGuide(){
 usingJaipurGuide=true; center=null;directCity=null;
 const km=Number(radius.value)/1000||5;
 places=jaipurLandmarks.map(p=>({...p,kind:'heritage',km:distance(jaipurCenter.lat,jaipurCenter.lon,p.lat,p.lon)}))
  .filter(p=>p.km<=km).sort((a,b)=>a.km-b.km);
 showRadiusStatus('catalog');
 setStatus('Jaipur guide results within '+km+' km of the city centre. This is a short list, not a live map search.');
 draw();
}
function showKotaGuide(lat,lon,label){
 usingKotaGuide=true;directCity=null;
 const km=Number(radius.value)/1000||5;
 places=kotaLandmarks.map(p=>({...p,km:distance(lat,lon,p.lat,p.lon)})).filter(p=>p.km<=km).sort((a,b)=>a.km-b.km);
 showRadiusStatus('catalog');
 setStatus('No live map results. Showing coordinate-checked Kota guide places within '+km+' km of '+label+'.');
 draw();
}
function draw(){
 results.replaceChildren();
 const current=places.filter(p=>kind==='all'||p.kind===kind).slice(0,60);
 summary.textContent=usingJaipurGuide
  ? current.length+' of '+places.length+' coordinate-checked guide places shown · distances from Jaipur city centre'
  : usingKotaGuide
  ? current.length+' of '+places.length+' coordinate-checked guide places shown · not live map results'
  : places.length+' mapped places returned · '+current.length+' shown for this filter · straight-line distances approximate; not a complete area inventory';
 if(!current.length){errorResults(usingJaipurGuide
  ? 'No Jaipur guide places match this radius and category. Try a wider radius or choose All.'
  : usingKotaGuide?'No Kota guide places match this radius and category. Try a wider radius or choose All.'
  : places.length?'Nothing in this category within the selected radius.':'No mapped places found in this area. Try a wider radius or another town.');return;}
 const fragment=document.createDocumentFragment();
 for(const p of current){
  const article=document.createElement('article');article.className='card';
  const tag=document.createElement('span');tag.className='category';tag.textContent=categoryName[p.kind];
  const h=document.createElement('h2');h.textContent=p.name;
  const dist=document.createElement('div');dist.className='distance';dist.textContent=p.km.toFixed(1)+(usingJaipurGuide?' km from Jaipur city centre':usingKotaGuide?' km from '+center.label+' (straight line)':' km away (straight line)');
  const sub=document.createElement('p');sub.textContent=usingJaipurGuide?'Selected landmark from our Jaipur guide.':usingKotaGuide?'Selected Kota landmark with published coordinates.':p.address||'Details may be limited in OpenStreetMap.';
  const links=document.createElement('div');links.className='links';
  const directions=document.createElement('a');
  directions.href='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(p.lat+','+p.lon);
  directions.target='_blank';directions.rel='noopener noreferrer';directions.textContent='Directions ↗';
  const osm=document.createElement('a');osm.href=p.source||('https://www.openstreetmap.org/'+p.type+'/'+p.id);osm.target='_blank';osm.rel='noopener noreferrer';osm.textContent=p.source?'Coordinate source ↗':'Map details ↗';
  links.append(directions,osm);
  if(usingJaipurGuide){
   const guide=document.createElement('a');guide.href='states/rajasthan.html#bu-place='+encodeURIComponent(p.name);guide.textContent='Read destination guide ↗';links.prepend(guide);
  }
  article.append(tag,h,dist,sub,links);fragment.append(article);
 }
 results.append(fragment);
}
function queryFor(lat,lon,metres,seconds=25){
 const around=metres+','+lat.toFixed(6)+','+lon.toFixed(6);
 const tags=[
 'nwr(around:'+around+')[tourism~"^(attraction|museum|gallery|viewpoint|picnic_site|zoo)$"][name];',
 'nwr(around:'+around+')[historic][name];',
 'nwr(around:'+around+')[amenity=place_of_worship][name];',
 'nwr(around:'+around+')[leisure~"^(park|garden|nature_reserve)$"][name];',
 'nwr(around:'+around+')[natural~"^(waterfall|beach|peak|cave_entrance)$"][name];'
 ];
 return '[out:json][timeout:'+seconds+'];('+tags.join('')+');out center 250;';
}
async function withTimeout(url,options,timeout){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),timeout);
 try{return await fetch(url,{...options,signal:controller.signal,referrerPolicy:'no-referrer'});}
 finally{clearTimeout(timer);}
}
async function search(lat,lon,label){
 if(working)return;
 const serial=++searchNumber;
 usingKotaGuide=false;
 showRadiusStatus('live');
 setBusy(true);setStatus(label+' ke aas-paas jagah dhoondh rahe hain… thoda intezaar karo.');
 try{
  const metres=Math.min(50000,Math.max(3000,Number(radius.value)||5000));
  const isKota=closeCity(lat,lon)==='kota';
  const data=new URLSearchParams({data:queryFor(lat,lon,metres,isKota?8:15)}).toString();
  // Race all map servers in parallel: fastest valid answer wins, no long stuck wait.
  // Some mirrors return an XML error page with HTTP 200, so validate JSON text first.
  const attempts=endpoints.map(async endpoint=>{
    const res=await withTimeout(endpoint,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded;charset=UTF-8'},body:data,cache:'no-store'},isKota?9500:16000);
    if(!res.ok)throw new Error('HTTP '+res.status);
    const text=await res.text();
    if(!text.trimStart().startsWith('{'))throw new Error('Map server error page');
    const candidate=JSON.parse(text);
    if(!Array.isArray(candidate.elements))throw new Error('Invalid place response');
    return candidate;
  });
  let body=null;
  try{body=await Promise.any(attempts);}catch(error){
    throw Error('All community map servers unavailable');
  }
  if(serial!==searchNumber)return;
  const unique=new Map();
  for(const element of body.elements||[]){
   const tags=element.tags||{},name=String(tags['name:en']||tags.name||'').trim().slice(0,130);
   const eLat=element.lat??element.center?.lat,eLon=element.lon??element.center?.lon;
   if(!name||!Number.isFinite(eLat)||!Number.isFinite(eLon))continue;
   const km=distance(lat,lon,eLat,eLon);
   if(km>metres/1000+.1)continue;
   const key=name.toLowerCase().replace(/\s+/g,' ')+':'+eLat.toFixed(3)+':'+eLon.toFixed(3);
   const obj={id:element.id,type:element.type,name,lat:eLat,lon:eLon,km,kind:classify(tags),address:[tags['addr:street'],tags['addr:city']||tags['addr:suburb']].filter(Boolean).join(', ')};
   if(!unique.has(key))unique.set(key,obj);
  }
  places=[...unique.values()].sort((a,b)=>a.km-b.km||a.name.localeCompare(b.name)).slice(0,120);
  if(!places.length&&isKota){showKotaGuide(lat,lon,label);return;}
  setStatus(label+' ke paas ki jagah mil gayi. Kuch jagah map mein na ho to list mein nahi dikhengi.');
  draw();
 }catch(error){
  console.warn('[Bharat Unfolded nearby] Public map query unavailable',error);
  setStatus('Map server abhi jawab nahi de raha. Hamari guide se jagah dikha rahe hain…',true);
  await mapFallback(lat,lon,label,'Map server abhi band/busy hai, isliye live list nahi aa payi. Neeche wale button se Google Maps par aas-paas ki jagah dekh sakte ho, ya city ka naam likh kar dobara try karo.');
 }finally{setBusy(false);}
}
// Location is browser-controlled: never promise access when denied by Safari or an embedded webview.
function locationHelp(message){
 showRadiusStatus('live');
 setStatus(message,true);
 results.replaceChildren();
 const wrap=document.createElement('div');wrap.className='empty';
 const para=document.createElement('p');para.textContent='To enable location on iPhone: open this page directly in Safari, allow location for the site when asked, and check Settings → Privacy & Security → Location Services → Safari Websites. If the in-app browser blocks location, open the page in Safari instead.';wrap.append(para);
 const safari=document.createElement('a');safari.href=location.href;safari.textContent='Open this page in your browser ↗';safari.style.cssText='display:inline-block;margin:12px 0;color:#ffe1a0;font-weight:800';wrap.append(safari);
 const alternative=document.createElement('p');alternative.textContent='Bina location diye bhi chalega: upar Kota, Patna ya apni city ka naam likho aur Search this city dabao.';wrap.append(alternative);
 results.append(wrap);
 summary.textContent='Location nahi mili — koi baat nahi, upar city ka naam likh kar search karo.';
}
locate.addEventListener('click',()=>{
 if(working)return;
 usingJaipurGuide=false;usingKotaGuide=false;
 const request=++gpsRequest;
 if(!window.isSecureContext){locationHelp('Location requires a secure HTTPS page. Open https://vezorex.shop/nearby-tourist-places.html directly in Safari.');return;}
 if(!navigator.geolocation){locationHelp('This browser does not provide location access. Open in Safari or use city search.');return;}
 setBusy(true);
 setStatus('Location ki permission maang rahe hain… phone par Allow dabao.');
 let finished=false;
 const watchdog=setTimeout(()=>finishError({code:3}),20000);
 function done(){if(finished||request!==gpsRequest)return false;finished=true;clearTimeout(watchdog);setBusy(false);return true;}
 function finishError(error){
  if(!done())return;
  if(error.code===1)locationHelp('Location permission band hai. Upar city ka naam likh kar Search dabao — bina location ke bhi chalega. Ya Safari settings mein location Allow karo.');
  else if(error.code===3)locationHelp('Location milne mein der ho gayi. Upar city ka naam likh kar Search dabao, bina location ke bhi chalega.');
  else locationHelp('Location nahi mil payi. Upar city ka naam likh kar Search dabao, bina location ke bhi chalega.');
 }
 try{
  navigator.geolocation.getCurrentPosition(
   p=>{
    if(!done())return;
    const lat=p.coords.latitude,lon=p.coords.longitude;
    if(!Number.isFinite(lat)||!Number.isFinite(lon)){locationHelp('Invalid GPS location returned. Search a city instead.');return;}
    center={lat,lon,label:'your GPS location'};directCity=null;
    setStatus('Location mil gayi! Aas-paas ki jagah load ho rahi hai…');
    search(lat,lon,center.label);
   },
   finishError,
   {enableHighAccuracy:false,timeout:16000,maximumAge:60000}
  );
 }catch(error){finishError({code:2});}
});
async function findCity(){
 const q=city.value.trim();if(working)return;
 if(q.length<2){setStatus('Pehle city ya kasbe ka naam likho, phir Search dabao.',true);city.focus();return;}
 usingJaipurGuide=false;usingKotaGuide=false;directCity=null;
 if(/^(?:jaipur|जयपुर)(?:\s*,\s*(?:rajasthan|राजस्थान))?$/i.test(q)){showJaipurGuide();return;}
 if(/^(?:kota|कोटा)(?:\s*,?\s*(?:rajasthan|राजस्थान))?$/i.test(q)){
  center=kotaCenter;search(center.lat,center.lon,center.label);return;
 }
 if(showDirectCity(q))return;
 showRadiusStatus('live');
 setBusy(true);setStatus(q+' ko map par dhoondh rahe hain…');
 try{
  const url='https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=in&q='+encodeURIComponent(q);
  const res=await withTimeout(url,{headers:{'Accept':'application/json'},cache:'no-store'},15000);
  if(!res.ok)throw Error('Place lookup unavailable');
  const matches=await res.json();
  if(!matches.length)throw Error('No Indian city or place matched this search.');
  const item=matches[0],lat=Number(item.lat),lon=Number(item.lon);
  if(!Number.isFinite(lat)||!Number.isFinite(lon))throw Error('Invalid map coordinates');
  center={lat,lon,label:item.display_name.split(',').slice(0,2).join(', ')};
 }catch(error){
   setStatus('City abhi map par nahi mil payi. Neeche Google Maps wala button use karo ya naam ki spelling check karke dobara try karo.',true);
   await mapFallback(null,null,q,'City lookup server abhi jawab nahi de raha. Neeche wale button se '+q+' ke aas-paas ki jagah Google Maps par dekho.');
   setBusy(false);return;
 }
 setBusy(false);search(center.lat,center.lon,center.label);
}
citySearch.addEventListener('click',findCity);
city.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();findCity();}});
radius.addEventListener('change',()=>{
 if(working)return;
 if(usingJaipurGuide){showJaipurGuide();return;}
 if(usingKotaGuide&&center){showKotaGuide(center.lat,center.lon,center.label);return;}
 if(center&&Number.isFinite(center.lat)&&Number.isFinite(center.lon)){
  directCity=null;search(center.lat,center.lon,center.label);
 }else if(directCity)showDirectCity(directCity);
});
filters.forEach(b=>b.addEventListener('click',()=>{kind=b.dataset.kind;filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));if(directCity)showDirectCity(directCity);else if(places.length)draw();}));
})();