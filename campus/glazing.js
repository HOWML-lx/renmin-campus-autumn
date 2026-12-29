/* Static world probes with view-dependent Fresnel on the entrance glazing.
   The cubemaps are captured from this 3D scene, in memory. Only the pane
   textures travel with the static GLB. */
function campusGlass(T,scene,E){
  const rand=studyRandom(98421);
  const tint=paper(2048);tint.scale(2,2);
  const rect=(x,y,w,h,c)=>{tint.fillStyle=c;tint.fillRect(x,y,w,h)};
  // One pane per cell. Leave several offices unlit, set blinds at varying heights.
  for(let i=0;i<32;i++){
    const x=(i%8)*128,y=Math.floor(i/8)*256,door=i<8;
    const c=tint.createLinearGradient(0,y,0,y+256);
    c.addColorStop(0,door?'#535147':'#6b8296');
    c.addColorStop(.55,door?'#233335':'#39424c');
    c.addColorStop(1,door?'#161f23':'#192531');
    rect(x,y,128,256,c);
    if(!door&&rand()>.36){
      const height=7+rand()**1.7*158;
      rect(x+1,y,126,height,'#ccc4a588');
      for(let n=4;n<height;n+=5)rect(x,y+n,128,1.6,'#46434169');
      rect(x,y+height,128,3,'#ae9984')
    }
    if(!door&&rand()>.52){
      const start=rand()<.5?0:64;
      for(let j=0;j<8;j++){
        const light=154+rand()*42;
        rect(x+start+j*8,y,8,251,'rgba('+light+','+(light-12)+','+(light-27)+',.78)')
      }
    }
    if(door)for(const j of [.05,.37,.71])rect(x+j*128,y+32,2,224,'#26201bec');
    if(i%3===1)rect(x+13,y+28,92,3.67,door?'#97784b':'#ffd889');
    rect(x,y,128,13,'#231a1741');rect(x,y,8,256,'#231a1747');
    rect(x+2,y+3,1,245,'#e0eaff53')
  }
  const map=paintMap(T,tint);map.anisotropy=4;
  const groups=[];
  let sun='day',allowCache=false;
  const stored=window.campusReflections16||new Map();
  const flags=new URLSearchParams(location.search);
  const album=flags.has('album17'),baking=flags.has('bakeReflections')||album;
  function probe(name,s,r,height,size,local=false){
    // Dense glazing at the five new or revised entrances. Reserve the
    // largest captures for panes a visitor can approach on foot.
    if(/clinic and courts|south entrance|Lide courtyard|east canteen|arcade$/.test(name))size=608;
    else if(/Qiushi|Mingde|open reading|Chunhua east|Youyi Road/.test(name))size=432;
    if(album)size=size>=608?832:size>=384?704:size>=256?544:448;
    const rt=new T.WebGLCubeRenderTarget(size,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
    const cam=new T.CubeCamera(.27,650,rt);
    cam.layers.enable(1);
    cam.position.set(r,height,-s);
    const pos=[],uv=[],tri=[],norm=[],strength=[],sizes=[],rebates=[];
    function pane(s,r,y,w,h,angle=0,door=false,open=0,mirror=0){
      const ax=Math.cos(angle),az=Math.sin(angle),first=pos.length/3;
      if(!door&&!open&&y>.57&&y<8.26&&w>.747&&w<3.616&&h>1.06&&h<2.74&&mirror>=0)
        rebates.push(s,r,y,w,h,angle);
      const ix=Math.floor(rand()*8),iy=door?3:Math.floor(rand()*3);
      for(let i=0;i<4;i++){
        const u=i===0||i===3?0:1,v=i<2?0:1;
        const lean=open*(1-v),length=Math.hypot(h,open);
        pos.push(r+ax*w*(u-.5)+az*lean,y+v*h,-s-az*w*(u-.5)+ax*lean);
        norm.push(az*h/length,open/length,ax*h/length);
        sizes.push(w,h);
        strength.push(mirror||(name.startsWith('Academic')?(door?.107:.236+ix*.012):door?.27:.33));
        uv.push((ix+.013+u*.974)/8,(iy+.007+v*.986)/4)
      }
      tri.push(first,first+1,first+2,first,first+2,first+3)
    }
    const result={name,pane,cam,rt,rebates,get lights(){return this.lampCount??pos.length/12},ready:false,view:{value:rt.texture}};
    function build(){
      const mat=new T.MeshStandardMaterial({map,roughness:.245,metalness:.15,side:T.DoubleSide});
      mat.onBeforeCompile=shader=>{
        shader.uniforms.campusSky=result.view;
        shader.uniforms.glassOrigin={value:cam.position};
        shader.uniforms.parallaxRadius={value:local?13.6:5000};
        shader.vertexShader='attribute vec2 reveal17; varying vec2 aperture17; attribute float glint; varying float reflectance; varying vec3 surface,axis;\n'+
          shader.vertexShader.replace('#include <begin_vertex>',
            '#include <begin_vertex>\n surface=position;axis=normal;reflectance=glint;aperture17=reveal17;');
        shader.fragmentShader='varying vec2 aperture17; uniform samplerCube campusSky; uniform vec3 glassOrigin; uniform float parallaxRadius; varying vec3 surface,axis; varying float reflectance;\n'+
          shader.fragmentShader.replace('#include <opaque_fragment>',[
          'vec3 eye=normalize(surface-cameraPosition),ref=reflect(eye,axis);',
          'float k=pow(clamp(1.-abs(dot(eye,axis)),0.,1.),3.0);',
          'vec3 delta=surface-glassOrigin;',
          'float parallax=min(1.,parallaxRadius/max(length(delta),.001));',
          'vec3 projected=ref*33.+delta*(reflectance<0.?.048:parallax);',
          'vec3 environment=textureCube(campusSky,projected).rgb;',
          'float amount=abs(reflectance)+.36*k;',
          'vec3 interior=.46*outgoingLight+.58*diffuseColor.rgb;',
          'float depth=smoothstep(.12,.23,reflectance);',
          // Look into a recessed lobby through the outer leaf of glass.
          // Reprojection is anchored in metres across a bank of doors so
          // the reflected street and distant reveals move at different rates.
          `float near16=1.-smoothstep(12.,38.,distance(cameraPosition,surface));
          if(near16>0. && reflectance>0. && (reflectance<.16 || vMapUv.y>.752)){
            vec3 up16=vec3(0.,1.,0.);
            vec3 right16=normalize(cross(up16,axis));
            vec2 ray16=vec2(dot(eye,right16),eye.y)/max(.17,abs(dot(eye,axis)));
            vec2 face16=vec2(dot(surface,right16),surface.y);
            vec2 behind16=face16+ray16*2.66;
            vec2 door16=abs(fract(behind16/vec2(1.19,3.72)+vec2(.165,.27))-.5);
            vec2 aa16=clamp(fwidth(door16),.001,.06);
            vec2 metal16=smoothstep(vec2(.478,.492)-aa16,vec2(.478,.492)+aa16,door16);
            float edge16=max(metal16.x,metal16.y);
            float nearDoor16=1.-smoothstep(3.16,3.27,behind16.y);
            nearDoor16*=smoothstep(.24,.37,behind16.y);
            vec2 far16=face16+ray16*5.17;
            vec2 pane16=abs(fract(far16/vec2(1.46,4.12)+vec2(.42,.15))-.5);
            float glow16=(1.-smoothstep(.37,.41,pane16.x))*(1.-smoothstep(.282,.329,pane16.y));
            float sky16=smoothstep(.36,1.68,far16.y)*(1.-smoothstep(2.81,2.93,far16.y));
            vec3 inner16=vec3(.018,.029,.037)+vec3(.023,.037,.045)*glow16*sky16;
            inner16+=vec3(.026,.024,.022)*(1.-smoothstep(.05,.35,behind16.y));
            inner16*=1.-.642*edge16*nearDoor16;
            float strip16=(1.-smoothstep(.048,.081,abs(behind16.y-3.114)))*
              (1.-smoothstep(.192,.207,abs(fract(.401*behind16.x)-.5)));
            inner16+=strip16*vec3(.13,.11,.083);
            float f16=near16*(1.-.63*k);
            interior=mix(interior,inner16,.447*f16);
            amount=clamp(amount*(1.-.096*f16),.026,.72);
          }`,
          room17,
          'outgoingLight=interior*(1.-amount)*mix(.51,1.,depth)+environment*vec3(.81,.903,1.0)*amount+vec3(.019,.028,.04)*depth;',
          // Blue curtain glass on both returns of the tall dining stair.
          'if(surface.z < -774.12 && surface.z > -782.76 && surface.x > 361.92 && surface.x < 371.75) outgoingLight=outgoingLight*vec3(.49,.732,1.)+vec3(.009,.036,.064);',
          '#include <opaque_fragment>'].join('\n'))
      };
      const geo=new T.BufferGeometry();
      for(const [key,a,n] of [['position',pos,3],['normal',norm,3],['uv',uv,2],['glint',strength,1],['reveal17',sizes,2]])
        geo.setAttribute(key,new T.Float32BufferAttribute(a,n));
      geo.setIndex(tri);
      const obj=new T.Mesh(geo,mat);obj.name=name;scene.add(obj);
      // The typed attributes now own the buffers. Do not retain each
      // probe's authoring arrays throughout the walk or export.
      result.lampCount=pos.length/12;
      pos.length=uv.length=tri.length=norm.length=strength.length=sizes.length=rebates.length=0;
      Object.assign(result,{mat,obj})
    }
    result.build=build;groups.push(result);return result
  }
  const hall=probe('Qiushi glass - campus reflection',E-7.2,0,5.7,384);
  const lodge=probe('Gate lodge glass',-47,4.47,2.46,192);
  const central=probe('Academic glazing - lawn reflections',334.8,16.48,7.53,256);
  const first=probe('Academic glazing - Chunhua east',193.8,-39.25,6.6,256);
  const west=probe('Academic glazing - Humanities and Teaching 3',439.2,-39.95,7.3,256);
  const stacks=probe('Academic glazing - open reading court',244.2,271.46,6.21,256);
  const auditorium=probe('Academic glazing - Yifu and Chongde',213.64,61.12,7.27,256);
  const gym=probe('Academic glazing - stadium',619.36,64.25,6.82,192);
  const square=probe('Academic glazing - Mingde Square',889.8,275.88,12.64,256);
  const court=probe('Academic glazing - Mingde Hall',890.7,371.18,8.1,256);
  // A door should reflect its own street. New cells are separated by
  // the canteen grove, the Jinqin court fence and the south dormitory wall.
  const dining=probe('Academic glazing - Pinyuan grove',927.01,45.39,2.71,256,true);
  const dorms=probe('Academic glazing - Jinqin courts',793.51,82.37,3.65,224,true);
  const chunhua=probe('Academic glazing - Chunhua west',748.45,-31.826,2.38,256,true);
  const northCorner=probe('Academic glazing - dining southwest',789.08,356.16,11.4,208,true);
  const zhixing=probe('Academic glazing - Zhixing lane',701.92,405.93,3.4,224,true);
  const north=probe('Academic glazing - dining east',747.91,390.22,4.75,224,true);
  const yiyuan=probe('Academic glazing - Yiyuan trees',746.39,287.93,4.38,224,true);
  const redLane=probe('Academic glazing - Dongfeng and Honglou',14.36,80.4,3.69,224,true);
  const eastDining=probe('Academic glazing - east canteen',129.6,-47.98,2.73,224,true);
  const clinic=probe('Academic glazing - clinic and courts',645.5,-134.47,3.666,256,true);
  const pool=probe('Academic glazing - south entrance',549.39,-167.97,3.68,224,true);
  const arcade=probe('Academic glazing - arcade',918.38,151.9,4.68,256,true);
  const lide=probe('Academic glazing - Lide courtyard',-12.93,-67.39,11.76,320,true);
  const youyi=probe('Academic glazing - Youyi Road',313.23,-103.82,3.73,224,true);
  // Distinct sky and treeline for the north-side courts. A window in
  // the cultural centre should not sample the far side of the library.
  const culture=probe('Academic glazing - Culture',-46.2,186.12,5.8,320,true);
  const linEast=probe('Academic glazing - Lin lane',130.22,409.81,5.1,288,true);
  const linWest=probe('Academic glazing - north pitches',263.17,391.33,6.3,256,true);
  const jingEast=probe('Academic glazing - Jing east',455.49,273.11,4.15,256,true);
  const jingWest=probe('Academic glazing - Jing west',539.61,368.12,5.1,256,true);
  const alumni=probe('Academic glazing - alumni',584.81,135.07,5.2,288,true);
  const arts=probe('Academic glazing - Arts court',475.24,133.62,6.3,320,true);
  const museum=probe('Academic glazing - Museum',405.72,51.03,5.2,320,true);
  const science=probe('Academic glazing - Science',335.18,126.73,5.71,256,true);
  const huixian=probe('Academic glazing - Huixian Rd',448.337,235.9,4.622,256,true);
  // Each side of the long avenue has its own reflection, independent of camera position.
  function school(s,r,...pane){
    if(s<60&&r>129&&r<231){culture.pane(s,r,...pane);return}
    if(s<303&&r>367||s<147&&r>226){(s<192?linEast:linWest).pane(s,r,...pane);return}
    if(s>355&&s<614&&r>242){(s<481?jingEast:jingWest).pane(s,r,...pane);return}
    if(s>319&&s<614&&r>206&&r<=242){huixian.pane(s,r,...pane);return}
    if(s>532&&s<615&&r>138&&r<202){alumni.pane(s,r,...pane);return}
    if(s>317&&s<531&&r>45&&r<=206){
      const nearest=s<393&&r>104?science:s<477&&r<119?museum:arts;
      nearest.pane(s,r,...pane);return
    }
    if(s>611&&s<680&&r< -139){clinic.pane(s,r,...pane);return}
    if(s>524&&s<598&&r< -149){pool.pane(s,r,...pane);return}
    if(s>884&&s<961&&r>123&&r<205){arcade.pane(s,r,...pane);return}
    if((s< -32&&r< -39)||(r < -97&&s<67)){lide.pane(s,r,...pane);return}
    if(s>=70&&s<518&&r< -106.03){youyi.pane(s,r,...pane);return}
    if(s<125&&r>39.5&&r<210){redLane.pane(s,r,...pane);return}
    if(s>29&&s<168&&r< -49&&r> -93){eastDining.pane(s,r,...pane);return}
    if(s>604&&s<791&&r>242&&r<458){
      const p=r<354?yiyuan:s>774.05&&r>359?northCorner:s>746?north:zhixing;
      p.pane(s,r,...pane);return
    }
    if(s>699&&s<980&&r<156.4&&r> -59){
      const here=r< -25?chunhua:s>875?dining:dorms;
      here.pane(s,r,...pane);return
    }
    const pick=s>798?(r>348?court:square):s>510?gym:s>146&&s<275&&r>68&&r<124?auditorium:r>106?stacks:s<272&&r< -45?first:s>410&&r< -24?west:central;
    pick.pane(s,r,...pane)
  }
  const ground=probe('Stonework reflections',85.07,-.63,.19,256);
  function bindPaving(mesh,center){
    ground.cam.position.set(center[1],.19,-center[0]);
    ground.obj=mesh
  }
  function capture(renderer,sky){
    if(!groups[0].obj.visible||groups.every(p=>p.ready))return;
    if(allowCache&&!baking){
      for(const p of groups){
        const maps=stored.get(sun+' / '+p.name);
        if(maps){
          p.view.value=maps;p.ready=true
        }
      }
      if(groups.every(p=>p.ready))return
    }
    const location=sky.position.clone(),hidden=scene.children.filter(obj=>
      obj.visible&&(obj.isGroup||obj.name==='direct'||obj.name==='trace'||obj.userData.transient));
    for(const g of groups)g.obj.visible=false;
    for(const obj of hidden)obj.visible=false;
    try{
      for(const p of groups)if(!p.ready){
        p.view.value=p.rt.texture;
        sky.position.copy(p.cam.position);p.cam.update(renderer,scene);p.ready=true
      }
    }finally{
      sky.position.copy(location);for(const g of groups)g.obj.visible=true;
      for(const obj of hidden)obj.visible=true
    }
  }
  let key;
  return {central:school,hall:hall.pane,lodge:lodge.pane,capture,wetSky:ground.view,bindPaving,probes:groups,
    invalidate(key){sun=key||sun;for(const p of groups)p.ready=false},
    build(){for(const p of groups)if(p!==ground)p.build()},
    style(color,trees,arbor){
      allowCache=!!(trees&&arbor);
      const next=String(trees)+arbor;
      for(const p of groups){p.obj.visible=p===ground||color;if(next!==key)p.ready=false}
      key=next
    }
  }
}
