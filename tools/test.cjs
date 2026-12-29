'use strict';

// End-to-end tests against the executable, including the packaged preload and
// the real Escape handler. CDP is local to this test run, never enabled by the app.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {spawn} = require('node:child_process');
const {setTimeout:delay} = require('node:timers/promises');
const {work,read,ensure,tempDir,name} = require('./common.cjs');

function watchScene(usePointer) {
  // By default even a canvas asking for pointer capture cannot take the
  // host's cursor. Test the real mouse explicitly only on a dedicated seat.
  if (!usePointer) Object.defineProperty(HTMLCanvasElement.prototype,'requestPointerLock',{value:undefined});
  // Test-only observation, installed in the page by the driver before the
  // packaged renderer runs. Leave all movement, UI and rendering intact.
  document.addEventListener('load', e => {
    if (!e.target.src?.endsWith('/player.js')) return;
    const game = createCampusGame, map = createCampusMap;
    createCampusMap = (places,pose,teleport,...args) => {
      window.audit.places = places;
      window.audit.pose = pose;
      window.audit.teleport = teleport;
      return map(places,pose,teleport,...args);
    };
    createCampusGame = (...args) => {
      window.audit = {model:window.prefabCampus16};
      return game(...args);
    };
  },true);
}

async function testJump(page) {
  const metrics=await page.evaluate(async()=>{
    const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve));
    const camera=audit.model.inspect().camera;
    const elevation=()=>{
      const {s,r}=audit.pose();
      return camera.position.y-audit.model.walkingEye(s,r);
    };
    const key=(type,repeat=false)=>window.dispatchEvent(new KeyboardEvent(type,{key:' ',code:'Space',repeat}));
    const samples=[];
    const before=audit.pose();
    key('keydown');
    for(let n=0;n<400;n++) {
      await frame();
      const h=elevation();
      samples.push(h);
      if(n===2){key('keyup');key('keydown');} // a second tap while airborne
      if(n>2)key('keydown',true); // OS autorepeat while holding Space
      if(h===0 && n>3)break;
    }
    for(let n=0;n<4;n++){key('keydown',true);await frame();samples.push(elevation())}
    key('keyup');
    return {before,after:audit.pose(),peak:Math.max(...samples),samples};
  });
  assert.deepEqual(metrics.before,metrics.after,'Vertical jump affected horizontal position or flight');
  assert(metrics.peak>.52 && metrics.peak<=.54001,'Unexpected jump height '+metrics.peak);
  assert(metrics.samples.every(y=>y>=0),'Went below ground');
  assert(metrics.samples.slice(-5).every(y=>y===0),'Did not land or jumped again on hold');
  const apex=metrics.samples.indexOf(metrics.peak);
  assert(metrics.samples.every((y,i,a)=>i===0 || (i<=apex? y>=a[i-1] : y<=a[i-1])),'More than one jump');
  const lift=()=>page.waitForFunction(()=>{
    const {s,r}=audit.pose();
    return audit.model.inspect().camera.position.y-audit.model.walkingEye(s,r)>.1;
  },{timeout:4000});
  const land=()=>page.waitForFunction(()=>{
    const {s,r}=audit.pose();
    return audit.model.inspect().camera.position.y===audit.model.walkingEye(s,r);
  },{timeout:4000});
  const y=()=>page.evaluate(()=>audit.model.inspect().camera.position.y);
  await page.keyboard.press('Space');await lift();
  await page.keyboard.press('Escape');
  await page.waitForFunction(()=>document.body.dataset.screen==='pause');
  const frozen=await y();
  await delay(730);assert.equal(await y(),frozen,'Jump advanced in pause menu');
  await page.keyboard.press('Escape');await land();
  await page.keyboard.down('Shift');await page.keyboard.down('w');
  await page.keyboard.press('Space');await lift();
  const moving=await page.evaluate(()=>audit.pose());
  assert(moving.s>metrics.before.s && moving.altitude===0,'Running jump failed');
  await page.keyboard.up('w');await page.keyboard.up('Shift');await land();
  await page.keyboard.press('m');
  await page.waitForFunction(()=>document.body.dataset.screen==='map');
  await page.evaluate(()=>document.querySelector('#results [data-place="outside"]').click());
  await page.waitForFunction(()=>document.body.dataset.screen==='play');
  assert.deepEqual(await page.evaluate(()=>audit.pose()),metrics.before);
  console.log('Jump peak',metrics.peak.toFixed(3),'m. Tap, hold, pause, landing and moving jump OK');
  return metrics;
}

async function testAllLandings(page) {
  const inventory = await page.evaluate(() => {
    const surface = indexPolygons(D.withRestType, D.withRest);
    const canStand = (s,r) => surface(s,r) && audit.model.clear(s,r);
    const motor = createCampusMotor(canStand);
    return [...audit.places.values()].map(place => {
      const [s,r,yaw] = place.camera;
      let lands=true;
      const moves = ['w','a','s','d'].map(key => {
        D.west.b1.active = false;
        motor.mingdeTransition(s,r);
        const jump=createWalkingJump(audit.model.walkingEye);
        jump.start(s,r);
        let a=s,b=r;
        for (let k=0; k<10; k++) {
          [a,b]=motor.advancePlayer(.04,a,b,yaw,0,new Set([key]),true);
          jump.advance(.04,a,b);
          if(jump.eye!==null && !(jump.eye>=audit.model.walkingEye(a,b)))lands=false;
        }
        for(let k=0; k<60 && jump.eye!==null; k++)jump.advance(.04,a,b);
        if(jump.eye!==null || !Number.isFinite(audit.model.walkingEye(a,b)))lands=false;
        D.west.b1.active=false;
        return Math.round(Math.hypot(a-s,b-r)*1000);
      });
      return {id:place.id,label:place.label,valid:canStand(s,r),moves,lands};
    });
  });
  assert.equal(inventory.length,202);
  assert.deepEqual(inventory.filter(p=>!p.valid||!p.lands||Math.max(...p.moves)<180),[]);
  console.log('All', inventory.length,'destinations passed ground and four-direction landing checks');
  return inventory;
}

async function drawAll(page) {
  // Render every single actual destination in groups. Using the standard
  // low preset here also exercises quality switching and keeps this bounded.
  const drawings = [];
  await page.evaluate(()=>audit.model.setQuality('low',false));
  const total = await page.evaluate(()=>audit.places.size);
  for (let i=0;i<total;i+=5) {
    const chunk = await page.evaluate(async start=>{
      const results=[];
      for (const place of [...audit.places.values()].slice(start,start+5)) {
        if (document.body.dataset.screen !== 'map') {
          window.dispatchEvent(new KeyboardEvent('keydown',{key:'m',code:'KeyM'}));
        }
        document.querySelector('[data-filter=all]').click();
        document.querySelector('#results [data-place="'+place.id+'"]').click();
        const {s,r,altitude,yaw,pitch}=audit.pose();
        const camera=audit.model.inspect().camera;
        const ok=document.body.dataset.screen==='play' && altitude===0 &&
          [s,r,yaw,pitch].every((v,j)=>v===place.camera[j]) &&
          Math.abs(camera.position.x-r)<1e-5 && Math.abs(camera.position.z+s)<1e-5 && Number.isFinite(camera.position.y);
        await new Promise(requestAnimationFrame);
        results.push({id:place.id,ok:ok&&!audit.model.inspect().renderer.getContext().isContextLost()});
      }
      return results;
    },i);
    drawings.push(...chunk);
  }
  await page.evaluate(()=>audit.model.setQuality('high',false));
  assert.equal(drawings.length,total);
  assert.deepEqual(drawings.filter(p=>!p.ok),[]);
  console.log('All',drawings.length,'teleports rendered at their expected camera positions');
  return drawings.length;
}

async function run() {
  const pp=require('puppeteer-core');
  const configured = process.argv.find(a=>a.startsWith('--bin='))?.slice(6);
  const bin=configured || JSON.parse(read(path.join(work,'latest.json'))).bin;
  const exe=path.resolve(bin,name+'.exe');
  const resolution=process.argv.find(a=>a.startsWith('--screen='))?.slice(9)||'1600x900';
  assert.match(resolution,/^\d+x\d+$/);
  const [width,height]=resolution.split('x').map(Number);
  const out=tempDir('app-check'),profile=ensure(path.join(out,'profile'));
  const usePointer=process.argv.includes('--pointer');
  const report={exe,resolution,usePointer,errors:[],remote:[],checkpoints:[]};
  const args=['--headless','--screen-info={'+resolution+'}','--window-size='+width+','+height,
    '--enable-gpu','--enable-webgl','--use-angle=d3d11','--remote-debugging-address=127.0.0.1',
    '--remote-debugging-port=0','--user-data-dir='+profile,'--enable-logging=stderr'];
  console.log('Testing',exe,'\nOutput',out);
  const child=spawn(exe,args,{cwd:bin,windowsHide:true,stdio:['ignore','pipe','pipe']});
  let output='',browser,page;
  const ended=new Promise(resolve=>child.once('exit',resolve));
  child.stderr.on('data',d=>output+=String(d));
  child.stdout.on('data',d=>output+=String(d));
  try {
    let socket;
    for (let i=0;i<250&&!socket&&child.exitCode===null;i++) {
      const match=output.match(/DevTools listening on (ws:\/\/127\.0\.0\.1:\d+\/[^\s]+)/);
      if (match) socket=match[1];
      else await delay(80);
    }
    assert(socket,'Application did not start: '+output.slice(-500));
    browser=await pp.connect({browserWSEndpoint:socket,defaultViewport:null,protocolTimeout:150000});
    for(let i=0;i<80&&!page;i++) {
      page=(await browser.pages()).find(p=>p.url().endsWith('app.asar/campus/index.html'));
      if (!page) await delay(80);
    }
    assert(page,'No packaged game window');
    page.setDefaultTimeout(35000);
    page.on('pageerror',err=>report.errors.push(String(err)));
    page.on('console',msg=>{ if(msg.type()==='error') report.errors.push(msg.text().slice(0,500)); });
    page.on('request',req=>{ if (/^(https?|wss?):/.test(req.url())) report.remote.push(req.url()); });
    const state=async mode=>{
      await page.waitForFunction(m=>document.body.dataset.screen===m||document.body.dataset.screen==='error',
        {timeout:125000},mode);
      assert.equal(await page.evaluate(()=>document.body.dataset.screen),mode);
    };
    const lock=async expected=>{
      await page.waitForFunction(value=>!!document.pointerLockElement===value,{timeout:7000},expected && usePointer);
    };
    const shot=async label=>{
      await delay(250);
      const frame=await page.evaluate(()=>({
        mode:document.body.dataset.screen,lock:!!document.pointerLockElement,width:innerWidth,height:innerHeight,
        screen:[screen.width,screen.height],elapsed:Math.round(performance.now()),
        overflow:document.documentElement.scrollWidth>innerWidth||document.documentElement.scrollHeight>innerHeight
      }));
      assert(!frame.overflow);
      assert.deepEqual([frame.width,frame.height],frame.screen);
      report.checkpoints.push({label,...frame});
      await page.screenshot({path:path.join(out,label+'.jpg'),type:'jpeg',quality:95});
    };
    const press=key=>page.keyboard.press(key);
    const pose=()=>page.evaluate(()=>audit.pose());
    const click=selector=>usePointer ? page.click(selector) :
      page.$eval(selector,el=>{if(el.tagName==='INPUT')el.focus();el.click()});
    const pause=async()=>{await press('Escape'); await state('pause'); await lock(false);};
    const map=async()=>{await press('m'); await state('map'); await lock(false);};
    const keyFor=async (key,ms)=>{
      // A slow render can span the whole key press on a high-DPI screen.
      // Wait until the game has processed movement before releasing the key.
      const start=await pose();
      await page.keyboard.down(key);
      try {
        await Promise.all([delay(ms),page.waitForFunction(({s,r,altitude})=>{
          const p=audit.pose();
          return Math.hypot(p.s-s,p.r-r,p.altitude-altitude)>.01;
        },{timeout:6000},start)]);
      } finally { await page.keyboard.up(key); }
      await delay(80);
    };
    await page.waitForFunction(()=>document.readyState==='complete');
    await page.setOfflineMode(true);
    await page.evaluateOnNewDocument(watchScene,usePointer);
    await page.reload({waitUntil:'domcontentloaded',timeout:120000});
    await state('loading');
    await press('w');
    await shot('01-loading');
    await state('ready');
    await delay(450);
    await state('ready');
    const startup=await page.evaluate(()=>({title:document.title,school:document.getElementById('pauseTitle').textContent,
      subtitle:document.querySelector('#pause .brand').textContent,prompt:document.getElementById('prompt').textContent,
      tools:!!document.querySelector('#guide,#travel16,#over,aside,header,footer'),
      bridge:!!window.campusDesktop,node:typeof window.require,device:!!audit.model,
      displayed:runtime16.times.displayed,quality:audit.model.quality(),visible:document.visibilityState}));
    assert.equal(startup.prompt,'点击任意键进入');
    assert.equal(startup.title,name);
    assert.equal(startup.school,'中国人民大学');
    assert(startup.subtitle.includes('秋日漫游'));
    assert(startup.displayed>0 && !startup.tools && startup.bridge && startup.device && startup.node==='undefined');
    report.startup=startup;
    await shot('02-ready');
    if (process.argv.includes('--click')) {
      if(usePointer)await page.mouse.click(210,180);
      else await click('#cover');
    } else await press('Space');
    await state('play');await lock(true);
    await shot('03-gate');
    const origin=await pose();
    assert.deepEqual(origin,{s:-87.75,r:-1.33,yaw:0,pitch:.113,altitude:0});
    console.log('Gate, ready prompt and first-person view OK. Pointer test:',usePointer);
    report.stadium=await page.evaluate(require('./check-stadium.cjs'));
    console.log('Stadium clearance OK',report.stadium);
    // Revisit the sight line from the pitch where the south banners used
    // to disappear behind the wall. Keep it out of the player's map.
    await map();
    await page.evaluate(()=>audit.teleport({camera:[602.90737,29.37217,-.53788,.03067]}));
    await state('play');await lock(true);
    await shot('03-stadium');
    await map();
    const stadiumPin='#markers [data-place="stadium"]';
    await page.waitForSelector(stadiumPin,{visible:true});
    await click(stadiumPin);await state('play');await lock(true);
    const stadiumPose=await pose();
    assert.deepEqual([stadiumPose.s,stadiumPose.r],await page.evaluate(()=>audit.places.get('stadium').camera.slice(0,2)));
    await map();await click('#results [data-place="outside"]');await state('play');await lock(true);
    assert.deepEqual(await pose(),origin);
    report.jump=await testJump(page);
    await keyFor('w',660);const front=await pose();
    await keyFor('a',320);const left=await pose();
    await keyFor('d',320);const right=await pose();
    await keyFor('s',280);const back=await pose();
    report.walk={origin,front,left,right,back};
    assert(front.s>origin.s && left.r<front.r && right.r>left.r && back.s<right.s,'WASD motion');
    await page.keyboard.down('w');await delay(160);await pause();
    const frozen=await pose();await delay(220);await page.keyboard.up('w');
    assert.deepEqual(await pose(),frozen,'Movement continued in a menu');
    await shot('04-pause');
    await click('[data-go=help]');await state('help');await shot('05-help');
    const help=await page.$eval('#help',node=>node.textContent);
    for (const key of ['W','A','S','D','Esc','M','鼠标','传送','空格','跳跃','飞行时上升']) assert(help.includes(key));
    assert.equal(await page.$eval('.brand img',img=>img.naturalWidth),256);
    await press('Escape');await state('pause');
    await click('[data-go=settings]');await state('settings');await shot('06-settings');
    await click('#quality [data-value=medium]');await click('#sun [data-value=late]');
    assert.deepEqual(await page.evaluate(()=>[audit.model.quality(),audit.model.inspect().timeOfDay17]),['medium','late']);
    await click('#restore');await press('Escape');await state('pause');
    await press('Escape');await state('play');await lock(true);
    assert.deepEqual(await pose(),frozen,'Key was not released after closing a menu');
    await map();await shot('07-map');
    const pins=await page.evaluate(()=>[...document.querySelectorAll('.mapPin:not([hidden])')].map(b=>b.dataset.place));
    for(const id of ['library','gate','west','stadium'])assert(pins.includes(id),'Missing map marker '+id);
    report.pins=pins;
    if (usePointer) {
      const point=await page.$eval('#markers [data-place=library]',el=>{
        const rect=el.getBoundingClientRect();
        return [rect.x+rect.width/2,rect.y+rect.height/2];
      });
      await page.mouse.move(...point);await page.mouse.down();
      await page.mouse.move(point[0]+70,point[1]+35,{steps:5});await page.mouse.up();
      await delay(90);
      assert.equal(await page.evaluate(()=>document.body.dataset.screen),'map','Dragging a pin triggered a teleport');
      assert.deepEqual(await pose(),frozen,'Map drag moved the player');
      await click('#resetMap');
    }
    await click('#zoomIn');
    const zoom=await page.$eval('#plan',img=>img.offsetWidth);
    await click('#resetMap');
    assert(zoom>await page.$eval('#plan',img=>img.offsetWidth));
    await click('#markers [data-place=library]');await state('play');await lock(true);await shot('08-library');
    assert.equal((await pose()).s,241.14);
    await press('Space');await press('g');assert((await pose()).altitude>=23);
    await keyFor('Space',290);assert((await pose()).altitude>23);
    await map();await click('#query');
    await page.keyboard.sendCharacter('一勺池');
    await page.waitForSelector('#results [data-place=pond]');
    await shot('09-search');
    await press('Enter');await state('play');await lock(true);
    const pond=await pose();
    assert(pond.altitude===0&&Math.abs(pond.s-663)<2,'Flying to ground teleport');
    await shot('10-pond');
    await press('Space');await map();
    await click('#markers [data-place=library]');await state('play');
    assert.equal(await page.evaluate(()=>{
      const {s,r}=audit.pose();
      return audit.model.inspect().camera.position.y-audit.model.walkingEye(s,r);
    }),0,'Teleport retained a jump');
    await map();await press('m');await state('play');await lock(true);
    await pause();await click('[data-go=map]');await state('map');
    await press('Escape');await state('pause');
    await click('[data-go=quit]');await state('quit');await shot('11-exit');
    await press('Escape');await state('pause');
    await click('[data-go=play]');await state('play');await lock(true);
    if (usePointer) {
      await page.mouse.move(240,210);
      const lookStart=await pose();
      await page.mouse.move(284,225,{steps:3});
      const lookEnd=await pose();
      assert(lookEnd.yaw>lookStart.yaw && lookEnd.pitch<lookStart.pitch,'Mouse did not rotate camera');
      report.look={lookStart,lookEnd};
    }
    console.log('WASD, pause, return, help, settings, map, click/search, flight and cancel OK');
    report.landings=await testAllLandings(page);
    if (process.argv.includes('--all')) report.drawn=await drawAll(page);
    await pause();await click('[data-go=quit]');await state('quit');
    const quitAt=Date.now();
    browser.once('disconnected',()=>{report.disconnectMs=Date.now()-quitAt;});
    page.once('close',()=>{report.closeMs=Date.now()-quitAt;});
    await click('#quit [data-action=exit]').catch(e=>{if(!/Target closed|Session closed/.test(e.message))throw e;});
    await Promise.race([ended,delay(30000,undefined,{ref:false})]);
    report.quitMs=Date.now()-quitAt;
    report.exitCode=child.exitCode;
    assert.equal(child.exitCode,0,'Game did not exit cleanly');
    assert(!/UnhandledPromiseRejectionWarning|FATAL:/.test(output),'Unhandled process error');
    assert.deepEqual(report.remote,[]);assert.deepEqual(report.errors,[]);
    report.passed=true;
    console.log('Clean exit. No failed assertions, external requests or page errors.');
  } finally {
    fs.writeFileSync(path.join(out,'app.log'),output);
    fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(report,null,2));
    if(child.exitCode===null) {
      if (browser?.connected) {
        try {await Promise.race([browser.close(),delay(2500)]);} catch {}
      }
      if(child.exitCode===null) child.kill();
    }
  }
}
run().catch(err=>{console.error(err);process.exitCode=1});
