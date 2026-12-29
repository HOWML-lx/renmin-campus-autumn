/* Unnamed, non-interactive context outside the campus. This mesh remains
   independent of the calibrated buildings and the export collection. */
function beyondCampus16(T,scene,local,data,leaf){
  if(!data)return;
  const {blocks,bed,surfaces}=data;
  const palette=[0xbaad9d,0x9b887b,0x997974,0xb8ab99,0x9c9994,0xc4b5a6,0xab8d7d,0x968f83];
  const rnd=studyRandom(832091),vertex=[],col=[],uv=[],idx=[];
  const P=new T.Vector2(),uMin=-850,vMin=-830,size=2560;
  const pos=(s,r,y,a,b,c,k)=>{
    vertex.push(r,y,-s);
    col.push(c.r*k,c.g*k,c.b*k);
    uv.push(a,b)
  };
  // Build the floor as a single continuous surface with one cut-out.
  // Offset is between the legacy subgrade and the adjacent street layer.
  // Adjacent paths share road edges and one continuous shadow layer.
  const n=2560,ctx=paper(n,n);
  ctx.translate(-uMin,-vMin);
  ctx.fillStyle='#697152';ctx.fillRect(uMin,vMin,size,size);
  const path=(points,loop=true)=>{
    ctx.beginPath();
    for(const [s,r]of points)ctx.lineTo(s,r);
    if(loop)ctx.closePath()
  };
  for(const [id,t,loop]of surfaces){
    path(loop);ctx.fillStyle=['#505e39','#475e63','#678052'][t];ctx.fill()
  }
  ctx.lineJoin='round';ctx.lineCap='round';
  const ordinary=local.background.map(b=>[0,b.height,b.coords[0]]);
  for(const [id,h,p]of [...blocks,...ordinary]){
    path(p);
    ctx.strokeStyle='rgba(170,163,150,.83)';ctx.lineWidth=8.54;ctx.stroke();ctx.fillStyle='#625d59';ctx.fill()
  }
  for(const [id,h,p]of [...blocks,...ordinary]){
    path(p);
    for(const [w,a]of [[8,.11],[5,.18],[2.2,.25]]){
      ctx.strokeStyle='rgba(27,24,27,'+a+')';ctx.lineWidth=w;ctx.stroke()
    }
  }
  // Vegetation and scattered fine materials in the distant ground plane.
  for(let i=0;i<26040;i++){
    const x=uMin+size*rnd(),y=vMin+size*rnd(),r=1.15+2.2*rnd();
    const tone=rnd();
    ctx.fillStyle=tone<.55?'#36492972':tone<.67?'#a8863d6e':tone<.91?'#49512e6a':'#c692416e';
    ctx.beginPath();ctx.arc(x,y,r,0,6.2832);ctx.fill();
    ctx.fillStyle='#27343026';ctx.fillRect(x-.6*r,y-1.58*r,1.72*r,r)
  }
  for(const [s,r]of data.trees){
    ctx.fillStyle='#2829324b';
    ctx.beginPath();ctx.ellipse(s-1.51,r+3.1,3.3,5.6,.354,0,6.2832);ctx.fill()
  }
  // One pre-triangulated mesh preserves the openings between street
  // corners at walking height. It does not overlap the existing pavement.
  const slab=new T.BufferGeometry(),count=bed.reduce((sum,[points])=>sum+points.length/2,0);
  const foot=new Float32Array(count*3),up=new Float32Array(count*3),tile=new Float32Array(count*2);
  const kind=new Uint8Array(count),points=bed.reduce((sum,[,f])=>sum+f.length,0);
  const refs=count<65536?new Uint16Array(points):new Uint32Array(points);
  let q=0,k=0;
  for(let layer=0;layer<bed.length;layer++){
    const [sr,tri]=bed[layer];
    for(let i=0;i<tri.length;i++)refs[k++]=tri[i]+q;
    for(let i=0;i<sr.length;i+=2){
      const s=sr[i]*.001,r=sr[i+1]*.001;
      foot[q*3]=r;foot[q*3+1]=-.0201;foot[q*3+2]=-s;
      up[q*3+1]=1;kind[q]=layer;
      tile[q*2]=(s-uMin)/size;tile[q*2+1]=(r-vMin)/size;
      q++
    }
  }
  slab.setIndex(new T.BufferAttribute(refs,1));
  for(const [name,values,n]of [['position',foot,3],['normal',up,3],['uv',tile,2],['use16',kind,1]]){
    slab.setAttribute(name,new T.BufferAttribute(values,n))
  }
  const base=new T.CanvasTexture(ctx.canvas);
  base.flipY=false;base.colorSpace=T.SRGBColorSpace;
  const land=new T.Mesh(slab,new T.MeshLambertMaterial({map:base}));
  land.name='16 / Streets beyond campus';
  // The regional map provides land use and broad contact shadows only.
  // Carry the campus turf, aggregate and oblique lighting through the
  // fence. This plane stays beneath the measured external street.
  land.receiveShadow=true;
  function materials(sod,grain){
    const m=land.material;
    base.anisotropy=4;
    m.onBeforeCompile=shader=>{
      shader.uniforms.sod16={value:sod};
      shader.uniforms.mineral16={value:grain};
      shader.vertexShader='varying vec2 land16;attribute float use16;varying float road16;\n'+shader.vertexShader.replace(
        '#include <project_vertex>','land16=position.xz;road16=use16;\n#include <project_vertex>');
      shader.fragmentShader='uniform sampler2D sod16,mineral16; varying vec2 land16; varying float road16;\n'+
        shader.fragmentShader.replace('#include <color_fragment>',`
        #include <color_fragment>
        vec2 pt=land16;
        float scale16=length(cameraPosition-vec3(pt.x,0.,pt.y));
        float close16=1.-smoothstep(17.,92.,scale16);
        float deep16=1.-smoothstep(128.,380.,scale16);
        vec2 q=vec2(.483*pt.x+.876*pt.y,.876*pt.x-.483*pt.y);
        float grass16=smoothstep(.014,.079,diffuseColor.g-diffuseColor.b);
        vec3 sodA=texture2D(sod16,pt*.521).rgb;
        vec3 sodB=texture2D(sod16,q*.248).rgb;
        float gravel16=texture2D(mineral16,pt*.417).g-.50;
        float stain16=texture2D(mineral16,q*.014).g-.50;
        float fleck16=texture2D(mineral16,pt*.051).g-.50;
        float sweep16=texture2D(mineral16,q*.00427).g-.50;
        float street16=step(.5,road16);
        float car16=step(3.5,road16);
        vec3 base16=mix(vec3(.318,.28,.236),vec3(.281,.238,.203),step(1.5,road16));
        base16=mix(base16,vec3(.387,.362,.316),step(2.5,road16));
        base16=mix(base16,vec3(.191,.174,.164),car16);
        base16=mix(base16,vec3(.136,.129,.142),step(4.5,road16));
        vec2 pavement16=pt*vec2(.888,1.77),cell16=abs(fract(pavement16)-.5);
        vec2 tile16=clamp((cell16-.495)/max(fwidth(pavement16),vec2(.0035))+.5,0.,1.);
        base16*=1.-.25*max(tile16.x,tile16.y)*(1.-smoothstep(7.,34.,scale16))*(1.-car16);
        grass16*=1.-street16;
        diffuseColor.rgb=mix(diffuseColor.rgb,base16*clamp(.598+diffuseColor.g*2.55,.563,1.04),street16);
        vec3 soil16=clamp(vec3(.915)+sodA*1.085+sodB*.604-vec3(.394,.376,.337),vec3(.46),vec3(1.5));
        vec3 top16=mix(vec3(1.+gravel16*1.03),soil16,grass16);
        diffuseColor.rgb*=1.+clamp((.63*stain16+.921*fleck16+.564*sweep16)*deep16,-.265,.262);
        diffuseColor.rgb*=mix(vec3(1.),top16,close16);
        diffuseColor.rgb*=mix(vec3(1.),vec3(.971,1.173,.832),grass16*deep16);
      `)
    };
    m.customProgramCacheKey=()=> 'renmin.surroundings16'
  }
  function block(shape,h,salt,bottom=-.071,roofOnly=false){
    const vs=shape.map(([s,r])=>new T.Vector2(s,r));
    if(!T.ShapeUtils.isClockWise(vs))vs.reverse();
    const tone=new T.Color(roofOnly?0xa5a197:h>35?(salt%2?0xb6c2c6:0xa39688):palette[salt%palette.length]);
    const roof=new T.Color(roofOnly?0x8c8581:[0x958d85,0x8d8885,0x775f55,0x958c87,0x86878c,0x8d867a][salt%6]);
    const start=vertex.length/3;
    for(const p of vs)pos(p.x,p.y,h,-1,-1,roof,1);
    // Shape triangulation normalises winding. Pick +Y explicitly.
    for(const [a,b,c]of T.ShapeUtils.triangulateShape(vs,[])){
      const A=vs[a],B=vs[b],C=vs[c];
      const ups=(B.x-A.x)*(C.y-A.y)-(C.x-A.x)*(B.y-A.y)<0;
      idx.push(start+a,start+(ups?b:c),start+(ups?c:b))
    }
    for(let i=0;i<vs.length;i++){
      const a=vs[i],b=vs[(i+1)%vs.length],o=vertex.length/3;
      const len=P.subVectors(b,a).length(),x=roofOnly?-1:Math.max(1,Math.round(len/(h>35?2.2:3.26)));
      const levels=roofOnly?-1:Math.max(1,Math.round((h-.54)/3.21));
      pos(a.x,a.y,bottom,0,0,tone,.565);pos(b.x,b.y,bottom,x,0,tone,.565);
      pos(b.x,b.y,h,x,levels+.22,tone,1);pos(a.x,a.y,h,0,levels+.22,tone,1);
      idx.push(o,o+1,o+2,o,o+2,o+3)
    }
  }
  for(const [id,h,p]of blocks)block(p,h,id);
  for(const [s,r,h,w]of data.fans){
    const a=w*.695;
    block([[s-w,r-a],[s+w,r-a],[s+w,r+a],[s-w,r+a]],h+Math.min(2.4,w*.68),0,h-.32,true)
  }
  const geo=new T.BufferGeometry();
  geo.setIndex(idx);
  geo.setAttribute('position',new T.Float32BufferAttribute(vertex,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(col,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  flatNormals16(T,geo);
  const mat=new T.MeshLambertMaterial({vertexColors:true});
  mat.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec2 city16; varying vec3 world16;\n'+shader.vertexShader.replace(
      '#include <project_vertex>','city16=uv;world16=position;\n#include <project_vertex>');
    shader.fragmentShader='varying vec2 city16; varying vec3 world16;\n'+shader.fragmentShader.replace(
      '#include <color_fragment>',`
      #include <color_fragment>
      vec2 d=clamp(fwidth(city16),.002,1.);
      vec2 grid=abs(fract(city16)-.5);
      vec2 limit16=vec2(.354,.258);
      vec2 mask=1.-smoothstep(limit16-d*.53,limit16+d*.53,grid);
      float detail16=1.-smoothstep(.13,.715,max(d.x,d.y));
      vec2 metal=1.-smoothstep(limit16-.02-d*.53,limit16-.02+d*.53,grid);
      float window16=mask.x*mask.y;
      float glazing16=metal.x*metal.y;
      float grid16=1.-smoothstep(.012-.53*d.x,.012+.53*d.x,grid.x);
      float rail16=1.-smoothstep(.012-.53*d.y,.012+.53*d.y,abs(fract(city16.y)-.618));
      float ridge16=1.-smoothstep(.014-.5*d.y,.014+.5*d.y,grid.y);
      vec2 id16=floor(city16);
      float variation16=fract(51.3088*fract(.194313*id16.x+.832139*id16.y));
      float shade16=smoothstep(.21,.689,fract(city16.y));
      float frame16=clamp(window16-glazing16+(grid16+rail16)*glazing16,0.,1.);
      vec3 glass16=mix(vec3(.043,.062,.095),vec3(.136,.179,.242),shade16);
      glass16=mix(glass16,vec3(.339,.277,.192),smoothstep(.881,.973,variation16)*.69);
      glass16*=.79+.32*variation16;
      float behind16=dot(normalize(cameraPosition-world16),vec3(.24,.936,-.263));
      glass16+=vec3(.065,.05,.031)*smoothstep(.02,.86,-behind16);
      glass16=mix(glass16,vec3(.191,.208,.223),frame16*.88);
      vec3 surface16=diffuseColor.rgb*(1.-.025*ridge16);
      surface16*=mix(.623,1.,smoothstep(0.,3.26,world16.y));
      float sill16=smoothstep(.075,.85,sin(6.283185*(city16.y+.053)))*.086;
      surface16*=1.-sill16*smoothstep(.184,.24,grid.y);
      vec3 facade16=mix(surface16,glass16,window16*.951);
      vec3 distant16=mix(diffuseColor.rgb,vec3(.104,.127,.16),.356);
      vec2 seam16=fract(world16.xz*.224);
      vec2 df16=max(fwidth(world16.xz*.224),vec2(.003));
      vec2 line16=clamp((.008-min(seam16,1.-seam16))/df16+.5,0.,1.);
      vec3 terrace16=diffuseColor.rgb*(1.-.201*max(line16.x,line16.y)*(1.-smoothstep(.096,.32,max(df16.x,df16.y))));
      diffuseColor.rgb=mix(terrace16,mix(distant16,facade16,detail16),step(0.,city16.y));
    `)
  };
  const city=new T.Mesh(geo,mat);
  city.name='16 / Zhongguancun skyline';
  city.castShadow=city.receiveShadow=true;
  // Distant crowns use four intersecting sprays apiece with the same
  // alpha mask and sun response as the boulevard. No collision geometry.
  const nTree=data.trees.length,M=5;
  const tuft=new T.BufferGeometry(),buffer=M*nTree;
  const p=new Float32Array(buffer*12),t=new Float32Array(buffer*12),c=new Float32Array(buffer*12);
  const v=new Float32Array(buffer*8),i=new Uint16Array(buffer*6);
  const paletteTree=[0xecad36,0xb4a346,0xaa8541,0x476b40,0x4e6744,0x586f3c,0x50734b,0x506b4a,0x374e39];
  // The nearest crowns are visible at eye height through the railings.
  // One instanced batch supports every crown, including the two forks.
  const bark=new T.MeshLambertMaterial({color:0x514039});
  const stems=new T.InstancedMesh(new T.CylinderGeometry(.32,1,1,5,1,true),bark,nTree*3);
  const pose=new T.Object3D(),vector=new T.Vector3(),north=new T.Vector3(0,1,0);
  function stem(row,x,y,z,a,b,c,w){
    vector.set(a-x,b-y,c-z);
    pose.position.set(.5*(a+x),.5*(b+y),.5*(c+z));
    pose.scale.set(w,vector.length(),w);
    pose.quaternion.setFromUnitVectors(north,vector.normalize());
    pose.updateMatrix();stems.setMatrixAt(row,pose.matrix)
  }
  for(let row=0;row<nTree;row++){
    const [s,r]=data.trees[row];
    const index=Math.floor(rnd()*paletteTree.length),tone=new T.Color(paletteTree[index]);
    const H=5.4+rnd()*4.3,w=5.21+rnd()*3.86,angle=rnd()*6;
    const x=Math.cos(angle),y=Math.sin(angle),R=.127+w*.015;
    stem(3*row,r,-.076,-s,r+.43*x,H*.72,-s+.43*y,R);
    stem(3*row+1,r+.191*x,H*.313,-s+.191*y,r-w*.188*x,H*.58,-s-w*.19*y,.63*R);
    stem(3*row+2,r+.14*x,H*.226,-s+.14*y,r-w*.176*y,H*.64,-s+w*.211*x,.74*R);
    for(let k=0;k<M;k++){
      const n=row*M+k,fac=1.39+.82*rnd(),dir=angle+k*2.4;
      const a=Math.cos(dir),b=Math.sin(dir),lean=k===M-1?1.46:.226+.336*rnd();
      const y=Math.cos(lean),z=Math.sin(lean),height=k===M-1?w*.56:.48*H;
      const id=(index<3?3:9)+k%3;
      for(let j=0;j<4;j++){
        const l=4*n+j,x=(j===0||j===3?-1:1),up=(j>1?1:-1);
        const dx=x*w*.586,dz=up*height,uy=z*dz;
        p[l*3]=r+a*dx-b*uy+b*.836;
        p[l*3+1]=(k===M-1?H:H*.683)+y*dz;
        p[l*3+2]=-s-b*dx-a*uy+a*.836;
        v[l*2]=id%4*.25+.125+.124*x;
        v[l*2+1]=(3-Math.floor(id/4))*.25+.125+.124*up;
        t[l*3]=b*y;t[l*3+1]=z;t[l*3+2]=a*y;
        const q=fac*(k===M-1?.67:up===-1?.35:1);
        c[l*3]=tone.r*q;c[l*3+1]=tone.g*q;c[l*3+2]=tone.b*q
      }
      const m=n*4;i.set([m,m+1,m+2,m,m+2,m+3],n*6)
    }
  }
  for(const [k,b]of [['position',p],['normal',t],['color',c],['uv',v]])
    tuft.setAttribute(k,new T.BufferAttribute(b,k==='uv'?2:3));
  tuft.setIndex(new T.BufferAttribute(i,1));
  const trees=new T.Mesh(tuft,leaf.material);
  trees.name='16 / Street canopy outside the campus';
  stems.name='16 / Trunks beyond campus';
  trees.castShadow=stems.receiveShadow=trees.receiveShadow=true;
  for(const o of [city,land,trees,stems]){
    o.userData.transient=true;o.renderOrder=3;scene.add(o)
  }
  return {materials,switch:(on,green)=>{land.visible=city.visible=on;trees.visible=stems.visible=green&&on}}
}
