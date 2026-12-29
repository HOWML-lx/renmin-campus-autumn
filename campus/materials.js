/* Optional, entirely local raster cache. The source of truth remains the
   procedural canvas code. Missing entries regenerate independently. */
const studio=new URLSearchParams(location.search).has('paint');
const paintLog=new Map(),readyPaint=new Map();
function readPaint(key){
  return studio?null:readyPaint.get(key)
}
function savePaint(key,ctx){
  if(studio)paintLog.set(key,ctx.canvas);
  return ctx
}
function painted(key,create){
  return readPaint(key)||savePaint(key,create())
}
function paintTexture16(T,ctx){
  // Preserve Source identity. Some floor and window textures are cloned
  // before the local bitmap is decoded. The clones use this same Source.
  const map=new T.CanvasTexture(ctx.canvas);
  if(ctx.baked&&!runtime16.options.has('separateSources')){
    if(ctx.source)map.source=ctx.source;
    else ctx.source=map.source
  }
  if(ctx.bitmap)map.flipY=false;
  if(ctx.queue)ctx.queue.push(map);
  return map
}
// A file:// URL cannot use fetch() on the adjacent images. Dispatch
// independent byte ranges from the embedded art cache to small workers.
// The unmodified, oriented ImageBitmap is transferred, never re-encoded.
function bitmapReaders17(entries){
  if(!window.Worker||!window.createImageBitmap||runtime16.options.has('serialPaint'))return null;
  function decode(){
    self.onmessage=async ({data:{id,bytes,type,orientation}})=>{
      try{
        const image=await createImageBitmap(new Blob([bytes],{type}),{
          imageOrientation:orientation,premultiplyAlpha:'none'});
        self.postMessage({id,image},[image])
      }catch{self.postMessage({id})}
    }
  }
  const url=URL.createObjectURL(new Blob(['(',String(decode),')()'],{type:'text/javascript'}));
  const jobs=[],pool=[];
  const size=Math.max(1,Math.min(6,Math.floor((navigator.hardwareConcurrency||4)/3)));
  function close(){for(const p of pool)p.worker.terminate();URL.revokeObjectURL(url)}
  try{
    for(let i=0;i<size;i++){
      const worker=new Worker(url),slot={worker,busy:0,failed:false};
      worker.onmessage=({data})=>jobs[data.id].done(data.image);
      worker.onerror=e=>{
        e.preventDefault();slot.failed=true;
        for(const job of jobs)if(job.slot===slot)job.done(null)
      };
      pool.push(slot)
    }
  }catch{close();return null}
  entries.sort((a,b)=>b[1].length-a[1].length);
  function read(bytes,type,orientation){
    const slot=pool.reduce((a,b)=>a.busy>b.busy?b:a);
    if(slot.failed)return null;
    slot.busy+=bytes.length;
    return new Promise(done=>{
      const id=jobs.length;
      jobs.push({slot,done});
      slot.worker.postMessage({id,bytes,type,orientation},[bytes.buffer])
    })
  }
  return {read,close}
}
async function warmPaint(){
  if(studio||!window.CAMPUS_PAPER)return;
  const entries=Object.entries(window.CAMPUS_PAPER);
  delete window.CAMPUS_PAPER;
  const direct=!!window.createImageBitmap&&!runtime16.options.has('imageTags');
  const workers=direct&&bitmapReaders17(entries);
  await Promise.allSettled(entries.map(async ([key,src])=>{
    const ctx={canvas:null,queue:[],bitmap:false,baked:true};
    readyPaint.set(key,ctx);
    if(direct)try{
      const comma=src.indexOf(',');
      const raw=runtime16.bytes(src.substring(comma+1));
      const type=src.slice(5,src.indexOf(';'));
      const orientation=key==='sky'?'none':'flipY';
      ctx.canvas=workers?await workers.read(raw,type,orientation):
        await createImageBitmap(new Blob([raw],{type}),{imageOrientation:orientation,premultiplyAlpha:'none'});
      ctx.bitmap=!!ctx.canvas
    }catch{}
    if(!ctx.canvas){
      const img=new Image();
      img.src=src;
      try{await img.decode()}catch(error){readyPaint.delete(key);throw error}
      ctx.canvas=img
    }
    for(const map of ctx.queue){
      if(ctx.bitmap)map.flipY=false;
      map.image=ctx.canvas;map.needsUpdate=true
    }
    delete ctx.queue
  }));
  if(workers)workers.close()
}
function startGarden(){
  const script=document.createElement('script');
  script.src='study.js';document.body.appendChild(script);
  script.onload=()=>readyPaint.clear()
}
