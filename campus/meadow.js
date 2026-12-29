/* Teachings 1 and 2, plaza, and north-side paths. Colours are original
   procedural pigment, written once for both the WebGL view and glTF. */
function buildMeadow({T,scene,data,C,mesh,material,choose,rand,box,rod,group,poly,pipe,facets,frame,clamp}){
  const S=C.surfaces,[x,z]=C.dims.center,noise=terrainNoise(19077);
  function stone(name,hues,repeat=8,rows=12,bond=1){
    return painted(name,()=>{
      const w=768,h=768,c=paper(w,h),r=studyRandom(91095+name.length);
      c.fillStyle='#7f7978';c.fillRect(0,0,w,h);
      for(let j=0;j<rows;j++)for(let i=-1;i<repeat;i++){
        const a=(i+(j%2)*.5*bond)*w/repeat,b=j*h/rows;
        c.fillStyle=hues[Math.floor(r()*hues.length)];c.fillRect(a+.69,b+.95,w/repeat-1.4,h/rows-1.34);
        c.fillStyle='#ffffff58';c.fillRect(a+1,b+1,w/repeat-2,1.12);
        c.fillRect(a+1,b+1,1.24,h/rows-2);
        c.fillStyle='#43282432';c.fillRect(a+.65,b+h/rows-1.7,w/repeat-1.3,1.31)
      }
      const p=c.getImageData(0,0,w,h),a=p.data;
      for(let k=0;k<w*h;k++){
        const flake=19*(r()-.5)+(r()<.136?-21*r():0)+noise(k%w*.045,Math.floor(k/w)*.082)*4;
        a[4*k]+=flake;a[4*k+1]+=flake;a[4*k+2]+=flake
      }
      c.putImageData(p,0,0);return c
    })
  }
  function green(){
    return painted('Courtyard grass flecks',()=>{
      const c=paper(640),r=studyRandom(19548),w=640;
      const p=c.createImageData(w,w),a=p.data;
      for(let y=0;y<w;y++)for(let x=0;x<w;x++){
        const i=(y*w+x)*4;
        const lum=(r()-.5)*32+13*noise(x*.23,y*.45)+noise(x*.097,y*.085)*8;
        a[i]=136+lum;a[i+1]=167+lum*.85;a[i+2]=75+lum*.57;a[i+3]=255
      }
      c.putImageData(p,0,0);
      for(let i=0;i<55000;i++){
        c.strokeStyle=['#d1c35663','#6580446e','#ffde7753','#304e284b'][i%4];
        c.lineWidth=.4+r()*1.68;
        const x=r()*640,y=r()*640;
        c.beginPath();c.moveTo(x,y);c.lineTo(x+1.9+r(),y+r()*3.36-1.33);c.stroke()
      }
      return c
    })
  }
  // Carry the contact shadow atlas beyond both additions in campus metres.
  const pixels=5.5,aw=4096,ah=3328,left=94,south=-184,ao=paper(aw,ah);
  ao.fillStyle='#ffffff';ao.fillRect(0,0,aw,ah);ao.setTransform(pixels,0,0,pixels,-left*pixels,-south*pixels);
  function shade(s,r,h,v){
    const t=ao.createRadialGradient(s,r,0,s,r,h);
    t.addColorStop(0,'rgba(0,0,0,'+v+')');t.addColorStop(.47,'rgba(0,0,0,'+(v*.29)+')');t.addColorStop(1,'#00000000');
    ao.fillStyle=t;ao.fillRect(s-h,r-h,2*h,2*h)
  }
  function outline(lines,radius,alpha){
    ao.strokeStyle='rgba(0,0,0,'+alpha+')';ao.lineWidth=radius;ao.lineJoin='round';
    for(const p of lines){
      ao.beginPath();ao.moveTo(...p[0]);for(const a of p.slice(1))ao.lineTo(...a);
      ao.stroke()
    }
  }
  for(const b of data.blocks)if(b.coords[0][0][0]>145){
    for(const [w,a] of [[6,.14],[2.7,.39],[1.2,.51]])outline(b.coords,w,a)
  }
  // Break the granite and its soft contact shadow in precisely the same
  // intervals. Index against the original edges, including short returns.
  const cuts=data.phase16.kerbs;
  function interrupts(lines){
    return lines===C.roadLine?cuts.center:lines===data.district.curb?cuts.west:null
  }
  for(const lines of [C.turfLine,C.bedLine,C.roadLine,data.district.curb,data.district.borders]){
    const table=interrupts(lines),visible=table?[]:lines;
    if(table){
      let index=0;
      eachEdge(lines,(s,r,a,b,len)=>{
        for(const [u,v]of table[index++]||[[0,len]])visible.push([[s+a*u,r+b*u],[s+a*v,r+b*v]])
      })
    }
    outline(visible,.97,.13);outline(visible,.29,.34)
  }
  for(const [s,r,rad] of data.planting.slice(C.firstTree)){
    shade(s,r,rad*4+2,.58);shade(s,r,1.08,.73)
  }
  for(const [type,s,r,,k,count] of C.furniture){
    if(type==='bikes')for(let i=0;i<count;i++){
      const u=(i-(count-1)*.5)*.76;shade(s+(k===2?0:u),r+(k===2?u:0),1.42,.486)
    }
    shade(s,r,type==='chandelier'?1.77:.92,.8)
  }
  for(const [x,y,a] of data.district.parked){
    for(let i=-2;i<=2;i++)shade(x+i*.855*Math.cos(a),y+i*.855*Math.sin(a),1.968,.92)
  }
  for(const [x,y,h] of data.district.lamps)shade(x,y,h>15?2.82:1.41,.71);
  for(const t of data.district.stairs){
    const [a,b]=t.unit,[x,y]=t.center;
    const pt=(u,d)=>[x+u*a-d*b,y+u*b+d*a],toe=t.landing+t.advance;
    for(const [u,d,w] of t.posts)shade(...pt(u,d),w*2+.81,.57);
    for(const [w,c] of [[1.26,.175],[.37,.43]])outline([[pt(-t.width/2,toe),pt(t.width/2,toe)]],w,c)
  }
  shade(x,z,9,.38);shade(x,z,6,.65);
  for(const v of [C.dims.east_seal,C.dims.west_stone])shade(...v,2.42,.68);
  const aoMap=paintMap(T,ao,false,true);aoMap.channel=1;
  // The broad mowing pattern spans both fields in one continuous UV rectangle.
  // Its colours must survive in a standard glTF material without WebGL hooks.
  const tintWidth=160,tintHeight=80;
  function turfPigment(){
    return painted('Meadow washes',()=>{
      const w=1536,h=768,field=paper(w,h),v=field.createImageData(w,h);
      for(let j=0;j<h;j++)for(let i=0;i<w;i++){
        const n=noise(i*.011,j*.012)*.48+noise(i*.021,j*.046)*.214+noise(i*.095,j*.098)*.22+.094*noise(i,j);
        const stripes=Math.sin(i*.23+j*.019+Math.sin(j*.042)*.15);
        const l=221+34*n+8*stripes+11*noise(i*.17,j*.24),k=4*(i+j*w);
        v.data[k]=l+43*n;v.data[k+1]=l+13;v.data[k+2]=l-14+19*n;v.data[k+3]=255
      }
      field.putImageData(v,0,0);return field
    })
  }
  function layer(name,source,c,repeat,y=.012,tone=0xffffff,variation=false){
    const g=poly(source,0,null,y),p=g.getAttribute('position'),uv=[],uv1=[];
    for(let i=0;i<p.count;i++){
      const s=-p.getZ(i),r=p.getX(i);
      if(variation)uv.push(.5+(s-x)/tintWidth,.5+(r-z)/tintHeight);
      else uv.push((s-x)/repeat,(r-z)/repeat);
      uv1.push((s-left)*pixels/aw,1-(r-south)*pixels/ah)
    }
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setAttribute('uv1',new T.Float32BufferAttribute(uv1,2));
    const m=material(name,c,{aoMap,aoMapIntensity:.95,color:tone});
    m.bumpMap=m.map;m.bumpScale=variation?.008:.004;
    if(variation){
      const mean=new T.Color(0x88a74b);
      m.color.multiply(mean);
      m.map=paintMap(T,turfPigment());
      // Only the close-up blade grain repeats. Its physical scale is unchanged.
      m.bumpMap.repeat.set(tintWidth/repeat,tintHeight/repeat);
      m.bumpMap.offset.copy(m.bumpMap.repeat).multiplyScalar(-.5);
      m.onBeforeCompile=shader=>{
        shader.uniforms.grassMean={value:mean};
        shader.fragmentShader='uniform vec3 grassMean;\n'+shader.fragmentShader.replace('#include <map_fragment>',
          '#include <map_fragment>\n#ifdef USE_BUMPMAP\n diffuseColor.rgb*=texture2D(bumpMap,vBumpMapUv).rgb/grassMean;\n#endif\n')
      }
    }
    return mesh(name,g,m,false)
  }
  const pavement=stone('Academic paving',['#c1b9b3','#bfbcb9','#b9b5b4','#c9c4be','#c6beba','#b8b5b3'],10,14);
  layer('Sidewalks and forecourts',S.walk,pavement,6.02);
  layer('Humanities brick square',S.red,stone('Herring red',['#b47d6c','#c69280','#bf9188','#b8877c','#aa7770'],12,24),4.8);
  layer('New Road court',S.axis,stone('Ivory pavers',['#dfdad4','#d3ced1','#dcd6d5','#d6d0d1','#d1cfd1'],8,16),5.6);
  layer('Teaching lawn - two fields',S.turf,green(),5.84,.044,0xebffc9,true);
  layer('Planted verges',S.beds,green(),5.2,.056,0xc2c492);
  layer('Qiushi inner court',S.court,pavement,6.02,.016,0xc2c2c2);
  layer('Qiushi inner beds',S.courtBeds,green(),4.9,.069,0x9da179);
  const ext=data.district;
  layer('Library and stadium walks',ext.paving,pavement,6.02,.012,0xfffbf6);
  layer('Library steps plaza',ext.park.square,stone('Pink paving',['#d8c2ae','#cab6a4','#d6c1b2','#d2beaa','#d6c4af'],8,10,0),6.8,.014);
  layer('Chongde pale service courts',ext.wu.drives,painted('Fine warm aggregate',()=>{
    const c=paper(576),field=c.createImageData(576,576),r=studyRandom(61731);
    for(let y=0;y<576;y++)for(let x=0;x<576;x++){
      const i=(x+576*y)*4,v=17*(r()-.5)+noise(x*.037,y*.087)*6+noise(x*.012,y*.015)*8-(r()<.052?31*r():0);
      field.data[i]=174+v;field.data[i+1]=161+v;field.data[i+2]=151+v;field.data[i+3]=255
    }
    c.putImageData(field,0,0);return c
  }),5.94);
  layer('Yifu limestone fan',ext.wu.plaza,stone('Pearl course',['#d3cabe','#d8d1c6','#c9c3b9','#cec6bd','#d2cabe'],7,8,0),6.48,.015);
  layer('Qiushi warm bricks',ext.wu.verge,stone('Ochre path',['#cfa478','#cfa372','#ca935d','#ddad81','#cea47d'],14,22),4.78,.015);
  layer('New groves',ext.garden,green(),5.21,.057,0xb8c088);
  const granite=[0xbbb6b0,0xc3bdb7,0xb4afaa,0xadaeae,0xbab3a9];
  for(const [lines,w,h,sector] of [[C.courtLine,.111,.139,'Inner beds'],[C.turfLine,.142,.063,'Field edges'],[C.bedLine,.163,.12,'Planting curbs'],
                                       [C.roadLine,.184,.071,'Pavement curbs'],
                                       [ext.curb,.161,.071,'Western curb stones'],[ext.borders,.165,.139,'Library and track beds']]){
    group(sector);
    const table=interrupts(lines);
    let index=0;
    eachEdge(lines,(s,r,a,b,len)=>{
      const segments=table?.[index++]||[[0,len]];
      if(sector==='Western curb stones'&&s>170&&s<255&&r>42.34&&r<45.86)return;
      const center=sector==='Field edges',ang=-Math.atan2(b,a);
      if(len<.035)return;
      const n=Math.ceil(len/(sector==='Western curb stones'?2.14:center?.79:1.32));
      for(let i=0;i<n;i++){
        // Still sample every stone to keep planting and variation stable.
        const color=choose(granite);
        for(const [start,end]of segments){
          const u=Math.max(start,i*len/n),v=Math.min(end,(i+1)*len/n);
          if(v-u<.031)continue;
          const t=(u+v)*.5;
          box(s+a*t,r+b*t,-.034,v-u-.004,w,h+.034,color,ang)
        }
      }
      if(!center&&len>3)for(const [u,v]of segments){
        const t=(u+v)*.5;
        box(s+a*t,r+b*t,.017,v-u,.238,.002,0x908e8c,ang)
      }
    })
  }
  // A narrow, pale cord and green stakes are visible at the field, especially
  // looking back at Qiushi. A break for each stone is cut into the field itself.
  group('Grass edging - cord and stakes');
  eachEdge(C.turfLine,(s,r,a,b,len)=>{
    if(len<1.38||Math.hypot(s+a*len/2-x,r+b*len/2-z)<11)return;
    if(len<6&&Math.abs(r)<6)return;
    const n=Math.ceil(len/5.3);
    for(let i=0;i<=n;i++){
      const t=i*len/n,u=s+a*t,v=r+b*t;
      rod(u,v,.052,.307,.021,0x3b6754);
      if(i<n){
        const q=[u,v,.337],mid=[u+a*len/n/2,v+b*len/n/2,.286],p=[u+a*len/n,v+b*len/n,.337];
        pipe(q,mid,.009,0xe2dbc8);pipe(mid,p,.009,0xe2dbc8)
      }
    }
  });
  // Low irregular tufts are most visible against the granite edging.
  const blades=facets(),fallen=facets();
  function grass(s,r,height){
    const y=.04,w=.009+rand()*.013;
    for(let k=0;k<3;k++){
      const a=rand()*6.28,ds=Math.cos(a)*w,dr=Math.sin(a)*w;
      const color=choose([0x799633,0x8eaa45,0x99ae4c,0xb7b649,0x718d35,0xbaba57]);
      blades.face([[s-ds,r-dr,y],[s+ds,r+dr,y],[s-1.2*dr,r+ds,y+height*(.54+rand()*.74)]],color)
    }
  }
  for(let i=0;i<4300;i++){
    const s=260.85+rand()*133.8,r=-28.23+rand()*57.57;
    if(inPatch(S.turf,s,r))grass(s,r,.017+rand()*.05)
  }
  eachEdge(C.turfLine,(s,r,a,b,len)=>{
    const v=s+a*.5*len,w=r+b*.5*len;
    const sign=inPatch(S.turf,v-b*.27,w+a*.27)?1:-1;
    for(let i=0;i<len*6;i++){
      const q=.12+rand()**2*.79,t=rand()*len;
      grass(s+a*t-sign*b*q,r+b*t+sign*a*q,.049+rand()*.034)
    }
  });
  function leaf(s,r,y){
    const size=.048+rand()*.078,a=rand()*6.28,n=Math.cos(a)*size,b=Math.sin(a)*size;
    const tone=choose([0xcf7622,0xe6ba34,0xf8be3c,0xf7bd21,0xffd34f,0xc35919,0xdd6d22,0xf39e24]);
    const p=[s,r,y],t=[s+n*.08,r-b*.15,y+.018],
       l=[s+n*.68-b*.48,r+b*.68+n*.48,y+.003],e=[s+n,r+b,y+.012],h=[s+n*.62+b*.42,r+b*.62-n*.42,y+.009];
    fallen.face([p,l,e,t],tone);fallen.face([p,t,e,h],tone)
  }
  for(const [s,r,R,h,t] of data.planting.slice(C.firstTree)){
    // Keep the seed sequence of the older street furniture independent.
    if(t==='scholar17')continue;
    const west=s>501||r>65;
    const count=t==='cedar'?4:t==='pine'?8:t==='ginkgo'?105:49;
    for(let j=0;j<count;j++){
      const a=rand()*6.283,b=1.17+rand()*6.2,u=s+Math.sin(a)*b,v=r+Math.cos(a)*b;
      if(inPatch(S.beds,u,v)||inPatch(ext.garden,u,v))continue;
      if(west||v>63||v< -53){
        if(!inPatch(ext.paving,u,v)&&!inPatch(ext.park.square,u,v)&&!inPatch(S.walk,u,v)&&!inPatch(C.road,u,v))continue
      }
      leaf(u,v,(inPatch(S.turf,u,v)?.051:.021)+rand()*.008)
    }
  }
  for(let i=0;i<420;i++){
    const s=261+rand()*133,r=-27.9+rand()*57.1;
    if(inPatch(S.turf,s,r))leaf(s,r,.051+rand()*.006)
  }
  const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  mesh('Lawn blades',blades.geometry(),m,false,true,true);
  mesh('Leaves on the quad',fallen.geometry(),m,false,true,true)
}
