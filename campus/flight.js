'use strict';
// Horizontal coordinates follow the local ground frame in metres.
// Keep low passes out of the building masses. Allow crossing above the roofs.
function createFlight(data,canStand){
  // Cornices and stone piers stand proud of the footprint. Reserve a small
  // horizontal margin without closing the open space between the low wings.
  const facades=new Map([
    ['relation/7568147',2.25],['way/298031465',2.13],['way/298031466',2.28],
    ['way/280166016',2.62],['way/280166018',2.09],['way/513378599',2.14]
  ]);
  const boxes=data.blocks.concat(data.background).filter(b=>!b.phase07&&!b.phase08&&!b.phase09&&!b.phase10&&!b.phase11&&!b.phase12&&!b.quarter).flatMap(b=>{
    const pad=facades.get(b.id)||1;
    return (b.parts||[b]).map(({coords,height})=>{
      const a=coords[0].map(p=>p[0]),r=coords[0].map(p=>p[1]);
      return [Math.min(...a)-pad,Math.max(...a)+pad,Math.min(...r)-pad,Math.max(...r)+pad,height+2.4]
    })
  });
  const {gate_center:[gs,gr],gate_shell_depth:depth,gate_shell_span:width,gate_clear,gate_fascia}=data.dims;
  boxes.push([gs-depth/2-.5,gs+depth/2+.5,gr-width/2-.5,gr+width/2+.5,gate_clear+gate_fascia+1],
             [-59.8,-48,5,20,7],[-1,2,-2,4,15.3],[data.hallEnd-6,data.hallEnd,-6,6,10]);
  const {dims:{center:[xs,xr]},furniture}=data.central;
  boxes.push([xs-4.6,xs+4.6,xr-5.5,xr+5.5,8.35],[326,347,-76,-52,data.central.dims.second_entrance.gable+2.05],
    [176,230,-71,-47,25.2],[414,433,-10,10,38.65],[246,253,-9,11,20.57],
    [176,231,-103,-47,27.9],[437,511,-78,-52,24.88],[323,345,61,71,19.94]);
  const {first}=data.central.faculty;
  for(const {key,center:[x,y],unit:[a,b],width,pillars} of data.central.steps){
    if(key!=='first'&&key!=='third')continue;
    const span=key==='first'?first.glass_width/2:width/2+.63;
    boxes.push([x-span,x+span,y-.5,y+(key==='first'?4.21:3.53),key==='first'?6.45:6.91]);
    if(key==='first')for(const [u,d,radius] of pillars){
      const s=x+a*u-b*d,r=y+b*u+a*d,clear=radius+.56;
      boxes.push([s-clear,s+clear,r-clear,r+clear,first.post_top_m+.71])
    }
  }
  for(const [kind,s,r] of furniture){
    if(kind==='light'||kind==='chandelier')boxes.push([s-1.24,s+1.24,r-1.25,r+1.25,8.47]);
    if(kind==='flag')boxes.push([s-.52,s+.52,r-1.12,r+1.12,6.43])
  }
  boxes.push(...(data.phase17?.air||[]));
  boxes.push(...data.district.flight,...data.west.flight,...data.residence.flights,...data.zhixing.flights,...data.honglou.flights,...data.youyi.flights,...data.arts.flights,...Object.values(data.quarters||{}).flatMap(q=>q.flights));
  boxes.push(...(data.phase16?.roof||[]));
  const retired=new Set([...data.arts.replaceOuter,...Object.values(data.quarters||{}).flatMap(q=>q.replaceOuter)]);
  // The avenue data records the fork, not the full crown height.
  const crowns=data.planting.map(([x,z,,h,type])=>type==='avenue'?[x,z,9,15.5]:
    [x,z,type==='oldpine'?7:Math.min(6,h*.36),h+2]).concat(data.outerTrees.filter((_,i)=>!retired.has(i)).map(([x,z,h])=>[x,z,4,h+1]));
  if(data.baijia){
    for(const [s,r,R,h,k] of data.planting.slice(data.baijia.trees_at,data.baijia.trees_at+data.baijia.trees)){
      if(k==='courtPine')crowns.push([s,r,5.76,h+2.83]);
      if(k==='ashArch')crowns.push([s+3.45,r-1.17,6.12,h+2.6]);
      if(k==='willow')crowns.push([s,r,6.27,h+2.26]);
      if(r>204&&s<651)crowns.push([s,r,4.98,h+4.17])
    }
  }
  // The step integrator calls floor several times per 18 cm of travel.
  // Visit every cell touched by the protected wall or the full crown ramp.
  // An empty cell takes the same ground floor as an open street.
  const grid=new Map(),cell=v=>Math.floor(v/24);
  function index(a,b,c,d,item,key){
    if(!Number.isFinite(a+b+c+d))return;
    for(let i=cell(a);i<=cell(b);i++)for(let j=cell(c);j<=cell(d);j++){
      const x=i*4096+j;
      let group=grid.get(x);
      if(!group){group={box:[],tree:[]};grid.set(x,group)}
      group[key].push(item)
    }
  }
  for(const item of boxes)index(item[0],item[1],item[2],item[3],item,'box');
  for(const o of crowns){
    const [x,z,radius]=o,d=radius+6;
    index(x-d,x+d,z-d,z+d,o,'tree')
  }
  function floor(x,z,trees){
    // Bamboo beside the path to Guoxue Hall is generated separately from
    // the individual tree crowns. Keep clearance even over its outer stands.
    let min=trees&&x>261.05&&x<283.22&&z>247.14&&z<274.44?9.02:5.5;
    const group=grid.get(cell(x)*4096+cell(z));
    if(!group)return min;
    for(const [a,b,c,d,h] of group.box)if(x>=a&&x<=b&&z>=c&&z<=d)min=Math.max(min,h);
    if(trees)for(const [s,r,radius,h] of group.tree){
      if(Math.abs(x-s)>radius+6||Math.abs(z-r)>radius+6||min>=h)continue;
      min=Math.max(min,h-2.8*Math.max(0,Math.hypot(x-s,z-r)-radius))
    }
    return min
  }
  function move(x,z,h,dx,dz,dh,trees){
    const cap=(n,a,b)=>Math.max(a,Math.min(b,n));
    const a=cap(x+dx,-143,1026),b=cap(z+dz,-191,477);
    h=cap(h+dh,floor(x,z,trees),144);
    // Glide along an obstruction instead of jumping up a tall wall.
    if(h>=floor(a,b,trees))return [a,b,h];
    if(h>=floor(a,z,trees))return [a,z,h];
    if(h>=floor(x,b,trees))return [x,b,h];
    return [x,z,h]
  }
  function landing(x,z,track){
    if(canStand(x,z))return [x,z];
    const [a,b]=track.at(track.nearest(x,z));
    // Try the approach road, side paths and paving as well as the main route.
    // The tested centre line bounds the search even above an inaccessible roof.
    const limit=Math.hypot(x-a,z-b);
    for(let radius=.35;radius<limit;radius+=radius<6?.35:1){
      const samples=Math.ceil(2*Math.PI*radius/(radius<6?.45:1));
      for(let i=0;i<samples;i++){
        const t=i*2*Math.PI/samples;
        const u=x+radius*Math.cos(t),v=z+radius*Math.sin(t);
        if(canStand(u,v))return [u,v]
      }
    }
    return [a,b]
  }
  return {floor,move,landing}
}
if(typeof module!=='undefined'&&module.exports)module.exports=createFlight;
