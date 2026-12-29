/* File-access friendly web workers. They receive a copy of the local
   Three library, exactly the same deterministic tree builder as the renderer
   and their subset of the planting list. No screen rendering in a worker. */
function planGrove16(s,r,kind){
  return kind==='avenue'||(s>-12&&s<93&&Math.abs(r)<27)
}
// Keep each origin cell intact. An upper bough or a spreading root may
// contribute vertices to a neighbouring tile, even across worker boundaries.
function groveCells16(planting){
  const cells=new Map();
  planting.forEach((row,i)=>{
    const [s,r,,,kind]=row;
    if(planGrove16(s,r,kind))return;
    const key=Math.floor(s/69)*1000+Math.floor(r/66);
    if(!cells.has(key))cells.set(key,[]);
    cells.get(key).push([...row.slice(0,5),i])
  });
  return cells
}
function groveJobs16(planting,threads,sizes){
  const parts=Array.from({length:threads},()=>({rows:[],slots:{}}));
  const load=new Int32Array(threads);
  const cells=groveCells16(planting);
  for(const [cell,rows] of [...cells].sort((a,b)=>b[1].length-a[1].length)){
    const k=load.indexOf(Math.min(...load)),part=parts[k];
    part.rows.push(...rows);
    for(const row of rows)load[k]+=row[4]==='laneGreen'?4:row[4]==='maple'?3:2;
    for(const [key,n,full,low] of sizes?.[cell]||[]){
      const slot=part.slots[key]||(part.slots[key]=[0,0,0]);
      slot[0]+=n;slot[1]+=full;slot[2]+=low
    }
  }
  return parts
}
async function prepareGrove16(data,script,mark,artwork){
  if(!window.Worker||!window.DecompressionStream||!script)return null;
  const cores=navigator.hardwareConcurrency||4;
  const threads=Math.max(2,Math.min(8,Number(runtime16.options.get('workers'))||Math.min(5,Math.ceil(cores*.45))));
  const code=await new Response(new Blob([script]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  const functions=[studyRandom,terrainNoise,baijiaHill,planGrove16,buildAvenue,fineCanopy,eachEdge,indexPolygons,inPatch,qiushiColumns17,leafCover17];
  function handler(event){
    const {rows,slots,labDoor,trees,centre,mask}=event.data;
    const T=self.THREE;
    const begin=performance.now();
    self.postMessage({building:true});
    const result=centre?buildAvenue({T,scene:new T.Scene(),leaf:{alphaAt:(u,v)=>leafCover17(mask,u,v)},
      slots,data:centre,columns:qiushiColumns17(),E:centre.hallEnd,worker:'centre',sunward:new T.Vector3(-.91,.84,.27).normalize()
    }):buildAvenue({T,scene:new T.Scene(),leaf:{},obstacles:[],
      data:{planting:rows,arts:{frames:{labDoor}},phase16:{screens:{trees}}},worker:true,slots,sunward:new T.Vector3(-.91,.84,.27).normalize()});
    const buffers=[];
    for(const [,geometry] of result.meshes)for(const arr of Object.values(geometry))buffers.push(arr.buffer);
    for(const list of result.sprigs.values())buffers.push(list.buffer);
    result.duration=Math.round(performance.now()-begin);self.postMessage(result,buffers)
  }
  const src=URL.createObjectURL(new Blob([code,'\nconst patchTests=new WeakMap();\n',...functions.map(f=>String(f)+'\n'),'self.onmessage=',String(handler),';'],{type:'text/javascript'}));
  const workers=[];
  try{
    const sizes=new URLSearchParams(location.search).has('growBuffers')?null:window.CAMPUS_CAPACITY?.grove?.cells;
    const parts=groveJobs16(data.planting,threads,sizes);
    await artwork;
    const split=window.CAMPUS_COVER_BITS&&!runtime16.options.has('localBeds');
    if(split)parts.push({centre:forecourtData17(data),mask:runtime16.bytes(window.CAMPUS_COVER_BITS),slots:window.CAMPUS_CAPACITY?.grove?.centre});
    mark('treeWorkers');
    let active=0;
    const results=await Promise.all(parts.map(({rows,slots,centre,mask})=>new Promise((resolve,reject)=>{
      const job=new Worker(src);workers.push(job);
      const limit=setTimeout(()=>reject(Error('grove timeout')),21500);
      job.onmessage=event=>{
         if(event.data.building){
           if(++active===parts.length){runtime16.sown?.();mark('plantStart')}
           return
         }
         clearTimeout(limit);job.terminate();resolve(event.data)
       };
      job.onerror=e=>{clearTimeout(limit);e.preventDefault();reject(new Error(e.message))};
      if(centre){job.postMessage({centre,mask,slots},[mask.buffer]);return}
      const trees={};
      for(const row of rows){
        const key=row[5],walls=data.phase16?.screens?.trees[key];
        if(walls)trees[key]=walls
      }
      job.postMessage({rows,slots,trees,labDoor:data.arts.frames.labDoor})
    })));
    mark('trees');runtime16.times.workers=results.map(g=>g.duration);
    if(split)results.centre=results.pop();
    return results
  }catch(e){
    console.warn('Tree worker fallback:',e.message);return null
  }finally{
    for(const w of workers)w.terminate();
    URL.revokeObjectURL(src)
  }
}

// Shared with the hall facade and the same alpha test as the serial grove.
function qiushiColumns17(){
  const columns=[-3.65,-1.225,1.225,3.65];
  for(const dir of [-1,1])for(const base of [9.94,18.59,27.24])for(const off of [-2.49,0,2.49])columns.push(dir*(base+off));
  return columns
}
function leafCover17(mask,u,v){
  const k=Math.min(2047,Math.max(0,Math.floor((1-v)*2048)))*2048+
    Math.min(2047,Math.max(0,Math.floor(u*2048)));
  return mask[k>>3]&(1<<(k&7))
}
function forecourtData17(d){
  const {central:c,district:a}=d;
  const {planting,center,dims,paint,outerTrees,hallEnd}=d;
  const {paving,rest,side}=d.layers;
  const {beds,courtBeds}=c.surfaces;
  const {weeping,steps}=d.residence;
  return {planting,center,dims,paint,outerTrees,hallEnd,
    layers:{paving,rest,side},residence:{weeping,steps},
    central:{cut:c.cut,firstTree:c.firstTree,surfaces:{beds,courtBeds}},
    district:{wu:{drives:a.wu.drives},garden:a.garden,chongde:{lobby:a.chongde.lobby,hedges:a.chongde.hedges}},
    phase16:{screens:d.phase16.screens},
    arts:{replaceOuter:d.arts.replaceOuter,frames:{labDoor:d.arts.frames.labDoor}},
    quarters:Object.values(d.quarters).map(q=>({replaceOuter:q.replaceOuter}))}
}
