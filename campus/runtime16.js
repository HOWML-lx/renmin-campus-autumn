/* Move the first transfer of distant geometry off the critical path
   of a jump across campus. On Three r160, the index buffer is not sent
   until a draw: submit just one triangle per mesh to a private pixel
   with all writes disabled. No game camera, shadow or history pass. */
function residency16(T,scene,renderer,glass,readTier,options){
  const state={active:false,complete:false,geometry:0,textures:0,cycles:0,time:0,peak:0};
  if(options.has('serial')||options.has('noPrefetch')||options.has('studio')||options.has('survey')||
     typeof requestIdleCallback!=='function'||(navigator.deviceMemory||8)<8||
     !['high','ultra'].includes(readTier()))return state;
  state.active=true;
  const pool=[],queue=[],maps=[];
  const shell=new T.Scene(),camera=new T.Camera();
  const gpu=renderer.getContext();
  const hidden=new T.MeshBasicMaterial();hidden.colorWrite=false;hidden.depthWrite=false;hidden.depthTest=false;
  const target=new T.WebGLRenderTarget(1,1,{depthBuffer:false});
  const maxGroups=12;
  function discover(){
    const geometries=new Set(),textures=new Set(),seen=new Set();
    for(const o of scene.children){
      if(!o.isMesh||o.isInstancedMesh||o.userData.transient)continue;
      const g=o.geometry,m=o.material;
      if(!g.isBufferGeometry||!g.attributes.position)continue;
      if(g.attributes.position.count>=218)geometries.add(g);
      for(const map of [m.map,m.aoMap,m.roughnessMap,m.normalMap,m.bumpMap])if(map)textures.add(map)
    }
    for(const p of glass.probes)if(p.view.value?.isTexture)textures.add(p.view.value);
    for(const g of geometries){
      let weight=g.index?.array?.byteLength||0;
      for(const a of Object.values(g.attributes))if(a.array&&!seen.has(a)){
        seen.add(a);weight+=a.array.byteLength
      }
      if(weight&&(!g.index||g.index.count>=3))queue.push([g,weight])
    }
    for(const m of textures){
      const img=m.isCubeTexture?m.image?.[0]:m.image;
      if(m.isRenderTargetTexture||m.isDataTexture||!img?.width||!img.height||
         renderer.properties.get(m).__version===m.version)continue;
      const weight=img.width*img.height*(m.isCubeTexture?24:4);
      if(weight<25165824)maps.push([m,weight])
    }
    for(let i=0;i<maxGroups;i++){
      const mesh=new T.Mesh(queue[0]?.[0],hidden);mesh.frustumCulled=false;
      shell.add(mesh);pool.push(mesh)
    }
    state.total=queue.length+maps.length
  }
  let started=false,skips=0;
  function finish(complete){
    state.complete=complete;state.active=false;
    hidden.dispose();target.dispose();shell.clear();
    pool.length=queue.length=maps.length=0
  }
  function pump(budget){
    if(gpu.isContextLost()||!['high','ultra'].includes(readTier())){finish(false);return}
    if(document.hidden||renderer.getRenderTarget()||renderer.shadowMap.needsUpdate||budget.timeRemaining()<2.4){
      if(!document.hidden&&++skips>240)finish(false);
      else schedule();
      return
    }
    skips=0;
    const start=performance.now();
    if(!started){discover();started=true}
    else{
      let count=0,bytes=0;
      // Alternate one texture and a small geometry batch. Never dequeue
      // a backlog on the same frame, even when the timer is imprecise.
      if(maps.length&&(!queue.length||state.cycles%3===2)){
        const [map]=maps.pop();
        if(renderer.properties.get(map).__version!==map.version)renderer.initTexture(map);
        state.textures++
      }else if(queue.length){
        while(queue.length&&count<pool.length){
          const weight=queue[queue.length-1][1];
          if(count&&bytes+weight>4360000)break;
          bytes+=weight;
          const p=pool[count++];p.geometry=queue.pop()[0];p.visible=true
        }
        for(let i=count;i<pool.length;i++)pool[i].visible=false;
        const prior=renderer.sortObjects,shadow=renderer.shadowMap.enabled;
        const info=renderer.info.render,stats=[info.calls,info.triangles,info.lines,info.points];
        try{
          renderer.sortObjects=false;renderer.shadowMap.enabled=false;
          for(let i=0;i<count;i++){
            const mesh=pool[i],g=mesh.geometry;
            mesh.userData.range=g.drawRange;g.drawRange={start:0,count:3}
          }
          renderer.setRenderTarget(target);renderer.render(shell,camera)
        }finally{
          for(let i=0;i<count;i++)pool[i].geometry.drawRange=pool[i].userData.range;
          renderer.setRenderTarget(null);renderer.sortObjects=prior;renderer.shadowMap.enabled=shadow;
          // Keep the renderer's monotonic resource frame, restore game counters.
          [info.calls,info.triangles,info.lines,info.points]=stats
        }
        state.geometry+=count
      }
    }
    const elapsed=performance.now()-start;
    state.time+=elapsed;state.peak=Math.max(state.peak,elapsed);state.cycles++;
    if(queue.length||maps.length)schedule();
    else finish(true)
  }
  function schedule(){requestAnimationFrame(()=>requestIdleCallback(pump))}
  schedule();return state
}

/* The viewer runs entirely from file://. Each cache is optional; material,
   lettering and reflection generators are also used by the editing tools. */
const runtime16=(()=>{
  const options=new URLSearchParams(location.search);
  const times={started:performance.now()};
  const mark=name=>{times[name]=+performance.now().toFixed(1)};
  const load=name=>new Promise(resolve=>{
    const tag=document.createElement('script');
    tag.async=true;tag.src=name;tag.onload=()=>resolve(true);tag.onerror=()=>resolve(false);
    document.head.appendChild(tag)
  });
  function bytes(s){
    if(Uint8Array.fromBase64)return Uint8Array.fromBase64(s);
    const raw=atob(s),b=new Uint8Array(raw.length);
    for(let j=0;j<b.length;j++)b[j]=raw.charCodeAt(j);
    return b
  }
  async function lawn(){
    if(!window.DecompressionStream||!await load('plots16.js'))return;
    const {b,...site}=window.CAMPUS_PLOTS;delete window.CAMPUS_PLOTS;
    const stream=new Blob([bytes(b)]).stream().pipeThrough(new DecompressionStream('gzip'));
    const data=new Uint16Array(await new Response(stream).arrayBuffer());
    if(data.length===site.w*site.h){
      window.siteLawn16={...site,data};mark('lawns')
    }
  }
  async function litter(){
    if(!window.DecompressionStream||!await load('drifts16.js'))return;
    const {bytes:packed,...site}=window.CAMPUS_DRIFTS;delete window.CAMPUS_DRIFTS;
    const stream=new Blob([bytes(packed)]).stream().pipeThrough(new DecompressionStream('gzip'));
    const raw=new Uint8Array(await new Response(stream).arrayBuffer());
    if(raw.length===12*site.n){
      window.siteScattered16={...site,raw};mark('looseLeaves')
    }
  }
  async function ambient(){
    if(!window.DecompressionStream||!await load('courtyards16.js'))return;
    const data=window.CAMPUS_COURTS;delete window.CAMPUS_COURTS;
    const stream=new Blob([bytes(data.bytes)]).stream().pipeThrough(new DecompressionStream('gzip'));
    const pixels=new Uint8Array(await new Response(stream).arrayBuffer());
    if(pixels.length===data.width*data.height){
      window.siteContact16={...data,bytes:pixels};mark('ambient')
    }
  }
  async function lettering(){
    if(!window.DecompressionStream||!await load('type-cache.js'))return;
    const file=bytes(window.CAMPUS_LETTERING);delete window.CAMPUS_LETTERING;
    const stream=new Blob([file]).stream().pipeThrough(new DecompressionStream('gzip'));
    window.CAMPUS_TYPE=await new Response(stream).json();mark('letters')
  }
  const cubes=window.campusReflections16=new Map();
  async function glass(sun){
    if(!await load('glass-'+sun+'.js'))return;
    const key='CAMPUS_GLASS_'+sun,assets=window[key];
    delete window[key];
    await Promise.allSettled(Object.entries(assets).map(async ([key,images])=>{
      const faces=await Promise.all(images.map(async src=>{
        // Decode each face once. Passing HTMLImageElement to texSubImage2D
        // can spend a whole frame converting 6 x 608px faces at first use.
        if(!options.has('imageTags')&&typeof createImageBitmap==='function'&&src.startsWith('data:image/'))try{
          const data=bytes(src.slice(src.indexOf(',')+1));
          const type=src.slice(5,src.indexOf(';'));
          return await createImageBitmap(new Blob([data],{type}),{premultiplyAlpha:'none'})
        }catch(e){}
        const img=new Image();img.src=src;await img.decode();return img
      }));
      const map=new THREE.CubeTexture(faces);
      map.flipY=false;map.colorSpace=THREE.SRGBColorSpace;
      map.minFilter=THREE.LinearMipmapLinearFilter;
      map.needsUpdate=true;
      cubes.set(sun+' / '+key,map)
    }));
    mark(sun)
  }
  async function boot(onReady=startGarden){
    const warm=[],pending=[];
    let trees=null;
    const artwork=!studio&&load('art-cache.js');
    if(!options.has('serial')&&!studio&&window.Worker){
      trees=load('grove-lib.js').then(async ok=>{
        if(!ok)return;
        const code=bytes(window.CAMPUS_GROVE_LIB);
        delete window.CAMPUS_GROVE_LIB;
        window.campusGroves16=await prepareGrove16(window.EAST,code,mark,artwork)
      }).catch(()=>null)
    }
    if(!studio&&!options.has('noTurf'))pending.push(lawn().catch(()=>{}));
    if(!studio&&!options.has('noDrifts'))pending.push(litter().catch(()=>{}));
    if(!studio&&!options.has('noContact'))warm.push(ambient());
    if(!studio)warm.push(artwork.then(()=>{
      const decode=warmPaint().then(()=>mark('textures'));pending.push(decode);
      if(!window.CAMPUS_COVER_BITS||options.has('serial'))return decode
    }));
    if(!options.has('bakeReflections')&&!options.has('liveArt')&&!studio){
      warm.push(lettering());
      if(!options.has('album17'))pending.push(glass('day'),glass('late'))
    }
    await Promise.allSettled(warm);
    mark('ready');
    if(trees&&!times.plantStart&&!options.has('noSeedWait'))
      await new Promise(resolve=>{
        const limit=setTimeout(resolve,540);runtime16.sown=()=>{clearTimeout(limit);resolve()}
      });
    const prepared=Promise.allSettled(pending);
    if(trees){
      // Main-thread building geometry and GPU compilation run concurrently
      // with the deterministic planting workers. Only join at buildAvenue.
      const work=assembleCampus16(document.getElementById('view'),window.EAST);
      try{
        work.next();
        await trees;
        window.prefabCampus16=work.next().value
      }catch(error){console.warn('Prebuild interrupted',error?.stack||String(error));await trees}
    }
    await prepared;
    return onReady()
  }
  return {boot,times,mark,options,bytes}
})();
