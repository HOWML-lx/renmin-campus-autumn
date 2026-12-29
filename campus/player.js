'use strict';

function createCampusGame(view, shade, graphicsError) {
  const el = id => document.getElementById(id);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const model = window.prefabCampus16 || makeCampus(view, D);
  delete window.prefabCampus16;
  const gpu = model.inspect().renderer.getContext();
  model.layers(true, true, true, true, true);
  model.rich(model.canLight);
  model.motion(!reduced);
  model.resize();

  const surface = indexPolygons(D.withRestType, D.withRest);
  const canStand = (x, z) => surface(x, z) && model.clear(x, z);
  const motor = createCampusMotor(canStand);
  const jump = createWalkingJump(model.walkingEye);
  const places = campusDestinations();
  const held = new Set();
  let [s, r, yaw, pitch] = places.get('outside').camera;
  let altitude = 0, clock = 0, lastTime = 0, frameTime = 0, dirty = true, movingWater = false;
  let mode = 'loading', mapParent = 'play', wantMouse = false, stopped = false;
  let sensitivity = 100, light = 'day', lens = 0;
  const daylight = {dawn:'清晨', day:'白天', late:'午后', dusk:'暮色'};
  const panels = ['pause', 'settings', 'help', 'quit', 'map'];
  const pose = () => ({s, r, yaw, pitch, altitude});
  const atlas = createCampusMap(places, pose, teleport);
  const nearest = () => {
    let best = null, distance = Infinity;
    for (const place of places.values()) {
      const [x, y] = place.camera, d = Math.hypot(s - x, r - y);
      if (d < distance) { distance = d; best = place; }
    }
    return {best, distance};
  };
  function draw() {
    movingWater = model.draw(s, r, yaw, pitch, false, clock, altitude, {walking:true, jumpEye:jump.eye});
    if (gpu.isContextLost()) graphicsError();
    dirty = false;
  }
  function tick(now) {
    if (stopped) return;
    const dt = clamp((now - lastTime) / 1000, 0, .09);
    lastTime = now;
    if (mode === 'play' && !document.hidden) {
      clock += dt;
      if (held.size) {
        [s, r, altitude] = motor.advancePlayer(dt, s, r, yaw, altitude, held, true);
        dirty = true;
      }
      if (jump.advance(dt, s, r)) dirty = true;
      if (dirty || model.settling() || (!reduced && now - frameTime >= (movingWater ? 16 : 32))) {
        draw();
        frameTime = now;
      }
    }
    requestAnimationFrame(tick);
  }
  async function prepare(nextFrame) {
    draw();
    await nextFrame();
    draw();
    // Wait for actual GPU work, including shader compilation, without blocking
    // the loading animation on a synchronous readback.
    if (gpu.fenceSync && !gpu.isContextLost()) {
      const fence = gpu.fenceSync(gpu.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gpu.flush();
      if (fence) {
        try {
          while (!gpu.isContextLost() && !stopped) {
            const result = gpu.clientWaitSync(fence, 0, 0);
            if (result !== gpu.TIMEOUT_EXPIRED) break;
            await nextFrame();
          }
        } finally { gpu.deleteSync(fence); }
      }
    }
    await nextFrame();
    if (stopped || gpu.isContextLost()) return graphicsError();
    mode = 'ready';
    model.prefetch();
    requestAnimationFrame(tick);
  }

  const locked = () => document.pointerLockElement === view;
  function releaseMouse() {
    wantMouse = false;
    if (locked()) document.exitPointerLock();
  }
  function captureMouse() {
    wantMouse = true;
    view.focus({preventScroll:true});
    if (!locked() && view.requestPointerLock) {
      try { view.requestPointerLock()?.catch(() => {}); } catch {}
    }
  }
  function show(next) {
    if (stopped) return;
    if (next === 'map') mapParent = mode === 'pause' ? 'pause' : 'play';
    mode = next;
    held.clear();
    document.body.dataset.screen = mode;
    shade.hidden = mode === 'play';
    for (const id of panels) el(id).hidden = id !== mode;
    if (mode === 'play') {
      lastTime = performance.now();
      dirty = true;
      captureMouse();
      return;
    }
    releaseMouse();
    if (mode === 'pause') {
      const {best, distance} = nearest();
      el('nearby').textContent = best.label + (distance > 5 ? '附近' : '') + (altitude ? '　·　飞行中' : '');
    }
    if (mode === 'map') atlas.open();
    const container = el(mode);
    container.scrollTop = 0;
    container.querySelector('button:not([disabled])')?.focus({preventScroll:true});
  }
  function escape() {
    if (mode === 'map') show(mapParent);
    else if (mode === 'pause') show('play');
    else if (mode === 'play' || panels.includes(mode)) show('pause');
  }
  for (const button of document.querySelectorAll('[data-go]')) {
    button.onclick = () => show(button.dataset.go);
  }
  function teleport(place) {
    if (mode !== 'map') return;
    const [x, z, a, b] = place.camera;
    if (!canStand(x, z)) {
      atlas.unavailable(place);
      return;
    }
    jump.reset();
    D.west.b1.active = false;
    [s, r, yaw, pitch, altitude] = [x, z, a, b, 0];
    motor.mingdeTransition(s, r);
    // Reset the temporal samples so no image of the previous location lingers.
    model.inspect().light?.reset();
    show('play');
    draw();
  }
  function flight() {
    jump.reset();
    held.clear();
    if (altitude) {
      const [x, z] = nearest().best.camera;
      const [u, v] = motor.air.landing(s, r, {at:() => [x, z], nearest:() => 0});
      [s, r] = canStand(u, v) ? [u, v] : [x, z];
      altitude = 0;
      pitch = clamp(pitch, -.12, .25);
      motor.mingdeTransition(s, r);
    } else {
      D.west.b1.active = false;
      altitude = Math.max(23, motor.air.floor(s, r, true));
      pitch = -.4;
    }
    dirty = true;
  }
  function readSettings() {
    try {
      const n = Number(localStorage.getItem('renmin.sensitivity'));
      if (n >= 25 && n <= 200) sensitivity = n;
    } catch {}
  }
  function choose(id, options, apply) {
    const buttons = [];
    for (const [value, label] of Object.entries(options)) {
      const button = document.createElement('button');
      button.textContent = label;
      button.dataset.value = value;
      button.onclick = () => { apply(value); reflectSettings(); };
      el(id).append(button);
      buttons.push(button);
    }
    return value => buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.value === value)));
  }
  const setQuality = key => { model.setQuality(key); dirty = true; };
  const setLight = key => { light = key; model.setSun(key); dirty = true; };
  const markQuality = choose('quality', Object.fromEntries(Object.entries(campusVideo16.tiers).map(([k,v]) => [k,v.label])), setQuality);
  const markSun = choose('sun', daylight, setLight);
  function reflectSettings() {
    markQuality(model.quality());
    markSun(light);
    el('sensitivity').value = sensitivity;
    el('sensitivityValue').value = sensitivity + '%';
  }
  el('sensitivity').oninput = e => {
    sensitivity = Number(e.target.value);
    try { localStorage.setItem('renmin.sensitivity', String(sensitivity)); } catch {}
    reflectSettings();
  };
  el('restore').onclick = () => {
    setQuality('high'); setLight('day');
    model.setLens('normal'); lens = 0;
    sensitivity = 100;
    try { localStorage.removeItem('renmin.sensitivity'); } catch {}
    reflectSettings();
  };
  readSettings();
  reflectSettings();

  const movement = {KeyW:'w', KeyA:'a', KeyS:'s', KeyD:'d', ArrowUp:'w', ArrowDown:'s',
    ArrowLeft:'a', ArrowRight:'d', ShiftLeft:'shift', ShiftRight:'shift', KeyQ:'q', Space:' '};
  function keydown(e) {
    if (stopped || e.isComposing) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      if (!e.repeat) escape();
      return;
    }
    if (mode === 'map' && e.target === el('query')) {
      if (e.key === 'Enter') { e.preventDefault(); if (!e.repeat) atlas.first(); }
      return;
    }
    if (e.metaKey || e.altKey || e.ctrlKey) return;
    if (e.code === 'KeyM' && ['play', 'pause', 'map'].includes(mode)) {
      e.preventDefault();
      if (!e.repeat) show(mode === 'map' ? 'play' : 'map');
      return;
    }
    if (mode === 'map' && e.code === 'Slash') { e.preventDefault(); el('query').focus(); return; }
    if (mode === 'pause' && ['ArrowUp','ArrowDown'].includes(e.key)) {
      e.preventDefault();
      const list = [...el('pause').querySelectorAll('button')];
      list[(list.indexOf(document.activeElement) + (e.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length].focus();
      return;
    }
    if (mode !== 'play') return;
    e.preventDefault();
    if (e.repeat) return;
    const key = movement[e.code];
    if (e.code === 'Space' && !altitude) {
      jump.start(s, r);
    } else if (key && (altitude || key !== 'q')) {
      held.add(key);
      if (!locked()) captureMouse();
    } else if (e.code === 'KeyG') flight();
    else if (e.code === 'KeyL') {
      const keys = Object.keys(daylight);
      setLight(keys[(keys.indexOf(light) + 1) % keys.length]);
      reflectSettings();
    } else if (e.code === 'KeyV') {
      lens = (lens + 1) % 3;
      model.setLens(['normal','wide','near'][lens]);
      dirty = true;
    }
  }
  const keyup = e => held.delete(movement[e.code]);
  document.addEventListener('pointerlockchange', () => {
    if (locked()) {
      if (!wantMouse || mode !== 'play') document.exitPointerLock();
    } else if (wantMouse && mode === 'play') {
      // On Chromium variants that consume Escape, loss of mouse lock is
      // the only event delivered. Programmatic releases clear wantMouse.
      show('pause');
    }
  });
  view.addEventListener('pointerdown', () => {
    if (mode === 'play' && !locked()) captureMouse();
  });
  document.addEventListener('mousemove', e => {
    if (mode !== 'play' || !wantMouse || (!locked() && e.target !== view)) return;
    const factor = .0026 * sensitivity / 100;
    yaw += e.movementX * factor;
    pitch = clamp(pitch - e.movementY * factor, altitude ? -1.55 : -1.15, altitude ? 1.35 : 1.15);
    dirty = true;
  });
  function pauseOnBlur() {
    held.clear();
    if (mode === 'play') show('pause');
  }
  window.addEventListener('blur', pauseOnBlur);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pauseOnBlur(); });
  new ResizeObserver(() => {
    if (stopped || !view.clientWidth || !view.clientHeight) return;
    model.resize();
    dirty = true;
    if (mode !== 'play' && mode !== 'loading') draw();
  }).observe(view);
  function stop() {
    stopped = true;
    held.clear();
    releaseMouse();
  }
  return {prepare, show, escape, keydown, keyup, stop};
}
