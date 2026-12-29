'use strict';

function createCampusMap(places, pose, teleport) {
  const el = id => document.getElementById(id);
  const viewport = el('mapSpace'), markers = el('markers'), player = el('player');
  const query = el('query'), results = el('results');
  const all = [...places.values()];
  const popular = all.filter(p => p.priority >= 0).sort((a,b) => a.priority - b.priority);
  const order = [...popular, ...all.filter(p => p.priority < 0)];
  const world = {x:-1060,y:-530,w:1224,h:760};
  const middle = [world.x + world.w / 2, world.y + world.h / 2];
  let center = middle.slice(), zoom = 1, scale = 1, cx = 0, cy = 0;
  let playerRadius = 0;
  let selected = '', filter = 'popular', rows = [], drag = null, preventClick = false, frame;
  const normalize = text => text.normalize('NFKC').toLowerCase().replace(/[\s·/—_（）()\-]/g, '');
  const plan = el('plan');
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + world.w + '" height="' + world.h +
    '" viewBox="' + [world.x,world.y,world.w,world.h].join(' ') + '">' + campusPlan().art + '</svg>';
  const url = URL.createObjectURL(new Blob([svg], {type:'image/svg+xml'}));
  plan.onload = () => URL.revokeObjectURL(url);
  plan.src = url;
  const pins = new Map(), controls = new Map();
  const dist = place => Math.hypot(place.camera[0] - pose().s, place.camera[1] - pose().r);

  for (const place of all) {
    const pin = document.createElement('button');
    pin.className = 'mapPin' + (place.priority < 0 ? ' secondary' : '');
    pin.textContent = place.label;
    pin.dataset.place = place.id;
    pin.title = '传送到' + place.label;
    pin.hidden = true;
    pin.onclick = () => teleport(place);
    pin.onmouseenter = () => controls.get(place.id)?.classList.add('current');
    pin.onmouseleave = () => controls.get(place.id)?.classList.remove('current');
    markers.append(pin);
    pins.set(place.id,pin);
  }

  // Layout in CSS pixels so hit areas stay readable as the plan zooms.
  const project = (x,y) => [cx + (x - center[0]) * scale, cy + (y - center[1]) * scale];
  function pinLayout() {
    const [mx, my] = project(-pose().s,-pose().r);
    player.style.transform = 'translate(' + mx + 'px,' + my + 'px) translate(-50%,-50%) rotate(' + pose().yaw + 'rad)';
    const rects = [
      [mx-playerRadius,my-playerRadius,mx+playerRadius,my+playerRadius],
      [0,0,47,68],
      [2*cx-el('zoomIn').offsetWidth-24,2*cy-el('zoomIn').offsetHeight*4-50,2*cx,2*cy],
      [0,2*cy-33,115,2*cy],
      [2*cx-el('paper').querySelector('.attribution').offsetWidth,2*cy-19,2*cx,2*cy]
    ];
    const shown = new Set();
    let candidates = normalize(query.value) ? rows : zoom >= 1.35 || filter === 'all' ? order : popular;
    if (selected) candidates = [places.get(selected), ...candidates];
    const gap = Math.max(5, Math.min(cx,cy)*.022);
    // The player icon and label spacing both scale with the viewport.
    // A fixed lift can reject both placements when the two points line up.
    const clearance = Math.ceil(playerRadius + gap) + 1;
    for (const place of candidates) {
      if (!place || shown.has(place.id)) continue;
      const pin = pins.get(place.id);
      const [x,y] = project(-place.point[0], -place.point[1]);
      const w = place.width, h = place.height;
      if (x < 0 || x > 2*cx || y < 0 || y > 2*cy) continue;
      const left = clamp(x - w / 2, 5, 2*cx-w-5);
      const right = left + w;
      const nearPlayer = Math.abs(x-mx) < w/2+clearance && Math.abs(y-my) < clearance+8;
      const lift = nearPlayer ? Math.max(26,clearance) : 8;
      for (const below of [false,true]) {
        const top = below ? y+lift : y-h-lift, bottom = top + h;
        if (top < 5 || bottom > 2*cy-5) continue;
        if (rects.some(([a,b,c,d],i) => (i === 0 ? 2 : gap) + right > a && left < c + gap &&
            bottom + gap > b && top < d + gap)) continue;
        rects.push([left,top,right,bottom]);
        pin.classList.toggle('below', below);
        pin.classList.toggle('current', place.id === selected);
        pin.style.transform = 'translate(' + Math.round(left) + 'px,' + Math.round(top) + 'px)';
        pin.style.setProperty('--anchor',clamp(x-left, 8, w-8)+'px');
        shown.add(place.id);
        break;
      }
    }
    for (const [id,pin] of pins) pin.hidden = !shown.has(id);
  }
  function render() {
    if (el('map').hidden) return;
    cx = viewport.clientWidth / 2;
    cy = viewport.clientHeight / 2;
    scale = Math.min(2 * cx / world.w, 2 * cy / world.h) * zoom;
    const dx = Math.max(0, world.w / 2 - cx / scale);
    const dy = Math.max(0, world.h / 2 - cy / scale);
    center[0] = clamp(center[0], middle[0]-dx, middle[0]+dx);
    center[1] = clamp(center[1], middle[1]-dy, middle[1]+dy);
    const [x,y] = project(world.x,world.y);
    plan.style.width = world.w * scale + 'px';
    plan.style.height = world.h * scale + 'px';
    plan.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    el('zoomOut').disabled = zoom <= 1;
    el('zoomIn').disabled = zoom >= 8;
    const meters = [200,100,50,25,10,5].find(u => scale * u <= 100) || 5;
    el('scale').textContent = meters + ' m';
    el('scale').style.width = meters * scale + 'px';
    pinLayout();
  }
  function schedule() {
    if (frame) return;
    frame = requestAnimationFrame(() => { frame = 0; render(); });
  }
  function measure() {
    // A single layout read for all the labels, never one reflow per pin.
    for (const pin of pins.values()) pin.hidden = false;
    playerRadius = Math.ceil(player.offsetWidth / 2);
    for (const place of all) {
      const pin = pins.get(place.id);
      place.width = pin.offsetWidth;
      place.height = pin.offsetHeight;
    }
    render();
  }
  function zoomAt(factor, x = cx, y = cy) {
    const level = clamp(zoom * factor, 1, 8);
    const delta = (1 - zoom / level) / scale;
    center[0] += (x-cx) * delta;
    center[1] += (y-cy) * delta;
    zoom = level;
    render();
  }
  function reset() {
    zoom = 1;
    center = middle.slice();
    render();
  }
  el('zoomIn').onclick = () => zoomAt(1.5);
  el('zoomOut').onclick = () => zoomAt(1 / 1.5);
  el('resetMap').onclick = reset;
  el('recenter').onclick = () => {
    zoom = Math.max(zoom,3);
    center = [-pose().s,-pose().r];
    render();
  };
  viewport.addEventListener('wheel', e => {
    e.preventDefault();
    const box = viewport.getBoundingClientRect();
    const dy = e.deltaY * (e.deltaMode === 1 ? 20 : 1);
    zoomAt(Math.exp(clamp(-dy*.0024,-.5,.5)), e.clientX - box.left, e.clientY - box.top);
  }, {passive:false});
  viewport.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    preventClick = false;
    drag = {x:e.clientX,y:e.clientY,origin:center.slice(),id:e.pointerId};
  });
  viewport.addEventListener('pointermove', e => {
    if (!drag || drag.id !== e.pointerId) return;
    const x = e.clientX - drag.x, y = e.clientY - drag.y;
    if (Math.hypot(x,y) < 5 && !preventClick) return;
    if (!preventClick) {
      viewport.setPointerCapture(e.pointerId);
      viewport.classList.add('dragging');
      preventClick = true;
    }
    center = [drag.origin[0] - x/scale, drag.origin[1] - y/scale];
    schedule();
  });
  function endDrag() {
    viewport.classList.remove('dragging');
    drag = null;
  }
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
  viewport.addEventListener('click', e => {
    if (preventClick && e.detail) {
      e.preventDefault();
      e.stopImmediatePropagation();
      preventClick = false;
    }
  }, true);
  new ResizeObserver(() => { if (!el('map').hidden) measure(); }).observe(viewport);

  function updateList() {
    const text = normalize(query.value);
    selected = '';
    el('clearQuery').hidden = !text;
    for (const button of el('tabs').children) {
      if (button.dataset.filter) button.setAttribute('aria-pressed', String(!text && button.dataset.filter === filter));
    }
    if (text) {
      const rank = p => normalize(p.label) === text ? 0 : normalize(p.label).startsWith(text) ? 1 :
        normalize(p.label).includes(text) ? 2 : 3;
      rows = all.filter(p => normalize(p.keywords).includes(text)).sort((a,b) => rank(a)-rank(b) || dist(a)-dist(b));
    } else rows = filter === 'popular' ? popular : all;
    el('count').textContent = rows.length + ' 处';
    const fragment = document.createDocumentFragment();
    controls.clear();
    for (const place of rows) {
      const button = document.createElement('button'), distance = document.createElement('span');
      button.textContent = place.label;
      distance.textContent = dist(place) < 1.5 ? '当前' : Math.round(dist(place)) + ' m';
      button.append(distance);
      button.dataset.place = place.id;
      button.onclick = () => teleport(place);
      button.onmouseenter = button.onfocus = () => { selected = place.id; schedule(); };
      button.onmouseleave = button.onblur = () => { selected = ''; schedule(); };
      controls.set(place.id,button);
      fragment.append(button);
    }
    if (!rows.length) {
      const empty = document.createElement('p');
      empty.textContent = '没有匹配的地点。试试「东门」「图书馆」或「一勺池」。';
      fragment.append(empty);
    }
    results.replaceChildren(fragment);
    results.scrollTop = 0;
    schedule();
  }
  query.oninput = () => { updateList(); reset(); };
  el('clearQuery').onclick = () => { query.value = ''; query.focus(); updateList(); reset(); };
  for (const b of document.querySelectorAll('[data-filter]')) b.onclick = () => {
    filter = b.dataset.filter;
    query.value = '';
    updateList();
    reset();
  };
  function open() {
    endDrag();
    filter = 'popular';
    preventClick = false;
    query.value = '';
    updateList();
    zoom = 1;
    center = middle.slice();
    measure();
  }
  function unavailable(place) {
    const link = controls.get(place.id);
    if (link) link.querySelector('span').textContent = '暂不可达';
  }
  return {open, unavailable, first:() => { if (rows.length) teleport(rows[0]); }};
}
