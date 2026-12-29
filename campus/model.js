/* Right-handed scene in meters. [s, r] maps to [r, y, -s]. */
function makeCampus(canvas,data){
  const build=assembleCampus16(canvas,data);
  build.next();return build.next().value
}
function* assembleCampus16(canvas, data) {
  const T=THREE, L=data.layers, d=data.dims, E=data.hallEnd;
  const mark=v=>typeof runtime16!=='undefined'&&runtime16.mark(v);mark('begin');
  const viewOptions=new URLSearchParams(location.search);
  // Positions, routing and seam keys remain Float32. The live player can
  // stream unit normals and linear colours in half the usual memory.
  const compact=!viewOptions.has('fullPrecision');
  const Normal17=compact?Int16Array:Float32Array;
  const Color17=compact?Uint16Array:Float32Array;
  const normalScale=compact?32767:1,RGB=compact?65535:1;
  const {renderer,clip}=campusDevice16(T,canvas,viewOptions);
  let quality=campusVideo16.initial(viewOptions),graphics=campusVideo16.tiers[quality];
  const album=viewOptions.has('album17');
  if(album)graphics={...campusVideo16.tiers.ultra,ao:40,sprigs:39,
    shadow:84,sight:1.37,sharp:.084,near:6144,far:4608,album:true};
  // Ultra can resolve leaf edges above native CSS resolution even on a
  // 1x display. Never downscale a high-DPI device to fund supersampling.
  const pixelRatio=()=>{
    const base=Math.min(devicePixelRatio,graphics.cap)*graphics.scale;
    if(quality!=='ultra'||viewOptions.has('studio')||viewOptions.has('nativeScale'))return base;
    const pixels=Math.max(1,canvas.clientWidth*canvas.clientHeight);
    return Math.max(base,Math.min(1.36,Math.sqrt(5540000/pixels)))
  };
  renderer.setPixelRatio(pixelRatio());
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(61,1,.065,1260);
  const view=campusView16(T,scene,camera,viewOptions);
  scene.background=new T.Color(0xcddfea);
  // Sun and skylight are artistic presets. Keep one shared direction vector
  // for the sky, the foliage and the ray pass when switching presets.
  const sunlight={
    day:[-.91,.84,.27,4.3,1.63,0xffe4b6],
    late:[-.50,.618,-.906,4.65,1.64,0xffd490],
    dawn:[-.379,.344,.968,5.37,1.643,0xffcb89],
    dusk:[-.291,.264,-.966,5.411,1.438,0xffb66d]
  };
  const sunward=new T.Vector3();
  scene.fog=new T.FogExp2(0xa8cbf6,.00465);
  const sky=buildAutumnSky(T,sunward);scene.add(sky);
  const sun=new T.DirectionalLight();
  sun.target.position.set(0,0,-67);
  const bounce=new T.HemisphereLight(0xb7c4ff,0xffddba);
  let timeOfDay17='day';
  function illuminate(key){
    timeOfDay17=key;
    const [x,y,z,light,ambient,color]=sunlight[key];
    sunward.set(x,y,z).normalize();
    sun.position.copy(sun.target.position).addScaledVector(sunward,232);
    if(scene.fog)scene.fog.color.set(({late:0xe8d4bf,day:0xbfd6f3,dawn:0xf1d3b8,dusk:0xe2b7a5})[key]);
    bounce.color.set(({late:0xb2c6f3,day:0xbbd1f9,dawn:0xc8cce5,dusk:0xb0bcdc})[key]);
    bounce.groundColor.set(({late:0xffceb1,day:0xf5d9b5,dawn:0xffd7b1,dusk:0xf9b898})[key]);
    sun.intensity=light;bounce.intensity=ambient;sun.color.set(color);
    renderer.shadowMap.needsUpdate=true
  }
  illuminate('day');
  scene.add(sun,sun.target,bounce);
  const shade=campusShadows16(T,renderer,scene,sun,sunward,album);
  shade.quality(graphics);
  const rand=studyRandom(9143);
  // Merge static geometry once. Hiding a group also removes its shadows.
  const parts={}, meshes={}, mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.92,side:T.DoubleSide});
  let group='fixed';
  // Reserve the last measured capacity of each batch. A newly edited
  // building can still grow normally and capacity never controls counts.
  const record=window.siteMetrics16={fixed:{},panels:[],cursor:0};
  const capacity=viewOptions.has('growBuffers')?null:window.CAMPUS_CAPACITY;
  function parcel(){
    const [v,t]=capacity?.fixed[group]||[0,0];
    return {pos:v?new Float32Array(v):empty,norm:new Normal17(v),
      col:new Color17(v),index:t?new Uint32Array(t):emptyIndex,used:0,cursor:0}
  }
  const axisY=new T.Vector3(0,1,0);
  // Write directly to single-precision vertex buffers. Each parcel grows
  // independently. There are no boxed arrays for 30+ million vertices.
  const buildMatrix=new T.Matrix4(),buildNormal=new T.Matrix3(),qY=new T.Quaternion();
  const pivot=new T.Vector3(),extent=new T.Vector3(),tone=new T.Color();
  const swatches=new Map();
  const beds16=planterList16();
  function grow(buf,n){
    if(buf.length>=n)return buf;
    const out=new buf.constructor(Math.max(n,buf.length*2,240));
    out.set(buf);return out
  }
  const empty=new Float32Array(0),emptyIndex=new Uint32Array(0);
  // The fixed-colour path reads position and normal only. Parametric
  // cylinders repeat their cap centres for UVs. Shrubs use a smooth
  // radial normal instead of the twenty independent triangle normals.
  // Compact just those templates and retain the original face order.
  const sharedHeads=new WeakMap(),smoothHeads=new WeakMap();
  function head(geo,shrub){
    const pool=shrub?smoothHeads:sharedHeads;
    if(pool.has(geo))return pool.get(geo);
    const xyz=geo.attributes.position.array,normal=geo.attributes.normal.array;
    const index=geo.index?.array,ids=new Map(),p=[],n=[],order=[];
    for(let q=0,len=index?index.length:xyz.length/3;q<len;q++){
      const i=index?3*index[q]:3*q;
      const key=xyz[i]+' '+xyz[i+1]+' '+xyz[i+2]+
        (shrub?'':' '+normal[i]+' '+normal[i+1]+' '+normal[i+2]);
      let id=ids.get(key);
      if(id===undefined){
        id=ids.size;ids.set(key,id);
        p.push(xyz[i],xyz[i+1],xyz[i+2]);
        n.push(normal[i],normal[i+1],normal[i+2])
      }
      order.push(id)
    }
    const pack=p.length<xyz.length?{
      attributes:{position:{array:Float32Array.from(p)},normal:{array:Float32Array.from(n)}},
      index:{array:ids.size<65536?Uint16Array.from(order):Uint32Array.from(order)}
    }:geo;
    pool.set(geo,pack);return pack
  }
  function push(geo,color,xyz=[0,0,0],size=[1,1,1],rotation=0){
    const part=parts[group]??=parcel();
    const q=typeof rotation==='number'?qY.setFromAxisAngle(axisY,rotation):rotation;
    const m=buildMatrix.compose(pivot.fromArray(xyz),q,extent.fromArray(size)).elements;
    const a=buildNormal.getNormalMatrix(buildMatrix).elements;
    let c=swatches.get(color);
    if(!c){
      c=typeof color==='number'?new T.Color(color):tone.copy(new T.Color(color));
      if(typeof color==='number')swatches.set(color,c)
    }
    const shrub=(geo===round||geo===soft)&&beds16.bush(group,color,xyz,size,rotation);
    if(group!=='Arbor - provisional'&&
       (shrub||geo.type==='CylinderGeometry'||geo.type==='IcosahedronGeometry'&&geo.parameters.detail>0))
      geo=head(geo,shrub);
    const idx=geo.index?.array,p=geo.attributes.position.array,n=geo.attributes.normal.array;
    // The original arbor is non-indexed. Keep its vertex order exactly.
    const preserve=group==='Arbor - provisional',off=part.used/3;
    const count=idx?idx.length:p.length/3,vertices=preserve?count:p.length/3;
    if(!preserve){
      const out=part.index=grow(part.index,part.cursor+count);
      if(idx)for(let i=0;i<count;i++)out[part.cursor++]=off+idx[i];
      else for(let i=0;i<count;i++)out[part.cursor++]=off+i
    }
    const end=part.used+3*vertices;
    const b=part.pos=grow(part.pos,end),u=part.norm=grow(part.norm,end),col=part.col=grow(part.col,end);
    for(let i=0,k=part.used;i<vertices;i++,k+=3){
      const j=preserve&&idx?3*idx[i]:i*3;
      const x=p[j],y=p[j+1],z=p[j+2];
      b[k]=m[0]*x+m[4]*y+m[8]*z+m[12];
      b[k+1]=m[1]*x+m[5]*y+m[9]*z+m[13];
      b[k+2]=m[2]*x+m[6]*y+m[10]*z+m[14];
      const X=shrub?x:n[j],Y=shrub?y:n[j+1],Z=shrub?z:n[j+2];
      const dx=a[0]*X+a[3]*Y+a[6]*Z,dy=a[1]*X+a[4]*Y+a[7]*Z,dz=a[2]*X+a[5]*Y+a[8]*Z;
      const inv=normalScale/(Math.sqrt(dx*dx+dy*dy+dz*dz)||1);
      u[k]=dx*inv;u[k+1]=dy*inv;u[k+2]=dz*inv;
      const fill=(shrub?.531+.265*y:1)*RGB;
      col[k]=Math.min(RGB,c.r*fill);col[k+1]=Math.min(RGB,c.g*fill);col[k+2]=Math.min(RGB,c.b*fill)
    }
    part.used=end
  }
  const cube=new T.BoxGeometry(), round=new T.IcosahedronGeometry(1,0),soft=new T.IcosahedronGeometry(1,1);
  const pole=new T.CylinderGeometry(.7,1,1,8),cyl=new T.CylinderGeometry(1,1,1,14);
  function box(s,r,y,ds,dr,h,c,a=0){push(cube,c,[r,y+h/2,-s],[dr,h,ds],a)}
  function rod(s,r,y,h,radius,c){push(cyl,c,[r,y+h/2,-s],[radius,h,radius])}
  function limb(a,b,radius,c){
    const v=new T.Vector3(...a),end=new T.Vector3(...b),dir=end.clone().sub(v),len=dir.length();
    push(pole,c,v.lerp(end,.5).toArray(),[radius,len,radius],new T.Quaternion().setFromUnitVectors(axisY,dir.normalize()))
  }
  function poly(geometry,h,c,base=0){
    if(h&&c!==null)view.solid(geometry,h,base);
    const shapes=[];
    for(const rings of (geometry.type==='MultiPolygon'?geometry.coordinates:[geometry.coordinates])){
      const make=ring=>ring.slice(0,-1).map(([s,r])=>new T.Vector2(r,s));
      const shape=new T.Shape(make(rings[0]));
      shape.holes=rings.slice(1).map(v=>new T.Path(make(v)));
      shapes.push(shape)
    }
    const geo=h?new T.ExtrudeGeometry(shapes,{depth:h,bevelEnabled:false}):new T.ShapeGeometry(shapes);
    geo.rotateX(-Math.PI/2);geo.translate(0,base,0);if(c===null)return geo;push(geo,c);geo.dispose()
  }
  group='ground';
  // Keep the distant ground below the floor slab of the deepest light well.
  box(463,101,-Math.max(4.39,data.west.b1.depth+1.03),2183,1650,.11,0x789044);
  const P=data.paint;
  // Cut out the pond footprint before lowering the garden waterline.
  const lawn=poly({type:'Polygon',coordinates:[
    [[-592,-705],[1521,-705],[1521,925],[-592,925],[-592,-705]],
    data.baijia.water.coordinates[0],data.youyi.well.coordinates[0],...data.west.wells.map(g=>g.coordinates[0])]},0,null,-.024);
  const paving=poly(P.granite,0,null,.012),asphalt=poly(data.phase16?.road||P.asphalt,0,null,.012),brick=poly(P.brick,0,null,.012);
  for(const b of data.blocks.concat(data.youyi.houses.filter(h=>h.attached))){
    if(b.phase07||b.phase12||b.quarter)continue;
    group=b.name+' '+b.id.replace('/','-');
    if(b.outer==='roof'){
      // The mapped four corners on this building trace the roof drip line.
      const m=data.district.century;
      poly(m.crown,.19,0xced0c9,m.top-.19)
    }
    for(const part of b.parts||[b]){
      const geom={type:'Polygon',coordinates:part.coords};
      const body=b.phase08&&b.authored==='residence7'?residenceDiningShell(data.residence).body:geom;
      if(b.porch16){
        const {base,height}=b.porch16;
        poly(base,height,0x827c74);
        poly(body,part.height-height,0xb1aaa0,height);continue
      }
      if(b.phase11){
        const y=data.youyi;
        const volume=b.key==='lide'?y.tower:b.key==='resLide'?y.dorm:b.key==='df2'?y.df2:null;
        poly(b.podium,b.lintel,b.tone);
        poly(volume?volume.top:geom,b.height-b.lintel,b.tone,b.lintel);
        if(volume)poly(volume.returnWall||volume.rear,volume.sideHeight-b.lintel,b.tone,b.lintel);
        continue
      }
      if(b.phase10){
        const c=b.key==='eastFood'?0x918e84:b.key.startsWith('red')?0xcd8774:
          b.key.startsWith('feng')?0xc78876:0xaaa79d;
        poly(b.podium,b.lintel,c);
        poly(geom,b.height-b.lintel,c,b.lintel);continue
      }
      if(b.phase09){
        const c=b.key==='northFood'?0xb57758:b.key==='parcels'||b.key==='service'?0x666563:
          b.key==='yi1'?0x984539:b.key==='jing22'?0xd2bc98:b.key.startsWith('yi')?0xeacdb0:0xce846f;
        if(b.arches){
          poly(b.arches.base,b.arches.head,c);
          poly(geom,b.height-b.arches.head,c,b.arches.head)
        }else poly(geom,b.height,c);
        poly(geom,.32,0xb3aea2,b.height);continue
      }
      poly(body,part.height,b.id==='relation/7568147'?0x8a8382:
          b.authored?({newLibrary:0x878984,guoxue:0x86847d,century:0xbfbcb3,ecology:0xac6758,swimming:0xc6ad83,
                       conference:0xabc1c6,westHall:0x918f92,eastHall:0x918f92,canteen:0xb7684b}[b.authored]||(b.phase08?0xc6bfaf:0xbab2a5)):0xc2b9a9);
      poly(geom,.32,0xb3aea2,part.height)
    }
  }
  group='extra';
  for(let i=0;i<d.step_count;i++){
    const len=5.45-d.step_run*i;
    box(E+.05-len/2,0,.012,len,9.6,d.step_rise*(i+1),0xdbd5c9)
  }
  const glass=campusGlass(T,scene,E);
  function setSun(key){
    if(!Object.hasOwn(sunlight,key))key='day';
    illuminate(key);
    // Roaming has two precomputed probe libraries. In the still renderer
    // each chosen sun gets its own freshly captured set.
    glass.invalidate(viewOptions.has('album17')?key:key==='dawn'?'day':key==='dusk'?'late':key);
    light?.reset()
  }
  const woodMat=treeBark(T);
  const api={T,woodMat,beds16,capacity,record,scene,data,rand,push,box,rod,limb,round,soft,poly,glass,group:name=>group=name,E,sunward,contacts:[]};
  const surrounds=buildArchitecture(api);
  const garden=buildGarden(api);
  group='Motto rock and hedges - estimate';
  poly(L.hedge,.068,0x68503c,.014);
  const entrance=buildEntrance(api);
  const finishes=buildFinishes(api,paving,lawn,asphalt,brick);
  mark("enter");const central=buildCentral(api);mark("central");
  glass.build();
  const hallLetters=paper(1024,320);
  hallLetters.font='bold 242px STXingkai,华文行楷,KaiTi,STKaiti,SimSun,serif';
  hallLetters.textAlign='center';hallLetters.textBaseline='middle';
  Array.from('求是楼').forEach((ch,i)=>campusType.text(hallLetters,ch,(i+.5)*1024/3,175,null,'#ffe19a'));
  const sign=campusType.build(T,hallLetters.canvas,4.32,1.23);
  const hallSign=new T.Mesh(sign.geometry,campusType.metal(T,'求是楼'));
  hallSign.name='求是楼';hallSign.position.set(0,5.28,-E+4.72);
  hallSign.castShadow=true;hallSign.receiveShadow=true;hallSign.userData.inscription=sign.inscription;
  scene.add(hallSign);
  group='Lamp posts - estimate';
  const obstacles=[[-54,6,.55,false],[E-3.55,4.28,.4,false],[E-3.55,-4.28,.4,false]];
  const globe=new T.SphereGeometry(1,24,15);
  function lamp(s,r){
    obstacles.push([s,r,.19,false]);
    rod(s,r,.01,5.65,.09,0xf1eee7);rod(s,r,.02,.52,.18,0xbdb9a8);
    rod(s,r,5.08,.48,.127,0x967148);
    for(const y of [.54,.636,5.04,5.16])rod(s,r,y,.043,y<1?.174:.143,0xbe965b);
    rod(s,r,.058,.14,.209,0x746753);
    for(let k=0;k<7;k++){
      const a=k*Math.PI/3,ds=k?.54*Math.cos(a):0,dr=k?.54*Math.sin(a):0,dh=k?.14:.53;
      limb([r,5.22,-s],[r+dr,5.36+dh,-s-ds],.037,0x885e34);
      rod(s+ds,r+dr,5.31+dh,.24,.048,0xae8041);
      rod(s+ds,r+dr,5.54+dh,.09,.137,0x967044);
      rod(s+ds,r+dr,5.607+dh,.038,.144,0xceb185);
      push(globe,0xffecc5,[r+dr,5.78+dh,-s-ds],[.198,.207,.198])
    }
  }
  for(const r of [-1,1])for(const s of [-17,6,26,46,65,106,123])lamp(s,r*(s<7?11.85:7.7));
  campusDetails(api,obstacles);
  const leaf=makeLeafLibrary(T,sunward);
  leaf.cutoff.value=graphics.sight;
  const light=autumnLight(T,renderer,sun,sunward,graphics,clip);
  const wind=autumnBreeze(T,scene,data.planting);
  // Compile the main shaders while the CPU is generating the grove. The
  // proxy uses the same programs as the Three r160 depth and colour
  // passes. It is never attached to the world or its collision geometry.
  function compileMaterials(list){
    const proxy=new T.Group();
    for(const m of list)proxy.add(new T.Mesh(cube,m));
    renderer.compile(proxy,camera,scene)
  }
  const warmTarget=new T.WebGLRenderTarget(2,2);
  const depth=options=>new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:leaf.map,...options});
  const shadows=[depth({side:T.BackSide}),depth({side:T.DoubleSide,alphaTest:leaf.material.alphaTest})];
  renderer.setRenderTarget(warmTarget);
  const savedFog=scene.fog;
  scene.fog=null;
  try{compileMaterials(shadows)}finally{scene.fog=savedFog}
  compileMaterials([leaf.material,woodMat,garden.floor.mat]);
  renderer.getContext().flush();
  const gardenFloor=buildLandscape(api,finishes);
  const skyline=viewOptions.has("noCity")?null:skyline17(T,scene);
  const horizon=viewOptions.has('noCity')?null:beyondCampus16(T,scene,data,window.CAMPUS_VIEW_16,leaf);
  const sod=turfFinish16(T,scene);
  const coating=finishSurfaces16(T,scene,mat,graphics,renderer.capabilities.maxTextureSize);
  horizon?.materials(sod,coating.map);
  // The reflected camera sees the far hedge and bamboo before the walker.
  // Attach their final shader variants before compiling the static scene.
  hedgeFaces16(T,scene,leaf);
  bambooShader16(scene.getObjectByName('09 / Bamboo leaves'),leaf);
  compileMaterials([mat]);renderer.compile(scene,camera);
  renderer.setRenderTarget(null);renderer.getContext().flush();
  const firstGrove=scene.children.length;
  mark('static');yield;
  mark("groveStart");const foliage=buildAvenue({...api,leaf,woodMat,obstacles,columns:finishes.columns});
  foliage.detail.range(graphics.sprigs);
  const grass=underfoot16(T,scene,leaf.clock);
  mark("groveEnd");
  for(const [name,p] of Object.entries(parts)){
    const geo=new T.BufferGeometry();
    for(const [attr,src] of [['position','pos'],['normal','norm'],['color','col']]){
      const buf=p[src];
      const view=buf.length>p.used*1.125?buf.slice(0,p.used):buf.subarray(0,p.used);
      geo.setAttribute(attr,new T.BufferAttribute(view,3,compact&&attr!=='position'))
    }
    if(p.cursor){
      const arr=p.index.subarray(0,p.cursor);
      geo.setIndex(new T.BufferAttribute(p.used/3<65535?new Uint16Array(arr):arr.length===p.index.length?arr:arr.slice(),1))
    }
    record.fixed[name]=[p.used,p.cursor];delete parts[name];
    const mesh=new T.Mesh(geo,mat);mesh.castShadow=!['ground','Crown cores','leaf litter','Dry fountain - level paving'].includes(name);mesh.receiveShadow=true;
    mesh.name=name==='fixed'?'East gate - estimate':name;
    if(name==='Dry fountain - level paving')glass.bindPaving(mesh,data.center);
    scene.add(mesh);meshes[name]=mesh
  }
  const neutral=new T.MeshStandardMaterial({color:0xf7f1e7,roughness:.95,side:T.DoubleSide});
  let treesShown=true,paint=true,rich=true,flutter=true;
  let running=true;
  function layers(trees,extra,fountain,arbor,color){
    running=fountain;paint=color;finishes.setStyle(color,neutral,extra);
    gardenFloor.layers(trees,color);entrance.style(color,neutral);surrounds.style(color,neutral);
    central.style(color,trees,neutral);glass.style(color,trees,arbor);
    hallSign.visible=color;
    horizon?.switch(color,trees);treesShown=trees;foliage.layers(trees,color,neutral,arbor);
    meshes['Library garden • pine trunks'].visible=trees;
    meshes.extra.visible=extra;
    meshes['Arbor - provisional'].visible=arbor;
    meshes['Patio edging'].visible=arbor;
    for(const [key,mesh] of Object.entries(meshes))mesh.material=color||['Dry fountain - level paving'].includes(key)?mat:neutral;
    garden.floor.wet.value=running?1:0;
    meshes['Dry fountain - level paving'].material=color?garden.floor.mat:mat;
    light?.reset();seams.refresh();
    renderer.shadowMap.needsUpdate=true;
  }
  // Keep framing stable as the sidebar/fullscreen changes the aspect ratio.
  // The earlier build locked the VERTICAL field to 61° on every monitor.
  let lens='normal',approach=0,plate=null;
  const horizontalFov=()=>360/Math.PI*Math.atan(Math.tan(camera.fov*Math.PI/360)*camera.aspect);
  function projectionForView(){
    const vertical=2*Math.atan(Math.tan(Math.PI*(lens==='near'?44:data.lens)/360)/camera.aspect)*180/Math.PI;
    const standard=lens==='wide'?61:Math.max(lens==='near'?24:33,Math.min(lens==='near'?43:58+approach*54,vertical));
    // Fit the source rectangle inside the current stage. The original pixels
    // keep their aspect ratio and centre. Avoid extreme distortion on phones.
    const shot=plate?.photo;
    let roll=0;
    camera.fov=standard;
    if(shot){
      const [w,h]=shot.size,full=Math.max(h,w/camera.aspect);
      const target=Math.min(113,2*Math.atan(.5*full/shot.focal)*180/Math.PI);
      camera.fov+=(target-standard)*plate.weight;
      roll=shot.roll*plate.weight
    }
    camera.updateProjectionMatrix();
    if(roll||shot?.center){
      const m=camera.projectionMatrix.elements,x=m[0],y=m[5];
      m[0]=x*Math.cos(roll);m[4]=x*Math.sin(roll);
      m[1]=-y*Math.sin(roll);m[5]=y*Math.cos(roll);
      if(shot.center){
        const [w,h]=shot.size,[cx,cy]=shot.center;
        const full=Math.max(h,w/camera.aspect);
        m[8]=(w-2*cx)*plate.weight/(full*camera.aspect);
        m[9]=(2*cy-h)*plate.weight/full
      }
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
    }
    return horizontalFov()
  }
  function setPlate(photo,weight=1){
    if(!plate&&!photo||plate&&plate.photo===photo&&plate.weight===weight)return;
    plate=photo?{photo,weight}:null;
    projectionForView()
  }
  function setLens(v){lens=v;return projectionForView()}
  function resize(){
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h)return;
    const density=pixelRatio();
    if(density!==renderer.getPixelRatio())renderer.setDrawingBufferSize(w,h,density);
    else renderer.setSize(w,h,false);
    camera.aspect=w/h;projectionForView()
  }
  const sight=new T.Frustum(),projection=new T.Matrix4();
  const visiblePlants=growthView16(T,viewOptions);
  const jets=new T.Box3().setFromCenterAndSize(new T.Vector3(data.center[1],6,-data.center[0]),new T.Vector3(20,12,20));
  // Cheap conservative visibility test for the long axis of the campus.
  // The two opaque end walls of Qiushi block most of the other courtyard
  // at eye level. Test *all* extrema of each world-space bounding box.
  // Layer 1 stays available to the cube cameras and to glTF export.
  // The sprayers, mist and sky use their own vertex shaders. Feed them the
  // same logarithmic depth as the standard and physical materials.
  if(renderer.capabilities.logarithmicDepthBuffer){
    const touched=new Set();
    scene.traverse(o=>{
      const m=o.material;
      if(o===sky||!m?.isShaderMaterial||touched.has(m)||m.depthTest===false)return;
      touched.add(m);
      m.vertexShader='#include <common>\n#include <logdepthbuf_pars_vertex>\n'+
        m.vertexShader.replace(/(gl_Position\s*=\s*[^;]+;)/,'$1\n#include <logdepthbuf_vertex>\n');
      m.fragmentShader='#include <logdepthbuf_pars_fragment>\n'+
        m.fragmentShader.replace(/(void\s+main\(\s*\)\s*\{)/,'$1\n#include <logdepthbuf_fragment>\n');
      m.needsUpdate=true
    })
  }
  const looseLeaves=fallenBlades16(T,scene);
  const borders=flowerBeds16(T,scene,beds16,leaf,viewOptions);
  mark('beds');const seams=trimSurfaces16(T,scene,viewOptions.has('rawFaces'));
  // Compile the tree, planter and grass variants that arrived after
  // the static shell. This temporary list leaves all parents intact.
  const streamed=new T.Group();
  streamed.children=scene.children.slice(firstGrove);
  renderer.setRenderTarget(warmTarget);renderer.compile(streamed,camera,scene);
  streamed.children=[];
  renderer.setRenderTarget(null);warmTarget.dispose();renderer.getContext().flush();
  mark("geometry");
  for(const obj of scene.children){
    if(!obj.isMesh||obj===sky||obj.userData.transient||obj.userData.movingGate||obj.geometry.attributes.position.count<60)continue;
    obj.updateMatrixWorld(true);
    prepareBounds16(T,obj.geometry);
    const box=obj.geometry.boundingBox.clone().applyMatrix4(obj.matrixWorld).expandByScalar(.74);
    view.register(obj,box,obj.distant16||foliage.reduced?.get(obj))
  }
  view.complete();
  function setQuality(key,persist=true){
    if(!campusVideo16.valid(key))return;
    quality=key;graphics=campusVideo16.tiers[key];
    if(persist)campusVideo16.save(key);
    const aspect=renderer.getPixelRatio(),next=pixelRatio();
    if(aspect!==next){renderer.setPixelRatio(next);resize()}
    leaf.cutoff.value=graphics.sight;
    shade.quality(graphics);coating.quality(graphics);foliage.detail.range(graphics.sprigs);light?.configure(graphics)
  }
  const cameraNear=y=>y>6?Math.max(.11,Math.min(1.6,y*.016)):.065;
  // Share the exact walking surface, including the entrance steps and B1,
  // with the jump controller. All heights are in campus world coordinates.
  function walkingEye(s,r){
    const distance=E-s;
    const steps=distance>0 && meshes.extra.visible && Math.abs(r)<4.8 && distance<5.4?
      Math.max(0,Math.min(d.step_count,(5.4-distance)/d.step_run)):0;
    return .012+(d.eye+steps*d.step_rise+central.height(s,r))
  }
  let opened=false;
  function draw(s,r,yaw,pitch,seated,seconds,flightY=0,film=null){
    if(!opened){
      mark("warmPrograms");
      // Resolve the linked variants here, including materials only
      // encountered at the second or a subsequent viewpoint.
      for(const link of renderer.info.programs)link.getUniforms?.();
      mark("beforeDraw")
    }
    // Ease out on narrow screens as the whole entrance comes into view.
    const t=camera.aspect<1.1?Math.min(1,Math.max(0,(-s-68)/18)):0;
    const k=t*t*(3-2*t);
    // Preserve the near plane of every reference camera on the ground.
    // High oblique views need more depth precision on the 5 cm track lines.
    const near=cameraNear(flightY);
    if(k!==approach||camera.near!==near){camera.near=near;approach=k;projectionForView()}
    const eye=flightY || (seated
      ? .012+(1.16+(typeof seated==='object'?seated.raised||0:0))
      : film?.jumpEye ?? walkingEye(s,r));
    camera.position.set(r,eye,-s);
    if(plate&&!flightY&&!seated)camera.position.y+=(plate.photo.cam[5]-camera.position.y)*plate.weight;
    sky.position.copy(camera.position);
    camera.rotation.set(pitch,-yaw,film?.roll||0,'YXZ');
    if(album&&film?.sensor){
      film.sensor.place(camera);
      sky.position.copy(camera.position)
    }
    camera.updateMatrixWorld();
    sight.setFromProjectionMatrix(projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    const animate=running&&sight.intersectsBox(jets);
    garden.update(animate,seconds,film?.sensor?.height||canvas.height);
    entrance.update(flutter?seconds:4);
    central.approachGate(s,r,camera.position.y);
    visiblePlants?.begin(camera.position,sight);
    foliage.detail.visit(s,r,camera.position.y,visiblePlants);
    borders(r,camera.position.y,-s,paint&&treesShown,graphics,visiblePlants);
    grass(s,r,camera.position.y,paint&&treesShown,graphics.sprigs,visiblePlants);
    looseLeaves(r,camera.position.y,-s,paint&&treesShown,graphics.sprigs,visiblePlants);
    sky.material.uniforms.clock.value=foliage.clock.value=flutter?seconds:4;
    wind(seconds,paint&&treesShown&&flutter,camera);
    skyline?.(paint,s,r,camera.position.y,Math.max(355,609*graphics.sight)+camera.position.y*3);
    shade.track(s,r,camera.position.y,album&&film?.sensor?{yaw,pitch}:null);
    glass.capture(renderer,sky);
    const air=Math.min(1,Math.max(0,(camera.position.y-14)/49));
    const westHaze=Math.min(1,Math.max(0,(s-694)/121));
    // A telephoto plate is an inspection across several roofs. A lower
    // optical density keeps the far masonry readable through a long lens.
    const clarity=plate?.photo?.longLens?.49*plate.weight:0;
    const weather=timeOfDay17==='dawn'?1.109:timeOfDay17==='dusk'?1.065:1;
    scene.fog.density=(.003291-.00208*air-.001176*westHaze*(1-.942*air))*(1-clarity)*weather*(film?.density??1);
    const water=central.capture(renderer,camera,sky,sight,flutter?seconds:4,paint,rich,flutter);
    view.show(s,r,camera.position.y,sight,graphics);
    // Browser uploads from an ImageBitmap can wait on every pending
    // draw. Stage the first view's maps together, before the shadow pass.
    if(!opened&&!album&&!viewOptions.has('lazyMaps')&&!viewOptions.has('bakeReflections')){
      const maps=new Set([sky.material.uniforms.clouds.value,leaf.map,woodMat.map,coating.map]);
      const shown=o=>o?.visible&&o.layers.test(camera.layers)&&
        (!o.frustumCulled||!o.geometry.boundingSphere||sight.intersectsObject(o));
      for(const p of glass.probes)if(p.ready&&shown(p.obj))maps.add(p.view.value);
      if(typeof ImageBitmap==='function')scene.traverseVisible(o=>{
        if(!o.isMesh||!shown(o))return;
        const m=o.material;
        if(m.map?.image instanceof ImageBitmap)maps.add(m.map);
        if(m.bumpMap?.image instanceof ImageBitmap)maps.add(m.bumpMap)
      });
      mark('send');
      for(const tex of maps)if(tex?.isTexture&&!tex.isRenderTargetTexture)renderer.initTexture(tex);
      mark('sent')
    }
    if(!opened)mark("environment");
    if(paint&&rich&&light)light.draw(scene,camera,film?.target,film?.walking&&!plate?seconds:null,album&&film?.sensor);
    else renderer.render(scene,camera);
    while(shadows.length)shadows.pop().dispose();
    if(!opened){mark("displayed");opened=true}
    return animate||water
  }
  // Trees, posts and furniture are stationary. Index their swept body
  // circles once, including both cells when a trunk is on a grid line.
  const nearby=new Map(),cell=v=>Math.floor(v/8);
  for(const [s,r,rad,tree] of obstacles){
    const span=rad+d.body_radius;
    for(let i=cell(s-span);i<=cell(s+span);i++)for(let j=cell(r-span);j<=cell(r+span);j++){
      const key=i*256+j;
      if(!nearby.has(key))nearby.set(key,[]);
      nearby.get(key).push({s,r,tree,limit:span*span})
    }
  }
  function clear(s,r){
    if(!central.sites.clear(s,r,d.body_radius))return false;
    if(meshes["Arbor - provisional"].visible && garden.rest.some(([u,v,rad])=>Math.hypot(s-u,r-v)<rad+d.body_radius))return false;
    if(s>E-.85&&s<E+1&&Math.abs(r)<5||s>=-59&&s<=-49&&r>=5.5&&r<19)return false;
    const local=nearby.get(cell(s)*256+cell(r));
    if(local)for(const o of local)if((!o.tree||treesShown)&&
      (o.s-s)**2+(o.r-r)**2<=o.limit)return false;
    return true
  }
  let cacheState;
  mark("built");
  const cover=foliage.cover;
  return {resize,draw,walkingEye,sites:central.sites,cameraNear,setQuality,quality:()=>quality,seamStats:seams.state,layers,clear,cover,setLens,setPlate,projectionForView,horizontalFov,setSun,
          prefetch:()=>(cacheState??=residency16(T,scene,renderer,glass,()=>quality,viewOptions)),
          inspect:()=>({cacheState,scene,camera,renderer,light,sunward,sun,sky,timeOfDay17,reversed:!!clip,visiblePlants,borders,shade,coating,view,groundHeight:central.height,glass}),
          settling:()=>rich&&paint&&!plate&&!!light?.settling(),
          rich:enabled=>{if(enabled!==rich)light?.reset();rich=enabled},
          motion:enabled=>{if(enabled!==flutter)light?.reset();flutter=enabled},canLight:!!light}
}
