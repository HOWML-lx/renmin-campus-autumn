/* Analytic occlusion by opaque site-built walls. Each wall defines a
   wedge bounded by its ends, head and foot, only *behind* the plane.
   Reject a parcel only when all eight corners lie inside that wedge.
   No screen reads, feedback delay, or guessing from the camera yaw. */
function campusView16(T,scene,camera,options){
  const bypass=options.has('fullScene');
  const surfaces=[],planes=[],small=[],pieces=[],hosts=new Map();
  const display=new T.Group();display.name='16 / visible cells';display.userData.transient=true;
  const stats={partitions:0,blocked:0,culled:0,submitted:0,lod:0};
  // Do not add an independent observation mesh to the static export or
  // the reflection views. Those use the original complete draw packets.
  camera.layers.enable(3);
  function solid(g,h,base){
    if(bypass||h<2.5||base>9)return;
    for(const rings of g.type==='MultiPolygon'?g.coordinates:[g.coordinates]){
      const loop=rings[0];
      for(let i=1;i<loop.length;i++){
        const [a,b]=loop[i-1],[u,v]=loop[i];
        const length=Math.hypot(a-u,b-v);
        if(length<6.46)continue;
        surfaces.push({a,b,u,v,base,top:base+h,length})
      }
    }
  }
  function joinWalls(){
    // A recessed lobby can split a façade in two. Extend only the
    // length common to both solid courses. No wall spans the recess.
    for(const p of surfaces)if(p.base<.091){
      const x=(p.u-p.a)/p.length,y=(p.v-p.b)/p.length;
      for(const q of surfaces)if(q.base>.091&&q.base<=p.top+.00014&&q.top>p.top){
        const h=(q.a-p.a)*x+(q.b-p.b)*y,k=(q.u-p.a)*x+(q.v-p.b)*y;
        if(Math.min(h,k)>.004||Math.max(h,k)<p.length-.004)continue;
        if(Math.abs((q.a-p.a)*y-(q.b-p.b)*x)>.0012||
           Math.abs((q.u-p.a)*y-(q.v-p.b)*x)>.0012)continue;
        p.top=q.top
      }
      const d=Math.min(248,Math.max(p.length*2.74,72));
      small.push({...p,a:p.a+x*.06,b:p.b+y*.06,u:p.u-x*.06,v:p.v-y*.06,
         base:p.base+.052,top:p.top-.095,d})
    }
    small.sort((a,b)=>b.length*a.d-a.length*b.d);
    surfaces.length=0
  }
  let n=0;
  function project(s,r,y){
    n=0;
    for(const p of small){
      let x=p.a-s,z=p.b-r,X=p.u-s,Z=p.v-r;
      if((x+X)*(x+X)+(z+Z)*(z+Z)>4*p.d*p.d)continue;
      let d=x*Z-X*z;
      if(d<0){let tmp=x;x=X;X=tmp;tmp=z;z=Z;Z=tmp;d=-d}
      if(d<.601*p.length)continue;
      const plane=planes[n]??={};
      plane.x=x;plane.z=z;plane.X=X;plane.Z=Z;plane.d=d;
      plane.a=Z-z;plane.b=x-X;
      plane.bottom=p.base-y;plane.top=p.top-y;n++
    }
  }
  function blocked(q,s,r,h){
    const lo=q.lo-s,hi=q.hi-s,m=q.r0-r,M=q.r1-r;
    const top=q.y-h,bot=q.low-h;
    for(let i=0;i<n;i++){
      const f=planes[i];
      if(f.x*(f.x>0?m:M)-f.z*(f.z>0?hi:lo)<0)continue;
      if(f.Z*(f.Z>0?lo:hi)-f.X*(f.X>0?M:m)<0)continue;
      const close=f.a*(f.a>0?lo:hi)+f.b*(f.b>0?m:M);
      if(close<f.d)continue;
      const far=f.a*(f.a>0?hi:lo)+f.b*(f.b>0?M:m);
      if(top*f.d>=f.top*(top>0?close:far))continue;
      if(bot*f.d<=f.bottom*(bot<0?close:far))continue;
      return true
    }
    return false
  }
  function limits(obj,box){
    const {min,max}=box;
    const name=obj.name;
    const tiny=/parked bikes|bicycle|\bBikes|cobbled rim|Street markings|编织|雨水管|空调外机|花窗/i.test(name);
    const radius=tiny?204:/^Twigs/.test(name)?119:
      /^(?:Grass edging|Leaves on|Fallen |Understory|Ground cover|Lawn blades|Arbor planting|Planting curbs|Tree grates |[0-9]+ \/ dry leaves)/.test(name)?116:
      /^(?:Parking - details|Courts - |Bicycles|Climbers|Vines|Bamboo|Motto hedge)|low branches|shrub|rose beds|boxwood|lir[iu]ope|soft hedge/i.test(name)?184:
      /^(?:Trunks |Tree leaves )/.test(name)?318:421;
    return {obj,box,lo:-max.z,hi:-min.z,r0:min.x,r1:max.x,low:min.y,y:max.y,radius,micro:tiny||radius<186}
  }

  // Partition only expensive batches that span entire neighbourhoods.
  // Each partition is a short index buffer sharing all vertex attributes.
  function divide(q){
    const o=q.obj,g=o.geometry,idx=g.index?.array,p=g.attributes.position;
    const count=idx?.length||p.count;
    if(bypass||count<63000||Math.max(q.r1-q.r0,q.hi-q.lo)<155||
       !o.matrixWorld.equals(new T.Matrix4())||o.isInstancedMesh||g.groups.length||
       o.material.transparent||g.drawRange.count!==Infinity)return false;
    const cells=new Map(),buf=p.array;
    for(let i=0;i<count;i+=3){
      const a=idx?idx[i]:i,b=idx?idx[i+1]:i+1,c=idx?idx[i+2]:i+2;
      const k=Math.floor(buf[a*3]/85)+Math.floor(buf[a*3+2]/84)*1024;
      let cell=cells.get(k);
      if(!cell){cell={list:[],box:new T.Box3()};cells.set(k,cell)}
      cell.list.push(a,b,c);
      grow(cell.box,buf,a*3);grow(cell.box,buf,b*3);grow(cell.box,buf,c*3)
    }
    if(cells.size<2)return false;
    for(const cell of cells.values()){
      const o2=observation(o,g,cell.box,cell.list);
      pieces.push({parent:o,source:g,...limits(o2,cell.box.expandByScalar(.38))});
      stats.partitions++
    }
    hosts.set(o,g);
    return true
  }
  function grow(box,b,j){
    const x=b[j],y=b[j+1],z=b[j+2],lo=box.min,hi=box.max;
    if(x<lo.x)lo.x=x;if(y<lo.y)lo.y=y;if(z<lo.z)lo.z=z;
    if(x>hi.x)hi.x=x;if(y>hi.y)hi.y=y;if(z>hi.z)hi.z=z
  }
  function observation(o,g,box,indices){
    const geo=new T.BufferGeometry();
    for(const [key,a]of Object.entries(g.attributes))geo.setAttribute(key,a);
    if(ArrayBuffer.isView(indices))geo.setIndex(new T.BufferAttribute(indices,1));
    else geo.setIndex(indices);
    geo.boundingBox=box.clone();geo.boundingSphere=box.getBoundingSphere(new T.Sphere());
    const child=new T.Mesh(geo,o.material);child.name=o.name;child.receiveShadow=o.receiveShadow;
    child.visible=false;child.layers.set(3);child.userData.transient=true;child.frustumCulled=false;
    display.add(child);return child
  }
  function register(o,box,other){
    const q=limits(o,box);
    if(other&&!bypass){
      const child=observation(o,o.geometry,box,other);
      // Shared shell instances carry a transform in the main scene.
      // The LOD index is still in mesh space. Visibility uses the world box.
      if(o.distant16){
        child.position.copy(o.position);child.quaternion.copy(o.quaternion);child.scale.copy(o.scale);
        child.geometry.boundingBox.copy(o.geometry.boundingBox);child.geometry.boundingSphere.copy(o.geometry.boundingSphere)
      }
      q.far=child
    }
    divide(q);pieces.push(q)
  }
  function complete(){joinWalls();if(display.children.length)scene.add(display)}
  let compare='';
  function show(s,r,h,sight,config){
    project(s,r,h);
    const air=Math.min(267,Math.max(0,h-7)*2.78);
    stats.blocked=stats.culled=stats.submitted=stats.lod=0;
    for(const q of pieces){
      const {obj,box,lo,hi,r0,r1,radius,parent,far}=q;
      if(parent){
        obj.visible=false;
        if(parent.looseLeaf16||!parent.visible||parent.geometry!==q.source)continue;
        obj.material=parent.material
      }else{
        if(far)far.visible=false;
        if(!obj.visible)continue;
        obj.layers.set(1);
        if(obj.looseLeaf16||hosts.get(obj)===obj.geometry)continue
      }
      const d=Math.max(0,lo-s,s-hi,r0-r,r-r1,h-q.y);
      if(!sight.intersectsBox(box)||(!bypass&&compare!=='full'&&d>radius*config.sight+(q.micro&&config.sight<=1?Math.min(64,air):air))){stats.culled++;continue}
      if(!compare&&blocked(q,s,r,h)){stats.blocked++;continue}
      stats.submitted++;
      if(parent)obj.visible=true;
      else if(far&&compare!=='full'&&d>107*config.sight){
        far.material=obj.material;far.visible=true;stats.lod++
      }else obj.layers.set(0)
    }
  }
  return {solid,register,complete,show,stats,compare:mode=>compare=mode}
}

// AABB and sphere shared by main, reflection and shadow passes. Keep the
// standard routines for animated, interleaved or normalized attributes.
function prepareBounds16(T,g){
  const pos=g.attributes.position;
  if(pos.itemSize!==3||pos.normalized||pos.isInterleavedBufferAttribute||
     g.morphAttributes?.position||!pos.count){
    if(!g.boundingBox)g.computeBoundingBox();
    return
  }
  const a=pos.array,n=pos.count*3;
  if(!g.boundingBox){
    let l=Infinity,r=-Infinity,d=l,u=r,b=l,f=r;
    for(let j=0;j<n;j+=3){
      const x=a[j],y=a[j+1],z=a[j+2];
      if(x<l)l=x;if(x>r)r=x;
      if(y<d)d=y;if(y>u)u=y;
      if(z<b)b=z;if(z>f)f=z
    }
    g.boundingBox=new T.Box3(new T.Vector3(l,d,b),new T.Vector3(r,u,f))
  }
  if(!g.boundingSphere){
    const c=g.boundingBox.getCenter(new T.Vector3());
    // A box already encloses all vertices. Its sphere is conservative
    // and avoids rereading every static vertex when opening the player.
    if(!runtime16.options.has('tightSphere')){
      g.boundingSphere=g.boundingBox.getBoundingSphere(new T.Sphere());
      return
    }
    let rad=0;
    for(let j=0;j<n;j+=3){
      const x=a[j]-c.x,y=a[j+1]-c.y,z=a[j+2]-c.z;
      const d=x*x+y*y+z*z;if(rad<d)rad=d
    }
    g.boundingSphere=new T.Sphere(c,Math.sqrt(rad))
  }
}

// Frustum for the transient plant pools. At rest, do no work. A new view
// reuses all previous instances while its eye and side normals stay inside
// the reserved margins. Culling is conservative even when a leaf bends,
// the user turns or the lens changes. Shadow and reflection meshes are
// independent of these eye-level pools.
function growthView16(T,options){
  if(options.has('allTips')||options.has('fullScene'))return null;
  const faces=Array.from({length:4},()=>new T.Plane());
  const pivot=new T.Vector3(Infinity,0,0);
  const advance=.81,turn=.123;
  return {
    changed:true,
    begin(eye,frustum){
      const planes=frustum.planes;
      let fresh=eye.distanceToSquared(pivot)>=advance*advance;
      for(let i=0;i<4&&!fresh;i++)fresh=planes[i].normal.distanceToSquared(faces[i].normal)>=turn*turn;
      this.changed=fresh;
      if(!fresh)return;
      pivot.copy(eye);
      for(let i=0;i<4;i++)faces[i].copy(planes[i])
    },
    skips(x,y,z,span){
      const u=x-pivot.x,v=y-pivot.y,w=z-pivot.z;
      const rim=-(span+advance+.012+turn*Math.sqrt(u*u+v*v+w*w));
      for(let i=0;i<4;i++){
        const n=faces[i].normal;
        if(n.x*u+n.y*v+n.z*w<rim)return true
      }
      return false
    }
  }
}
