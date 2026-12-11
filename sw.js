/* Bharat Unfolded: offline notice only. No caching of payment, planner, or user data. */
const CACHE='bu-pwa-offline-v2';
const OFFLINE='/offline.html';
const PUBLIC=new Set(['/','/index.html','/destinations.html','/travel-guide.html','/news-stories.html','/news-sports.html','/culture-festival.html','/culture-of-india.html','/food-flavours.html','/about.html','/contact.html','/privacy-policy.html','/terms.html','/disclaimer.html']);
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.add(new Request(OFFLINE,{cache:'reload',credentials:'omit'}))));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('bu-pwa-offline-')&&key!==CACHE).map(key=>caches.delete(key)))));});
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||req.mode!=='navigate'||url.origin!==self.location.origin||url.search||req.headers.has('Authorization'))return;
 if(!PUBLIC.has(url.pathname)&&!/^\/(states|union-territories|places|collections)\/[a-z0-9-]+\.html$/.test(url.pathname))return;
 event.respondWith(fetch(req).catch(()=>caches.open(CACHE).then(cache=>cache.match(OFFLINE)).then(response=>response||new Response('You are offline. Reconnect to continue.',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}}))));
});
