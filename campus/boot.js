'use strict';
// Paint the gate first. The heavy geometry builder runs only after this image
// has reached the compositor. Initial input is not queued for later playback.
(() => {
  const cover = document.getElementById('cover');
  const shade = document.getElementById('shade');
  const view = document.getElementById('view');
  const desktop = window.campusDesktop;
  const nextFrame = () => new Promise(done => requestAnimationFrame(done));
  const scriptFiles = [
    "scene.js",
    "flight.js",
    "vendor/three.min.js",
    "materials.js",
    "surfaces.js",
    "seal-paths.js",
    "inscriptions.js",
    "garden.js",
    "leaves.js",
    "road-levels16.js",
    "grain16.js",
    "sprigs.js",
    "avenue.js",
    "finishes.js",
    "landscape.js",
    "entrance.js",
    "architecture.js",
    "windows17.js",
    "glazing.js",
    "details.js",
    "fountain.js",
    "sward16.js",
    "outlook16.js",
    "horizon16.js",
    "verge17.js",
    "skyline17.js",
    "sky.js",
    "quality16.js",
    "visibility16.js",
    "light.js",
    "breeze.js",
    "baijia.js",
    "pond.js",
    "pavilion.js",
    "central.js",
    "meadow.js",
    "xinlu.js",
    "faculty.js",
    "teaching-one.js",
    "teaching-three.js",
    "archive.js",
    "humanities.js",
    "parking16.js",
    "vehicles16.js",
    "district.js",
    "north.js",
    "chongde.js",
    "reading.js",
    "athletics.js",
    "century.js",
    "portals.js",
    "stadium.js",
    "west-fabric.js",
    "west-marks.js",
    "mingde-court.js",
    "mingde.js",
    "west-street.js",
    "residence-fronts.js",
    "residences.js",
    "residence-streets.js",
    "boundary.js",
    "huixian-court.js",
    "west.js",
    "zhixing.js",
    "zhixing-food.js",
    "zhixing-garden.js",
    "honglou.js",
    "honglou-halls.js",
    "honglou-food.js",
    "honglou-garden.js",
    "youyi.js",
    "youyi-lide.js",
    "youyi-garden.js",
    "youyi-halls.js",
    "youyi-court.js",
    "arts.js",
    "arts-court.js",
    "arts-museum.js",
    "arts-science.js",
    "arts-hall.js",
    "arts-memorials.js",
    "arts-garden.js",
    "quarters.js",
    "jingyuan.js",
    "quarter-street.js",
    "linyuan.js",
    "lin-classrooms.js",
    "lin-information.js",
    "lin-fields.js",
    "culture.js",
    "alumni.js",
    "northeast.js",
    "classrooms.js",
    "street.js",
    "weather17.js",
    "campus17.js",
    "lanes17.js",
    "everyday17.js",
    "pads17.js",
    "masonry17.js",
    "ground17.js",
    "landmarks17.js",
    "joins.js",
    "surface16.js",
    "sizes16.js",
    "planters16.js",
    "model.js",
    "roam-core.js",
    "plan.js",
    "places.js",
    "grove-loader.js",
    "runtime16.js"
  ];
  let game, readyAt = Infinity, failed = false;
  const screen = () => document.body.dataset.screen;

  function exit() {
    if (desktop) desktop.quit();
    else window.close();
  }
  function fail(reason, error) {
    if (failed) return;
    failed = true;
    console.error(error || reason);
    game?.stop();
    document.body.dataset.screen = 'error';
    cover.hidden = true;
    for (const el of document.querySelectorAll('.panel, #map')) el.hidden = true;
    shade.hidden = false;
    document.getElementById('error').hidden = false;
    document.getElementById('reason').textContent = reason;
    document.querySelector('[data-action=retry]').focus();
    desktop?.present();
  }
  const graphicsError = () => fail('三维画面已中断。请关闭占用显存的程序后重新加载，或更新显卡驱动后再试。');
  view.addEventListener('webglcontextlost', graphicsError);
  view.addEventListener('webglcontextcreationerror', graphicsError);
  window.addEventListener('error', event => {
    if (screen() === 'loading') fail('场景未能完整加载。请重新加载，若问题持续，请用安装包重新安装。', event.error);
  });
  document.addEventListener('contextmenu', e => e.preventDefault());
  document.addEventListener('dragstart', e => e.preventDefault());
  document.querySelectorAll('[data-action=exit]').forEach(b => b.onclick = exit);
  document.querySelector('[data-action=retry]').onclick = () => location.reload();

  function enter(time) {
    if (screen() !== 'ready' || time < readyAt) return;
    cover.hidden = true;
    game.show('play');
  }
  // Pointer down has a reliable creation time even if a slow frame delayed input.
  cover.addEventListener('pointerdown', e => {
    if (e.button === 0) enter(e.timeStamp);
  });
  cover.addEventListener('click', e => { if (e.detail === 0) enter(e.timeStamp); });
  window.addEventListener('keydown', e => {
    if (e.metaKey || e.altKey && e.key === 'F4') return;
    if (screen() === 'loading' || screen() === 'ready') {
      e.preventDefault();
      if (!e.repeat) enter(e.timeStamp);
      return;
    }
    if (screen() === 'error') {
      if (e.key === 'Escape') exit();
      return;
    }
    game.keydown(e);
  }, true);
  window.addEventListener('keyup', e => game?.keyup(e));
  desktop?.onEscape(() => {
    if (screen() === 'error') exit();
    else if (screen() === 'ready') enter(performance.now());
    else if (screen() !== 'loading') game.escape();
  });

  function loadScript(source) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.async = false;
      script.src = source;
      script.onload = resolve;
      script.onerror = () => reject(Error('Missing campus module ' + source));
      document.head.append(script);
    });
  }
  async function boot() {
    await document.getElementById('panorama').decode();
    await nextFrame();
    desktop?.present();
    await nextFrame();
    await Promise.all([...scriptFiles, 'map.js', 'player.js'].map(loadScript));
    if (failed) return;
    await runtime16.boot(async () => {
      if (failed) return;
      game = createCampusGame(view, shade, graphicsError);
      readyPaint.clear();
      // Do not replace the still until a full-resolution frame has been
      // submitted, composited and checked for context loss.
      await game.prepare(nextFrame);
      if (failed) return;
      readyAt = performance.now();
      document.getElementById('prompt').textContent = '点击任意键进入';
      cover.setAttribute('aria-disabled', 'false');
      document.body.dataset.screen = 'ready';
    });
  }
  boot().catch(err => fail('校园加载失败。请确保显卡支持 WebGL 2，并尝试重新加载。', err));
})();
