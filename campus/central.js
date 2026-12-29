/* West extension. All geometry lives in the original metre frame. Local fronts
   have a horizontal right vector (u) and a positive outward normal (d). */
function buildCentral(api) {
  const {T,scene,group,box,rod,push,limb,poly,data}=api, C=data.central;
  const pieces=[],byId=new Map(data.blocks.map(b=>[b.id.split('/')[1],b]));
  // Keep curb-stone and leaf sampling local. Seed the rest at its original
  // post-meadow state, so editing a bed cannot move bikes in other districts.
  const meadowRandom=studyRandom(351409),rand=studyRandom(2080017754);
  const choose=a=>a[Math.floor(rand()*a.length)];
  const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
  function mesh(name,g,m,shadow=true,hide=false,green=false){
    const obj=new T.Mesh(g,m);obj.name=name;obj.castShadow=shadow;obj.receiveShadow=true;
    scene.add(obj);pieces.push({obj,m,hide,green});return obj
  }
  function material(name,ctx,opt={}){
    const map=paintMap(T,ctx,true);
    const m=new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.86,...opt});
    m.name=name;return m
  }
  // A small indexed mesh builder for cut stone, canopies and folded plates.
  // Quads can be oriented freely. Adjacent faces have genuinely sharp normals.
  const compact17=!runtime16.options.has('fullPrecision');
  const PanelTone=compact17?Uint16Array:Float32Array,toneScale=compact17?65535:1;
  function facets(){
    const serial=api.record.cursor++,[a,b,c]=api.capacity?.panels[serial]||[0,0,0];
    let pos=new Float32Array(a),uv=new Float32Array(b),rgb=new PanelTone(a),tri=new Uint32Array(c);
    let u=0,t=0,v=0;
    const col=new T.Color();
    function more(src,n){
      if(src.length>=n)return src;
      const dst=new src.constructor(Math.max(n,src.length*2,144));
      dst.set(src);return dst
    }
    function face(points,tone=0xffffff,tex=null,flip=false){
      const k=v/3,n=points.length;
      pos=more(pos,v+n*3);rgb=more(rgb,v+n*3);tri=more(tri,t+(n-2)*3);
      if(tex)uv=more(uv,u+n*2);
      col.set(tone);
      const R=Math.min(toneScale,col.r*toneScale),G=Math.min(toneScale,col.g*toneScale),B=Math.min(toneScale,col.b*toneScale);
      for(let i=0;i<n;i++){
        const pt=points[i];
        pos[v]=pt[1];pos[v+1]=pt[2];pos[v+2]=-pt[0];
        rgb[v]=R;rgb[v+1]=G;rgb[v+2]=B;
        v+=3;
        if(tex){uv[u++]=tex[i][0];uv[u++]=tex[i][1]}
      }
      for(let i=1;i<n-1;i++){tri[t++]=k;tri[t++]=k+i+(flip?1:0);tri[t++]=k+i+(flip?0:1)}
    }
    function geometry(){
      const g=new T.BufferGeometry();
      api.record.panels[serial]=[v,u,t];
      const pack=(name,buf,width,end)=>{
        if(end)g.setAttribute(name,new T.BufferAttribute(buf.length===end?buf:buf.slice(0,end),width,name==='color'&&compact17))
      };
      pack('position',pos,3,v);pack('color',rgb,3,v);pack('uv',uv,2,u);
      g.setIndex(new T.BufferAttribute(v/3<65535?new Uint16Array(tri.subarray(0,t)):tri.length===t?tri:tri.slice(0,t),1));
      flatNormals16(T,g,compact17);return g
    }
    return {face,geometry}
  }
  function stretch(start,end,width,h,c){
    const a=new T.Vector3(start[1],start[2],-start[0]);
    const b=new T.Vector3(end[1],end[2],-end[0]);
    const dir=b.clone().sub(a),l=dir.length();
    if(l<.0001)return;
    push(unit,c,a.lerp(b,.5).toArray(),[width,h,l],
      new T.Quaternion().setFromUnitVectors(new T.Vector3(0,0,1),dir.normalize()))
  }
  const unit=new T.BoxGeometry(),tube=new T.CylinderGeometry(1,1,1,8);
  function pipe(a,b,w,c,shape=tube){
    const p=new T.Vector3(a[1],a[2],-a[0]),q=new T.Vector3(b[1],b[2],-b[0]),v=q.clone().sub(p);
    if(v.length()<.0001)return;
    push(shape,c,p.lerp(q,.5).toArray(),[w,v.length(),w],
       new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()))
  }
  function frame([s,r],[a,b],length=0){
    const tilt=-Math.atan2(b,a),angle=tilt+Math.PI/2;
    function pt(u,d,y=0){return [s+u*a-d*b,r+u*b+d*a,y]}
    function B(u,d,y,w,deep,h,c){
      if(w>0&&h>0&&deep>0)box(s+u*a-d*b,r+u*b+d*a,y,w,deep,h,c,tilt)
    }
    function post(u,d,y,h,radius,c){
      const [x,z]=pt(u,d);rod(x,z,y,h,radius,c)
    }
    function pane(u,d,y,w,h,door=false,open=0,mirror=0){
      const [x,z]=pt(u,d);api.glass.central(x,z,y,w,h,angle,door,open,mirror)
    }
    function hole(coords,d0,depth,tone){
      // For a profile looking straight at this face. The extrusion is in metres.
      const geom=new T.ExtrudeGeometry(new T.Shape(coords.map(p=>new T.Vector2(...p))),
          {depth,bevelEnabled:false});
      const [x,z]=pt(0,d0);
      push(geom,tone,[z,0,-x],[1,1,1],angle);geom.dispose()
    }
    function span(x1,y1,x2,y2,d,t,w,c){
      const dx=x2-x1,dy=y2-y1;
      const [x,z]=pt((x1+x2)/2,d),len=Math.hypot(dx,dy);
      const q=new T.Quaternion().setFromEuler(new T.Euler(0,angle,Math.atan2(dy,dx),'YXZ'));
      push(unit,c,[z,(y1+y2)/2,-x],[len,t,w],q)
    }
    function panel(title,u,d,y,width,height,m,shadow=false,hide=false){
      const [x,z]=pt(u,d);
      function place(name,g,mat,cast){
        const obj=mesh(name,g,mat,cast,hide);
        obj.position.set(z,y+height/2,-x);obj.rotation.y=angle;
        return obj
      }
      const relief=campusType.build(T,m.map?.image,width,height);
      if(!relief||relief.board){
        const back=place(relief?title+' · substrate':title,new T.PlaneGeometry(width,height),m,shadow);
        if(!relief)return back;
        back.material.name=title+' · substrate'
      }
      const illuminated=/LED|marquee|电子屏/.test(title);
      const mat=illuminated?new T.MeshBasicMaterial({vertexColors:true}):campusType.metal(T,title);
      mat.name=title;
      const obj=place(title,relief.geometry,mat,height>.32&&!illuminated);
      obj.userData.inscription=relief.inscription;
      return obj
    }
    function label(text,u,d,y,w,h,theme='gold',vertical=false,spacing=1){
      const cv=lettering(text,theme,vertical,spacing);
      const m=new T.MeshBasicMaterial({map:paintMap(T,cv),alphaTest:.38,side:T.FrontSide});
      return panel(text,u,d,y,w,h,m,false,true)
    }
    return {pt,B,post,pane,hole,span,panel,label,angle,length}
  }
  function wall(id,edge,end=edge+1,ring=0){
    const pts=byId.get(String(id)).coords[ring],[s,r]=pts[edge],[x,z]=pts[end];
    const len=Math.hypot(x-s,z-r);
    return frame([(x+s)/2,(z+r)/2],[(x-s)/len,(z-r)/len],len)
  }
  function door(name){
    const step=C.steps.find(p=>p.key===name);
    return {...frame(step.center,step.unit,step.width),step}
  }
  function lettering(text,style='gold',vertical=false,spacing=1){
    const n=Array.from(text).length,w=vertical?192:192*n,h=vertical?192*n:192;
    const cv=paper(w,h),ink=style==='seal',copper=style==='bronze';
    cv.font=copper||style==='ink'?'168px "STXingkai","KaiTi","STKaiti","FangSong",serif':(style==='sans'?'bold 158px "Microsoft YaHei",sans-serif':
      'bold 172px "STXingkai","KaiTi","STKaiti","FangSong",serif');
    cv.textAlign='center';cv.textBaseline='middle';
    if(style==='cast')cv.font='176px "LiSu","STLiti","隶书","FangSong",serif';
    const face=style==='cast'?'#9b6e4c':copper?'#ad7060':style==='gold'?'#ffcd6b':ink?'#79261d':'#273330';
    Array.from(text).forEach((v,i)=>{
      const a=vertical?96:i*192+96,b=vertical?i*192+97:97;
      cv.save();cv.translate(a,0);cv.scale(1/spacing,1);
      campusType.text(cv,v,0,b,null,face);cv.restore()
    });
    return cv
  }
  const tools={...api,C,mesh,material,facets,frame,wall,door,byId,pipe,stretch,rand,choose,clamp};
  buildMeadow({...tools,rand:meadowRandom,choose:items=>items[Math.floor(meadowRandom()*items.length)]});
  buildNewRoad(tools);
  buildClassrooms(tools);
  buildStreetLife(tools);
  buildDistrict(tools);
  const park=buildBaijia(tools);
  buildWest(tools);
  const southernGate=buildResidences(tools);
  buildZhixing(tools);
  buildHonglou(tools);
  const hill=buildYouyi(tools);
  buildArts(tools);
  const quarters=Object.values(data.quarters||{});
  for(const q of quarters)buildQuarter(tools,q);
  const controls=buildBoundary16(tools);
  const sites=buildCampus17(tools);
  function approachGate(s,r,h){southernGate(s,r,h);controls(s,r,h)}
  const H=data.honglou,stairs=[H.outerStair,H.westStair];
  const steps=data.district.stairs.concat(data.west.steps,data.residence.steps,data.zhixing.steps,H.steps,data.youyi.steps,data.youyi.classroomBacks,data.arts.steps,...quarters.map(q=>q.steps));
  // 'canteen' is also the district dining hall. Keys are local to each
  // zone, so a ramp must use its own entrance and coordinate system.
  const ramps=[data.residence,H,data.youyi,data.arts,...quarters].flatMap(zone=>zone.ramps.map(o=>{
    const entry=zone.steps.find(t=>t.key===o.key);
    if(!entry)throw Error('Missing ramp landing '+o.key);
    return [o,entry]
  }));
  function height(s,r){
    // Only change the player's layer. The slab above the gallery and
    // bridge is still the surface for all regular walkers and flyovers.
    const court=data.west.b1;
    if(court.active&&s>906&&s<953&&r>268&&r<334){
      const [a,b]=court.unit,x=s-court.origin[0],z=r-court.origin[1];
      if(inPatch(court.walk,x*a+z*b,z*a-x*b))return -court.depth
    }
    // Both flights share the same tread profile as the exposed steel stair.
    for(const stair of stairs)if(Math.abs(s-stair.s)<stair.width/2&&r>=stair.bottom&&r<=stair.start){
      const along=stair.start-r, half=stair.count*stair.run/2;
      return Math.min(stair.top,(along-clamp(along-half,0,stair.rest))*stair.rise/stair.run)
    }
    if(s>-22&&s<17&&r>-85&&r<-44){
      const rise=hill(s,r);
      if(rise>0)return rise
    }
    if(s>628&&s<639&&r>302&&r<315){
      const t=data.zhixing.twin;
      let y=0;
      for(const [x,z]of t.centres){
        const d=Math.max(Math.abs(s-x),Math.abs(r-z))-t.half;
        y=Math.max(y,t.top*clamp(1-d/(t.run*t.count),0,1))
      }
      return y
    }
    if(s>613&&s<694&&r>146.61&&r<232)return park.height(s,r);
    const w=data.west.terrace;
    if(s>w.left&&s<w.right&&r>w.start&&r<w.end){
      const d=r-w.start,run=w.count*w.run;
      const grade=Math.min(1,(s-w.left)/w.returnWidth,(w.right-s)/w.returnWidth);
      // Smooth the eye motion across the three nosings. The sloping end
      // panels have the same piecewise-linear profile as the pavement.
      const fraction=d<run?d/run:Math.min(1,(w.end-r)/(w.end-w.start-run)/grade);
      return w.count*w.rise*grade*fraction
    }
    const g=data.district.century;
    if(s>677&&s<695&&r>28&&r<70){
      const dx=s-g.center[0],dy=r-g.center[1],u=dx*g.axis[0]+dy*g.axis[1],v=dy*g.axis[0]-dx*g.axis[1];
      if(Math.abs(v)<g.walk+.001&&u>g.flank&&u<g.west+g.sideWidth*.5)return 3.696
    }
    for(const [ramp,t] of ramps){
      const [a,b]=t.unit,dx=s-t.center[0],dr=r-t.center[1],v=a*dr-b*dx;
      const u=ramp.dir*(a*dx+b*dr)-t.width/2;
      if(u<0||u>ramp.length)continue;
      if(ramp.runs){
        for(const [start,end,back,front,h0,h1]of ramp.runs){
          if(v>=back&&v<=front)return h0+(h1-h0)*clamp((u-start)/(end-start),0,1)
        }
      }else if(v>=.1&&v<t.landing+.04)return t.top*(1-u/ramp.length)
    }
    for(const step of steps){
      const [a,b]=step.unit,dx=s-step.center[0],dz=r-step.center[1],x=a*dx+b*dz,v=-b*dx+a*dz;
      if(step.adjacent&&x>=step.width/2&&x<=step.width/2+step.adjacent[0]&&v>=0&&v<step.landing+step.adjacent[1])
        return step.top*clamp(1-(v-step.landing)/step.adjacent[1],0,1);
      if(step.sideRuns){
        const u=Math.abs(x)-step.width/2,d=v-step.landing;
        if(v>=0&&(u<=0||d>=0)&&Math.max(u,d)<step.advance)
          return step.top*clamp(1-Math.max(u,d)/step.advance,0,1);
        continue
      }
      if(step.wrap){
        const [edge,back]=step.wrap;
        const dist=Math.max(v,x-edge)-step.landing;
        if(x>=-step.width/2&&v>=-back&&(v>=0||x>=edge)&&dist<step.advance)
          return step.top*clamp(1-dist/step.advance,0,1);
        continue
      }
      if(Math.abs(x)<step.width/2 && v>=-(step.back||0) && v<step.landing+step.advance){
        let d=v-step.landing;
        const run=step.count*step.run;
        if(step.cheeks){
          const i=step.cheeks.findIndex(([a])=>a>v);
          if(i>0){
            const [a,u]=step.cheeks[i-1],[b,w]=step.cheeks[i];
            if(Math.abs(x)>u+(w-u)*(v-a)/(b-a))continue
          }
        }
        if(step.fan){
          const [cy,radius,angle]=step.fan;
          if(Math.abs(Math.atan2(x,v-cy))>angle)continue;
          d=Math.hypot(x,v-cy)-radius+run
        }
        // Remove the level portion before interpolating either flight.
        const mid=step.mid?clamp(d-step.mid.after*step.run,0,step.mid.length):0;
        let y=step.top*clamp(1-(d-mid)/run,0,1);
        if(step.upper){
          const [d,n,run,rise,w]=step.upper;
          if(Math.abs(x)<w/2)y+=rise*n*clamp((d+n*run-v)/(n*run),0,1)
        }
        return step.sunken?-y:y
      }
    }
    for(const step of C.steps){
      const [a,b]=step.unit,ds=s-step.center[0],dr=r-step.center[1],
            offset=ds*a+dr*b,u=Math.abs(offset),v=-ds*b+dr*a,edge=step.width/2;
      if(u>edge+step.ramp)continue;
      if(u>edge&&step.rampSides.includes(Math.sign(offset))&&v>=step.rampEdges[0]&&v<=step.rampEdges[1])return step.count*step.rise*(1-(u-edge)/step.ramp);
      if(u>edge||v<0)continue;
      const len=step.landing+step.count*step.run;
      // The two classroom fronts share an axis. Do not let the distant
      // stair return zero before we reach the one under the camera.
      if(v>len)continue;
      return step.count*step.rise*clamp((len-v)/(step.count*step.run),0,1)*
             (step.ramp?1:clamp((edge-u+.2)*2.5,0,1))
    }
    return 0
  }
  // Ground builders assign each layer its own contact mask after mesh().
  // Keep those material instances when toggling between paint and clay.
  for(const piece of pieces)piece.m=piece.obj.material;
  return {height,approachGate,sites,capture:park.capture,style(color,trees,neutral){
    for(const {obj,m,hide,green} of pieces){
      obj.visible=(!hide||color)&&(!green||trees);obj.material=color?m:neutral
    }
  }}
}

// Equivalent to r160 BufferGeometry.computeVertexNormals for packed,
// newly allocated panels. Keep its winding, per-face summation order and
// Float32 roundoff. Mixed or existing attributes use the normal fallback.
function flatNormals16(T,g,compact=false){
  const v=g.attributes.position;
  if(!v||v.count<64||v.itemSize!==3||v.normalized||v.isInterleavedBufferAttribute||
     g.attributes.normal||!(v.array instanceof Float32Array)||runtime16.options.has('stockNormals')){
    g.computeVertexNormals();return
  }
  const p=v.array,m=g.index?.array,n=new Float32Array(p.length);
  const count=m?m.length:v.count;
  for(let k=0;k<count;k+=3){
    const a=m?m[k]*3:k*3,b=m?m[k+1]*3:a+3,c=m?m[k+2]*3:a+6;
    const x=p[c]-p[b],y=p[c+1]-p[b+1],z=p[c+2]-p[b+2];
    const u=p[a]-p[b],w=p[a+1]-p[b+1],t=p[a+2]-p[b+2];
    const i=y*t-z*w,j=z*u-x*t,l=x*w-y*u;
    if(m){
      n[a]+=i;n[a+1]+=j;n[a+2]+=l;
      n[b]+=i;n[b+1]+=j;n[b+2]+=l;
      n[c]+=i;n[c+1]+=j;n[c+2]+=l
    }else{
      n[a]=n[b]=n[c]=i;
      n[a+1]=n[b+1]=n[c+1]=j;
      n[a+2]=n[b+2]=n[c+2]=l
    }
  }
  const dest=compact?new Int16Array(n.length):n,scale=compact?32767:1;
  for(let k=0;k<n.length;k+=3){
    const x=n[k],y=n[k+1],z=n[k+2];
    const a=scale/(Math.sqrt(x*x+y*y+z*z)||1);
    dest[k]=x*a;dest[k+1]=y*a;dest[k+2]=z*a
  }
  g.setAttribute('normal',new T.BufferAttribute(dest,3,compact))
}
