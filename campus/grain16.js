/* Original, seamless grain for close views. Coordinates are in metres.
   The same pavement keeps its features fixed when turning, changing
   resolution, switching sun position or crossing an atlas boundary. */
function periodic16(seed){
  const rand=studyRandom(seed),value=new Float32Array(512*512);
  for(let i=0;i<value.length;i++)value[i]=rand()*2-1;
  return (u,v,nx,ny=nx)=>{
    const x=u*nx,y=v*ny,ix=Math.floor(x),iy=Math.floor(y);
    const x0=(ix&(nx-1))&511,y0=((iy&(ny-1))&511)*512;
    const x1=((ix+1)&(nx-1))&511,y1=(((iy+1)&(ny-1))&511)*512;
    let a=x-ix,b=y-iy;a*=a*(3-2*a);b*=b*(3-2*b);
    return (value[y0+x0]*(1-a)+value[y0+x1]*a)*(1-b)
      +(value[y1+x0]*(1-a)+value[y1+x1]*a)*b
  }
}
function reliefBark16(){
  const w=1536,h=3072,c=paper(w,h),map=c.createImageData(w,h),p=map.data;
  const h0=periodic16(103587),h1=periodic16(13955),random=studyRandom(5690);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=(x+y*w)*4,u=x/w,v=y/h;
    // Bifurcating fissures follow the trunk. Offset successive octaves
    // in the direction of the fibres. Blend their margins asymmetrically.
    const knot=h1(u,v,8,8),f=h0(u,v,16,8),plate=h1(u,v,32,16);
    const a=u+.035*knot+.014*f+.006*plate+.0022*h0(u,v,128,64);
    const b=v+.018*h0(a,v,16,4);
    const fissure=h0(a,b,64,16);
    const grain=h1(a,b,128,64),shred=h0(a,b,256,128),dust=h1(a,b,512,512);
    const stripe=fissure+.38*grain+.161*shred+.071*dust;
    const line=Math.max(0,1-Math.abs(stripe+.045)*9.6);
    const hollow=Math.max(0,.74-Math.abs(stripe)*1.947);
    const lip=Math.max(0,1-Math.abs(stripe-.088)*9.8);
    const crack=Math.min(1,Math.max(.04,(.43+.58*f+.318*plate)));
    const dark=(57*line+48*hollow-24*lip)*crack+Math.max(0,.115-Math.abs(shred-grain))*170;
    const fine=(.23+.77*crack)*Math.max(0,1-Math.abs(grain-.29*dust)*19);
    const sun=192+22*plate+14*f+19*fissure+24*grain+17*shred+12*dust+20*(random()-.5)-dark-43*fine;
    const lichen=Math.max(0,(h1(a+.19,b,16,32)+.23*dust-.715))*139;
    p[i]=sun+10-lichen*.24;
    p[i+1]=sun+4+lichen+5*f;
    p[i+2]=sun+8+2*plate+lichen*.19;
    p[i+3]=255
  }
  c.putImageData(map,0,0);return c
}
// The aggregate is much smaller than one boot. Use a softly varying
// binder, with discrete warm and cool chips ~3 to 15 mm across. At
// street distance the mip pyramid resolves to the rolling pattern.
function roadGrit16(ctx,w,h){
  const noise=periodic16(99543),rng=studyRandom(312817);
  const map=ctx.createImageData(w,h),p=map.data;
  const n=448,cell=new Float32Array(n*n*4);
  for(let i=0;i<cell.length;i+=4){
    cell[i]=.088+.824*rng();cell[i+1]=.08+.84*rng();
    cell[i+2]=.173+.498*rng();cell[i+3]=rng()<.019?36+23*rng():(rng()+rng()-1)*29
  }
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const u=x/w,v=y/h,i=4*(y*w+x),X=u*n,Y=v*n;
    const ix=Math.floor(X),iy=Math.floor(Y);
    const medium=noise(u,v,32),a=noise(u,v,8),b=noise(v+.022*a,u,4);
    const fibre=noise(u,v,512);
    let pebble=0,colour=0,opacity=0;
    for(let m=iy-1;m<=iy+1;m++)for(let j=ix-1;j<=ix+1;j++){
      const k=((m+n)%n*n+(j+n)%n)*4;
      const dx=X-j-cell[k],dy=Y-m-cell[k+1],r=cell[k+2];
      const dist=Math.abs(dx)*.125+Math.max(Math.abs(dx),Math.abs(dy))*.153+
        (dx*dx+dy*dy)*.82;
      const edge=Math.min(1,4*(r*r-dist+.064*fibre));
      if(edge<=opacity)continue;
      opacity=edge;pebble=cell[k+3]*edge;
      colour=(r-.44)*19*edge
    }
    const k=116.93+2.39*b+2.12*a+2.93*medium+3.8*noise(u,v,128)
      +6.6*fibre+pebble+14.6*(rng()+rng()-1);
    p[i]=k+.67+colour;p[i+1]=k;p[i+2]=k+9.77-.69*colour;p[i+3]=255
  }
  ctx.putImageData(map,0,0)
}
function aggregate16(){
  const n=1280,c=paper(n),map=c.createImageData(n,n),a=map.data;
  const h=periodic16(54548),fine=periodic16(508912),rng=studyRandom(272);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const u=x/n,v=y/n,k=(x+y*n)*4;
    const dx=fine(u,v,32),dy=h(v,u,64);
    const s=h(u+.003*dx,v+.003*dy,128);
    const sand=fine(u,v,256),fineStone=h(u+.0006*dy,v+.0008*s,512);
    const grit=(rng()+rng()-1);
    const q=s*.47+sand*.84+fineStone*.67+grit*.74;
    const pits=Math.max(0,(Math.abs(q)-.758))*29*Math.sign(q);
    const grain=128+9*h(u,v,4)+8*fine(u,v,16)+11*dx+5*dy+24*q+pitSaturate(pits);
    a[k]=grain+9*s;a[k+1]=grain;a[k+2]=grain-9*s;a[k+3]=255
  }
  function pitSaturate(x){return Math.max(-44,Math.min(44,x))}
  c.putImageData(map,0,0);return c
}
function finishSurfaces16(T,scene,primary,config,limit){
  const d=window.siteContact16;delete window.siteContact16;
  const data=d&&limit>=Math.max(d.width,d.height)?d:{
    width:1,height:1,bytes:new Uint8Array(1),origin:[0,0],scale:1
  };
  const cover=new T.DataTexture(data.bytes,data.width,data.height,T.RedFormat,T.UnsignedByteType);
  cover.flipY=false;
  cover.magFilter=T.LinearFilter;
  cover.minFilter=T.LinearMipmapLinearFilter;
  cover.generateMipmaps=true;
  cover.name='16 / courtyard ambience';
  cover.needsUpdate=true;
  const site=new T.Vector4(data.scale/data.width,data.scale/data.height,-data.origin[0],-data.origin[1]);
  const ambient={value:1};
  const map=paintMap(T,painted('mineral-16',aggregate16),true,true);
  map.name='16 / aggregate';map.anisotropy=8;
  const shared={texture:{value:map},gain:{value:1}};
  // All nine streets are read as a continuous asphalt sheet. Use one
  // origin, density and base texture under the markings on both sides of
  // a district line, retaining the independent UV set for baked occlusion.
  const streets=new Set([
    "Linyuan Road and gate lane - assumed asphalt",
    "08 / Jinqin road",
    "09 / north court / slate",
    "10 / asphalt",
    "11 / street paving",
    "12 / lane",
    "13 / residential grey",
    "14 / residential grey",
    "15 / residential grey"
  ]);
  const deck=scene.getObjectByName('Linyuan Road and gate lane - assumed asphalt')?.material;
  if(deck)for(const obj of scene.children){
    if(!streets.has(obj.name))continue;
    const m=obj.material,g=obj.geometry,{position:p,uv}=g.attributes;
    for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/4.96,-p.getZ(i)/4.96);
    g.deleteAttribute('color');
    m.vertexColors=false;
    m.map=deck.map;m.bumpMap=deck.map;m.bumpScale=.00114;
    m.color.set(0xfbfaf2);
    m.roughness=.915;m.needsUpdate=true
  }
  const list=new Set();
  // Standard materials only. The optical coatings on glass, water and
  // lettering, the cutout foliage and painted murals keep their own shaders.
  for(const obj of [...scene.children,{isMesh:true,material:primary,userData:{},name:'Main masonry'}]){
    const m=obj.material;
    if(obj.geometry?.attributes.stripe16){
      pigment16(m,shared.texture);continue
    }
    if(!obj.isMesh||!m?.isMeshStandardMaterial||list.has(m)||m.transparent||m.alphaTest||
       obj.isInstancedMesh||obj.userData.transient||obj.userData.inscription||
       m.onBeforeCompile!==T.Material.prototype.onBeforeCompile)continue;
    const name=m.name+' '+obj.name;
    const ground=streets.has(obj.name)||/(asphalt|road|Lanes • residential|worn|12 • lane|tracks|runway)/i.test(name);
    const stone=/(07 • |kerb|pav|plaster|brick|slate|limestone|granite|marble|wall|Stone|mineral|Masonry|balcony|Whitehall|tiled|slab|fa[çc]ade|terracotta|concrete|forecourt|stadium walks|apron|paver|inner court|shingle|stucco|[Cc]ourse|[Ss]quare|cladding|West ashlar|track composite)/i.test(name);
    if(m!==primary&&(!m.map||!ground&&!stone))continue;
    if(m!==primary&&/(canopy planting|branch|grass|evergreen|leaf|bark|plant|door lettering|signage|letter|Banner|script|sticker|crest)/i.test(name))continue;
    const mineral=config.album&&/Motto stone - mineral facets/.test(name);
    const strength=m===primary?.472:ground?1.08:.614;
    list.add(m);
    m.onBeforeCompile=shader=>{
      Object.assign(shader.uniforms,{grit16:shared.texture,grainGain16:shared.gain,
          coat16:{value:strength},court16:{value:cover},site16:{value:site},contact16:ambient});
      shader.vertexShader='varying vec4 surface16;\n'+shader.vertexShader.replace('#include <project_vertex>',`
        surface16=vec4((modelMatrix*vec4(transformed,1.)).xyz,abs((mat3(modelMatrix)*normal).y));
        #include <project_vertex>
      `);
      shader.fragmentShader='varying vec4 surface16; uniform sampler2D grit16,court16; uniform vec4 site16; uniform float coat16,grainGain16,contact16;\n'+
        shader.fragmentShader.replace('#include <color_fragment>',`
        float relief17=0.;
        #ifdef USE_MAP
          // Use linear map luminance BEFORE multiplying by vertex colour.
          // A baked brick joint and its bump can never slide past each other.
          vec3 surfaceInk17=diffuseColor.rgb;
          float value17=dot(surfaceInk17,vec3(.297,.587,.116));
          relief17=smoothstep(.038,.586,value17);
        #endif
        #include <color_fragment>
        vec3 pt16=surface16.xyz;
        vec2 plane16=pt16.xz+(coat16<1.?pt16.y:0.)*vec2(.7728,1.0724);
        vec2 wide16=vec2(.783*plane16.x-.622*plane16.y,.622*plane16.x+.783*plane16.y);
        float scale16=length(cameraPosition-pt16);
        float close16=(1.-smoothstep(14.,49.,scale16))*grainGain16;
        float fine16=texture2D(grit16,plane16*.895).g-.5;
        float cloud16=texture2D(grit16,wide16*.0781).g-.5;
        float body16=texture2D(grit16,(plane16*.0161)+vec2(.34,.43)).g-.5;
        float patina16=(1.-smoothstep(.03,.768,pt16.y+.149*body16))*(1.-clamp(surface16.w,0.,1.));
        float gravel16=smoothstep(.71,1.,coat16)*clamp(surface16.w,0.,1.);
        float stone16=texture2D(grit16,wide16*.2899+vec2(.2,.76)).g-.5;
        float chips16=clamp(stone16*abs(stone16)*6.3,-.19,.25);
        float value16=(1.26*fine16+.419*cloud16+mix(.273*stone16,.679*chips16,gravel16))*close16;
        value16+=(.359*body16+.166*cloud16)*(1.-smoothstep(23.,124.,scale16));
        diffuseColor.rgb*=1.+clamp(coat16*value16,-.292,.322)-patina16*.191;
        diffuseColor.rgb+=vec3(.042,.016,-.031)*body16*close16;
        float base17=1.-smoothstep(.04,1.271,pt16.y+.31*cloud16);
        float rain17=(.55*cloud16+body16+.39*stone16)*base17;
        float polish17=smoothstep(.05,.33,body16*.54+.7*cloud16)*gravel16;
        float patina17=base17*(1.-surface16.w);
        diffuseColor.rgb*=1.+close16*(.39*rain17-.038*polish17-.027*patina17);
        diffuseColor.rgb+=vec3(.013,.009,.006)*(1.-relief17)*patina17*close16;
      `).replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        // Project an apparent fraction of a millimetre of pavement relief
        // onto the actual face. Mips and a distance fade cap the response to
        // grazing light. All stone and concrete use the same shared shader.
        vec3 sx16=dFdx(-vViewPosition),sy16=dFdy(-vViewPosition);
        vec3 rX16=cross(sy16,normal),rY16=cross(normal,sx16);
        float det16=dot(sx16,rX16);
        float bump16=(fine16+.62*stone16)*mix(.000636,.00263,gravel16)
          +relief17*mix(.00241,.00047,gravel16);
        vec3 slope16=(dFdx(bump16)*rX16+dFdy(bump16)*rY16)*sign(det16)/max(abs(det16),.00000017);
        float edge16=(1.-smoothstep(2.9,11.,scale16))*grainGain16;
        normal=normalize(normal-clamp(slope16,vec3(-.22),vec3(.22))*edge16);
      `).replace('#include <aomap_fragment>',`
        #include <aomap_fragment>
        vec2 siteUV16=(vec2(-pt16.z,pt16.x)+site16.zw)*site16.xy;
        float shade16=texture2D(court16,siteUV16).r*(1.-smoothstep(.092,.671,pt16.y))*contact16;
        shade16*=.364+.636*surface16.w;
        reflectedLight.indirectDiffuse*=1.-shade16*.792;
        reflectedLight.directDiffuse*=1.-shade16*.261;
        reflectedLight.indirectSpecular*=1.-shade16*.515;
      `).replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor+value16*coat16*.426-.146*polish17*close16-.029*patina17,.28,1.);
      `)
      // The stone uses a continuous world-space projection at print scale.
      // Screen derivatives remove the crystal flecks before they alias. The
      // lettering is its own geometry and receives none of this pigment.
      if(mineral)shader.fragmentShader=shader.fragmentShader.replace('float base17=',`
        vec2 plate17=vec2(1.48*pt16.x+.318*pt16.z+.23*pt16.y,1.963*pt16.y-.281*pt16.z-.138*pt16.x);
        float footprint17=max(length(dFdx(plate17)),length(dFdy(plate17)));
        float grit17=texture2D(grit16,plate17*.618).g-.50;
        float seed17=texture2D(grit16,plate17*1.419+vec2(.3,.73)).r-.50;
        float quartz17=smoothstep(.038,.19,seed17*.688+grit17*.766+cloud16*.514);
        float hair17=1.-smoothstep(.00186,.008,footprint17);
        diffuseColor.rgb*=1.+hair17*clamp(grit17*1.11+seed17*.863,-.162,.163);
        diffuseColor.rgb+=hair17*quartz17*vec3(.042,.038,.031);
        fine16+=hair17*(.562*grit17+.522*seed17);
        float base17=`).replace('smoothstep(2.9,11.,scale16)','smoothstep(12.,18.,scale16)');
    };
    m.customProgramCacheKey=()=>mineral?'renmin.grain.17.mineral':'renmin.grain.17';m.needsUpdate=true
  }
  function quality(g){
    shared.gain.value=g.anis>=8?1:g.anis===4?.914:.686;
    const maps=new Set([map]);
    for(const m of list)if(m.map)maps.add(m.map);
    for(const v of maps)if(v.anisotropy!==g.anis){v.anisotropy=g.anis;v.needsUpdate=true}
  }
  quality(config);
  return {quality,count:list.size,ambient,cover,map}
}

/* Road stripes are thin horizontal surfaces. Export the actual surveyed
   corners. Expand only the rasterized edge so a pixel sees the fraction
   of the line inside its footprint. The road itself owns depth and casts
   no shadow from the paint. An 8 mm worn band breaks up the edge. */
function roadInk16(T,name,attach){
  const pos=[],dir=[],extent=[],colors=[],indices=[],col=new T.Color();
  const rows=[];
  let check=71215;
  function paint(s,r,y,ux,ur,w,h,c){
    if(!(w>0&&h>0))return;
    const row=[s,r,y,ux,ur,w,h,c];rows.push(row);
    for(let j=0;j<7;j++)check=Math.imul(check^Math.round(row[j]*1e5),16777619)>>>0
  }
  function build([s,r,y,ux,ur,w,h,c],level){
    if(level===0)return;
    col.set(c);
    const corner=(u,d,at,full)=>{
      pos.push(r+ur*u*w*.5+ux*d*h*.5,at,-s-ux*u*w*.5+ur*d*h*.5);
      extent.push(w*.5,h*.5,u,d);dir.push(full?ur:0,full?-ux:0);
      colors.push(col.r,col.g,col.b)
    };
    if(Array.isArray(level)){
      // Side streets can rise where they cross the older street. Clip
      // in local coordinates and keep the paint pattern continuous.
      for(let j=0;j<level.length;j+=7){
        const k=pos.length/3,at=level[j]*.00001;
        for(let i=1;i<7;i+=2)corner(level[j+i]*1e-7,level[j+i+1]*1e-7,at,false);
        indices.push(k,k+2,k+1)
      }
      return
    }
    const k=pos.length/3,at=level===undefined?y:level*.00001;
    corner(-1,-1,at,true);corner(1,-1,at,true);corner(1,1,at,true);corner(-1,1,at,true);
    indices.push(k,k+2,k+1,k,k+3,k+2)
  }
  function line(f,u,d,y,w,h,c){
    const [s,r]=f.pt(u,d),[x,z]=f.pt(u+1,d);
    paint(s,r,y,x-s,z-r,w,h,c)
  }
  function stripe(s,r,y,w,h,c,angle=0){
    paint(s,r,y,Math.cos(angle),-Math.sin(angle),w,h,c)
  }
  function add(){
    if(pos.length)throw Error('Duplicated road paint group '+name);
    const raw=runtime16.options.has('lineSurvey');
    if(raw)(window.inkPlan16??={})[name]=[check,rows];
    const [signature,table]=window.ROAD_LEVELS16?.[name]||[];
    const aligned=!raw&&signature===check;
    if(!raw&&!aligned)(window.staleLines16??=[]).push(name);
    for(let i=0;i<rows.length;i++)build(rows[i],aligned?table[i]:undefined);
    const g=new T.BufferGeometry(),m=new T.MeshStandardMaterial({
      vertexColors:true,roughness:.93,transparent:true,depthWrite:false,side:T.FrontSide
    });
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    g.setAttribute('stripe16',new T.Float32BufferAttribute(extent,4));
    g.setAttribute('axis16',new T.Float32BufferAttribute(dir,2));
    g.setIndex(indices);g.computeVertexNormals();
    m.name=name;
    const obj=attach(name,g,m,false);
    obj.renderOrder=-7;
    return obj
  }
  return {stripe,line,add}
}
function pigment16(m,texture){
  m.onBeforeCompile=shader=>{
    shader.uniforms.mineral16=texture;
    shader.vertexShader='attribute vec4 stripe16;attribute vec2 axis16;varying vec4 measure16;varying vec2 lane16;\n'+
      shader.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        vec2 extension16=dot(axis16,axis16)>.5?.063*stripe16.zw:vec2(0.);
        transformed.xz+=mat2(axis16,vec2(-axis16.y,axis16.x))*extension16;
        measure16=vec4(stripe16.xy,stripe16.zw*stripe16.xy+extension16);
        lane16=transformed.xz;
      `);
    shader.fragmentShader='varying vec4 measure16;varying vec2 lane16;uniform sampler2D mineral16;\n'+
      shader.fragmentShader.replace('#include <color_fragment>',`
        #include <color_fragment>
        // Integrate a stripe narrower than one pixel as well as both
        // edges of a wider line. Keep grit fixed in the campus frame.
        vec2 reach16=measure16.xy,pixel16=abs(measure16.zw);
        vec2 span16=min(vec2(.124),.0072+1.112*fwidth(measure16.zw));
        float grain16=texture2D(mineral16,lane16*.87).g-.5;
        float tear16=texture2D(mineral16,lane16*.205).r-.5;
        float wash16=texture2D(mineral16,lane16*.0363).r-.5;
        float edge16=min(reach16.x-pixel16.x,reach16.y-pixel16.y);
        float wear16=1.-smoothstep(.001,.033,edge16+.035*tear16);
        reach16+=.013*grain16+.016*tear16;
        vec2 inside16=clamp((reach16-pixel16)/span16+.5,0.,1.)
          -clamp((-reach16-pixel16)/span16+.5,0.,1.);
        float age16=smoothstep(.065,.178,abs(grain16)-.31*tear16);
        diffuseColor.rgb*=clamp(.958+grain16*.742+tear16*.513+wash16*.47,.655,1.14);
        diffuseColor.a*=inside16.x*inside16.y*clamp(.967-.056*wear16
          -age16*(.273+.231*wear16)-.23*max(.0,-wash16),0.,1.);
      `)
  };
  m.customProgramCacheKey=()=> 'renmin.roadInk.16'
}
