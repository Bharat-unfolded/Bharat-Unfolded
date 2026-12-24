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
  // The directory below the map already lists every state and Union Territory.
  // Regions remain clickable and open their existing dedicated guide.
  const openRegion = region => { if(region) window.location.href=href(region); };

  let mapRequested=false, mapObserver=null;
  function requestMap(){
    if(mapRequested)return;
    mapRequested=true;
    mapObserver?.disconnect();
    svgHost.innerHTML='<div class="india-map-loading"><span class="india-map-loader" aria-hidden="true"></span><b>Loading India map…</b><small>You can browse the region guides below while it loads.</small></div>';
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

        el.addEventListener('click', () => { openRegion(region); });
        el.addEventListener('keydown', event => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openRegion(region);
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
        ['jammu-and-kashmir',255,165],['ladakh',345,105],['goa',224,797]
      ];
      for (const [slug,x,y] of anchors) {
        const region = regions.find(r => r[1] === slug);
        if (!region) continue;
        const marker = document.createElementNS(ns,'a');
        marker.setAttribute('class',slug==='goa'?'bu-ut-marker bu-goa-marker':'bu-ut-marker');
        marker.setAttribute('href',href(region));
        marker.setAttribute('aria-label','Open ' + region[0] + ' guide');
        marker.setAttribute('tabindex','0');
        const title = document.createElementNS(ns,'title');
        title.textContent = region[0];
        marker.append(title);
        for (const [cls,radius] of [['ut-pulse',26],['ut-ring',slug==='goa'?13:17],['ut-center',slug==='goa'?7:9]]) {
          const circle = document.createElementNS(ns,'circle');
          circle.setAttribute('class',cls);
          circle.setAttribute('cx',String(x));
          circle.setAttribute('cy',String(y));
          circle.setAttribute('r',String(radius));
          marker.append(circle);
        }
        marker.addEventListener('pointerenter', () => { status.textContent = region[0] + ' · ' + (region[2]==='ut'?'Union Territory':'State') + ' · Open travel guide ↗'; });
        marker.addEventListener('focus', () => { status.textContent = region[0] + ' · ' + (region[2]==='ut'?'Union Territory':'State') + ' · Open travel guide ↗'; });
        marker.addEventListener('click', event => {event.preventDefault();openRegion(region);});
        marker.addEventListener('keydown', event => {if(event.key===' '||event.key==='Enter'){event.preventDefault();openRegion(region);}});
        svg.append(marker);
      }

      // Abbreviated state names are drawn over the original SVG, not its hit areas.
      // Anchors use the map's 1000 × 1100 coordinate system.
      const labels = [["AP",407,774],["AR",866,353],["AS",818,428],["BR",599,433],["CG",473,599],["GA",185,797,16],["GJ",134,560],["HR",287,317,19],["HP",329,232,19],["JH",578,524],["KA",297,800],["KL",300,947,18],["MP",354,518],["MH",321,667],["MN",847,482,17],["ML",750,453,17],["MZ",817,540,17],["NL",874,433,17],["OD",554,633],["PB",266,257,19],["RJ",216,413],["SK",679,382,16],["TN",364,947],["TS",391,708],["TR",780,516,16],["UP",446,412],["UK",394,295,19],["WB",669,522,18]];
      const labelGroup = document.createElementNS(ns,'g');
      labelGroup.setAttribute('class','bu-map-state-labels');
      labelGroup.setAttribute('aria-hidden','true');
      labelGroup.setAttribute('pointer-events','none');
      labelGroup.setAttribute('font-family','system-ui, sans-serif');
      labelGroup.setAttribute('font-weight','700');
      labelGroup.setAttribute('text-anchor','middle');
      labelGroup.setAttribute('dominant-baseline','central');
      labelGroup.setAttribute('fill','#244139');
      labelGroup.setAttribute('stroke','#fff1cb');
      labelGroup.setAttribute('stroke-width','2.2');
      labelGroup.setAttribute('stroke-linejoin','round');
      labelGroup.setAttribute('paint-order','stroke fill');
      for (const [code,x,y,fontSize=25] of labels) {
        const label = document.createElementNS(ns,'text');
        label.setAttribute('x',String(x));
        label.setAttribute('y',String(y));
        label.setAttribute('font-size',String(fontSize));
        label.setAttribute('pointer-events','none');
        label.setAttribute('data-code',code);
        label.textContent=code;
        labelGroup.append(label);
      }
      // Goa is very narrow, so the abbreviation sits just offshore with a small leader.
      const goaLeader=document.createElementNS(ns,'line');
      for (const [k,v] of Object.entries({x1:'198',y1:'797',x2:'212',y2:'797',stroke:'#244139','stroke-width':'1.7'})) goaLeader.setAttribute(k,v);
      labelGroup.prepend(goaLeader);
      svg.append(labelGroup);


      // Existing turquoise markers retain their hit areas. Compact UT names use
      // nearby callouts so Delhi and Chandigarh remain distinct at phone scale.
      const utLabels = [
        ['DL',322.8,344.2,370,344],['CH',312.2,268.7,351,244],
        ['JK',255,165,215,130],['LA',345,105,394,74],
        ['DNHDD',195.6,636.4,120,653],['PY',407.3,939,459,948],
        ['LD',182,950.8,124,976],['AN',816.8,885.4,875,905]
      ];
      const utGroup = document.createElementNS(ns,'g');
      utGroup.setAttribute('class','bu-map-ut-labels');
      utGroup.setAttribute('aria-hidden','true');
      utGroup.setAttribute('pointer-events','none');
      utGroup.setAttribute('font-family','system-ui, sans-serif');
      utGroup.setAttribute('font-weight','750');
      utGroup.setAttribute('text-anchor','middle');
      utGroup.setAttribute('dominant-baseline','central');
      utGroup.setAttribute('fill','#b9fff2');
      utGroup.setAttribute('stroke','#153b38');
      utGroup.setAttribute('stroke-width','2.8');
      utGroup.setAttribute('stroke-linejoin','round');
      utGroup.setAttribute('paint-order','stroke fill');
      for (const [code,mx,my,x,y] of utLabels) {
        const line = document.createElementNS(ns,'line');
        const dx=x-mx,dy=y-my,d=Math.hypot(dx,dy);
        const endOffset=code.length>2?22:11;
        for (const [k,v] of Object.entries({x1:mx+dx/d*15,y1:my+dy/d*15,x2:x-dx/d*endOffset,y2:y-dy/d*endOffset,stroke:'#9ce9da','stroke-width':'1.8','stroke-opacity':'.9'})) line.setAttribute(k,String(v));
        const text = document.createElementNS(ns,'text');
        for (const [k,v] of Object.entries({x,y,'font-size':code.length>2?'19':'25','pointer-events':'none'})) text.setAttribute(k,String(v));
        text.textContent=code;
        utGroup.append(line,text);
      }
      svg.append(utGroup);

      // Mumbai is a city, not a state/UT. The small coastal marker opens Maharashtra.
      const city=document.createElementNS(ns,'a');
      city.setAttribute('class','bu-map-city');
      city.setAttribute('href','states/maharashtra.html');
      city.setAttribute('aria-label','Mumbai — open Maharashtra travel guide');
      const cityTitle=document.createElementNS(ns,'title');cityTitle.textContent='Mumbai';city.append(cityTitle);
      const cityDot=document.createElementNS(ns,'circle');
      for(const [k,v] of Object.entries({cx:'200',cy:'683',r:'7',fill:'#fff6d9',stroke:'#2c4e42','stroke-width':'2'}))cityDot.setAttribute(k,v);
      const cityLine=document.createElementNS(ns,'line');
      for(const [k,v] of Object.entries({x1:'193',y1:'686',x2:'171',y2:'700',stroke:'#fff6d9','stroke-width':'1.5','pointer-events':'none'}))cityLine.setAttribute(k,v);
      const cityName=document.createElementNS(ns,'text');
      for(const [k,v] of Object.entries({x:'164',y:'706','text-anchor':'end','dominant-baseline':'central','font-family':'system-ui,sans-serif','font-weight':'650',fill:'#fff6d9',stroke:'#153b38','stroke-width':'1.6','paint-order':'stroke fill','pointer-events':'none'}))cityName.setAttribute(k,v);
      cityName.textContent='Mumbai';
      city.append(cityLine,cityDot,cityName);svg.append(city);

      svgHost.replaceChildren(svg);
      root.classList.add('map-ready');
      root.classList.remove('map-fallback');
      status.textContent = 'Map ready — tap a state or Union Territory to open its travel guide.';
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
