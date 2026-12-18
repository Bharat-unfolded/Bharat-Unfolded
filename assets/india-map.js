/* Bharat Unfolded — local map with direct state/UT navigation */
(() => {
  'use strict';
  const root = document.getElementById('indiaMapExplorer');
  if (!root) return;
  const regions = [
    ['Andhra Pradesh','andhra-pradesh','state'],['Arunachal Pradesh','arunachal-pradesh','state'],
    ['Assam','assam','state'],['Bihar','bihar','state'],['Chhattisgarh','chhattisgarh','state'],
    ['Goa','goa','state'],['Gujarat','gujarat','state'],['Haryana','haryana','state'],
    ['Himachal Pradesh','himachal-pradesh','state'],['Jharkhand','jharkhand','state'],
    ['Karnataka','karnataka','state'],['Kerala','kerala','state'],
    ['Madhya Pradesh','madhya-pradesh','state'],['Maharashtra','maharashtra','state'],
    ['Manipur','manipur','state'],['Meghalaya','meghalaya','state'],['Mizoram','mizoram','state'],
    ['Nagaland','nagaland','state'],['Odisha','odisha','state'],['Punjab','punjab','state'],
    ['Rajasthan','rajasthan','state'],['Sikkim','sikkim','state'],['Tamil Nadu','tamil-nadu','state'],
    ['Telangana','telangana','state'],['Tripura','tripura','state'],
    ['Uttar Pradesh','uttar-pradesh','state'],['Uttarakhand','uttarakhand','state'],
    ['West Bengal','west-bengal','state'],
    ['Andaman and Nicobar Islands','andaman-and-nicobar-islands','ut'],
    ['Chandigarh','chandigarh','ut'],
    ['Dadra and Nagar Haveli and Daman and Diu','dadra-nagar-haveli-and-daman-and-diu','ut'],
    ['Delhi','delhi','ut'],['Jammu and Kashmir','jammu-and-kashmir','ut'],
    ['Ladakh','ladakh','ut'],['Lakshadweep','lakshadweep','ut'],['Puducherry','puducherry','ut']
  ];
  const href = r => (r[2] === 'ut' ? 'union-territories/' : 'states/') + r[1] + '.html';
  const svgHost = document.getElementById('indiaMapSvg');
  const status = document.getElementById('indiaMapStatus');
  const smart = document.createElement('section');
  smart.id = 'buSmartMap';
  smart.className = 'bu-smart-map';
  smart.setAttribute('aria-label', 'Smart India Map destination explorer');
  smart.innerHTML = '<div class="bu-smart-head"><div><span class="bu-smart-kicker">SMART INDIA MAP</span><h3 id="buSmartTitle">Choose a state or Union Territory</h3><p id="buSmartMessage">Tap any region to explore its tourist places, temples and heritage on this page.</p></div><a id="buSmartGuide" href="destinations.html">Browse all destinations ↗</a></div><div class="bu-smart-tools"><label for="buSmartFind">Find a place in this region</label><input id="buSmartFind" type="search" placeholder="Search temples, forts, lakes, markets…" autocomplete="off" disabled><div id="buSmartFilters" class="bu-smart-filters" role="group" aria-label="Filter places"><button type="button" data-filter="all" aria-pressed="true">All places</button><button type="button" data-filter="temple" aria-pressed="false">Temples</button><button type="button" data-filter="heritage" aria-pressed="false">Heritage</button><button type="button" data-filter="nature" aria-pressed="false">Nature</button></div></div><div id="buSmartPlaces" class="bu-smart-places" aria-live="polite"><p class="bu-smart-empty">Select a region above to see its places.</p></div>';
  root.append(smart);
  const smartTitle=smart.querySelector('#buSmartTitle'),smartMessage=smart.querySelector('#buSmartMessage'),smartGuide=smart.querySelector('#buSmartGuide');
  const smartInput=smart.querySelector('#buSmartFind'),smartPlaces=smart.querySelector('#buSmartPlaces');
  let chosen=null,places=[],activeFilter='all',regionRequest=0,svgSelection=null;
  const normalise=s=>String(s||'').toLowerCase().replace(/\s+/g,' ').trim();
  const templeRx=/temple|mandir|shrine|gurudwara|gurdwara|masjid|mosque|dargah|church|monastery|math|jyotirlinga|mahaveer|mahavir|akshardham|देव|मंदिर|धाम/;
  const heritageRx=/fort|palace|mahal|museum|heritage|monument|tomb|memorial|qila|quila|stepwell|archaeolog|histor|ruins|किला|महल/;
  const natureRx=/lake|waterfall|forest|wildlife|park|garden|hill|mountain|beach|river|valley|falls|desert|sanctuary|झील|झरना/;
  const categoryOf=name=>templeRx.test(normalise(name))?'temple':heritageRx.test(normalise(name))?'heritage':natureRx.test(normalise(name))?'nature':'other';
  function drawPlaces(){
    smartPlaces.replaceChildren();
    const q=normalise(smartInput.value);
    const matches=places.filter(p=>(activeFilter==='all'||p.category===activeFilter)&&(!q||normalise(p.name+' '+p.location).includes(q)));
    if(!matches.length){const empty=document.createElement('p');empty.className='bu-smart-empty';empty.textContent=places.length?'No matching places in this guide. Try another category or search term.':'No listed attractions found in this guide. Open the complete regional guide for more information.';smartPlaces.append(empty);return;}
    const list=document.createElement('div');list.className='bu-smart-grid';
    for(const p of matches.slice(0,80)){
      const a=document.createElement('a');a.className='bu-smart-place';a.href=p.href;
      const tag=document.createElement('small');tag.textContent=p.category==='other'?'Destination':p.category==='temple'?'Temple & spiritual':p.category==='heritage'?'Heritage':'Nature';
      const strong=document.createElement('strong');strong.textContent=p.name;
      const label=document.createElement('span');label.textContent=(p.location||chosen[0])+' · View details ↗';
      a.append(tag,strong,label);list.append(a);
    }
    smartPlaces.append(list);
    if(matches.length>80){const n=document.createElement('p');n.className='bu-smart-empty';n.textContent='Showing first 80 matches. Refine your search for more.';smartPlaces.append(n);}
  }
  async function selectRegion(region){
    if(!region)return;chosen=region;const requestId=++regionRequest;
    select.value=region[1];go.disabled=false;
    smartTitle.textContent=region[0]+' · Places to explore';
    smartMessage.textContent='Loading destinations from the existing Bharat Unfolded travel guide…';
    smartGuide.href=href(region);smartGuide.textContent='Open full '+region[0]+' guide ↗';
    smartInput.value='';smartInput.disabled=true;places=[];activeFilter='all';
    smart.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter==='all')));
    smartPlaces.replaceChildren();const waiting=document.createElement('p');waiting.className='bu-smart-empty';waiting.textContent='Loading verified guide entries…';smartPlaces.append(waiting);
    if(svgSelection)svgSelection.classList.remove('is-selected');
    svgSelection=svgHost.querySelector('.map-region[data-slug="'+region[1]+'"]');
    if(svgSelection)svgSelection.classList.add('is-selected');
    status.textContent=region[0]+' selected — explore places below or open its guide.';
    try{
      const response=await fetch(href(region),{cache:'default'});
      if(!response.ok)throw Error('Guide HTTP '+response.status);
      const doc=new DOMParser().parseFromString(await response.text(),'text/html');
      if(requestId!==regionRequest)return;
      const used=new Set(),entries=[];
      for(const card of doc.querySelectorAll('.place-card,article.card,.destination-card,article.place,[data-place-name]')){
        const title=card.dataset.place||card.dataset.placeName||card.querySelector('.place-copy h2,h2,h3,[data-place-name]')?.textContent;
        const name=String(title||'').replace(/\s+/g,' ').trim();if(!name||used.has(normalise(name)))continue;
        used.add(normalise(name));
        const location=(card.querySelector('.location,.loc,.meta,.kicker,[data-location]')?.textContent||region[0]).replace(/\s+/g,' ').trim().slice(0,90);
        const anchor=card.id?'#'+encodeURIComponent(card.id):'#bu-place='+encodeURIComponent(name);
        entries.push({name,location,category:categoryOf(name),href:href(region)+anchor});
      }
      places=entries;smartInput.disabled=false;
      smartMessage.textContent=places.length+' places listed in our '+region[0]+' guide. Filter or search, then open a place for details.';
      drawPlaces();
    }catch(error){
      if(requestId!==regionRequest)return;
      smartMessage.textContent='Could not load this regional guide right now.';
      smartPlaces.replaceChildren();const p=document.createElement('p');p.className='bu-smart-empty';p.textContent='Please open the full guide using the link above, or try another region.';smartPlaces.append(p);
    }
  }
  smartInput.addEventListener('input',drawPlaces);
  smart.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
    activeFilter=button.dataset.filter;
    smart.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    drawPlaces();
  }));

  const picker = document.createElement('form');
  picker.className = 'bu-map-picker';
  const select = document.createElement('select');
  select.setAttribute('aria-label', 'Choose a state or Union Territory');
  const placeholder = new Option('Choose a region…', '');
  select.add(placeholder);
  regions.forEach(r => select.add(new Option(r[0] + (r[2] === 'ut' ? ' · UT' : ''), r[1])));
  const go = document.createElement('button');
  go.type = 'submit';
  go.textContent = 'Open guide ↗';
  go.disabled = true;
  select.addEventListener('change', () => { go.disabled = !select.value; const r = regions.find(item => item[1] === select.value); if(r){requestMap();selectRegion(r);} });
  picker.addEventListener('submit', event => {
    event.preventDefault();
    const region = regions.find(r => r[1] === select.value);
    if (region) window.location.href = href(region);
  });
  picker.append(select, go);
  status.after(picker);
  const utList = document.createElement('section');
  utList.className = 'bu-ut-list';
  const utTitle = document.createElement('h3');
  utTitle.textContent = 'All 8 Union Territories';
  const utLinks = document.createElement('div');
  utLinks.className = 'bu-ut-links';
  regions.filter(r => r[2] === 'ut').forEach(r => {
    const link = document.createElement('a');
    link.href = href(r);
    link.textContent = r[0];
    utLinks.append(link);
  });
  utList.append(utTitle, utLinks);
  picker.after(utList);


  let mapRequested=false, mapObserver=null;
  function requestMap(){
    if(mapRequested)return;
    mapRequested=true;
    mapObserver?.disconnect();
    svgHost.innerHTML='<div class="india-map-loading"><span class="india-map-loader" aria-hidden="true"></span><b>Loading India map…</b><small>You can choose a region below while it loads.</small></div>';
    loadLocalMap();
  }
  async function loadLocalMap() {
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),12000);
    try {
      const response = await fetch('assets/india-states.svg',{ signal: controller.signal });
      if (!response.ok) throw new Error('Local map request failed: ' + response.status);
      const source = await response.text();
      const parsed = new DOMParser().parseFromString(source, 'image/svg+xml');
      if (parsed.querySelector('parsererror')) throw new Error('The local SVG map is invalid.');
      const svg = document.importNode(parsed.documentElement, true);
      const ns = 'http://www.w3.org/2000/svg';
      const defs = document.createElementNS(ns, 'defs');
      for (const [id, start, end] of [
        ['bu-map-gold', '#fff0b3', '#c5954c'],
        ['bu-map-amber', '#f5d792', '#b57c42'],
        ['bu-map-teal', '#b0f2df', '#469e99']
      ]) {
        const gradient = document.createElementNS(ns, 'linearGradient');
        gradient.id = id;
        gradient.setAttribute('x1', '0%');
        gradient.setAttribute('y1', '0%');
        gradient.setAttribute('x2', '100%');
        gradient.setAttribute('y2', '100%');
        for (const [offset, color] of [['0%', start], ['100%', end]]) {
          const stop = document.createElementNS(ns, 'stop');
          stop.setAttribute('offset', offset);
          stop.setAttribute('stop-color', color);
          gradient.append(stop);
        }
        defs.append(gradient);
      }
      svg.prepend(defs);

      const mapRegions = [...svg.querySelectorAll('.map-region')];
      if (mapRegions.length !== 36) throw new Error('Expected 36 map regions; found ' + mapRegions.length);
      mapRegions.forEach(el => {
        const region = regions.find(r => r[1] === el.dataset.slug);
        if (!region) { el.setAttribute('aria-disabled','true'); return; }
        el.setAttribute('aria-label','Open ' + region[0] + ' guide');
        el.setAttribute('tabindex','0');
        el.setAttribute('role','link');
        const showRegion = () => { status.textContent = region[0] + ' · ' + (region[2] === 'ut' ? 'Union Territory' : 'State') + ' · Open travel guide ↗'; };
        const resetStatus = () => { status.textContent = 'Map ready — tap a region to open its guide.'; };
        el.addEventListener('pointerenter', showRegion);
        el.addEventListener('pointerleave', resetStatus);
        el.addEventListener('focus', showRegion);
        el.addEventListener('blur', resetStatus);

        el.addEventListener('click', () => { selectRegion(region); smart.scrollIntoView({behavior:'smooth',block:'nearest'}); });
        el.addEventListener('keydown', event => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            selectRegion(region); smart.scrollIntoView({behavior:'auto',block:'nearest'});
          }
        });
      });

      // Approximate marker anchors from the largest component of each small UT in the existing SVG.
      // Keep original paths intact; markers make tiny regions visible at mobile scale.
      const anchors = [
        ['chandigarh',312.2,268.7],['delhi',322.8,344.2],
        ['dadra-nagar-haveli-and-daman-and-diu',195.6,636.4],
        ['puducherry',407.3,939],['lakshadweep',182,950.8],
        ['andaman-and-nicobar-islands',816.8,885.4],
        ['jammu-and-kashmir',255,165],['ladakh',345,105]
      ];
      for (const [slug,x,y] of anchors) {
        const region = regions.find(r => r[1] === slug && r[2] === 'ut');
        if (!region) continue;
        const marker = document.createElementNS(ns,'a');
        marker.setAttribute('class','bu-ut-marker');
        marker.setAttribute('href',href(region));
        marker.setAttribute('aria-label','Open ' + region[0] + ' guide');
        marker.setAttribute('tabindex','0');
        const title = document.createElementNS(ns,'title');
        title.textContent = region[0];
        marker.append(title);
        for (const [cls,radius] of [['ut-pulse',26],['ut-ring',16],['ut-center',8]]) {
          const circle = document.createElementNS(ns,'circle');
          circle.setAttribute('class',cls);
          circle.setAttribute('cx',String(x));
          circle.setAttribute('cy',String(y));
          circle.setAttribute('r',String(radius));
          marker.append(circle);
        }
        marker.addEventListener('pointerenter', () => { status.textContent = region[0] + ' · Union Territory · Open travel guide ↗'; });
        marker.addEventListener('focus', () => { status.textContent = region[0] + ' · Union Territory · Open travel guide ↗'; });
        marker.addEventListener('click', event => {event.preventDefault();selectRegion(region);smart.scrollIntoView({behavior:'smooth',block:'nearest'});});
        marker.addEventListener('keydown', event => {if(event.key===' '){event.preventDefault();selectRegion(region);}});
        svg.append(marker);
      }
      svgHost.replaceChildren(svg);
      if(chosen){
        svgSelection=svgHost.querySelector('.map-region[data-slug="'+chosen[1]+'"]');
        if(svgSelection)svgSelection.classList.add('is-selected');
      }
      root.classList.add('map-ready');
      root.classList.remove('map-fallback');
      status.textContent = chosen?chosen[0]+' selected — explore places below or open its guide.':'Map ready — choose a state or Union Territory to explore its places.';
    } catch (error) {
      console.error('[Bharat Unfolded local map]', error);
      svgHost.innerHTML = '<div class="india-map-error"><b>India map is temporarily unavailable</b><small>You can still browse all state and Union Territory guides in the sections below.</small></div>';
      status.textContent = 'The map could not be loaded. All region guides remain available below.';
      root.classList.add('map-fallback');
    } finally {
      clearTimeout(timeout);
    }
  }
  if ('IntersectionObserver' in window && location.hash !== '#india-map') {
    mapObserver = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) requestMap();
    }, { rootMargin: '500px 0px' });
    mapObserver.observe(svgHost);
    window.addEventListener('hashchange',()=>{if(location.hash==='#india-map')requestMap();});
  } else {
    requestMap();
  }
})();
