/* East approach planting. All branches are swept in 3D. Mesh tiles bound
   the view cost and make the exported object groups usable in a game engine. */
function buildAvenue({T,scene,data,obstacles,columns,E,sunward,leaf,woodMat,worker=false,capacity,slots}){
  const Vec=T.Vector3;
  const cached=worker?null:window.campusGroves16;
  const centreJob=worker==='centre',grown=cached?.centre;
  const detail=fineCanopy(T,scene,leaf,sunward);
  const rng=studyRandom(2653),noise=terrainNoise(62178);
  let rnd=rng;
  const jitter=()=>rnd()-.5, pick=a=>a[Math.floor(rnd()*a.length)];
  const lerp=(a,b,t)=>a.clone().lerp(b,t), point=(a,x,y,z)=>new Vec(a.x+x,a.y+y,a.z+z);
  const trunks=new Map(),cards=new Map(),objects=[],wood=[];
  const reduced=new Map();
  // Each street tile receives contiguous typed buffers. A branch reserves
  // all of its rings at once. The worker transfers the buffers themselves
  // and never retains a second collection of boxed vertex attributes.
  // A size estimate never determines which triangles are drawn. A new or
  // larger planting grows just its tile, including widening 16-bit indices.
  const estimates=worker?slots:cached&&capacity?.grove?.centre;
  function empty(name){
    const [limit,full,low]=estimates?.[name]||[0,0,0];
    const Index=limit&&limit<65535?Uint16Array:Uint32Array;
    return {pos:new Float32Array(limit*3),nor:new Int16Array(limit*3),uv:new Float32Array(limit*2),
      col:new Uint8Array(limit*3),index:new Index(full),lod:new Index(low),
      n:0,used:0,reduced:0,limit}
  }
  function append(v,count){
    const next=new v.constructor(count);
    next.set(v);return next
  }
  function reserve(o,points,faces,low){
    const want=o.n+points;
    if(want>o.limit){
      const cap=Math.max(384,want,Math.floor(o.limit*1.59));
      if(cap>=65535&&o.index.BYTES_PER_ELEMENT===2){
        o.index=new Uint32Array(o.index);o.lod=new Uint32Array(o.lod)
      }
      o.limit=cap;
      o.pos=append(o.pos,cap*3);o.nor=append(o.nor,cap*3);
      o.uv=append(o.uv,cap*2);o.col=append(o.col,cap*3)
    }
    if(o.used+faces>o.index.length)
      o.index=append(o.index,Math.max(558,o.used+faces,Math.floor(o.index.length*1.59)));
    if(o.reduced+low>o.lod.length)
      o.lod=append(o.lod,Math.max(534,o.reduced+low,Math.floor(o.lod.length*1.59)))
  }
  function trim(v,n){
    return v.length>n*1.089?v.slice(0,n):v.subarray(0,n)
  }
  function arc(xyz,nrm,low){
    const count=xyz.length/3;
    const fold=new Uint8Array(count);
    for(let j=0;j<low.length;j+=6){
      const a=low[j],b=j+6<low.length?low[j+6]:count;
      if(b-a!==5)continue;
      const p=3*a,c=p+12;
      const d=(xyz[c]-(xyz[p]+xyz[p+6])*.5)*nrm[c]
        +(xyz[c+1]-(xyz[p+1]+xyz[p+7])*.5)*nrm[c+1]
        +(xyz[c+2]-(xyz[p+2]+xyz[p+8])*.5)*nrm[c+2];
      fold[a+4]=Math.min(255,Math.max(1,Math.round(d*(248/32767))))
    }
    return fold
  }
  function groveEnvelope(xyz){
    let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity,z0=Infinity,z1=-Infinity;
    for(let i=0;i<xyz.length;i+=3){
      const x=xyz[i],y=xyz[i+1],z=xyz[i+2];
      if(x<x0)x0=x;if(x>x1)x1=x;
      if(y<y0)y0=y;if(y>y1)y1=y;
      if(z<z0)z0=z;if(z>z1)z1=z
    }
    return new Float32Array([x0,y0,z0,x1,y1,z1])
  }
  function pack(o){
    const indices=(v,n)=>v.BYTES_PER_ELEMENT===4&&o.n<65535?new Uint16Array(v.subarray(0,n)):trim(v,n);
    const buf={pos:trim(o.pos,3*o.n),nor:trim(o.nor,3*o.n),uv:trim(o.uv,2*o.n),
      col:trim(o.col,3*o.n),index:indices(o.index,o.used)};
    if(o.reduced&&o.reduced<o.used*.96)buf.lod=indices(o.lod,o.reduced);
    o.pos=o.nor=o.uv=o.col=o.index=o.lod=null;
    // Send the exact local envelope and the diagonal offset with each
    // tile. Avoid rereading the full canopy on the UI thread.
    if(worker){
      if(buf.lod?.length)buf.fold=arc(buf.pos,buf.nor,buf.lod);
      if(buf.pos.length)buf.envelope=groveEnvelope(buf.pos)
    }
    return buf
  }
  function tri(a,i,p,q,r){
    a[i]=p;a[i+1]=q;a[i+2]=r
  }
  function batch(table,p,name){
    const key=name+' '+Math.floor(-p.z/69)+' '+Math.floor(p.x/66);
    if(!table.has(key))table.set(key,empty(key));
    return table.get(key)
  }
  // Contract only the part of a crown that would enter a wall. All
  // branches, petioles and corners of a leaf use the same continuous
  // radial map. Fixed branch joints and UV seams therefore remain closed.
  // Above the roof the original canopy opens up again.
  const screens=data.phase16?.screens,mapped=new Vec();
  let walls=null,baseX=0,baseZ=0;
  function room(x,y,z){
    const s=baseZ-z,r=x-baseX;
    let extent=.65;
    for(let j=0;j<walls.length;j+=3){
      let d=walls[j]*s+walls[j+1]*r;
      if(d<=extent)continue;
      const above=y-walls[j+2]-1.2;
      if(above>0)d*=Math.max(0,1-above*.39);
      if(d>extent)extent=d
    }
    if(extent===.65)return 1;
    return (.65+.35*(extent-.65)/extent)/extent
  }
  function centre(p){
    const t=room(p.x,p.y,p.z);
    return mapped.set(baseX+(p.x-baseX)*t,p.y,baseZ+(p.z-baseZ)*t)
  }
  function vertex(o,x,y,z,a,b,c,u,v,col,k){
    if(walls){
      const t=room(x,y,z);
      x=baseX+(x-baseX)*t;z=baseZ+(z-baseZ)*t
    }
    const i=o.n++,m=i*3,j=i*2;
    o.pos[m]=x;o.pos[m+1]=y;o.pos[m+2]=z;
    o.nor[m]=Math.round(32767*a);o.nor[m+1]=Math.round(32767*b);o.nor[m+2]=Math.round(32767*c);
    o.uv[j]=u;o.uv[j+1]=v;
    o.col[m]=Math.min(255,Math.round(255*col.r*k));
    o.col[m+1]=Math.min(255,Math.round(255*col.g*k));
    o.col[m+2]=Math.min(255,Math.round(255*col.b*k))
  }
  const palette=new Map(),rims=[];
  function color(rgb,exposure=1){
    let dye=palette.get(rgb);
    if(!dye){
      dye=new T.Color(rgb);
      if(palette.size<320)palette.set(rgb,dye)
    }
    return exposure===1?dye:dye.clone().multiplyScalar(exposure)
  }
  // Rings share exact trig samples, including the duplicated UV seam.
  function rimAngles(sides){
    if(!rims[sides]){
      rims[sides]=Array.from({length:sides+1},(_,j)=>{
        const a=2*Math.PI*(j%sides)/sides;
        return {dc:Math.cos(a),ds:Math.sin(a),u:j/sides,
          third:3*a,fifth:5*a,shine:.93+.09*Math.cos(a*4)}
      })
    }
    return rims[sides]
  }
  const tangent=new Vec(),across=new Vec(),radial=new Vec();
  // Small branch joints are swept rather than left as touching cylinders.
  function branch(nodes,radii,rgb,sides=6,kind='Twigs',wash=true){
    const garden=Math.abs(nodes[0].x)<21&&nodes[0].z>-73&&nodes[0].z<3;
    // Low boughs alongside the east walk are seen almost in profile.
    // Keep both endpoints, pull the middle gently up and out of plane.
    if(garden&&nodes.length===3&&kind==='Twigs'){
      const [a,b,c]=nodes;
      const v=b.clone().sub(a),len=v.length(),w=c.clone().sub(b);
      if(len>1.07){
        const u=new Vec(-v.z,0,v.x).normalize();
        const k=.13*Math.sin(a.x*18.801+b.z*5.61);
        nodes=[a,lerp(a,b,.443).addScaledVector(u,k*len).add(new Vec(0,-.092*len,0)),b,
               lerp(b,c,.458).addScaledVector(u,-k*w.length()*.58).add(new Vec(0,.104,0)),c];
        radii=[radii[0],.63*radii[0]+.37*radii[1],radii[1],.585*radii[1]+.415*radii[2],radii[2]];
        sides=Math.max(sides,6)
      }
    }
    // Preserve attachment points but round the elbows on the closest limbs.
    if(nodes.length>2&&(kind==='Trunks'||(kind==='Twigs'&&sides>=6))){
      const count=nodes.length-1,curve=new T.CatmullRomCurve3(nodes,false,'centripetal');
      nodes=curve.getPoints(count*3);
      radii=nodes.map((_,i)=>{
        const a=Math.min(count-1,Math.floor(i/3)),t=i/3-a;
        return radii[a]*(1-t)+radii[a+1]*t
      })
    }
    const obj=batch(trunks,nodes[0],kind),off=obj.n,tint=color(rgb);
    const links=nodes.length-1,stride=links>3&&links%3===0?3:1;
    const rim=sides>=9?6:4;
    reserve(obj,(sides+1)*nodes.length,6*sides*links,kind==='Trunks'?6*rim*(links/stride):0);
    const scroll=(.168*nodes[0].x+.263*nodes[0].z+.593*nodes[0].y)%1;
    const uSpan=kind==='Trunks'?Math.max(1,Math.round(radii[0]*3.17)):Math.max(.36,radii[0]*3.35);
    const ring=rimAngles(sides),u=across;
    let dist=0;
    for(let i=0;i<nodes.length;i++){
      const p=nodes[i],r=radii[i];
      const relativeY=kind==='Trunks'&&p.x>202&&p.x<232&&p.z< -614&&p.z> -651?
        p.y-baijiaHill(-nodes[0].z,nodes[0].x):p.y;
      const t=tangent.subVectors(nodes[Math.min(i+1,nodes.length-1)],nodes[Math.max(0,i-1)]).normalize();
      if(!i)u.set(Math.abs(t.x)<.72?1:0,0,Math.abs(t.x)<.72?0:1);
      u.addScaledVector(t,-t.dot(u)).normalize();
      const v=radial.crossVectors(t,u);
      if(i>0)dist+=p.distanceTo(nodes[i-1]);
      const east=wash==='east';
      const white=wash&&!east&&(p.z < -155||p.x>35&&p.x<36.2&&p.z < -148)&&relativeY<1.23&&kind==='Trunks';
      const dye=east&&relativeY<1.129?color(relativeY<1.035?0xe8e3d4:0xe0954a):
        white?color(relativeY<1.105?0xe1dbcb:0xbd753a):tint;
      const lo=.08*Math.sin(dist*1.8),gain=p.y<.42?.61+.7*p.y:1;
      for(let j=0;j<=sides;j++){
        const sample=ring[j],dc=sample.dc,ds=sample.ds;
        const nx=u.x*dc+v.x*ds,ny=u.y*dc+v.y*ds,nz=u.z*dc+v.z*ds;
        const f=1+.066*Math.sin(sample.third+dist*.83)+.051*Math.cos(sample.fifth-.47*dist);
        const light=(sample.shine+lo)*gain;
        vertex(obj,p.x+nx*f*r,p.y+ny*f*r,p.z+nz*f*r,nx,ny,nz,
          scroll+sample.u*uSpan,scroll+dist*.366,dye,light);
        if(i&&j){
          const k=off+(i-1)*(sides+1)+j-1,m=k+sides+1;
          tri(obj.index,obj.used,k,k+1,m);tri(obj.index,obj.used+3,m,k+1,m+1);
          obj.used+=6;
        }
      }
    }
    // Far stems use one ring per real control point. They share the high
    // detail positions, UV seam, normals and tints, even on bent branches.
    if(kind==='Trunks'){
      for(let i=0;i<links;i+=stride){
        let a=off+(sides+1)*i;
        const step=(sides+1)*stride;
        for(let j=1;j<=rim;j++){
          const b=off+(sides+1)*i+Math.round(sides*j/rim);
          tri(obj.lod,obj.reduced,a,b,a+step);tri(obj.lod,obj.reduced+3,a+step,b,b+step);obj.reduced+=6;a=b
        }
      }
    }
  }
  const gold=[0xffbc16,0xffc225,0xffd738,0xffb126,0xffd347,0xffa116];
  const amber=[0xffc426,0xfa7f13,0xf68b16,0xfca327,0xf98f28];
  const lime=[0x9faa32,0xc2c838,0xdcc635,0x9eb33e,0xc4cb45];
  const green=[0x7f9f31,0x598533,0x528342,0x65953a,0xa0b83a];
  const forest=[0x275840,0x366b46,0x4b8541,0x669738,0x488545];
  const pine=[0x336948,0x34644a,0x45794c,0x3f7550,0x477b55];
  const woodColors=[0x805747,0x6f5143,0x856653,0x715344,0x786050];
  const grid=new Uint8Array(2400);
  // Coverage tests the opaque portions of real leaf cards over a 50 × 12 m rectangle.
  // At rest and without lighting. Small branches and the decorative layer are omitted.
  function shade(center,hor,vert,tu,tv){
    if(center.y<4)return;
    const det=hor.x*vert.z-hor.z*vert.x;
    if(Math.abs(det)<.007)return;
    const halfX=Math.abs(hor.x)+Math.abs(vert.x),halfZ=Math.abs(hor.z)+Math.abs(vert.z);
    const lo=Math.max(0,Math.floor((-center.z-halfZ-14)*2)),hi=Math.min(99,Math.floor((-center.z+halfZ-14)*2));
    const left=Math.max(0,Math.floor((center.x-halfX+6)*2)),right=Math.min(23,Math.floor((center.x+halfX+6)*2));
    for(let k=lo;k<=hi;k++)for(let l=left;l<=right;l++){
      if(grid[k*24+l])continue;
      const x=l*.5-5.75-center.x,z=-14.25-k*.5-center.z;
      const a=(x*vert.z-z*vert.x)/det,b=(z*hor.x-x*hor.z)/det;
      if(Math.abs(a)>1||Math.abs(b)>1)continue;
      if(leaf.alphaAt(tu+(1+a)*.125,tv+(1+b)*.125))grid[k*24+l]=1
    }
  }
  const facing=new Vec(),right=new Vec(),up=new Vec();
  // Leaf cards rotate around all three axes. The UV inset suppresses mip bleeding.
  function card(p,w,h,az,tilt,id,tint,roll=0,kind='Tree leaves'){
    const us=id%4*.25,vs=(3-Math.floor(id/4))*.25;
    const obj=batch(cards,p,kind),i=obj.n;
    const folded=kind==='Tree leaves'&&w>.766&&(id<14||id>=16);
    reserve(obj,folded?5:4,folded?12:6,kind==='Tree leaves'?6:0);
    const x=Math.cos(az),z=Math.sin(az),y=Math.cos(tilt),t=Math.sin(tilt);
    const n=facing.set(z*y,t,x*y),bx=-z*t,bz=-x*t;
    const rc=Math.cos(roll),rs=Math.sin(roll);
    right.set(x*rc+bx*rs,y*rs,-z*rc+bz*rs).multiplyScalar(.5*w);
    up.set(bx*rc-x*rs,y*rc,bz*rc+z*rs).multiplyScalar(.5*h);
    if(worker!==true&&kind==='Tree leaves'&&p.y>4&&p.z< -7&&p.z> -71)shade(p,right,up,us,vs);
    if(folded||kind==='Understory'||kind==='Reading hedges')detail.bud(walls?centre(p):p,w,id,tint,n);
    const bulge=(id>=9&&id<12?.091:.151)*Math.min(w,h);
    for(let k=0;k<4;k++){
      const du=k===0||k===3?-1:1,dv=k<2?-1:1;
      const dx=du*right.x+dv*up.x,dy=du*right.y+dv*up.y,dz=du*right.z+dv*up.z;
      const q=folded?.246/w:0,r=folded?bulge*(.211*du*dv-.284):0;
      const a=n.x+dx*q,b=n.y+dy*q,c=n.z+dz*q,ln=1/Math.sqrt(a*a+b*b+c*c);
      vertex(obj,p.x+dx+n.x*r,p.y+dy+n.y*r,p.z+dz+n.z*r,a*ln,b*ln,c*ln,
        us+.125+du*.124,tint?.2+.8*(vs+.125+dv*.124):0,tint,.902+.101*dv)
    }
    if(kind==='Tree leaves'){
      tri(obj.lod,obj.reduced,i,i+1,i+2);tri(obj.lod,obj.reduced+3,i,i+2,i+3);obj.reduced+=6
    }
    if(folded){
      vertex(obj,p.x+n.x*bulge,p.y+n.y*bulge,p.z+n.z*bulge,n.x,n.y,n.z,us+.125,.2+.8*(vs+.125),tint,.871);
      tri(obj.index,obj.used,i,i+1,i+4);tri(obj.index,obj.used+3,i+1,i+2,i+4);
      tri(obj.index,obj.used+6,i+2,i+3,i+4);tri(obj.index,obj.used+9,i+3,i,i+4);obj.used+=12
    }else{tri(obj.index,obj.used,i,i+1,i+2);tri(obj.index,obj.used+3,i,i+2,i+3);obj.used+=6}
  }
  function cluster(p,width,depth,tone,atlas,n=15,sun=1){
    const start=rnd()*Math.PI;
    for(let i=0;i<n;i++){
      const a=i*2.39996+start+.33*jitter(),k=Math.sqrt(i/n);
      const x=Math.cos(a)*k,z=Math.sin(a)*k,layer=jitter();
      const size=width*(.654+.338*rnd()),alt=(i%4===0?.16:i%3===0?1.46:.84)+jitter()*.84;
      const lit=(.79+.18*k+.56*layer+.24*(x*sunward.x+z*sunward.z)+.29*jitter())*sun;
      const offset=point(p,x*width*.57,layer*depth+(.25-k*.2)*depth,z*width*.58);
      const id=atlas+Math.floor(rnd()*(atlas>=16?2:3));
      card(offset,size,size*(.78+.35*rnd()),Math.PI*.5-a+jitter(),alt,id,color(tone,lit),rnd()*6.28)
    }
  }
  // Poplars directly in front of the Century Hall south entrance. In the
  // W806–812 approach branches rise above the gold letters.
  const frontTree=p=>p.x> -35.25&&p.x< -28.8&&p.z< -643&&p.z> -681;
  function trunk(p,R,H,shade){
    const u=jitter()*.29,v=jitter()*.28;
    const root=point(p,0,-.12,0),fork=point(p,u,H,v);
    const stripe=(p.x>35&&p.x<36.2&&p.z < -148&&p.z> -248)||
      (p.x>211&&p.x<232&&p.z< -614&&p.z> -651)||frontTree(p);
    const vecs=[root,point(p,0,.22,0),point(p,u*.18,.75,v*.34),
      ...(stripe?[point(p,.29*u,1.088,.5*v),point(p,.31*u,1.12,.52*v),
                   point(p,.351*u,1.216,.564*v),point(p,.364*u,1.252,.587*v)]:[]),point(p,u*.46,1.45,v*.75),
      point(p,u*1.6,H*.72,v*.6),fork];
    // Continue the cross-section through the main leader. A second tube
    // here left a horizontal ledge at every fork at eye level.
    fork.completeStem=(ends=[],widths=[])=>{
      const radii=[1.57*R,1.31*R,R,...(stripe?[.963*R,.961*R,.95*R,.94*R]:[]),.9*R,.827*R,.806*R];
      const high=Math.abs(p.x)<20&&p.z>=-88&&p.z<56;
      branch(vecs.concat(ends),radii.concat(widths),shade,high?17:11,'Trunks');
      delete fork.completeStem
    };
    if(R>.228)for(let j=0;j<6;j++){
      const a=1.047*j+jitter()*.35,dx=Math.cos(a),dz=Math.sin(a);
      branch([point(p,dx*R*.5,.58,dz*R*.5),point(p,dx*R*1.01,.12,dz*R*1.01),
        point(p,dx*R*1.66,-.073,dz*R*1.66)],[.46*R,.38*R,.156*R],shade,5,'Trunks')
    }
    return fork
  }
  function shoot(a,b,r,tone,sag=.26){
    const t=lerp(a,b,.475);t.x+=jitter()*.194;t.y-=sag*.75;t.z+=jitter()*.27;
    if(Math.abs(a.x)<18&&a.z>-74&&a.z<0){
      const dist=a.distanceTo(b);
      const sign=Math.sin(t.y*7.5+a.z*1.7);
      t.x+=.121*sign*(b.z-a.z);
      t.z-=.113*sign*(b.x-a.x);
      t.y+=.082*sign*dist;
      branch([a,t,b],[r*.726,r*.389,.0045],tone,6);
    }else branch([a,t,b],[r*.91,r*.59,.007],tone,4);
    return t
  }
  const forks=[];
  function avenue(p,R,H,index){
    const side=-Math.sign(p.x),wood=pick(woodColors),fork=trunk(p,R,H,wood);
    const tones=index%4===0?amber:gold,atlas=index%4===0?3:0;
    const leader=point(fork,side*(.65+rnd()*.67),3.03+rnd(),jitter());
    fork.completeStem([lerp(fork,leader,.28),leader,point(leader,-.6,3,.1)],
      [R*.736,R*.55,R*.13]);
    const sites=[];forks.push({p,sites,R});
    // Inward arches and smaller outward limbs. The lower branches slope upwards
    // continuously from the forks, with no flat canopy slab over the centre line.
    for(let j=0;j<8;j++){
      const arch=j<4,a=arch?(j-1.5)*.351+jitter()*.24:1.17+(j-4)*.98+jitter()*.64;
      const dx=side*Math.cos(a),dz=Math.sin(a);
      const r=arch?5.88+rnd()*1.3:3.74+rnd()*2.03;
      const start=lerp(fork,leader,arch?.024+j*.147:jitter()*.4+.57);
      const bend=point(start,dx*1.33,1.53+rnd()*1.03,dz*1.5);
      const top=point(fork,dx*r,3.42+rnd()*2.25+(arch?0:1.38),dz*r);
      const elbow=lerp(bend,top,.61);
      elbow.x+=jitter()*.7;elbow.y+=.25;elbow.z+=jitter()*.8;
      const baseR=R*(arch?.407:.292);
      sites.push(start,bend);
      // A slender crown forks alternately to the two sides of the arch.
      // Keep secondary twigs on the curve and preserve the survey endpoints.
      const seed=rnd;
      rnd=studyRandom(11923+97*index+4231*j);
      const left=j%2===0?1:-1,span=.236+.155*rnd();
      const spur=point(lerp(bend,elbow,.43),-dz*left*span,
        -.147+jitter()*.382,dx*left*span);
      const wrist=point(lerp(elbow,top,.48),dz*left*span*.58,
        .107+jitter()*.261,-dx*left*span*.6);
      branch([start,lerp(start,bend,.55).add(new Vec(.15,.21,.1)),bend,spur,elbow,wrist,top],
        [baseR,baseR*.82,baseR*.611,baseR*.48,baseR*.309,baseR*.187,.0092],wood,8,'Trunks');
      for(let m=0;m<2;m++){
        const q=m?wrist:spur,sgn=m?-left:left;
        const tip=point(q,.39*dx+dz*sgn*(.51+.6*rnd()),
          .19+.591*rnd(),.43*dz-dx*sgn*(.42+.4*rnd()));
        const bolt=shoot(q,tip,m?.022:.032,wood,.056);
        const small=point(bolt,.28*dx-.49*dz*sgn,.113+.246*jitter(),.42*dz+dx*.45*sgn);
        shoot(bolt,small,.012,wood,.054);
        cluster(tip,1.12,.67,pick(tones),atlas,6,.923);
        cluster(small,.875,.393,pick(tones),atlas,4,.891)
      }
      rnd=seed;
      for(let k=0;k<4;k++){
        const axis=lerp(bend,top,(k+.25)/4),v=(k%2?1:-1);
        if(k===0)axis.copy(bend);
        else if(k<3)axis.copy(elbow);
        else axis.copy(top);
        const len=1.12+rnd()*1.09;
        const tip=point(axis,(dx*.56+dz*v)*len,.23+rnd()*1.56,(dz*.53-dx*v)*len);
        const node=shoot(axis,tip,k===0?.079:.053,wood,.14+rnd()*.22);
        const stem=point(node,dx*1.12-.33*v,.62+rnd(),dz*1.21+.37*v);
        shoot(node,stem,.032,wood,.133);
        const c=pick(tones),dia=1.39+rnd()*.67;
        cluster(tip,dia,1.3,c,atlas,8,1.02);
        cluster(stem,1.03,.65,pick(tones),atlas,4,.94);
        // A handful of low sprays expose individual fan leaves to the player.
        if(arch&&k%2===0){
          const low=point(node,dx*.82,-.43,dz*.63+.62*v);
          shoot(node,low,.025,wood,-.02);
          cluster(low,1.10,.78,tones[(index+k)%tones.length],atlas,4,1.2)
        }
      }
    }
    const cap=point(leader,-side*.75,3.7,0);
    for(let k=0;k<5;k++){
      const a=k*1.256,tip=point(cap,Math.cos(a)*2.43,jitter()*2,Math.sin(a)*2.42);
      shoot(leader,tip,.093,wood,.12);
      cluster(tip,3.02,2.4,pick(tones),atlas,17,1.14)
    }
  }
  function broadleaf(p,R,H,index,style){
    const wood=pick(woodColors),street=style==='wu',high=frontTree(p)||
      (style==='poplar'&&((p.z< -787&&p.z> -789.6&&p.x>22&&p.x<117)||
       (p.z< -902&&p.z> -939&&Math.abs(p.x+34.48)<.1)));
    const poplar=style==='poplar',scholar=style==='scholar17'||style==='deciduous';
    const fork=trunk(p,R,H*(high?.473:street?.37:scholar?.272:.31),wood);
    const crown=point(p,jitter()*1.2,H*.835,jitter()*.9);
    const palette=street?pick([lime,gold,lime,gold,lime,green]):style==='ginkgo'?gold:style==='poplar'?pick([gold,lime,amber,green,lime]):
      pick([green,lime,forest,gold,green,amber,lime]);
    const art=poplar?16:scholar?18:style==='ginkgo'?0:3;
    const span=high?2.21+rnd()*.631:street?1.82+rnd()*.6:style==='ginkgo'?2.42+rnd()*.63:
      poplar?2.24+.881*rnd():style==='scholar17'?3.63+rnd()*.382:3+1.43*rnd();
    const near=street||Math.abs(p.x)<25;
    fork.completeStem([lerp(fork,crown,.43),crown],[R*.64,R*.15]);
    for(let k=0;k<9;k++){
      const a=index+k*2.399+jitter()*.5,len=span*(k<5?1:.73)*(.87+.32*rnd());
      const taper=poplar?.913-.166*(k/9):1;
      const dx=street?Math.sin(a)*.88+.4:Math.sin(a)*taper,dz=Math.cos(a)*taper,z=k/10;
      const axis=lerp(fork,crown,z*.89),end=point(p,len*dx,H*(high?.625+.327*z:.48+.46*z),len*dz);
      const fork2=lerp(axis,end,.64);
      fork2.y+=jitter()*.61;fork2.x+=jitter()*.53;fork2.z+=jitter()*.52;
      branch([axis,fork2,end],[R*.51,R*.31,.043],wood,5);
      const tone=pick(palette);
      cluster(end,span*(poplar?.702:.754),scholar?2.13:poplar?3.03:2.68,tone,art,near?22:14,.82+z*.32);
      // Include rooted branch tips. Seed without consuming the main RNG:
      // changes to close detail must never shift another branch or its roots.
      if(poplar||scholar||style==='ginkgo'){
        const kind=poplar?4:scholar?5:0;
        const tint=color(tone,.845+z*.338);
        for(let j=0;j<3;j++){
          const q=lerp(fork2,end,.71+.139*j);
          detail.shoot(fork2,walls?centre(q):q,tint,kind,index+j,1.067+.148*j);
        }
      }
      for(const flip of [-1,1]){
        const last=point(fork2,dx*.85+dz*1.52*flip,1.15+rnd(),dz*.65-dx*1.52*flip);
        shoot(fork2,last,.048,wood,.18);
        cluster(last,span*.53,1.86,pick(palette),art,near?12:9,.86+z*.3)
      }
    }
    cluster(crown,span*.97,2.4,pick(palette),art,25,1.12)
  }
  // Branching multi-stem red maple at the library forecourt.
  // The lower trunks are visible through the small gaps in its crown.
  function maple(p,R,H){
    const crimson=[0x8f2e2c,0xe35b26,0xb53920,0xa6372a,0xa93c24,0xf38326];
    const tone=0x63453b;
    for(let j=0;j<7;j++){
      const a=j*2.39,b=Math.cos(a),c=Math.sin(a),q=j?.86+rnd()*.56:.12;
      const elbow=point(p,q*b*.26,.98+.251*rnd(),q*c*.31);
      const fork=point(p,q*b*.88,H*(.415+.15*rnd()),q*c*.828);
      const tip=point(p,q*b,H*(j?.61+.203*rnd():.899),q*c);
      branch([point(p,.12*b,0,.12*c),elbow,fork,tip],[.097,.066,.045,.019],tone,6,'Twigs');
      cluster(tip,1.138,.692,pick(crimson),3,32,.989);
      for(let i=0;i<4;i++){
        const side=point(fork,.532*b+.62*jitter(),.46+j*.117+.24*rnd(),.51*c+.86*jitter());
        shoot(fork,side,.027,tone,.153);
        cluster(side,.835,.521,pick(crimson),3,19,.868+.259*rnd())
      }
    }
  }
  function conifer(p,R,H,tall,low=false,framing=false,juniper=false,court=false){
    const colorBark=pick(woodColors),w=low?4.29+rnd()*.47:tall?1.96+rnd()*.55:3.14+rnd()*.9;
    const y0=juniper?.042:low?.221:tall?.119:.284+.057*jitter(),levels=juniper?15:tall?12:9;
    const mature=(!tall&&p.z>-15&&p.z<48);
    // On the north walk of Mingzhi Road a mature pine grows in front of
    // the sloping arcade. Prune only the limbs facing the stonework.
    const opening=data.arts.frames.labDoor,[sa,ra]=opening.center,[ua,va]=opening.unit;
    const fromStone=pt=>(pt.z+sa)*va+(pt.x-ra)*ua;
    const arcade=fromStone(p)>.5&&fromStone(p)<5.55&&Math.abs((-p.z-sa)*ua+(p.x-ra)*va)<22.55;
    const spreadGain=court?1.263:framing?1.57:juniper?.83:mature?1.16+.12*jitter():1;
    const droop=.097+jitter()*.095;
    const peak=point(p,jitter()*.9,H,jitter()*.85);
    const base=point(p,0,-.11,0);
    const trunkPoints=Array.from({length:7},(_,i)=>lerp(base,peak,i/6));
    const radii=[R*1.38,R,R*.86,R*.68,R*.54,R*.31,.024];
    // The white and amber bands on the Honglou side follow the actual
    // flared, leaning trunk contour. An extra cylinder can split the bark
    // at ground level and float away from it near the upper rim.
    const striped=!court&&p.z> -120&&p.x>=42&&p.x<51&&!tall&&!low;
    if(striped){
      for(const y of [1.024,1.046,1.112,1.142]){
        const j=trunkPoints.findIndex(q=>q.y>y),a=trunkPoints[j-1],b=trunkPoints[j];
        const t=(y-a.y)/(b.y-a.y);
        trunkPoints.splice(j,0,lerp(a,b,t));
        radii.splice(j,0,radii[j-1]*(1-t)+radii[j]*t)
      }
    }
    branch(trunkPoints,radii,colorBark,court||striped?12:8,'Trunks',striped?'east':!court);
    for(let level=0;level<levels;level++){
      const u=level/levels;
      const spread=w*spreadGain*(1-(juniper?u**2*.84:u*.88))*(.81+.34*rnd());
      const start=lerp(p,peak,y0+(1-y0)*u);
      // Leave the passage beneath the pines at the Dongfeng crossing and
      // the east canteen clear even where branches dip towards the street.
      const east=(p.x>39&&p.x<218&&p.z>-143&&p.z<58)||
                 (p.x< -45&&p.x> -106&&p.z> -171&&p.z< -77);
      if(east&&!juniper&&level<4)start.y=Math.max(start.y,5.22+.429*level);
      if(mature&&level<4)start.y=Math.max(start.y,3.96+.54*level);
      // The lower cedar limbs by the teaching entrance are pruned above
      // the passage along the ramps, and above the nearby benches.
      const byRamp=p.z< -307&&p.z> -365&&p.x< -46;
      if(!low&&!juniper&&p.z< -259&&level<5)start.y=Math.max(start.y,(byRamp?5.23:court?4.18:framing?5.38:tall?3.64:4.19)+.46*level);
      // A pruned lower branch can start much higher on the same leaning
      // stem. Move the joint along the stem, not just vertically.
      const joint=(start.y-base.y)/(peak.y-base.y);
      start.x=base.x+(peak.x-base.x)*joint;start.z=base.z+(peak.z-base.z)*joint;
      for(let k=0;k<6;k++){
        const a=k*1.047+level*2.4+jitter()*.5,x=Math.cos(a),z=Math.sin(a);
        // The forecourt pine opens toward the centre gate. Keep the
        // overhanging growth on the lawn side visible on the reverse walk.
        const inward=court?Math.max(0,(x*.55+z*.835)*(1-u)):0;
        let r=spread*(.61+.53*rnd())*(1-.29*inward);
        if(arcade&&start.y<7.5){
          const toward=-(x*ua+z*va);
          if(toward>0)r=Math.min(r,Math.max(.29,fromStone(start)-.928)/(toward+.158))
        }
        if(mature&&k>2&&rnd()<.149)continue;
        const end=point(start,x*r,r*(-droop+jitter()*.28)+.295+inward*1.46,z*r);
        if(east&&!juniper)end.y=Math.max(4.33+.347*level,end.y);
        const mid=lerp(start,end,.59);mid.y-=.148*r;
        branch([start,mid,end],[.018+r*.025,.014+r*.012,.011],colorBark,4);
        const tint=pick(pine),size=(.49+r*.332)*(court?.745:mature?.88:1);
        // The last fork carries individual needles. Fix the attachment
        // to the wood and keep its distal end free to move with the wind.
        if(r>1.14){
          const distal=walls?centre(end).clone():end;
          detail.shoot(mid,distal,color(tint,.983+u*.623),2,k+level*5,1.43);
        }
        if((mature||framing||court)&&r>1.8)for(const side of [-1,1]){
          const p0=lerp(mid,end,.16),p1=point(end,z*side*.19*r-x*.23*r,.075+jitter()*.29,-x*side*.19*r-z*.23*r);
          branch([p0,p1],[.022,.009],colorBark,4);
          const b=size*(.58+rnd()*.24);
          card(p1,b,b*.91,-a+rnd(),1.35+jitter()*.65,10,color(tint,1.13+rnd()*.38),rnd()*5.2);
        }
        for(let j=0;j<8;j++){
          const v=.284+j*.111;
          const offset=(j%2===0?1:-1)*(.06+.44*rnd())*size;
          const c=lerp(start,end,v);c.x+=z*offset;c.z-=x*offset;c.y+=.32*jitter()-.144*r*Math.sin(v*3.14);
          const light=(court?1.123:1)*(.37+.91*v+.33*jitter())*(.89+.34*u)*(.98+.31*(x*sunward.x+z*sunward.z));
          const span=arcade&&c.y<7.5?Math.min(size,Math.max(.11,(fromStone(c)-.68)*1.12)):size;
          card(c,span*1.37,span*1.12,-a+rnd(),j%3===0?.35:1.27+jitter()*.63,9+Math.floor(rnd()*3),color(tint,light),rnd()*5.2);
        }
      }
    }
    cluster(peak,.87,1.25,0x437f58,9,14)
  }
  function bamboo(p,R,H){
    const tip=point(p,jitter()*1.1,H,jitter()*1.41);
    branch([p,lerp(p,tip,.342),lerp(p,tip,.76),tip],[.039,.037,.026,.01],0x80933b,5,'Bamboo');
    const flank=p.x>50&&p.x<54&&p.z<-162&&p.z>-176;
    for(let i=0;i<(flank?10:5);i++){
      const a=rnd()*6.28,start=lerp(p,tip,flank?.16+i*.084:.53+i*.1),b=point(start,Math.cos(a)*.86,.29,Math.sin(a)*.86);
      branch([start,b],[.027,.008],0x678337,4,'Bamboo');
      cluster(b,flank?.787:1,flank?.817:.65,pick(green),flank?3:9,flank?9:6)
    }
  }
  // Two separate specimens on the narrow peninsula. The low fork of the
  // western ash turns over the water. Do not mirror the other tree onto it.
  function pondAsh(p,R,H,arch){
    const wood=arch?0x5d4839:0x6b5140, tones=arch?[0xffce21,0xffc527,0xfcb838,0xfaa929,0xf6b814,0xffda39]:
        [0xd1b332,0xbfc43b,0xffae30,0xffcd39,0xd9bf2b,0x97ad31];
    const root=point(p,0,-.104,0),turn=point(p,arch?-.287:-.12,2.129,arch?.047:.093);
    const stem=arch?[[0,.23,0],[.018,1.049,-.037],[.002,1.152,-.029],[-.023,1.263,-.015]]:
                      [[0,.22,0],[-.027,1.049,.038],[-.041,1.152,.059],[-.045,1.263,.063]];
    branch([root,...stem.map(q=>point(p,...q)),turn],[1.495*R,1.28*R,R,.982*R,.968*R,.893*R],wood,13,'Trunks');
    for(let j=0;j<7;j++){
      const a=j*.899,dx=Math.sin(a),dz=Math.cos(a);
      branch([point(p,.13*dx,.57,.13*dz),point(p,.375*dx,.073,.375*dz),point(p,.744*dx,-.016,.744*dz)],
             [R*.538,R*.384,.048],wood,6,'Trunks')
    }
    const bend=arch?[[-.417,3.206,-.21],[-.526,4.34,-1.361],[-.777,4.848,-2.564],[-1.236,4.951,-3.498],
       [-1.952,4.637,-4.88],[-2.385,4.028,-5.937],[-2.749,3.07,-6.704]]:
       [[-.011,3.287,-.137],[.426,4.815,-.481],[.674,6.24,-1.429],[.579,7.681,-2.147],
       [.112,8.679,-2.946],[-.114,9.265,-3.461],[-.458,9.55,-4.27]];
    const main=[turn,...bend.map(q=>point(p,...q))];
    branch(main,[.285,.25,.216,.175,.13,.102,.071,.022],wood,9,'Trunks');
    for(let j=0;j<19;j++){
      const a=j*2.3999+.18,dx=Math.cos(a),dz=Math.sin(a),reach=1.96+rnd()*2.54;
      const i=1+j%6,start=main[i],low=arch&&i>=4;
      const end=low?point(start,dx*(.94+2*rnd()),Math.max(2.62-start.y,.62+2.04*rnd()-.62*(i-4)),dz*1.34-.663):
         point(p,dx*reach-.47,H*(.533+.429*rnd()),dz*reach-(arch?2.388:.482));
      const mid=lerp(start,end,.486);mid.y+=.376;mid.x+=.556*jitter();mid.z+=.383*jitter();
      branch([start,mid,end],[.123-i*.009,.063-i*.005,.014],wood,6);
      for(let k=0;k<7;k++){
        const node=lerp(mid,end,k*.159),b=k*2.4+j*.45,w=.492+rnd()*1.138;
        const tip=point(node,w*Math.cos(b),low?-.532+jitter()*.914:.372+1.418*jitter(),w*Math.sin(b));
        if(low&&tip.x>161.8&&tip.x<167&&-tip.z>674&&-tip.z<682)tip.y=Math.max(tip.y,3.18);
        const pole=shoot(node,tip,.036,wood,low?-.433:-.22);
        const v=.706+rnd()*.748,art=pick(tones);
        cluster(tip,v,.961,art,3,low?14:12,.877+(tip.y/H)*.326);
        for(let l=0;l<3;l++){
          const t=point(tip,jitter()*1.136,-rnd()*(low?.89:.38),jitter()*.919);
          branch([pole,t],[.016,.004],wood,4);
          card(t,.457+rnd()*.472,.524+rnd()*.645,rnd()*6.28,rnd()*.78,3+l,color(art,.82+.451*rnd()),rnd()*6.28)
        }
      }
    }
  }
  function weepingWillow(p,R,H){
    const wood=0x725745,base=trunk(p,R,H*.277,wood);
    base.completeStem([point(base,0,.62,0)],[.035]);
    const tones=[0x82992d,0x93af3c,0x9db136,0xadb338,0x6d933a,0xbfc54c];
    for(let j=0;j<11;j++){
      const a=2.4*j+1.18,x=Math.cos(a),z=Math.sin(a),h=H*(.612+.342*j/11),length=2.19+rnd()*2.49;
      const street=p.x<155&&p.z> -680&&p.z< -653;
      const n=street?(p.z< -660?1:-1):0;
      const tip=point(p,x*length*(street?.767:1),h,z*length*(street?.782:1)-n*.635),arm=lerp(base,tip,.44);
      arm.x-=x*.311;arm.z-=z*.334;arm.y+=.463;
      const elbow=lerp(arm,tip,.638);elbow.y+=.388;
      branch([base,arm,elbow,tip],[R*.608,R*.419,R*.206,.026],wood,6);
      cluster(elbow,2.18,1.953,pick(tones),3,12);
      for(let k=0;k<7;k++){
        const pole=lerp(arm,tip,.48+.087*k);
        const end=point(tip,x*jitter()*2.17+z*jitter()*2.86,.58+jitter()*2.25,z*jitter()*1.63+x*jitter()*2.97);
        shoot(pole,end,.049,wood,-.65);
        const length=Math.min(end.y-(street?4.231:2.926),2.724+rnd()*4.027);
        const dx=.43*x+.29*jitter(),dz=.57*z+.366*jitter(),sag=point(end,dx*.714,-length*.48,dz*.748);
        const bottom=point(end,dx,-length,dz);
        branch([end,sag,bottom],[.013,.0071,.003],wood,3);
        const tone=pick(tones);
        for(let u=0;u<7;u++){
          const axis=lerp(sag,u<3?end:bottom,Math.abs(3-u)/3),v=.42+.47*rnd();
          axis.x+=.257*jitter();axis.z+=.231*jitter();
          card(axis,v*(u<4?1.37:.83),(.84+.717*rnd())*(u<4?1.28:1.08),a+jitter()*3,.194*jitter(),
            3+Math.floor(rnd()*3),color(tone,1.33-.093*u+jitter()*.512),.39*jitter())
        }
      }
    }
    cluster(point(p,0,H*.925,0),3.314,2.384,0x86ac42,3,34)
  }
  // Trimmed Chinese junipers in front of Chongde and the mature pine
  // to the right of Yifu's stairs have open trunks below the canopy.
  function forecourtTree(p,R,h,wide){
    const bark=pick(woodColors),slant=wide?-.348:.36*jitter(),reach=wide?.34:jitter()*.28;
    const anchor=t=>point(p,slant*t*t,h*t,reach*Math.sin(t*2.37));
    branch([point(p,0,-.082,0),anchor(.12),anchor(.32),anchor(.64),anchor(.967)],
      [R*1.27,R,R*.871,R*.546,.061],bark,10,'Trunks',false);
    const shades=wide?[0x416631,0x577336,0x4d642b,0x817932]:[0x526533,0x5f6e43,0x496136,0x6d7b4b];
    for(let j=0;j<(wide?10:13);j++){
      const a=j*2.399+.564*rnd(),x=Math.cos(a),z=Math.sin(a),u=j/(wide?10:13);
      const p0=anchor((wide?.31:.149)+u*.509);
      const length=(wide?3.186:1.215)*(1-u*.306)*(.79+rnd()*.44);
      const end=point(p,length*x+slant,h*((wide?.642:.611)+.373*u),length*z+reach);
      const middle=lerp(p0,end,.47);middle.y+=.119+jitter()*.431;
      branch([p0,middle,end],[R*.438,R*.251,.036],bark,6);
      for(let k=0;k<4;k++){
        const stem=lerp(middle,end,k*.31),dx=(k%2?1:-1)*(.259+rnd()*.41);
        const tip=point(stem,dx*z+.404*x,.355+rnd()*.431,-x*dx+.284*z);
        branch([stem,tip],[.031,.009],bark,4);
        cluster(tip,wide?1.204:.88,wide?.392:.741,pick(shades),9,wide?16:10,.968+.278*u);
        if(!wide)cluster(point(tip,0,-.661,0),.72,.513,pick(shades),9,6)
      }
    }
    cluster(anchor(.952),wide?2.12:1.389,1.013,0x586b36,9,26)
  }
  // The dark, round-topped trees in the Zhixing lane have long bare
  // stems below dense sprays of foliage, clustered near the periphery.
  function laneTree(p,R,h){
    const tone=[0x284c37,0x31503e,0x3a603c,0x365d40,0x3c6b45],bark=pick(woodColors);
    const c=trunk(p,R,Math.max(2.43,h*.263),bark);
    const leader=point(c,jitter()*.62,h*.56,jitter()*.33);
    c.completeStem([lerp(c,leader,.54),leader],[R*.47,.068]);
    for(let j=0;j<19;j++){
      const a=j*2.399+.237*rnd(),u=j/19,dx=Math.cos(a),dz=Math.sin(a);
      const w=(.91+rnd()*.21)*Math.min(3.74,h*.32)*Math.sqrt(.49+.528*Math.sin(.14+u*3.11));
      const from=lerp(c,leader,.022+.718*u),height=h*(.34+.544*u);
      const top=point(p,dx*w,height,dz*w);
      const stem=lerp(from,top,.47);stem.y+=.19+jitter()*.14;
      branch([from,stem,top],[R*.366,R*.22,.03],bark,5,'Trunks');
      for(let i=0;i<3;i++){
        const q=lerp(stem,top,.24+i*.34),d=(i===1?-.985:.88)*(.448+rnd()*.85);
        const e=point(q,d*dz,jitter()*.57+.72,-d*dx);
        branch([q,e],[.043,.011],bark,4);
        cluster(e,1.72,.969,pick(tone),9,14,.81+.34*u)
      }
    }
    cluster(point(leader,0,.78,0),2.92,1.134,pick(tone),9,44)
  }
  data.planting.forEach(([s,r,R,h,kind,id],i)=>{
    if(!worker)obstacles.push([s,r,kind==='juniper'?1.48:R,true]);
    if(grown||((cached||centreJob)&&!planGrove16(s,r,kind)))return;
    if(worker===true)i=id;
    walls=screens?.trees?.[i];baseX=r;baseZ=-s;
    detail.seed(i);
    const p=new Vec(r,baijiaHill(s,r),-s);
    rnd=studyRandom(180171+3341*i);
    if(kind==='thuja'||kind==='hallPine')forecourtTree(p,R,h,kind==='hallPine');
    else if(kind==='ashArch'||kind==='ashBack')pondAsh(p,R,h,kind==='ashArch');
    else if(kind==='laneGreen')laneTree(p,R,h);
    else if(kind==='willow')weepingWillow(p,R,h);
    else if(kind==='avenue')avenue(p,R,h,i);
    else if(kind==='bamboo')bamboo(p,R,h);
    else if(kind==='maple')maple(p,R,h);
    else if(['deciduous','ginkgo','poplar','wu','scholar17'].includes(kind))broadleaf(p,R,h,i,kind);
    else conifer(p,R,h,kind==='cedar'||kind==='juniper',kind==='fir',kind==='oldpine',kind==='juniper',kind==='courtPine')
  });
  function packets(){
    const meshes=[];
    for(const [name,src]of [...trunks,...cards]){
      meshes.push([name,pack(src),trunks.has(name)]);
    }
    detail.pack();return {meshes,sprigs:detail.rows,shade:centreJob?grid:null}
  }
  if(worker===true)return packets();
  // The central avenue and ground planting share the same deterministic
  // sequence. Never send these to two different workers.
  if(!grown)plantForecourt();
  else grid.set(grown.shade);
  if(centreJob)return packets();
  function plantForecourt(){
    walls=null;
    detail.seed(80305);
    // The lower crowns framing West Canteen have grafted, drooping boughs.
    // Sweep each bough down into fine twigs and use the same cutout atlas as
    // the taller street trees. This also respects the vegetation toggle.
    const beforeGarden=rnd;
    for(const [i,[s,r,radius]]of data.residence.weeping.entries()){
      rnd=studyRandom(22843+i*437);
      const wood=0x655443,h=2.144+.209*radius;
      const base=new Vec(r,0,-s),bend=point(base,.048,.94,-.046);
      const center=point(base,jitter()*.204,h,jitter()*.186);
      branch([base,bend,center],[.18,.124,.107],wood,8,'Trunks');
      const shades=i===4?[0x96a041,0xb9ac44,0xbe952f,0xdab346]:
        i===1||i===3?[0x517728,0x698737,0x89973e,0xacc057]:[0x567634,0x5a7433,0x789333,0x82974c];
      for(let j=0;j<12;j++){
        const a=j*2.4+i*.756,x=Math.sin(a),z=Math.cos(a);
        const reach=radius*(.612+.322*rnd());
        const start=point(center,0,-rnd()*.398,0);
        const high=point(center,x*reach*.496,.851+.408*rnd(),z*reach*.496);
        const elbow=point(center,x*reach*.841,.645+.313*rnd(),z*reach*.841);
        branch([start,high,elbow],[.049,.033,.016],wood,6);
        cluster(high,.947,.548,pick(shades),3,21,.922);
        for(let l=0;l<5;l++){
          const turn=a+(l-2)*.143,dx=Math.sin(turn),dz=Math.cos(turn);
          const d=reach+.132+rnd()*.275;
          const mid=point(center,dx*d,.447+jitter()*.42,dz*d);
          const tip=point(center,dx*d+jitter()*.142,-.34-rnd()*1.19,dz*d+jitter()*.159);
          branch([elbow,mid,tip],[.017,.011,.004],wood,4);
          const angle=Math.atan2(dx,dz);
          for(let k=0;k<10;k++){
            const t=k/9;
            const at=point(lerp(mid,tip,t),jitter()*.273,.014+jitter()*.281,jitter()*.239);
            const tone=pick(shades),w=.786-.402*t;
            card(at,w,w*1.361,angle+.31+jitter()*1.732,.446+jitter()*.8,3+k%3,
                 color(tone,.693+.42*rnd()+.285*(1-t)),jitter()*.459);
            if(!(k%3))card(at,w*.741,w*1.1,angle-1.136+jitter(),.731+jitter(),3+k%3,
                 color(tone,.756+.553*rnd()),jitter()*.73)
          }
          cluster(mid,.601,.697,pick(shades),3,9,.939)
        }
      }
      cluster(point(center,.02,1.19,.061),1.542,.792,pick(shades),3,44,1.033)
    }
    // Uneven fine leaves soften the sides of the clipped box hedge.
    rnd=studyRandom(817614);
    for(const sign of [-1,1])for(let i=0;i<89;i++){
      const s=885.15+.384*i;
      if(Math.abs(s-903)<2.32)continue;
      const r=45.025+(s-883)*.011+2.87*sign;
      const p=new Vec(r,.839+rnd()*.077,-s);
      cluster(p,.541,.218,pick([0x628032,0x779835,0x74943b,0x89a646,0x9ca644]),3,16,.961);
      cluster(point(p,-sign*.378,-.198,.041),.456,.384,pick([0x597235,0x647e2e,0x537428]),3,9,.867)
    }
    rnd=beforeGarden;
    // Fine sunlit tips on the underside, over the verge rather than at eye level.
    // Keep this independent of the seeds used to position the main tree chains.
    const hanging=[0xfea421,0xffbc28,0xffd32d,0xe78b1e,0xffb428];
    for(const tree of forks){
      const r=tree.p.x,s=-tree.p.z,R=tree.R;
      rnd=studyRandom(727538+Math.round(s*38));
      for(let i=0;i<21;i++){
        const sign=-Math.sign(r),reach=.67+rnd()*2.95,a=jitter()*2.16;
        const p=tree.sites[(i*13)%tree.sites.length];
        const b=point(p,sign*reach*.64,.64+rnd()*.65,Math.sin(a)*1.84);
        const end=point(b,sign*reach*.54,jitter()*.92+.17,Math.sin(a)*1.42+.26*jitter());
        // The little shoots grow from measured points on the parent limb.
        // Keep the hinge and its side shoot together on the same 3D spline.
        // This keeps the tip attached in the sky gaps when you look straight up.
        const sway=.157*Math.sin(5*i+2*s);
        const hinge=point(lerp(p,b,.637),sway,-.137+.068*Math.cos(i*8),-.72*sway);
        const hook=point(lerp(p,hinge,.482),-.67*sway,-.086,.463*sway);
        const cleft=point(lerp(b,end,.51),.64*sway,.117,-.82*sway);
        branch([p,hook,hinge,b,cleft,end],[R*.057,.018,.016,.0126,.0082,.0035],0x674437,6);
        const ear=point(hinge,.193*Math.cos(i)+.18*sign,-.093+.187*Math.cos(i*2),.466*Math.sin(i));
        const distal=point(ear,sign*.396,.15,.33*Math.cos(i));
        const joint=point(lerp(ear,distal,.44),.028,-.05,.32*sway);
        branch([hinge,ear,joint,distal],[.011,.0079,.0046,.0017],0x73513a,6);
        const spray=color(hanging[i%5],.947);
        detail.shoot(ear,distal,spray,i%7===4?1:0,i,1.09);
        detail.shoot(cleft,end,spray,i%4===1?1:0,i+3,.84);
        if(i%3!==2)detail.shoot(hook,hinge,spray,0,i+9,.78);
        if(i%3===1)detail.shoot(hinge,b,spray,0,i+7,.74);
        card(distal,.649,.542,i*.814,.883,i%3,spray,i*.613)
        for(let k=0;k<3;k++){
          const u=point(lerp(b,end,.52+.24*k),.38*jitter(),-.22+.84*jitter(),.57*jitter());
          const w=.74+rnd()*.72;
          card(u,w,w*(.71+.33*rnd()),rnd()*6.28,.53+rnd()*1.36,i%2===0?1:i%3?2:4,
            color(pick(hanging),.89+.67*rnd()),rnd()*6.28)
        }
      }
    }
    // A coarser fringe of trees closes the view across the roads. It uses the
    // same cutout leaf atlas and colours but far fewer branchlets per crown.
    const retired=new Set([...data.arts.replaceOuter,...Object.values(data.quarters||{}).flatMap(q=>q.replaceOuter)]);
    data.outerTrees.forEach(([s,r,h],i)=>{
      if(retired.has(i))return;
      walls=screens?.edge?.[i];baseX=r;baseZ=-s;
      rnd=studyRandom(84007+763*i);
      const a=new Vec(r,-.10,-s),b=point(a,jitter()*.31,h*.32,jitter()*.26),tip=point(b,jitter(),h*.61,jitter());
      const wood=pick(woodColors),radius=.19+rnd()*.18;
      branch([a,b,tip],[radius,radius*.73,.046],wood,5,'Outer trees');
      const hue=pick([green,forest,forest,lime,gold,green,amber,forest]);
      const spread=2.47+1.68*rnd();
      for(let j=0;j<7;j++){
        const u=j/7,angle=.7*i+j*2.4,width=spread*(.91+.31*rnd());
        const x=Math.cos(angle)*width*(1-u*.5),z=Math.sin(angle)*width*(1-u*.5);
        const start=lerp(b,tip,u*.925),end=point(start,x,width*.65,z);
        branch([start,end],[.09,.029],wood,4,'Outer trees');
        for(let k=0;k<11;k++){
          const pos=lerp(start,end,.43+rnd()*.716);
          pos.x+=jitter()*width*.81;pos.z+=jitter()*width*.75;pos.y+=jitter()*2.58;
          const l=width*(1.02+rnd()*.49);
          card(pos,l,l*(.68+.35*rnd()),k*2.4,.45+jitter()*1.88,hue===gold?0:k%2?3:5,
            color(pick(hue),(.56+.65*u)*(.84+.43*rnd())),rnd()*6.28,'Outer crowns')
        }
      }
    });
    walls=null;
    rnd=studyRandom(461012);
    // The climbers have independent stems, tendrils and hanging foliage. Protect
    // the door opening and the panes rather than growing on a plane over them.
    const russet=[0x95263b,0xd83922,0xe64223,0x922239,0xc02b27,0xed6124,0xb22234];
    const late=[0xcb452c,0xaa3321,0xbd8029,0x82942f,0xaa3931,0x788326];
    const bays=[...columns].sort((a,b)=>a-b);
    // Stems follow the masonry joints around windows, while the tips and a few
    // drooping leaves can project over the top edge of a pane.
    const wallPoint=(x,y,depth)=>new Vec(x,y,-E-x*.0038067+depth);
    function glazing(x,y,pad=.04){
      if(Math.abs(x)<5.80&&y<4.96)return true;
      if(Math.abs(x)<3.75&&y<6.5)return true;
      const floor=(y+2.47)%3.79;
      return bays.some(q=>Math.abs(x-q)<.749+pad)&&(floor<2.18+pad||floor>3.79-pad)
    }
    function ivy(x,y,radius,palette,leafy=true){
      const breadth=.67+noise(x*.64,y*.64)*.46;
      for(let k=0;k<(leafy?7:3);k++){
        const a=2.4*k,dx=radius*(.13+rnd()*.92)*Math.sin(a),dy=radius*Math.cos(a)*rnd();
        const u=x+dx,h=y+dy;
        if(glazing(u,h,-.034)||h<.19||h>16.1)continue;
        const w=(.27+rnd()*.49)*breadth*(leafy?1:.82);
        const tint=pick(palette),depth=.176+.156*rnd()+.077*noise(u,h);
        card(wallPoint(u,h,depth),w,w*(1.09+rnd()*.53),jitter()*.84,jitter()*.79,
          6+Math.floor(rnd()*3),color(tint,.66+.49*rnd()+noise(u*1.73,h)*.24),jitter()*3.14,'Climbers')
      }
    }
    function trail(x,y,side,reach,palette){
      let p=wallPoint(x,y,.173);
      const seed=x+y*.42;
      for(let k=0;k<reach;k+=.145){
        const h=y+.27*Math.sin(k*1.47+seed)+.063*jitter(),u=x+k*side;
        const q=wallPoint(u,h,.184);
        if(!glazing(u,h,-.097)){
          if(!glazing(p.x,p.y,-.08))branch([p,q],[.017,.013],0x634438,3,'Vines');
          if(rnd()<.82)ivy(u,h,.164+.23*rnd(),palette,k<reach*.47);
          if(rnd()<.175){
            const height=.25+rnd()**2*1.15;
            let start=q;
            for(let t=.078;t<height;t+=.092){
              const a=u+.087*Math.sin(2*t+k);
              if(glazing(a,h-t,-.10))break;
              const next=wallPoint(a,h-t,.265+.022*t);
              branch([start,next],[.012,.009],0x70453a,3,'Vines');
              ivy(a,h-t,.093,palette,false);start=next
            }
          }
        }
        p=q
      }
    }
    for(let j=1;j<bays.length;j++){
      const x=.5*(bays[j]+bays[j-1]),gap=bays[j]-bays[j-1];
      const theme=j%5===1?late:russet;
      const bot=Math.abs(x)<3.8?6.67:Math.abs(x)<5.9?5.02:.17;
      const limit=(j%4===1?10.13:12.77)+rnd()*4.8;
      const broad=gap>3?1.22:.52,twig=j%4===2;
      const depth=.175;
      let p=wallPoint(x,bot,depth);
      for(let y=bot+.1;y<limit;y+=.134){
        const v=y/limit;
        const u=x+broad*(noise(x*.752,y*.64)*.46+.22*Math.sin(y*1.91+j))+.043*jitter();
        const q=wallPoint(u,y,depth+.046*noise(u*1.8,y*.63));
        const radius=twig?.019:.04;
        const half=(1.04-v*.75)*radius;
        branch([p,q],[half,half*.94],0x553629,4,'Vines');p=q;
        const mix=noise(u*.34,y*.56),palette=mix>-.39?theme:late;
        const density=.66+.48*noise(x*.41+1,y*.72)+.17*Math.cos(y*6);
        if(y<16.2&&rnd()<density*(twig?.54:.94))ivy(u,y,.22*rnd()+broad*.54,palette,!twig);
        const band=(y+.34)%3.79;
        if(band<1.36&&rnd()<.19){
          const side=pick([-1,1]);
          trail(u,y,side,.89+rnd()*3.34,palette)
        }
      }
      // Stray runners along the upper courses and lower floors vary independently.
      if(j%3)trail(x,15.11+rnd()*.69,pick([-1,1]),2+rnd()*4,theme);
      if(gap>3.0)for(let i=0;i<97;i++){
        const h=bot+rnd()*(Math.min(limit,16)-bot);
        if(noise(x,h*.55)>-.3)ivy(x+jitter()*1.89,h,.31,theme,true)
      }
    }
    for(const y0 of [4.19,7.92,11.68,15.46])for(let i=0;i<14;i++){
      const x=jitter()*58;
      if(Math.abs(x)<5.63&&y0<6)continue;
      trail(x,y0+jitter()*.422,pick([-1,1]),.65+rnd()*2.66,pick([late,russet,russet]))
    }
    // A rounded rectangle sampled by arclength keeps the centre of each side dense.
    const d=data.dims,[hs,hr]=d.hedge_center;
    const garnet=[0x782337,0x922d44,0x953036,0xad4541,0x763146,0x85313d];
    const citron=[0x78a332,0xa4cd30,0x82a91b,0x98b927,0x6c8e30];
    function hedgePoint(t,inset){
      const w=d.hedge_width*.5-inset,l=d.hedge_depth*.5-inset,k=w+l,q=t*4*k;
      const u=q%(2*k),sign=q<2*k?1:-1;
      const x=u<2*w?u-w:w,z=u<2*w?-l:-l+u-2*w;
      // Trim the tips of the four corner arcs.
      const rx=Math.abs(x)-w+.46,rz=Math.abs(z)-l+.46;
      const n=Math.hypot(rx,rz),f=rx>0&&rz>0&&n>.46?1-.46/n:0;
      return [hr+sign*(x-Math.sign(x)*f*rx),-hs+sign*(z-Math.sign(z)*f*rz)]
    }
    for(let i=0;i<3600;i++){
      const inner=i%5<3,depth=inner?.828+rnd()*.69:.3+rnd()*.51;
      const [x,z]=hedgePoint((i*.61803398875)%1,depth);
      const tint=pick(inner?citron:garnet),h=inner?.624:.353;
      const y=h+noise(x*2,z*2)*.031+jitter()*.084;
      for(let j=0;j<2;j++){
        const size=.272+rnd()*.184;
        card(new Vec(x,y,z),size,size*.862,rnd()*6.28,j===0?1.33:.36+jitter()*.641,
           12+Number(rnd()>.56),color(tint,.97+.41*jitter()),jitter()*3.62,'Motto hedge')
      }
    }
    for(let i=0;i<1560;i++){
      const t=(i*.61803398875)%1,[x,z]=hedgePoint(t,.246+rnd()*.12);
      const p=new Vec(x,.095,z),a=i*2.4;
      if(i%2===0){
        const fork=point(p,jitter()*.063,.166+jitter()*.081,jitter()*.041);
        const tip=point(fork,jitter()*.085,.11,jitter()*.105);
        branch([p,fork,tip],[.008,.006,.004],pick(woodColors),3,'Hedge stems');
        branch([fork,point(tip,.06,-.01,-.05)],[.004,.002],0x714034,3,'Hedge stems')
      }
      card(new Vec(x,.236+jitter()*.086,z),.31,.316,rnd()*6.28,.188,13,
        color(pick(garnet),.51+rnd()*.34),jitter()*3.8,'Motto hedge');
      const [u,v]=hedgePoint(t,.143+rnd()*.109);
      card(new Vec(u,.116,v),.249,.13,a,.043,14,color(pick(forest),.83),0,'Motto hedge')
    }
    for(let i=0;i<1050;i++){
      const x=hr+jitter()*5.48,z=-hs+jitter()*4.37;
      card(new Vec(x,.574+jitter()*.07,z),.47,.392,rnd()*6.28,1.21,12,color(pick(citron)),jitter()*3.4,'Motto hedge')
    }
    // The first one metre beside each kerb is deliberately lighter than the understory.
    for(const side of [-1,1]){
      for(let i=0;i<1360;i++){
        const s=10+rnd()*52,r=side*(6.59+rnd()*4.32),height=Math.abs(r)>7.84?.39+.21*noise(s*.16,r):.15;
        const t=rnd()*height*.85+.026;
        card(new Vec(r,t,-s),height*2.94,height*1.86,rnd()*6.28,.32+rnd(),12,color(pick(green),.68+t),rnd(),'Understory')
      }
      for(let i=0;i<310;i++){
        const x=side*(6.32+rnd()*25),z=-146.3-rnd()*5.05;
        const h=.53+rnd()*.52;
        for(let j=0;j<3;j++)card(new Vec(x,h*.5,z),1.23,h*1.55,j*2.1+.3,.22+j*.36,12,color(pick(rnd()>.25?green:late)),rnd(),'Understory')
      }
    }
    // Break up the lawn at three scales. Keep hard surfaces, seating and lanes clear.
    rnd=studyRandom(252406);
    const turf=[0x729130,0xbed44b,0xb3b237,0x909f33,0x789834,0x92b547];
    const L=data.layers;
    function lawnSite(s,r){
      return (s<data.central.cut||inPatch(data.central.surfaces.beds,s,r))&&!inPatch(L.paving,s,r)&&!inPatch(L.rest,s,r)&&!inPatch(L.side,s,r)&&
        !inPatch(data.paint.asphalt,s,r)&&!inPatch(data.district.wu.drives,s,r)
    }
    // A strip of grass is allowed to touch a kerb, never to root on
    // top of it. Shorten the crossed sets and align one with the street.
    const hardEdges=new Map(),edgeBucket=(x,y)=>Math.floor(x/4)*1000+Math.floor(y/4);
    for(const key of ['edge','restEdge','sideEdge','roadEdge']){
      eachEdge(data.paint[key],(s,r,x,y,n)=>{
        const reach=key==='sideEdge'?.082:key==='restEdge'?.096:.112;
        const edge=[s,r,x,y,n,reach];
        const b=s+x*n,d=r+y*n;
        for(let i=Math.floor((Math.min(s,b)-1)/4);i<=Math.floor((Math.max(s,b)+1)/4);i++){
          for(let j=Math.floor((Math.min(r,d)-1)/4);j<=Math.floor((Math.max(r,d)+1)/4);j++){
            const k=i*1000+j;
            if(!hardEdges.has(k))hardEdges.set(k,[]);
            hardEdges.get(k).push(edge)
          }
        }
      })
    }
    function blades(s,r,h,bright=1){
      const w=.31+h*1.46;
      const n=1+rnd()*.36;
      const hue=color(pick(turf),bright);
      const az=rnd()*3,tile=h>.27&&rnd()<.31?13:14,roll=jitter()*.12;
      const az2=rnd()*3,roll2=jitter()*.18;
      let m=99,q=99,a=0;
      const row=hardEdges.get(edgeBucket(s,r));
      if(row)for(const [x,y,u,v,l,pad]of row){
        const dx=s-x,dy=r-y;
        const along=Math.min(l,Math.max(0,dx*u+dy*v));
        const dist=Math.hypot(dx-along*u,dy-along*v)-pad;
        if(dist<m){q=m;m=dist;a=Math.atan2(u,v)}
        else if(dist<q)q=dist
      }
      if(m<.048)return;
      const top=Math.min(1,.51+1.7*m);
      const w1=Math.min(w,Math.max(.053,m*1.69),Math.max(.073,q*1.64));
      const near=w1<w;
      const w2=Math.min(w*n,Math.max(.056,m*1.63));
      const z=-s;
      card(new Vec(r,h*top*.43-.016,z),w1,h*1.07*top,near?a+.14*Math.sin(az*2):az,.024,tile,hue,roll,'Ground cover');
      card(new Vec(r,h*top*.43-.033,z),w2,h*1.11*top,az2,.094,14,hue,roll2,'Ground cover')
    }
    for(const key of ['edge','restEdge','sideEdge','roadEdge']){
      eachEdge(data.paint[key],(s,r,dx,dy,len)=>{
        const density=key==='roadEdge'?1.55:8.53;
        const sign=lawnSite(s+.5*len*dx-.375*dy,r+.5*len*dy+.375*dx)?1:-1;
        for(let j=0;j<len*density;j++){
          const p=rnd()*len,a=sign*(.16+rnd()**2*1.06),x=s+dx*p-dy*a,y=r+dy*p+dx*a;
          if(!lawnSite(x,y))continue;
          const h=.148+.092*noise(x*1.7,y*.77)+.109*rnd();
          blades(x,y,h,.76+.49*rnd());
        }
      })
    }
    for(let i=0;i<2950;i++){
      const s=-48+rnd()*200,r=jitter()*65.6;
      if(noise(r*.3,s*.4)<-.28||!lawnSite(s,r))continue;
      blades(s,r,.103+.198*rnd(),.68+.64*rnd())
    }
    for(const [s,r,R,h,kind] of data.planting.slice(0,data.central.firstTree))if(Math.abs(r)<28){
      for(let i=0;i<22;i++){
        const u=R*1.21+rnd()*.95,t=i*2.4,x=s+u*Math.sin(t),y=r+u*Math.cos(t);
        if(lawnSite(x,y))blades(x,y,.138+rnd()*.236,.6+rnd()*.4)
      }
    }
    // Evergreen and copper foliage between the taller trees, in loose islands.
    for(let i=0;i<235;i++){
      const s=-47+rnd()*195,r=pick([-1,1])*(9.21+rnd()*25.3);
      const compact=pick([forest,green,green,forest,lime,late]);
      const h=.31+rnd()*.73;
      for(let m=0;m<33;m++){
        const t=2.399*m,u=Math.sqrt(m/33),a=s+Math.cos(t)*u*3.3,b=r+Math.sin(t)*u*2.39;
        if(!lawnSite(a,b))continue;
        const v=(1.05-.62*u)*h+jitter()*.19;
        for(let j=0;j<2;j++){
          const size=1+rnd()*.44;
          card(new Vec(b,v*.64,-a),size,size*(.68+v*.6),t+j*2,j===0?.28:.95,
            rnd()>.5?12:13,color(pick(compact),.56+v*.64),jitter()*1.4,'Understory')
        }
      }
    }
    // Leaf tips soften the existing two pergola roofs. Keep the approved posts,
    // timber geometry and seats separate and untouched.
    // Restrict shade plants to verified planted strips. Leave the open
    // playing field unobstructed and preserve the cut-outs for the seats.
    rnd=studyRandom(139123);
    const shrubs=data.central.surfaces;
    for(const [s,r,R,h,kind] of data.planting.slice(data.central.firstTree)){
      const under=inPatch(shrubs.courtBeds,s,r)?shrubs.courtBeds:inPatch(data.district.garden,s,r)?data.district.garden:shrubs.beds;
      if(!inPatch(under,s,r))continue;
      const large=Math.abs(r)>49||s<260;
      const height=large?.42+.33*rnd():.186+rnd()*.121;
      const tones=pick([lime,green,forest,forest,green,green,late]);
      for(let i=0;i<(large?94:35);i++){
        const v=Math.sqrt(rnd()),a=i*2.39996;
        const x=s+Math.cos(a)*v*(large?1.86:2.16),z=r+Math.sin(a)*v*(large?1.1:.86);
        if(!inPatch(under,x,z))continue;
        const q=(.67+.47*rnd())*(1-v**2*.32),H=q*height;
        if(!large||i%5===0)blades(x,z,H*.72,.76+.228*rnd());
        else card(new Vec(z,H*.619,-x),.768+q*.223,H*1.336,rnd()*6.28,.151+rnd(),12,
          color(pick(tones),.69+H*.62),jitter()*3.6,'Understory')
      }
    }
    // Clipped shrubs at the two ends of the auditorium threshold.
    for(const [x,z,radius] of [[250.53,-21.91,.936],[251.02,22.05,.824],[250.64,-9.39,.878]]){
      for(let j=0;j<186;j++){
        const a=2.399*j,k=2*(j+.5)/186-1,d=Math.sqrt(1-k*k),h=.918+radius*k;
        const p=new Vec(z+Math.sin(a)*d*radius,h*.87,-x-Math.cos(a)*d*radius);
        card(p,.551,.484,Math.PI/2-a,.519+k*.69,12,color(pick(green),.464+.58*h),jitter(),'Understory')
      }
    }
    rnd=studyRandom(61739);
    const [cs,cr]=data.center;
    for(const side of [0,Math.PI])for(let j=0;j<64;j++){
      const a=side-.535+1.07*j/63;
      const tones=pick([lime,late,forest,green,green]);
      for(let k=0;k<11;k++){
        const rad=14.34+k*.448+.23*jitter(),angle=a+.03*jitter();
        const x=cr+Math.cos(angle)*rad,z=-cs-Math.sin(angle)*rad;
        const height=3.836+noise(x*.7,z*.63)*.318+noise(x*.384,z*.424)*.293;
        for(let i=0;i<4;i++){
          const w=.771+rnd()*.694;
          card(new Vec(x,i===2?3.331+.152*jitter():height+.32*jitter(),z),w,w,angle+1.25*i,.39+i*.51,
             i%2?6:12,color(pick(tones),.83+rnd()*.45),rnd()*6.28,'Arbor planting')
        }
        if(k===0&&rnd()<.71){
          const fall=.28+rnd()*.993;
          for(let t=.1;t<fall;t+=.138){
            const w=.689-.231*t;
            card(new Vec(x+.15*jitter(),3.73-t,z+.15*jitter()),w,w*1.33,
               1.57+angle,jitter()*.32,6+Math.floor(rnd()*3),
               color(pick(tones),.86),jitter(),'Arbor planting')
          }
        }
      }
    }
    // Library courts and the gap between the two buildings.
    for(const [j,[s,r]]of screens.apron.entries()){
      walls=screens.court[j];baseX=r;baseZ=-s;
      rnd=studyRandom(70531+j*19);
      broadleaf(new Vec(r,.027,-s),.188,8.747+j*.327,j*2.34,j===1?'ginkgo':'deciduous')
    }
    walls=null;
    // Bamboo and privet frame the view across the path to Guoxue.
    for(const [s0,r0,s1,r1] of [[282.39,245.66,282.47,260.76],[303.42,244.91,303.48,263.78],
         [301.42,272.96,301.92,275.36],[285.34,272.79,284.93,275.42]]){
      rnd=studyRandom(s0*119);
      const n=Math.ceil(Math.hypot(s0-s1,r0-r1)*81);
      for(let j=0;j<n;j++){
        const t=rnd(),s=s0+(s1-s0)*t+.48*jitter(),r=r0+(r1-r0)*t+.83*jitter();
        const h=.31+rnd()*(1.12+.133*Math.sin(s+r)),color0=r0<260&&s0>300?pick([0x577527,0x8a9033,0x985141,0x985730]):pick([0x4c632d,0x647f42,0x779343]);
        const v=j%2?0:Math.sign(292-s)*.586;
        card(new Vec(r,h,-s-v),.521,.493,rnd()*6.28,.187+.982*rnd(),12+(j%2),color(color0,.67+h*.41),rnd()*5,'Reading hedges')
      }
    }
    // Clip each hedge to the parking line instead of extruding identical
    // polyhedra. Alternating cards catch light on the tips and the sides.
    rnd=studyRandom(700967);
    for(const [[s0,r0],[s1,r1]] of data.district.chongde.hedges){
      const length=Math.hypot(s1-s0,r1-r0),angle=Math.atan2(r1-r0,s1-s0);
      const dx=(s1-s0)/length,dz=(r1-r0)/length,y=r0>105?.684:.883;
      const tones=[0x638032,0x809d3e,0x768d42,0x507332,0x839546];
      for(let i=0;i<Math.ceil(length*84);i++){
        const t=(i*.61803398875)%1,top=i%5>=3,sg=i%2?1:-1;
        const v=top?jitter()*.819:sg*(.404+jitter()*.074);
        const s=s0+(s1-s0)*t-dz*v,r=r0+(r1-r0)*t+dx*v;
        const h=top?y+.069*jitter():.137+rnd()*(y-.231);
        const p=new Vec(r,h,-s),w=.339+.093*rnd(),light=.667+.571*h/y;
        const id=12+Number(rnd()>.531);
        for(let j=0;j<2;j++)card(p,w,w*.953,
          j?rnd()*6.28:Math.PI/2-angle,top?1.286+jitter():.192+.47*jitter(),
          id,color(pick(tones),light+.27*jitter()),jitter()*5.41,'Chongde hedge')
      }
    }
    // Let uneven patches of ivy climb the west return by the glazing.
    const m=data.district.chongde.lobby.coordinates[0],p=m[11],q=m[12];
    for(let i=0;i<9;i++){
      const axis=.045+.024*i;
      const high=5.27+6.13*Math.abs(Math.sin(i*1.471));
      for(let j=0;j<high*8;j++){
        const y=.37+j*.114,v=axis+.012*Math.sin(y*1.872+i*3.21)+.018*jitter(),
              x=p[0]+(q[0]-p[0])*v+.247,z=p[1]+(q[1]-p[1])*v-.251;
        card(new Vec(z,y,-x),.576,.563,2.418+.661*jitter(),.16+jitter(),12+Math.floor(2*rnd()),
           color(pick([0x475e2e,0x7e772e,0x934a33,0xa3412e]),.74+rnd()*.473),jitter()*3.442,'Chongde ivy')
      }
    }
    // Two clipped evergreens above the planters on the court side.
    for(const t of data.residence.steps.filter(t=>t.key==='d3'||t.key==='d4')){
      const dir=t.key==='d3'?1:-1,u=dir*(t.width/2+6.54)*.5;
      const [a,b]=t.unit,[s,r]=t.center,v=2.669;
      rnd=studyRandom(88781+t.house);
      const p=new Vec(r+b*u+a*v,t.top+.157,-s-a*u+b*v);
      const q=point(p,0,1.327,0);
      branch([p,point(p,.05,.533,.053),q],[.071,.057,.032],0x675343,6,'Trunks');
      const leaves=[0x3f6423,0x5c7621,0x577224,0x60812c,0x64892a];
      for(let j=0;j<329;j++){
        const dz=j/164-1,R=.786*Math.sqrt(1-dz*dz);
        const at=point(q,R*Math.cos(2.4*j),.789*dz,R*Math.sin(2.4*j));
        card(at,.479,.39,rnd()*6.28,.31+1.089*rnd(),12+j%2,
          color(pick(leaves),.872+dz*.29),rnd()*5.9,'Arbor planting')
      }
      cluster(q,1.299,1.271,0x405622,3,39,.881)
    }
    // Beyond the former southwest gate, the trees are seen in silhouette
    // against the far buildings and above the retaining wall. Use the same
    // leaf atlas as the near avenue but a smaller number of branch tips.
    for(const s of [983.87,1017.86])for(let i=0;i<23;i++){
      const r=s<1000?-63-i*6.424:112-i*12.883;
      rnd=studyRandom((s<1000?8179:8827)+i*13);
      const p=new Vec(r,.034,-s),wood=pick(woodColors);
      const crown=trunk(p,.164+.078*rnd(),3.469+rnd()*1.244,wood);
      const hue=pick([green,green,lime,amber,gold,forest]),top=7.354+1.715*rnd();
      const peak=point(p,jitter(),top,jitter());
      crown.completeStem([lerp(crown,peak,.56),peak],[.096,.023]);
      for(let j=0;j<9;j++){
        const a=j*2.3996+.32*jitter()+i,span=2.868-.676*(j/9)+.767*jitter();
        const base=lerp(crown,peak,.51*j/9);
        const end=point(p,span*Math.cos(a),top-2.047+2.634*j/10+jitter(),span*Math.sin(a));
        const joint=lerp(base,end,.594);
        joint.y+=.517*jitter();
        branch([base,joint,end],[.084,.06,.018],wood,5);
        cluster(end,2.17,1.613,pick(hue),hue===gold?0:3,11,.864+.17*j/9);
        const bud=point(joint,-.883*Math.sin(a),1.073+rnd(),.846*Math.cos(a));
        shoot(joint,bud,.034,wood,.21);
        cluster(bud,1.793,1.567,pick(hue),3,8,.921)
      }
      cluster(peak,2.37,1.789,pick(hue),3,14,1.105)
    }
  }
  function mesh(src,name,material,cast){
    const geo=new T.BufferGeometry();
    for(const [srcKey,key,n]of [['pos','position',3],['nor','normal',3],['uv','uv',2],['col','color',3]]){
      const a=src[srcKey],col=key==='color';
      const buf=ArrayBuffer.isView(a)?a:col?new Uint8Array(a):new Float32Array(a);
      geo.setAttribute(key,new T.BufferAttribute(buf,n,col||key==='normal'))
    }
    if(src.envelope)geo.boundingBox=new T.Box3(
      new T.Vector3().fromArray(src.envelope),new T.Vector3().fromArray(src.envelope,3));
    if(ArrayBuffer.isView(src.index))geo.setIndex(new T.BufferAttribute(src.index,1));
    else geo.setIndex(src.index);
    const obj=new T.Mesh(geo,material);obj.name=name;
    if(src.lod?.length&&src.lod.length<src.index.length*.96){
      // The far index buffer uses the diagonal between vertices 0 and 2.
      // Before switching away from the centre vertex collapse its arc to
      // that diagonal over 35 metres. Store only the extra radial distance.
      const low=ArrayBuffer.isView(src.lod)?src.lod:new geo.index.array.constructor(src.lod);
      const fold=src.fold||arc(geo.attributes.position.array,geo.attributes.normal.array,low);
      geo.setAttribute('fold16',new T.BufferAttribute(fold,1));
      reduced.set(obj,low)
    }
    obj.receiveShadow=true;obj.castShadow=cast;scene.add(obj);objects.push(obj);return obj
  }
  if(cached){
    if(grown)detail.extend(grown.sprigs);
    for(const {meshes,sprigs} of cached){
      for(const [name,arrays,isWood]of meshes){
        const obj=mesh(arrays,name,isWood?woodMat:leaf.material,true);
        if(isWood)wood.push(obj)
      }
      detail.extend(sprigs)
    }
    if(grown)for(const [name,arrays,isWood] of grown.meshes){
      const obj=mesh(arrays,name,isWood?woodMat:leaf.material,isWood||!/^(Understory|Ground cover)/.test(name));
      if(isWood)wood.push(obj)
    }
    delete cached.centre;
    delete window.campusGroves16;
    cached.length=0
  }
  detail.pack();leaf.releaseMask();
  for(const [key,v] of trunks)wood.push(mesh(pack(v),key,woodMat,true));
  trunks.clear();
  for(const [key,v]of cards)mesh(pack(v),key,leaf.material,!/^(Understory|Ground cover)/.test(key));
  cards.clear();
  const sum=arr=>arr.reduce((n,m)=>m+n,0);
  const report={total:grid.length,covered:sum(grid),center:sum(grid.filter((_,k)=>k%24===12))};
  return {
    cover:()=>report,clock:leaf.clock,leaf,detail,reduced,
    layers(show,season,neutral,arbor){
      leaf.season.value=season?1:0;
      detail.enabled(show&&season);
      for(const obj of objects)obj.visible=show&&(arbor||!obj.name.startsWith('Arbor planting'));
      for(const obj of wood)obj.material=season?woodMat:neutral
    }
  }
}
function treeBark(T){
  const ctx=painted('bark',reliefBark16);
  const map=paintMap(T,ctx,true);
  const bark=new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.0146,vertexColors:true,side:T.DoubleSide,roughness:.99});
  // Keep vertical fissures legible in the shade. Integer U repeats close
  // the seam of the trunk. Fade short fibres before they become subpixel.
  bark.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      float grainWeight=1.-smoothstep(2.7,9.6,length(vViewPosition));
      vec2 uv=vMapUv, dx=dFdx(uv), dy=dFdy(uv);
      if(grainWeight>0.){
        float base=sampledDiffuseColor.g;
        vec3 fine=textureGrad(map,uv*vec2(3.,1.42)+vec2(.435,.701),dx*vec2(3.,1.42),dy*vec2(3.,1.42)).rgb;
        float p=base+.48*(fine.g-.435);
        float seam=1.-smoothstep(.25,.383,p);
        float fibre=smoothstep(.494,.602,p)-smoothstep(.602,.746,p);
        float pale=smoothstep(.012,.115,fine.g-fine.r);
        float hard=(.62*fine.g+.882+.26*(base-.397))-.304*seam+.164*fibre;
        vec3 rough=diffuseColor.rgb*vec3(.978,1.023,1.004)*hard;
        rough+=vec3(.026,.031,.016)*pale+vec3(.004,.0047,.004)*fibre;
        diffuseColor.rgb=mix(diffuseColor.rgb,rough,grainWeight);
      }
    `)
  };
  return bark
}
