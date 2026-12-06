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
  select.addEventListener('change', () => { go.disabled = !select.value; const r = regions.find(item => item[1] === select.value); status.textContent = r ? r[0] + ' · ' + (r[2] === 'ut' ? 'Union Territory' : 'State') + ' · Open travel guide ↗' : 'Choose a region to open its guide.'; });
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


  async function loadLocalMap() {
    try {
      const response = await fetch('assets/india-states.svg');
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

        el.addEventListener('click', () => { window.location.href = href(region); });
        el.addEventListener('keydown', event => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            window.location.href = href(region);
          }
        });
      });

      // Approximate marker anchors from the largest component of each small UT in the existing SVG.
      // Keep original paths intact; markers make tiny regions visible at mobile scale.
      const anchors = [
        ['chandigarh',312.2,268.7],['delhi',322.8,344.2],
        ['dadra-nagar-haveli-and-daman-and-diu',195.6,636.4],
        ['puducherry',407.3,939],['lakshadweep',182,950.8],
        ['andaman-and-nicobar-islands',816.8,885.4]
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
        for (const [cls,radius] of [['ut-ring',15],['ut-center',7]]) {
          const circle = document.createElementNS(ns,'circle');
          circle.setAttribute('class',cls);
          circle.setAttribute('cx',String(x));
          circle.setAttribute('cy',String(y));
          circle.setAttribute('r',String(radius));
          marker.append(circle);
        }
        marker.addEventListener('pointerenter', () => { status.textContent = region[0] + ' · Union Territory · Open travel guide ↗'; });
        marker.addEventListener('focus', () => { status.textContent = region[0] + ' · Union Territory · Open travel guide ↗'; });
        svg.append(marker);
      }
      svgHost.replaceChildren(svg);
      root.classList.add('map-ready');
      root.classList.remove('map-fallback');
      status.textContent = 'Map ready — click a state or Union Territory to open its guide.';
    } catch (error) {
      console.error('[Bharat Unfolded local map]', error);
      svgHost.innerHTML = '<div class="india-map-error"><b>India map is temporarily unavailable</b><small>You can still browse all state and Union Territory guides in the sections below.</small></div>';
      status.textContent = 'The map could not be loaded. All region guides remain available below.';
      root.classList.add('map-fallback');
    }
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        loadLocalMap();
      }
    }, { rootMargin: '500px 0px' });
    observer.observe(root);
  } else {
    loadLocalMap();
  }
})();
