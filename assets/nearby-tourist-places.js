/* Bharat Unfolded Nearby Tourist Places — user initiated OSM queries only */
(() => {
'use strict';
const byId = id => document.getElementById(id);
const status = byId('status'), summary=byId('summary'), results=byId('results');
const locate=byId('locate'),citySearch=byId('citySearch'),city=byId('city'),radius=byId('radius');
const filters=[...document.querySelectorAll('.filter')];
let places=[],kind='all',working=false,searchNumber=0,center=null;
const endpoint='https://overpass-api.de/api/interpreter';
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
function draw(){
 results.replaceChildren();
 const current=places.filter(p=>kind==='all'||p.kind===kind).slice(0,60);
 summary.textContent=places.length+' mapped places found · '+current.length+' shown for this filter · distances are approximate';
 if(!current.length){errorResults(places.length?'Nothing in this category within the selected radius.':'No mapped places found in this area. Try a wider radius or another town.');return;}
 const fragment=document.createDocumentFragment();
 for(const p of current){
  const article=document.createElement('article');article.className='card';
  const tag=document.createElement('span');tag.className='category';tag.textContent=categoryName[p.kind];
  const h=document.createElement('h2');h.textContent=p.name;
  const dist=document.createElement('div');dist.className='distance';dist.textContent=p.km.toFixed(1)+' km away (straight line)';
  const sub=document.createElement('p');sub.textContent=p.address||'Details may be limited in OpenStreetMap.';
  const links=document.createElement('div');links.className='links';
  const directions=document.createElement('a');
  directions.href='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(p.lat+','+p.lon);
  directions.target='_blank';directions.rel='noopener noreferrer';directions.textContent='Directions ↗';
  const osm=document.createElement('a');osm.href='https://www.openstreetmap.org/'+p.type+'/'+p.id;osm.target='_blank';osm.rel='noopener noreferrer';osm.textContent='Map details ↗';
  links.append(directions,osm);article.append(tag,h,dist,sub,links);fragment.append(article);
 }
 results.append(fragment);
}
function queryFor(lat,lon,metres){
 const around=metres+','+lat.toFixed(6)+','+lon.toFixed(6);
 const tags=[
 'nwr(around:'+around+')[tourism~"^(attraction|museum|gallery|viewpoint|picnic_site|zoo)$"][name];',
 'nwr(around:'+around+')[historic][name];',
 'nwr(around:'+around+')[amenity=place_of_worship][name];',
 'nwr(around:'+around+')[leisure~"^(park|garden|nature_reserve)$"][name];',
 'nwr(around:'+around+')[natural~"^(waterfall|beach|peak|cave_entrance)$"][name];'
 ];
 return '[out:json][timeout:18];('+tags.join('')+');out center 450;';
}
async function withTimeout(url,options,timeout){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),timeout);
 try{return await fetch(url,{...options,signal:controller.signal,referrerPolicy:'no-referrer'});}
 finally{clearTimeout(timer);}
}
async function search(lat,lon,label){
 if(working)return;
 const serial=++searchNumber;
 setBusy(true);setStatus('Looking for nearby tourist places around '+label+'…');
 try{
  const metres=Number(radius.value);
  const data=new URLSearchParams({data:queryFor(lat,lon,metres)});
  const res=await withTimeout(endpoint,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded;charset=UTF-8'},body:data.toString(),cache:'no-store'},26000);
  if(!res.ok)throw new Error('OpenStreetMap search is busy (HTTP '+res.status+').');
  const body=await res.json();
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
  setStatus('Results near '+label+'. Open a card to see directions or the map listing.');
  draw();
 }catch(error){
  setStatus('Nearby search could not be completed. The public map service may be busy; try again later.',true);
  errorResults('You can still browse Bharat Unfolded destination guides or open Google Maps to look for attractions.');
 }finally{setBusy(false);}
}
locate.addEventListener('click',()=>{
 if(working)return;
 if(!navigator.geolocation){setStatus('Location access is not supported in this browser. Search a town or city instead.',true);return;}
 setStatus('Please approve the location request in your browser…');
 navigator.geolocation.getCurrentPosition(
  p=>{center={lat:p.coords.latitude,lon:p.coords.longitude,label:'your location'};search(center.lat,center.lon,center.label);},
  e=>{setStatus(e.code===1?'Location permission was denied. Search a city instead.':'Could not get your location. Search a city instead.',true);},
  {enableHighAccuracy:false,timeout:12000,maximumAge:120000}
 );
});
async function findCity(){
 const q=city.value.trim();if(working)return;
 if(q.length<2){setStatus('Enter a town or city name (at least 2 characters).',true);city.focus();return;}
 setBusy(true);setStatus('Finding '+q+' on the map…');
 try{
  const url='https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=in&q='+encodeURIComponent(q);
  const res=await withTimeout(url,{headers:{'Accept':'application/json'},cache:'no-store'},15000);
  if(!res.ok)throw Error('Place lookup unavailable');
  const matches=await res.json();
  if(!matches.length)throw Error('No Indian city or place matched this search.');
  const item=matches[0],lat=Number(item.lat),lon=Number(item.lon);
  if(!Number.isFinite(lat)||!Number.isFinite(lon))throw Error('Invalid map coordinates');
  center={lat,lon,label:item.display_name.split(',').slice(0,2).join(', ')};
 }catch(error){setStatus(error.message||'City search failed. Please try again.',true);setBusy(false);return;}
 setBusy(false);search(center.lat,center.lon,center.label);
}
citySearch.addEventListener('click',findCity);
city.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();findCity();}});
radius.addEventListener('change',()=>{if(center&&!working)search(center.lat,center.lon,center.label);});
filters.forEach(b=>b.addEventListener('click',()=>{kind=b.dataset.kind;filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));if(places.length)draw();}));
})();