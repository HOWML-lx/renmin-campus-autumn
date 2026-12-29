/* Each loose ginkgo leaf is a pleated, split fan with a rolled petiole.
   Maples use five lobes. The falling time is absolute, including in the
   offline film. Only trees near the visitor update instance matrices. */
function autumnBreeze(T,scene,planting=[]){
  const rnd=studyRandom(99358),tau=2*Math.PI;
  const col=[0xffc32c,0xffd942,0xffb81b,0xe88713,0xfaaa13,0xffc918,0xfd8b1b];
  const russet=[0xde4c23,0xf58629,0xffad18,0xb13a21,0xe4652c,0xdf7e21];
  const cells=new Map(),cellSize=24;
  const key=(x,z)=>x*1024+z;
  const n=[0,0];
  function add(s,r,y,type,i){
    const w=.067+.062*rnd(),start=y*(.79+.3*rnd());
    const drift=-1.14+.28*rnd(),speed=.756+rnd()*.641;
    const cell=key(Math.floor(r/cellSize),Math.floor(-s/cellSize));
    if(!cells.has(cell))cells.set(cell,[]);
    const palette=type?russet:col;
    cells.get(cell).push({s,r,w,start,drift,speed,dur:(start+.1)/speed,type,
       phase:rnd(),seed:rnd()*tau,rotation:1.77+rnd()*2.5,color:new T.Color(palette[i%palette.length])});
    n[type]++
  }
  function group(count,lo,hi,width,margin,y){
    for(let i=0;i<count;i++){
      const s=lo+(hi-lo)*rnd(),r=(i%2?1:-1)*(margin+rnd()*width);
      add(s,r,y,0,i)
    }
  }
  group(112,6,71,7.73,0,7.8);
  group(38,-37,4,6.13,5.9,10.6);
  group(54,68,99,8.2,12.2,9);
  group(43,100,150,9.27,3.74,9.8);
  group(141,156,256,8.6,34.5,10.4);
  group(176,261,398,12.7,24.8,10.12);
  group(27,248,257,14.8,7.91,8.4);
  for(const [s,r,,height,species]of planting){
    if(species!=='ginkgo'&&species!=='maple')continue;
    if(s<400&&Math.abs(r)<40)continue;
    const phi=tau*rnd();
    for(let j=0;j<3;j++){
      const rad=phi+j*2.094,a=1.1+1.62*rnd();
      add(s+Math.cos(rad)*a,r+Math.sin(rad)*a,Math.min(9,height*.66),+(species==='maple'),n[0]+n[1])
    }
  }
  const mat=new T.MeshLambertMaterial({side:T.DoubleSide,emissive:0x552104,vertexColors:true});
  mat.onBeforeCompile=shader=>leafDetail16(shader);
  const pool=n.map((count,i)=>{
    const mesh=new T.InstancedMesh(foldedLeaf16(T,i),mat,Math.max(1,count));
    mesh.setColorAt(0,new T.Color());
    mesh.instanceColor.setUsage(T.DynamicDrawUsage);
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.frustumCulled=false;mesh.userData.transient=true;
    mesh.name=i?'Maple leaves in flight':'Falling leaves';
    mesh.receiveShadow=true;scene.add(mesh);
    return mesh
  });
  const o=new T.Object3D();
  function update(time,on,camera){
    for(const mesh of pool){mesh.count=0;mesh.visible=false}
    if(!on||!camera||camera.position.y>52)return;
    const eye=camera.position,range=44;
    for(let x=Math.floor((eye.x-range)/cellSize);x<=Math.floor((eye.x+range)/cellSize);x++){
      for(let z=Math.floor((eye.z-range)/cellSize);z<=Math.floor((eye.z+range)/cellSize);z++){
        const list=cells.get(key(x,z));if(!list)continue;
        for(const {s,r,w,start,drift,speed,dur,phase,seed,rotation,type,color}of list){
          if((r-eye.x)**2+(s+eye.z)**2>range*range)continue;
          const t=(time+phase*dur)%dur,m=seed+t*rotation,k=t/dur;
          const wave=Math.sin(m),curl=Math.sin(m*.62+s*.34);
          const gust=weather17.gust(r,-s,time);
          const push=.301+gust*.168+.107*Math.sin(t*.91+seed);
          const y=Math.max(.042,start-t*speed+.166*wave);
          o.position.set(r+.46*wave+.285*curl+(k-.5)*dur*.323+.421*gust,
            y,-s-.631*curl-.283*wave+(k-.5)*dur*.131+.204*gust+drift*.21);
          const d=o.position.distanceTo(eye);
          if(d>36||d<1.03)continue;
          o.rotation.set(.83*wave+.51+Math.min(1,.04/y),m*.67+curl,push+.46*t+curl*1.4,'ZXY');
          const fade=Math.min(1,(d-1.03)*.805,(36-d)*.126);
          o.scale.setScalar(w*Math.min(1,t*2.1,(dur-t)*3.76)*fade);
          o.updateMatrix();
          const mesh=pool[type];
          mesh.setColorAt(mesh.count,color);mesh.setMatrixAt(mesh.count++,o.matrix)
        }
      }
    }
    for(const mesh of pool)if(mesh.count){
      mesh.visible=true;mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true
    }
  }
  return update
}

// Keep a common local chart through every fold. The forked veins are
// filtered in blade space rather than painted into a camera-facing quad.
function leafDetail16(shader,growing=false){
  shader.vertexShader='attribute '+(growing?'vec4':'vec2')+' chart16;varying vec4 blade16;varying float pigment16;\n'+
    shader.vertexShader.replace('#include <project_vertex>', `
      blade16=${growing?'chart16':'vec4(position.xy+vec2(0.,.16),chart16)'};
      pigment16=fract(dot(instanceMatrix[0].xyz,vec3(9.18,4.5,13.62)));
      #include <project_vertex>`);
  shader.fragmentShader=`
    varying vec4 blade16;varying float pigment16;
    float line16(float d,float radius,float pixel){
      return (1.-smoothstep(radius*.54,radius+pixel*.76,abs(d)))*min(1.,radius*2./pixel);
    }
    float split16(float theta,float r,float count,float width,float pixel){
      float q=(fract(theta*count+.5)-.5)*r/count;
      return line16(q,width,pixel)*smoothstep(.51,1.4,r/(count*pixel));
    }
    float grain16(vec2 uv){
      vec3 p=fract(vec3(uv.xyx)*vec3(.1031,.103,.0973));
      p+=dot(p,p.yzx+33.33);
      return fract((p.x+p.y)*p.z);
    }
    vec3 colour16(vec3 base){
      vec2 blade=blade16.xy;
      float r=length(blade),t=blade16.z,k=blade16.w;
      float px=max(.0016,max(length(dFdx(blade)),length(dFdy(blade))));
      float detail=1.-smoothstep(.029,.12,px);
      if(detail<=0.||k<-.5||r<.004)return base;
      float u=atan(blade.x,blade.y);
      float middle=0.,twig=0.,rib=0.;
      if(k<.5){
        // Ginkgo: the petiole fans out and the veins fork repeatedly.
        float a=u+.031*t+.011*sin(u*7.+t*4.);
        middle=split16(a,r,6.,.0041,px)*(1.-.42*t);
        twig=split16(a,r,12.,.003,px)*smoothstep(.08,.42,t);
        twig+=split16(a+.0016*sin(t*22.),r,24.,.0021,px)*smoothstep(.36,.64,t);
        rib=cos(36.*a)*.068+sin(75.4*a)*.032;
      }else{
        // A midrib for ash, a midrib in each of the five plane-tree lobes.
        float a=k>1.5?0.:clamp(floor(u/.752+.5),-2.,2.)*.752;
        float side=blade.x*cos(a)-blade.y*sin(a),along=dot(blade,vec2(sin(a),cos(a)));
        float x=side+.021*t*t;
        middle=line16(x,.0042+.007*(1.-t),px);
        float s=(along-.73*abs(x)-sign(x)*.015)*12.7;
        twig=line16((fract(s+.5)-.5)/12.7,.003,px)*(1.-smoothstep(.07,.22,abs(x)));
        rib=.032*sin(s*6.283);
      }
      float w=smoothstep(.02,.18,t)*(1.-smoothstep(.9,1.,t));
      // Keep a secondary network of short cross veins on nearby blades.
      float furrow=sin(136.*blade.x+7.*sin(21.*blade.y))*sin(109.*blade.y+18.*blade.x);
      rib+=.059*furrow*(1.-smoothstep(.003,.012,px));
      float gold=(.621*middle+.306*twig)*w;
      vec2 coord=blade+pigment16*3.;
      vec2 cell=coord*23.;
      float spot=grain16(floor(cell));
      float fox=smoothstep(.835,.996,spot)*(1.-smoothstep(.018,.046+px,length(fract(cell)-.5)/23.*2.4));
      float edge=smoothstep(.82,1.,t)*(.129+.18*pigment16);
      float fleck=grain16(floor(coord*164.))-.5;
      float fade=1.-smoothstep(.012,.047,px);
      vec3 colour=base*(1.+rib*w+.13*fleck*fade);
      colour=mix(colour,colour*vec3(.744,.295,.209),edge+fade*fox*.67);
      colour+=gold*(colour*vec3(.405,.703,.577)+vec3(.076,.048,.008));
      return mix(base,colour,detail);
    }
  `+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      diffuseColor.rgb=colour16(diffuseColor.rgb);`);
}

// A short contact penumbra beneath the curled rim. The instance matrix
// is shared with the blade so neither feature can drift independently.
// Opacity tends to zero before this neighbourhood can leave the draw list.
function leafContact16(T,scene,parent,kind){
  const material=new T.ShaderMaterial({
    uniforms:{family16:{value:kind}},side:T.DoubleSide,depthWrite:false,transparent:true,
    vertexShader:`
      varying vec2 chart;varying float fade;
      void main(){
        chart=position.xy;
        vec3 origin=instanceMatrix[3].xyz;
        fade=1.-smoothstep(1.6,3.27,distance(cameraPosition,origin));
        vec4 p=instanceMatrix*vec4(chart*step(.0001,fade),0.,1.);
        p.y-=.00072;
        gl_Position=projectionMatrix*modelViewMatrix*p;
      }`,
    fragmentShader:`
      varying vec2 chart;varying float fade;
      uniform float family16;
      void main(){
        vec2 v=chart+vec2(.011,.16);
        float a=atan(v.x,v.y),r=length(v);
        float d;
        if(family16<.5){
          float tip=.693+.035*cos(a*4.)-.13*exp(-28.*abs(a));
          d=max(r-tip,abs(v.x)*.528-v.y*.85);
        }else if(family16<1.5){
          float t=abs(a)*1.33;
          float tip=.69*(1.-.119*t)*(.796+.365*abs(1.-2.*fract(t)));
          d=max(r-tip,(t-2.42)*r);
        }else d=(length((v-vec2(-.008,.338))*vec2(1.76,1.))-.33)*.72;
        float stalk=length(vec2(v.x-.024,v.y+clamp(-v.y,0.,.302)))-.009;
        float gap=.032+.051*min(1.,abs(v.x)*2.)+fwidth(d)*.72;
        float umbra=(1.-smoothstep(-gap,gap,d))*.291;
        float penumbra=(1.-smoothstep(-.124,.141,d))*.19;
        float ink=max(umbra+penumbra,.19*(1.-smoothstep(.0,.039,stalk)));
        gl_FragColor=vec4(.018,.009,.005,ink*fade);
        #include <colorspace_fragment>
      }`
  });
  material.userData.leafContact16=true;
  const mesh=new T.InstancedMesh(new T.PlaneGeometry(1.62,1.66),material,1);
  mesh.instanceMatrix=parent.instanceMatrix;mesh.count=0;mesh.visible=false;
  mesh.renderOrder=-42;mesh.frustumCulled=false;mesh.layers.set(3);
  mesh.name='16 / soft leaf contact '+kind;mesh.userData.transient=true;
  scene.add(mesh);
  return mesh
}

function foldedLeaf16(T,kind,settled=false,close=false){
  const maple=kind===1,ash=kind===2;
  const pos=[],color=[],chart=[],indices=[];
  const vertex=(x,y,z,v,g,b,t=-1)=>{pos.push(x,y,z);color.push(v,g,b);chart.push(t,t<0?-1:kind);return pos.length/3-1};
  const face=(a,b,c,d)=>indices.push(a,b,c,a,c,d);
  const origin=vertex(0,-.16,.012,.658,.597,.37,0);
  const rings=close?[.18,.39,.537,.672,.81,.94,.976,1]:settled?[.672,1]:[.19,.45,.76,.954,1];
  const rays=close?(maple?120:ash?52:108):maple?60:ash?26:settled?36:48;
  let prev=null;
  for(let j=0;j<=rays;j++){
    const u=j/rays*2-1,p=Math.abs(u);
    const a=u*(maple?1.88:ash?1.51:1.015);
    const crinkle=.019*Math.sin(43*u)+.016*Math.sin(79*u+.25)+.027*Math.sin(11*u);
    const split=.257*Math.exp(-p*40)+.063*Math.exp(-Math.abs(u+.57)*85)+.046*Math.exp(-Math.abs(u-.36)*48);
    const vj=close?j/(maple||ash?2:3):j;
    const lobe=Math.pow(1-Math.abs((vj+6)%12-6)/6,1.17);
    const edge=close?.0047*Math.sin(123*u-.2)+.0071*Math.sin(49*u-.896):0;
    const len=edge+(ash?.697*Math.max(.07,Math.cos(a))*(1-.16*p):maple?.743*(1-.365*p)*(.619+.518*lobe)+(.0065-.0185*Math.cos(vj*Math.PI)):
      .688+.036*Math.cos(4.1*u)+.014*Math.sin(18*u)-split);
    const now=[];
    for(const [k,t]of rings.entries()){
      const x=-Math.sin(a)*len*t*(maple?.92:ash?.615:1)-.023*t*t;
      const y=Math.cos(a)*len*t-.16;
      const curve=.004+(.071*p*p+.02*(1-t)+.019+crinkle*.319+.017*u)*t;
      const curl=close?(.007+.004*Math.sin(36*u))*Math.sin(4.5*t+.44*u)*t+
        t*t*t*t*(.01+.026*Math.sin(13*u)*p+edge)-.003*Math.sin(Math.PI*t):0;
      const z=settled?Math.max(.003,curve+curl):
        .012+t*(.14*p*p-.061*t+crinkle+.032*u);
      const rib=(vj%(maple?12:settled?3:4)===0?.204:0)*(1-.46*t);
      const v=.773+.21*t+.086*Math.cos(17*u)+rib+crinkle*2.77;
      const id=vertex(x,y,z,v*(k===rings.length-1?.94:1.03),v*(.923+.136*t-(k===rings.length-1?.197:0)),v*(.515+.71*rib+.249*t),t);
      now.push(id);
      if(prev){
        if(!k)indices.push(origin,prev[0],id);
        else face(prev[k-1],prev[k],id,now[k-1])
      }
    }
    prev=now
  }
  // Curled stem, contiguous with the folded blade.
  for(let j=0;j<=6;j++){
    const t=j/6,x=.056*t*t-.023*t,z=.012+.06*Math.sin(t*3),h=.009-.006*t;
    const i=vertex(x-h,-.157-.32*t,z,.81,.69,.413);
    vertex(x+h,-.157-.32*t,z,.62,.51,.267);
    if(j)face(i-2,i-1,i+1,i)
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new T.Float32BufferAttribute(color,3));
  g.setAttribute('chart16',new T.Float32BufferAttribute(chart,2));
  g.setIndex(indices);g.computeVertexNormals();
  return g
}

/* The original far meshes remain in the editable export. For walkable
   views, use the surveyed pavement level, curled edges, veins and a stalk.
   The positions fit in the compressed neighbourhood file. */
function fallenBlades16(T,scene){
  const field=window.siteScattered16;delete window.siteScattered16;
  if(!field)return ()=>{};
  const {names,cells,n,raw}=field;
  const I=new Int16Array(raw.buffer),U=raw;
  const groups=new Map(),colour=new Float32Array(256);
  for(let i=0;i<256;i++)colour[i]=new T.Color().setRGB(i/255,0,0,T.SRGBColorSpace).r;
  for(let k=0;k<cells.length;k+=3){
    groups.set(cells[k]*1024+cells[k+1],[cells[k+2],cells[k+5]??n])
  }
  const shade={value:0};
  const mat=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true});
  mat.onBeforeCompile=shader=>{
    leafDetail16(shader);
    shader.uniforms.litterDistance=shade;
    shader.vertexShader='uniform float litterDistance;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      float d=distance(cameraPosition,instanceMatrix[3].xyz);
      float amount=1.-smoothstep(.695*litterDistance,litterDistance,d);
      vec3 transformed=position*amount;
    `)
  };
  mat.customProgramCacheKey=()=> 'resting leaves 16';
  const caps=[7000,3400,4480,610,312,354];
  const pool=caps.map((cap,i)=>{
    const geometry=foldedLeaf16(T,i%3,true,i>=3);
    const o=new T.InstancedMesh(geometry,mat,cap);
    o.name='16 / leaf bed '+['ginkgo','maple','ash'][i%3]+(i>=3?' close':'');
    o.count=0;o.visible=false;o.receiveShadow=true;o.frustumCulled=false;
    o.instanceColor=new T.InstancedBufferAttribute(new Float32Array(cap*3),3);
    o.instanceColor.setUsage(T.DynamicDrawUsage);o.instanceMatrix.setUsage(T.DynamicDrawUsage);
    o.layers.set(3);o.userData.transient=true;scene.add(o);
    return o
  });
  const contacts=pool.slice(3).map((mesh,k)=>leafContact16(T,scene,mesh,k));
  const source=scene.children.filter(o=>names.includes(o.name));
  for(const obj of source){obj.looseLeaf16=true;obj.castShadow=false}
  let px=1e5,py=0,pz=0;
  return (x,y,z,on,detail,view)=>{
    const distance=detail>=29?26:detail>=23?22:detail>=14?17:12;
    if(!on||y>distance+3){
      for(const o of pool)o.visible=false;
      for(const m of contacts)m.visible=false;
      px=1e5;return
    }
    if(!view?.changed&&(px-x)**2+(pz-z)**2+(py-y)**2<1.21&&shade.value===distance)return;
    px=x;py=y;pz=z;shade.value=distance;
    for(const o of pool)o.count=0;
    const r=distance+1.3,rr=r*r;
    for(let i=Math.floor((x-r)/8);i<=Math.floor((x+r)/8);i++){
      for(let j=Math.floor((z-r)/8);j<=Math.floor((z+r)/8);j++){
        const span=groups.get(i*1024+j);
        if(!span)continue;
        for(let k=span[0];k<span[1];k++){
          const g=k*6,u=k*12;
          const X=i*8+I[g]*.0005,Z=j*8+I[g+1]*.0005,Y=I[g+2]*.0005+.00126;
          const dist2=(X-x)**2+(Z-z)**2+(Y-y)**2;
          if(dist2>rr||view?.skips(X,Y,Z,.27))continue;
          const kind=U[u+11],near=kind+3;
          const family=detail>=15&&dist2<19.4&&pool[near].count<caps[near]?near:kind;
          const o=pool[family];
          if(o.count===caps[family])continue;
          const M=o.instanceMatrix.array,C=o.instanceColor.array;
          const m=o.count*16,d=o.count*3,angle=U[u+6]*(Math.PI/128);
          const L=U[u+10]*.001;
          const a=Math.cos(angle)*L,b=Math.sin(angle)*L;
          M[m]=-b;M[m+1]=0;M[m+2]=a;M[m+3]=0;
          M[m+4]=a;M[m+5]=0;M[m+6]=b;M[m+7]=0;
          M[m+8]=0;M[m+9]=L*(.41+(U[u+6]%39)*.0149);M[m+10]=0;M[m+11]=0;
          M[m+12]=X;M[m+13]=Y;M[m+14]=Z;M[m+15]=1;
          C[d]=colour[U[u+7]];C[d+1]=colour[U[u+8]];C[d+2]=colour[U[u+9]];o.count++
        }
      }
    }
    for(let k=0;k<contacts.length;k++){
      const m=contacts[k];m.count=pool[k+3].count;m.visible=m.count>0
    }
    for(const o of pool)if(o.visible=o.count>0){
      for(const a of [o.instanceColor,o.instanceMatrix]){
        a.clearUpdateRanges();a.addUpdateRange(0,a.itemSize*o.count);a.needsUpdate=true
      }
    }
  }
}
