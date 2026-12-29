/* Grass bends on its own spine. The root grid comes from the uppermost
   geometry and excludes path edges, curbs, walls and all playing fields. */
function underfoot16(T,scene,clock){
  const pixels=window.siteLawn16;
  if(!pixels)return ()=>{};
  delete window.siteLawn16;
  const rnd=studyRandom(110329),twoPi=Math.PI*2;
  const geo=new T.BufferGeometry(),pos=[],nor=[],rgb=[],index=[];
  for(let i=0;i<18;i++){
    const a=i*2.399963+rnd()*.17,s=Math.sin(a),c=Math.cos(a);
    const x=(rnd()-.5)*.231,z=(rnd()-.5)*.225;
    const height=.045+.075*rnd(),width=.0031+.0041*rnd(),lean=.025+.045*rnd();
    const base=pos.length/3;
    const warm=i%5===0?1.42:i%4===0?.76:1.023;
    for(const [u,v,t,k]of [[-1,0,0,.34],[1,0,0,.371],[-.645,.58,.22,.79],[.605,.565,.27,.806],[0,1,1,1.23]]){
      pos.push(x+u*width*c+lean*t*s,v*height,z-u*width*s+lean*t*c);
      nor.push(s*.44+.33*c*u,.89,c*.44-.33*s*u);
      rgb.push(warm*k,k,k*(i%3?.941:1.41))
    }
    for(const j of [0,1,2,2,1,3,2,3,4])index.push(base+j)
  }
  for(const [key,buf]of [['position',pos],['normal',nor],['color',rgb]])geo.setAttribute(key,new T.Float32BufferAttribute(buf,3));
  geo.setIndex(index);
  const grass=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.986});
  const range={value:0},thick={value:0};
  grass.onBeforeCompile=shader=>{
    shader.uniforms.breeze16=clock;shader.uniforms.sward16=range;shader.uniforms.thick16=thick;
    shader.vertexShader='attribute float short16;uniform float breeze16,sward16,thick16;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      vec3 transformed=position;
      vec3 p=instanceMatrix[3].xyz;
      float dist16=length(cameraPosition-p);
      float radius=mix(sward16,thick16,short16);
       float reach=1.-smoothstep(radius*.608,radius,dist16);
      float freq=1.24*${weather17.shader('p','breeze16')}+.215*sin(breeze16*2.47-p.x*.76);
      float delta=position.y*position.y;
      transformed.xz+=vec2(1.37,.51)*delta*freq;
      transformed.y=transformed.y*reach-.0098;
    `);
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      outgoingLight=outgoingLight*.786+diffuseColor.rgb*.375;
      #include <opaque_fragment>
    `)
  };
  const limit=29248;
  const close=new T.InstancedBufferAttribute(new Float32Array(limit),1);
  close.setUsage(T.DynamicDrawUsage);geo.setAttribute('short16',close);
  const obj=new T.InstancedMesh(geo,grass,limit);
  obj.instanceColor=new T.InstancedBufferAttribute(new Float32Array(3*limit),3);
  obj.instanceColor.setUsage(T.DynamicDrawUsage);obj.instanceMatrix.setUsage(T.DynamicDrawUsage);
  obj.count=0;obj.visible=false;obj.receiveShadow=true;obj.castShadow=false;
  obj.frustumCulled=false;obj.userData.transient=true;obj.name='16 / Near lawn · blades';
  obj.layers.set(3);scene.add(obj);
  const M=obj.instanceMatrix.array,C=obj.instanceColor.array;
  let prevS=Infinity,prevR=Infinity,prevH=Infinity;
  const {w,h,scale,s:offS,r:offR,data}=pixels;
  return (s,r,y,enabled,reach,view)=>{
    const far=reach>=29?14:reach>=23?11:reach>=14?8:0;
    if(!enabled||!far||y>far+2){
      obj.visible=false;prevS=Infinity;return
    }
    const near=far===14?6.9:far===11?5.34:3.54;
    thick.value=near;
    if(!view?.changed&&range.value===far&&(prevS-s)**2+(prevR-r)**2+(prevH-y)**2<.753)return;
    prevS=s;prevR=r;prevH=y;range.value=far;
    const R=far+1.29,rr=R*R;
    const lo=Math.max(0,Math.floor((s-offS-R)*scale));
    const hi=Math.min(w,Math.ceil((s-offS+R)*scale));
    const first=Math.max(0,Math.floor((r-offR-R)*scale));
    const last=Math.min(h,Math.ceil((r-offR+R)*scale));
    let num=0;
    for(let j=first;j<last;j++)for(let i=lo;i<hi;i++){
      const at=i+w*j,n=data[at];
      if(!n||num===limit)continue;
      const X=(j+.5)/scale+offR,Z=-((i+.5)/scale+offS),Y=((n&1023)-1)*.002-.04;
      const span=(n>>>10)/63||1;
      const d2=(X-r)**2+(Z+s)**2+(Y-y)**2;
      if(d2>rr||view?.skips(X,Y,Z,.53))continue;
      const layers=d2<(near+1.16)**2?(far===14?5:far===11?4:3):1;
      // Position hash is independent of the order in which one enters
      // a garden. A moving camera does not reseed nearby grass or colour.
      let k=Math.imul(at,0x45d9f3b);k=Math.imul(k^(k>>>16),0x45d9f3b);
      for(let clump=0;clump<layers&&num<limit;clump++){
      if(clump)k=Math.imul(k^(k>>>13),0x27d4eb2d);
      const a=twoPi*((k&1023)/1024),size=(((k>>>10)&255)*.002+.721)*(clump?.773:1.058);
      const turn=Math.cos(a),rise=Math.sin(a),m=num*16,v=num*3;
      const wave=.5+.271*Math.sin(X*1.43+Z*.823)+.217*Math.cos(X*3.41-Z*2.61);
      const sun=(.73+.48*wave)*(clump?.88+.0017*((k>>>13)&127):1);
      M[m]=turn*span;M[m+1]=0;M[m+2]=-rise*span;M[m+3]=0;
      M[m+4]=0;M[m+5]=size*(.831+wave*.499)*(.68+span*.32);M[m+6]=M[m+7]=0;
      M[m+8]=rise*span;M[m+9]=0;M[m+10]=turn*span;M[m+11]=0;
      M[m+12]=X+(((k>>>18)&127)-63.5)*.00089*span;
      M[m+13]=Y;M[m+14]=Z+(((k>>>25)&127)-63.5)*.00089*span;M[m+15]=1;
      C[v]=sun*(.132+.077*size);C[v+1]=sun*(.187+.108*size);C[v+2]=sun*(.031+.014*wave);
      close.array[num]=clump?1:0;
      ++num
      }
    }
    obj.count=num;obj.visible=num>0;
    if(num)for(const a of [obj.instanceMatrix,obj.instanceColor,close]){
      a.clearUpdateRanges();a.addUpdateRange(0,num*a.itemSize);a.needsUpdate=true
    }
  }
}

/* The distant colour map still provides mowing stripes, damp hollows
   and tree shadows. A seamless stand of flattened blades lies below the
   lifted tufts to keep the soil legible down to ankle height. */
function shortTurf16(){
  const n=1536,c=paper(n,n),rng=studyRandom(29745635),flow=periodic16(132304);
  c.fillStyle='#858585';c.fillRect(0,0,n,n);
  for(let i=0;i<63800;i++){
    const x=rng()*n,y=rng()*n;
    const warm=rng(),level=44+rng()*154;
    const angle=5.38*flow(x/n,y/n,8)+2.7*(rng()-.5);
    const len=5+38*rng(),w=.73+3.7*rng(),dx=Math.cos(angle),dy=Math.sin(angle);
    const shade='rgba('+Math.round(level+warm*21)+','+Math.round(level+8)+','+Math.round(level-10*warm)+',.8)';
    c.fillStyle=shade;
    const xs=x<48?[x,x+n]:x>n-48?[x,x-n]:[x];
    const ys=y<48?[y,y+n]:y>n-48?[y,y-n]:[y];
    for(const a of xs)for(const b of ys){
      c.beginPath();c.moveTo(a,b);
      c.quadraticCurveTo(a+dx*len*.44-dy*w,b+dy*len*.44+dx*w,a+dx*len+dy*w*1.73,b+dy*len-dx*w*1.73);
      c.quadraticCurveTo(a+dx*len*.34+dy*w*.52,b+dy*len*.34-dx*w*.52,a+dy*w,b-dx*w);c.fill()
    }
  }
  return c
}
function turfFinish16(T,scene){
  const g=paintMap(T,painted('short-turf16',shortTurf16),true,false);g.anisotropy=8;
  g.name='16 / cut grass';
  for(const obj of scene.children){
    const m=obj.material;
    if(!m?.isMeshStandardMaterial||!/^(Teaching lawn|Planted verges|West - landscaped|Baijia - hill and turf|Pinyuan . autumn lawn|09 . lawns|10 . lawn|11 . garden turf|12 . groundcover|1[345] . green|Lawn grass|Qiushi inner beds)/.test(obj.name))continue;
    const coat=m.onBeforeCompile,key=m.customProgramCacheKey();
    m.onBeforeCompile=(shader,renderer)=>{
      coat.call(m,shader,renderer);
      shader.uniforms.sod16={value:g};
      shader.vertexShader='varying vec3 lot16;\n'+shader.vertexShader.replace('#include <project_vertex>',`
        lot16=(modelMatrix*vec4(transformed,1.)).xyz;
        #include <project_vertex>
      `);
      shader.fragmentShader='uniform sampler2D sod16; varying vec3 lot16;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
        #include <color_fragment>
        float a16=1.-smoothstep(3.4,15.,distance(cameraPosition,lot16));
        vec3 d16=texture2D(sod16,lot16.xz*.527).rgb;
        float k16=texture2D(sod16,vec2(lot16.z*.313-lot16.x*.271,lot16.x*.313+lot16.z*.271)).g;
        vec3 tone16=clamp(.91+1.168*(d16-vec3(.238,.234,.193))+.62*(k16-.228),vec3(.473),vec3(1.54));
        diffuseColor.rgb*=mix(vec3(1.),tone16,a16);
      `)
    };
    m.customProgramCacheKey=()=>key+'-sod16';m.needsUpdate=true
  }
  return g
}
