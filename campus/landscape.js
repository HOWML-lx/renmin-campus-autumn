/* The same surveyed-plan frame is used by the kerbs, ground shading and soil.
   Surface materials, joint widths, paint and the planting are interpretations. */
// Many leaves, tufts and probes share the same immutable GeoJSON polygons.
// Index all boundary crossings by northing. Parity includes holes and islands.
const patchTests=new WeakMap();
function indexPolygons(type,coordinates){
  const rows=new Map(),band=y=>Math.floor(y/4);
  for(const poly of type==='MultiPolygon'?coordinates:[coordinates])for(const path of poly){
    for(let i=0,j=path.length-1;i<path.length;j=i++){
      const [a,b]=path[i],[c,d]=path[j];
      if(b===d)continue;
      for(let k=band(Math.min(b,d));k<=band(Math.max(b,d));k++){
        if(!rows.has(k))rows.set(k,[]);
        rows.get(k).push(a,b,c,d)
      }
    }
  }
  return (x,y)=>{
    const edges=rows.get(band(y));
    if(!edges)return false;
    let inside=false;
    for(let j=0;j<edges.length;j+=4){
      const a=edges[j],b=edges[j+1],d=edges[j+3];
      if((b>y)!==(d>y)&&x<(edges[j+2]-a)*(y-b)/(d-b)+a)inside=!inside
    }
    return inside
  }
}
function inPatch(g,s,r){
  if(!patchTests.has(g))patchTests.set(g,indexPolygons(g.type,g.coordinates));
  return patchTests.get(g)(s,r)
}
function eachEdge(lines,fn){
  for(const p of lines)for(let j=1;j<p.length;j++){
    const [a,b]=p[j-1],[s,r]=p[j];
    const len=Math.hypot(s-a,r-b);
    if(len>.004)fn(a,b,(s-a)/len,(r-b)/len,len)
  }
}
function buildLandscape({T,scene,data,group,push,box,rod,E,contacts},finishes){
  const P=data.paint,L=data.layers,d=data.dims,random=studyRandom(26404);
  const pick=a=>a[Math.floor(random()*a.length)];
  const noise=terrainNoise(62953);
  const [cs,cr]=data.center;
  const granite=[0xb5b0a9,0xcac1b7,0xc3b9b2,0xd1cbc5,0xbcb8b0,0xb9b3ae];
  // Solid edging touches the grass. All openings at path intersections are
  // calculated by the Python plan builder before subdividing into pavers.
  for(const [key,g,width,height] of [['edge','Edging',.176,.068],['roadEdge','Edging',.185,.099],
      ['sideEdge','extra',.117,.051],['restEdge','Patio edging',.153,.08]]){
    group(g);
    eachEdge(P[key],(s,r,dx,dy,len)=>{
      if(key==='roadEdge'&&s>126&&s<140&&Math.abs(dy)>.9)return;
      const a=-Math.atan2(dy,dx),n=Math.ceil(len/.766),l=len/n;
      for(let j=0;j<n;j++){
        const t=(j+.5)*l,x=s+t*dx,y=r+t*dy;
        box(x,y,-.045,l-.005,width,.045+height,pick(granite),a)
      }
      if(len>1.8)box(s+.5*len*dx,r+.5*len*dy,-.032,len,width-.022,height+.024,0x77706e,a);
      if(key==='edge'&&s>6&&len>5){
        // Thin flush granite gutter, on the path side.
        const sign=inPatch(L.paving,s+.5*len*dx-.32*dy,r+.5*len*dy+.32*dx)?1:-1;
        const u=s+.5*len*dx,v=r+.5*len*dy;
        for(const [shift,width,y,c]of [[.18,.182,.0133,0x999198],[.246,.027,.0148,0xcac5bc]]){
          box(u-sign*dy*shift,v+sign*dx*shift,.009,len,width,y-.009,c,a)
        }
      }
    })
  }
  // Road paint at the eastern crossing is visible in the walking footage.
  // Distances between markings are approximate. They never change the walk area.
  const lines=roadInk16(T,'Road paint',(tag,g,m)=>{
    const item=new T.Mesh(g,m);item.receiveShadow=true;item.name=tag;
    scene.add(item);return item
  });
  for(const r of [-1.432,-1.23])lines.stripe(-53.3,r,.01284,33.2,.083,0xffc953);
  for(const [mx,mr,offset] of [[-31.32,-6.35,-.101],[-30.99,4.3,.18]]){
    for(let k=-4;k<=4;k++){
      lines.stripe(mx+k*.95,mr,.01291,.434,2.85,k%2?0xe1dcd7:0xefebe1,offset)
    }
  }
  for(const [x,r,angle,len] of [[-26.876,-5.98,-.101,9.4],[-26.722,2.76,.178,7.45]]){
    for(const i of [0,.19])lines.stripe(x+.1+i,r,.01295,.092,len,0xf4be43,angle)
  }
  const roadPaint=lines.add();
  // Static baked ground occlusion. Secondary UVs measure one texel per 12.5 cm.
  // It is applied to indirect light; direct shadows still come from the sun.
  const ao=paper(2048,1024);ao.fillStyle='#fff';ao.fillRect(0,0,2048,1024);
  ao.setTransform(8,0,0,8,640,512);
  function shadow(s,r,size,alpha){
    const g=ao.createRadialGradient(s,r,.01,s,r,size);
    g.addColorStop(0,'rgba(0,0,0,'+alpha+')');
    g.addColorStop(.43,'rgba(0,0,0,'+alpha*.38+')');g.addColorStop(1,'rgba(0,0,0,0)');
    ao.fillStyle=g;ao.fillRect(s-size,r-size,size*2,size*2)
  }
  function outline(lines,width,strength){
    ao.strokeStyle='rgba(0,0,0,'+strength+')';ao.lineWidth=width;ao.lineJoin='round';
    for(const p of lines){
      ao.beginPath();ao.moveTo(...p[0]);
      for(let j=1;j<p.length;j++)ao.lineTo(...p[j]);ao.stroke()
    }
  }
  for(const shape of [L.hedge.coordinates,P.edge,P.roadEdge,...L.supports.coordinates]){
    outline(shape,.42,.127);outline(shape,.24,.33)
  }
  for(let i=0;i<540;i++)shadow(12+random()*54,pick([-1,1])*(6.84+random()*3),1.27,.135);
  for(const sign of [-1,1]){
    for(const s of [-17,6,26,46,65,106,123])shadow(s,sign*(s<7?11.85:7.7),.71,.93);
    shadow(E-3.55,sign*4.28,.83,.71)
  }
  for(const contact of contacts)shadow(...contact);
  const plain=paper(2048,1024);plain.drawImage(ao.canvas,0,0);
  for(const [s,r,R,h,kind]of data.planting){
    shadow(s,r,2.53+R*4.3,.57);shadow(s,r,1.17+R,.91);
    shadow(s,r,R*1.9,.95)
  }
  for(let j=0;j<3450;j++){
    const s=random()*240-75,r=random()*94-47;
    if(!inPatch(L.paving,s,r)&&!inPatch(P.asphalt,s,r))shadow(s,r,1.33+random()*2.48,.134)
  }
  const groundMap=paintMap(T,ao,false,true),bareMap=paintMap(T,plain,false,true);
  const groundMats=[];
  for(const m of finishes.floors){
    const a=m.geometry.attributes.position,uv=[];
    for(let i=0;i<a.count;i++)uv.push((80-a.getZ(i))/256,(64-a.getX(i))/128);
    m.geometry.setAttribute('uv1',new T.Float32BufferAttribute(uv,2));
    m.material.aoMap=groundMap;m.material.aoMapIntensity=1;
    groundMats.push(m.material);
  }
  groundMap.channel=bareMap.channel=1;
  // Fallen leaves are small mesh fans with individual veins, curved edges
  // and a folded centre. They can be inspected from above or from ground level.
  const autumn=[0xffc121,0xffb52b,0xfdbf1d,0xffdb34,0xffc33d,0xfc8a1c,0xea5815,0xfe9e18,0xedbd4f,0xb6702f];
  const buffers={pos:[],col:[],index:[]};
  function fan(s,r,y,size){
    const a=random()*6.28,c=Math.cos(a)*size,v=Math.sin(a)*size;
    const tint=new T.Color(pick(autumn)),lift=.018+.18*random();
    const {pos,col,index}=buffers,k=pos.length/3;
    function put(u,w,z,f){
      pos.push(r+u*c-v*w,y+size*z,-s-u*v-c*w);col.push(tint.r*f,tint.g*f,tint.b*f)
    }
    put(0,-.2,0,.73);put(-.451,.122,lift,.82);put(-.414,.374,lift*.58,.99);
    put(-.18,.528,lift*.24,1.06);put(.034,.418,lift*.58,.96);
    put(.16,.53,lift*.54,.84);put(.378,.38,lift*.72,1);put(.453,.127,lift,.84);
    put(.051,-.12,.05,.93);put(-.09,-.523,.03,.72);
    for(let j=1;j<7;j++)index.push(k,k+j,k+j+1);
    index.push(k,k+8,k+9)
  }
  function scatter(s,r,small=false){
    if(Math.hypot(s-cs,r-cr)<9||inPatch(L.rest,s,r)||inPatch(L.hedge,s,r)||inPatch(L.steps,s,r))return;
    const inside=inPatch(L.paving,s,r)||inPatch(P.asphalt,s,r);
    if(!inside&&inPatch(L.side,s,r))return;
    const h=inside?.018:-.021;
    const scale=(small?.062:.093)+Math.pow(random(),1.5)*(small?.051:.078);
    fan(s,r,h+random()*.005,scale)
  }
  for(let i=0;i<1230;i++){
    const r=12*random()-6,s=5+random()*66;
    if(noise(r*.35,s*.45)+.3-random()*.78<-.375)continue;
    scatter(s,r)
  }
  for(const key of ['edge','roadEdge']){
    eachEdge(P[key],(s,r,dx,dy,len)=>{
      if(Math.abs(r)>26)return;
      const n=Math.ceil(len*(key==='edge'?16:1.8));
      for(let i=0;i<n;i++){
        const step=random()*len,u=s+dx*step,v=r+dy*step;
        const b=(.124+random()**2.1*.835)*(random()>.44?1:-1);
        if(noise(u*.32,v*.44)+.41<random()*.69)continue;
        scatter(u+dy*b,v-dx*b)
      }
    })
  }
  for(let i=0;i<980;i++){
    const s=-44+random()*195,r=(random()-.5)*36;
    scatter(s,r,true)
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(buffers.pos,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(buffers.col,3));
  geo.setIndex(buffers.index);flatNormals16(T,geo);
  const litter=new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));
  litter.receiveShadow=true;litter.name='Fallen ginkgo leaves';scene.add(litter);
  return {layers(trees,color){
    roadPaint.visible=color;
    litter.visible=trees&&color;
    for(const m of groundMats)m.aoMap=trees?groundMap:bareMap
  }}
}
