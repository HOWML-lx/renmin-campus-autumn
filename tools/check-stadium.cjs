'use strict';

// Runs inside the rendered desktop scene via page.evaluate.
// A clear view from midfield alone misses the southern end of the stands.
module.exports = function checkStadium() {
  const campus=window.audit.model;
  const {scene}=campus.inspect(),T=window.THREE;
  const {stands,terrace}=window.EAST.district;
  const meshes=scene.children.filter(o=>o.isMesh);
  const check=(valid,reason)=>{if(!valid)throw Error('Stadium: '+reason)};
  check(campus.seamStats.applied>0 && !campus.seamStats.skipped.length,'outdated surface cuts');
  const signs=meshes.filter(o=>o.name==='Stadium - red pennant · substrate');
  const seats=meshes.find(o=>o.name==='Stadium seats');
  const walls=['Century Hall - track ribbon','Century Hall - track dais','West ashlar marble'];
  check(signs.length===stands.length+1 && seats,'missing banners or seats');
  // Protect the whole face from the track side (+Z) through the 87 mm backing.
  const bounds=signs.map(sign=>{
    const box=new T.Box3().setFromObject(sign);
    box.max.z+=2;
    box.min.z-=.095;
    return box;
  });
  // Use the real moulded seats, including the backrests, rather than just
  // checking a point at each seat's centre or relying on a screenshot.
  const {bottom,rows,rise,step}=terrace,point=new T.Vector3();
  const rear=stands.map(()=>({box:new T.Box3(),columns:new Set()}));
  const pos=seats.geometry.attributes.position;
  seats.updateMatrixWorld(true);
  for(let i=0;i<pos.count;i++){
    point.fromBufferAttribute(pos,i).applyMatrix4(seats.matrixWorld);
    if(point.y<bottom+(rows-1)*rise)continue;
    const j=stands.findIndex(([,r,w])=>Math.abs(point.x-r)<w/2);
    if(j<0)continue;
    rear[j].box.expandByPoint(point);
    rear[j].columns.add(Math.round((point.x-stands[j][1])/step));
  }
  for(const row of rear){
    check(!row.box.isEmpty(),'missing back row');
    bounds.push(row.box);
  }
  const triangle=new T.Triangle(),blocked=new Set();
  for(const name of walls){
    const targets=meshes.filter(o=>o.name===name);
    check(targets.length,'missing '+name);
    for(const obj of targets){
      const {index,attributes:{position}}=obj.geometry;
      obj.updateMatrixWorld(true);
      const vertex=(p,i)=>p.fromBufferAttribute(position,index?index.getX(i):i).applyMatrix4(obj.matrixWorld);
      for(let i=0;i<(index?.count??position.count);i+=3){
        vertex(triangle.a,i);vertex(triangle.b,i+1);vertex(triangle.c,i+2);
        for(let j=0;j<bounds.length;j++)if(bounds[j].intersectsTriangle(triangle))
          blocked.add(name+' clips '+(j<signs.length?'banner '+j:'back row '+(j-signs.length)));
      }
    }
  }
  check(!blocked.size,[...blocked].join(', '));
  const backSeats=rear.reduce((n,row)=>n+row.columns.size,0);
  check(signs.length===7 && backSeats===150,'incomplete stands');
  return {banners:signs.length,backSeats};
};
