// Shared body shells. Constructed in fore/aft, lateral, up coordinates so
// model origins, four tyre contacts and the walking masks use the same axes.
// Paint and seals are separate bands on the curved surface. Thin features
// are removed from the distant index without copying the vertex arrays.
function parkedCars({T,D,mesh,glass}){
  const fleet=[...D.parked,...D.sceneryCars],shells=new Map(),finishes=new Map();
  const palette={pearl:0xe1dfd5,ink:0x30363d,blue:0x496886,silver:0xa3adb3,ruby:0x964337,graphite:0x53575d};
  const probes=glass.probes.filter(p=>p.name.startsWith('Academic glazing'));
  function paint(probe){
    let m=finishes.get(probe);if(m)return m;
    m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,metalness:.112,roughness:.368});
    m.name='Enamel, rubber and glass';
    m.onBeforeCompile=shader=>{
      // Never sample the reflection map while it is itself the active
      // render target. Local eye and surface are measured in metres.
      shader.uniforms.autoSky={get value(){return probe.ready?probe.view.value:null}};
      const vars='varying float shine16;varying vec3 shellEye,shellPos;\n';
      shader.vertexShader='attribute float glint;'+vars+shader.vertexShader.replace(
        '#include <begin_vertex>','#include <begin_vertex>\nshine16=glint;\n'+
        'shellEye=(cameraPosition-modelMatrix[3].xyz)*mat3(modelMatrix);\nshellPos=position;');
      const cabin=[
        // Use the closest point on the viewing ray in seat coordinates.
        // Projecting only onto a plane would collapse to a thin bar side-on.
        'float pad16(vec3 q,vec3 d,vec3 extent){',
        '  vec3 p=q/extent, v=d/extent;',
        '  float t=clamp(-dot(p,v)/dot(v,v),0.,2.9);',
        '  vec3 e=p+v*t; e*=e;',
        '  return 1.-smoothstep(.91,1.22,dot(e,e));',
        '}',
        'float seats16(vec3 pos,vec3 sight,float z){',
        '  float seat=0.;',
        '  for(int k=0;k<2;k++){',
        '    float x=float(k)*.77-.385;',
        '    float rest=pad16(pos-vec3(x,1.131,z),sight,vec3(.124,.092,.093));',
        '    float back=pad16(pos-vec3(x,.724,z-.054),sight,vec3(.228,.293,.142));',
        '    seat=max(seat,max(rest,back));',
        '  }',
        '  return seat;',
        '}'
      ].join('\n');
      shader.fragmentShader='uniform samplerCube autoSky;'+vars+cabin+'\n'+shader.fragmentShader.replace(
        '#include <opaque_fragment>',[
          'vec3 viewAuto=normalize(vViewPosition);',
          'vec3 rayAuto=inverseTransformDirection(reflect(-viewAuto,normal),viewMatrix);',
          'float grazingAuto=pow(1.-clamp(abs(dot(normal,viewAuto)),0.,1.),3.);',
          'float weightAuto=abs(shine16)*(.556+.41*grazingAuto);',
          'vec3 colorAuto=textureCube(autoSky,rayAuto).rgb;',
          'float luminanceAuto=dot(colorAuto,vec3(.28,.588,.132));',
          'if(shine16<0.){',
          '  colorAuto=mix(colorAuto,vec3(luminanceAuto),.58);',
          '  vec3 glance16=normalize(shellPos-shellEye);',
          '  float z=clamp((shellPos.y-.912)/.614,0.,1.);',
          '  float across16=1.-smoothstep(.23,.61,abs(glance16.y));',
          '  float inside16=1.-smoothstep(8.,36.,length(shellEye));',
          '  float occlusion16=0.;',
          '  if(inside16>.0){',
          '    occlusion16=max(seats16(shellPos,glance16,.112),seats16(shellPos,glance16,.917));',
          '    float dt=(-.574-shellPos.z)/max(.002,glance16.z);',
          '    vec2 dash16=shellPos.xy+glance16.xy*dt-vec2(-.37,.85);',
          '    float wheel16=1.-smoothstep(.013,.02,abs(length(dash16)-.175));',
          '    if(dt>0.&&dt<2.1)occlusion16=max(occlusion16,wheel16);',
          '  }',
          '  float cabin16=(.34+.53*across16)*(.43+.57*z)*(1.-.87*inside16*occlusion16);',
          '  vec3 tint16=vec3(.039,.056,.072)*cabin16;',
          '  weightAuto*=.57+.50*z+.33*grazingAuto;',
          '  outgoingLight=outgoingLight*.154+tint16+vec3(.022,.023,.026)*(1.-across16);',
          '}else{',
          '  colorAuto=mix(colorAuto,vec3(luminanceAuto),.32);',
          '}',
          'outgoingLight=mix(outgoingLight,colorAuto*(.796+.204*diffuseColor.rgb),weightAuto);',
          '#include <opaque_fragment>'].join('\n'))
    };
    finishes.set(probe,m);return m
  }
  for(const [i,[s,r,angle,tone]]of fleet.entries()){
    const [h,rise,bank,twist,inset]=window.CAMPUS_PARKING16?.[Math.round(s*100)+'_'+Math.round(r*100)]||[.021,0,0,0,0];
    const kind=(i+Math.floor(s*1.52))%3,key=kind+'-'+tone+'-'+twist+'-'+inset;
    if(!shells.has(key))shells.set(key,motorShell16(T,kind,palette[tone],twist,inset));
    const shell=shells.get(key);
    let nearest=null,d=Infinity;
    for(const probe of probes){
      const {x,z}=probe.cam.position,k=(s+z)**2+(r-x)**2;
      if(k<d){nearest=probe;d=k}
    }
    const obj=mesh('Parking - body '+i,shell,paint(nearest));
    obj.position.set(r,h,-s);
    obj.rotation.set(Math.atan(rise),-angle,Math.atan(bank),'YXZ');
    obj.distant16=shell.distant16
  }
}

function motorShell16(T,kind,paint,twist=0,inset=0){
  const fair=[],motion=[];
  const p=[],c=[],idx=[],g=[],lod=[],ink=new T.Color();
  const {sin,cos,abs,PI,max,min,sqrt}=Math;
  const metal=0xacb4ba,satin=0x747d83,black=0x182129,gasket=0x252a2e,rubber=0x23282a;
  const pane=0x1d3340,rim=0xcbd1d3,smoke=0x20282e,red=0xb0292d;
  const up=[0,0,1],dn=[0,0,-1],tall=kind===1,sport=kind===2;
  const lerp=(p,q,t)=>p+(q-p)*t;
  const steps=(n,a=0,b=1)=>Array.from({length:n+1},(_,i)=>lerp(a,b,i/n));
  const signed=[-1,1],F=[1,0,0],R=[-1,0,0],side=s=>[0,s,0];
  function vertex(pt,color,shine,scale=1){
    p.push(pt[1],pt[2],-pt[0]);
    ink.setHex(color);c.push(ink.r*scale,ink.g*scale,ink.b*scale);g.push(shine)
  }
  // A patch may include the angular wrap around a nose or wheel. Choose
  // the winding once at its middle to preserve smooth shared normals.
  function patch(uv,vv,sample,guide,col,shine=.091,far=true,tone=null){
    const a=p.length/3,n=uv.length,m=vv.length;
    for(const v of vv)for(const u of uv)vertex(sample(u,v),col,shine,tone?tone(u,v):1);
    const j=3*(a+Math.floor((m-1)/2)*n+Math.floor((n-1)/2)),k=j+3*n;
    const x=p[j+3]-p[j],y=p[j+4]-p[j+1],z=p[j+5]-p[j+2];
    const r=p[k]-p[j],s=p[k+1]-p[j+1],t=p[k+2]-p[j+2];
    const flip=(y*t-z*s)*guide[1]+(z*r-x*t)*guide[2]-(x*s-y*r)*guide[0]<0;
    for(let q=0;q<m-1;q++)for(let i=0;i<n-1;i++){
      const a1=a+i+q*n,b1=a1+(flip?n:1),c1=a1+(flip?1:n),d1=a1+n+1;
      idx.push(a1,b1,c1,b1,d1,c1);
    }
    if(far){
      // At 100+ m retain the silhouettes, window divisions, lights and
      // wheel discs. Two-dimensional patches share all other attributes.
      const stepU=n>23?3:n>6?2:1,stepV=m>4?2:1;
      for(let y=0;y<m-1;y+=stepV)for(let x=0;x<n-1;x+=stepU){
        const a1=a+x+y*n,u=min(stepU,n-1-x),v=n*min(stepV,m-1-y);
        const b1=a1+(flip?v:u),c1=a1+(flip?u:v),d1=a1+u+v;
        lod.push(a1,b1,c1,b1,d1,c1)
      }
    }
  }
  const two=[0,1],quad=(sample,normal,col,gloss=.075,far=false)=>patch(two,two,sample,normal,col,gloss,far);
  const arch=.381,h0=.333,track=1.387,floor=tall?.225:.186,half=2.204;
  const W=tall?.903:.89,H=tall?1.602:sport?1.412:1.483;
  function belt(u){
    const v=max(0,u),w=max(0,-u);
    return (tall?.973:sport?.886:.927)-.027*u-.024*v*v-.044*max(0,v-1.64)**2-.137*max(0,w-1.556)**2
  }
  function shoulder(u){
    const arc=min(1,max(0,(abs(u)-1.932)/.272));
    return W-.272*(1-sqrt(max(0,1-arc*arc)))-.022*(u/half)**2
  }
  const wheelBase=u=>abs(abs(u)-track);
  const bottom=u=>wheelBase(u)<arch-1e-6?h0+sqrt(max(0,arch*arch-wheelBase(u)**2)):floor;
  const waist=(u,v)=>shoulder(u)+.013*sin(v*PI)-.045*(v**8)-.052*(1-v)**6;
  const edgeU=[1.795,1.932,2.012,2.092,2.145,2.182,2.199,half];
  const fender=steps(16,0,PI).map(q=>track-arch*cos(q));
  const halfSet=[.381,.842,.983,...fender,...edgeU],uVals=halfSet.map(v=>-v).reverse().concat([0],halfSet);
  const belly=[0,.103,.29,.64,.864,.951,1];
  const paintAO=(u,v)=>.59+.43*v+.096*sin(v*PI*2);
  for(const s of signed){
    const outside=(u,t)=>[u,s*waist(u,t),lerp(bottom(u),belt(u),t)];
    const start=p.length/3;
    patch(uVals,belly,outside,side(s),paint,.104,true,paintAO);
    for(const [k,t]of belly.entries())for(const [j,u]of uVals.entries()){
      if(abs(u)<.992||abs(u)>1.78&&abs(u)<2.17)fair.push([start+k*uVals.length+j,u,t,s])
    }
    // A short folded lip returns the sill into each wheel well.
    for(const a of signed){
      const e=a*track;
      const tip=(q,t)=>[e+cos(q)*(arch+.022*t),s*(W+.005+.012*t),h0+sin(q)*(arch+.022*t)];
      const arc=steps(24,0,PI);
      patch(arc,two,tip,side(s),tall?gasket:paint,.116);
      patch(arc,two,(v,t)=>[e+.38*cos(v),s*lerp(.54,W+.008,t),h0+.38*sin(v)],dn,0x15181b,0);
      for(const b of signed)quad((q,t)=>[e+b*lerp(arch,arch+.022,t),s*(W+.004+.013*t),lerp(floor,h0,q)],side(s),tall?gasket:paint,.123,true);
      patch(arc,two,(q,t)=>[e+cos(q)*(.403+.014*t),s*lerp(W+.017,W-.069,t),h0+sin(q)*(.403+.014*t)],side(s),paint,.12,false);
      // Turn the lip back into the inner liner at both ends. A separate
      // backing behind the tyre closes the underbody in a ground-level view.
      patch(arc,two,(q,t)=>[e+cos(q)*(.383+.017*t),s*(W+.006-.116*t),h0+sin(q)*(.383+.017*t)],
        dn,gasket,.042,false);
      patch(arc,two,(q,t)=>[e+cos(q)*.399,s*.623,lerp(floor,h0+.399*sin(q),t)],
        side(s),0x111519,0,true);
      for(const b of signed)quad((q,t)=>[e+b*.379,s*lerp(.623,W+.009,q),lerp(floor-.004,h0+.013,t)],
        [-b,0,0],gasket,.026,true)
    }
    quad((u,t)=>[lerp(-.986,.986,u),s*(W-.042+.044*t),floor-.008+.068*t],side(s),gasket,.035,true);
    quad((u,t)=>[lerp(-.955,.955,u),s*(W+.008),floor+.067+.015*t],side(s),metal,.37);

  }
  for(const a of signed){
    patch(steps(12,-1,1),belly,(w,t)=>[a*(half+.017*(1-w*w)*sin(PI*t)),w*waist(half,t),lerp(floor,belt(half*a),t)],[a,0,0],paint,.097,true,paintAO);
  }
  patch(uVals,signed,(u,d)=>[u,d*(waist(u,0)-.007),bottom(u)],dn,black,.022,true);
  // The same shoulder curve is used by the bonnet, the window sill and
  // the bottom of the windscreen. Each corner of the glass has a return.
  const rear=tall?-1.89:sport?-1.866:-1.721,front=sport?1.166:1.146;
  const rTop=tall?-1.501:sport?-.867:-.971,fTop=tall?.432:sport?.266:.345;
  const topWidth=tall?.686:.669;
  function canopy(l,t,w){
    const bow=1-w*w;
    const fu=lerp(front,fTop,t)+(.081-.036*t)*bow-.066*sin(t*PI);
    const ru=lerp(rear,rTop,t)-(.082-.017*t)*bow+.056*sin(t*PI);
    const u=lerp(ru,fu,l);
    const width=lerp(waist(u,1),topWidth-.054*(2*l-1)**2,t)+.017*sin(t*PI);
    const base=belt(u)+bow*(.038+(l-.5)*.008);
    const peak=H-.048*w*w-.047*(2*l-1)**2;
    const h=lerp(base,peak,t)+(.016+.033*sin(l*PI))*sin(t*PI);
    return [u,w*width,h]
  }
  const span=[-1,-.946,-.853,-.744,-.512,-.268,0,.268,.512,.744,.853,.946,1];
  for(const a of signed){
    const l=a<0?0:1;
    patch(span,[0,.155,.32,.55,.752,.878,.954,.985,1],(w,t)=>{
      const join=canopy(l,0,w),u=lerp(join[0],a*half,t);
      const crest=sin(PI*t)*max(0,(.435-abs(abs(w)-.664)))*.056;
      const h=belt(u)+(1-w*w)*((.038+(l-.5)*.008)*(1-t**4))+crest;
      return [u,w*waist(u,1),h]
    },up,paint,.132)
  }
  patch(span,[0,.097,.32,.512,.756,.911,1],(w,l)=>canopy(l,1,w),up,paint,.141);

  // Panes and pillars share the edge samples of the glasshouse. Horizontal
  // progress is tied to the B pillar instead of the sloping A and C posts.
  const glassAO=(t,q)=>.627+.844*t-.134*q*q;
  for(const s of signed){
    const l=s>0?1:0;
    const frames=[[-1,-.935,paint,.131],[-.935,-.913,gasket,.061],
      [-.913,.913,pane,-.565],[.913,.935,gasket,.061],[.935,1,paint,.131]];
    for(const [a,b,col,sh]of frames){
      const sp=steps(col===pane?10:1,a,b);
      for(const [i,k,tint]of [[0,.028,paint],[.028,.065,gasket],[.065,.936,col],[.936,.971,gasket],[.971,1,paint]]){
        patch(sp,steps(tint===pane||tint===col&&i===.065?5:1,i,k),(w,t)=>canopy(l,t,w),[s,0,.523],
          tint,tint===col?sh:.086,true,tint===pane?(w,t)=>glassAO(t,w):null)
      }
    }
    if(s===1||tall){
      const blade=(a,b,c,d,w)=>{
        patch(steps(9),two,(k,p)=>{
          const u=lerp(a,c,k),v=lerp(b,d,k)+p*w;
          const q=canopy(l,v,u);
          q[0]+=.012*s;q[2]+=.009;return q
        },[s,0,1],smoke,.091,false)
      };
      if(s===1){
        blade(-.72,.018,-.26,.097,.014);
        blade(.02,.018,.409,.098,.014);
        blade(-.573,.073,.053,.122,.022);
        blade(.149,.079,.761,.111,.022)
      }else{
        blade(0,.044,-.266,.135,.022);
        blade(-.057,.098,-.578,.159,.025)
      }
    }
    const bPost=t=>{
      const a=canopy(0,t,s)[0],b=canopy(1,t,s)[0];
      return (lerp(-.226,-.337,t)-a)/(b-a)
    };
    const end=t=>[0,.054+.038*t,.071+.04*t,bPost(t)-.021,bPost(t)+.021,.915+.012*t,.932+.012*t,1];
    for(const [a,b,col,shine]of [[0,.052,paint,.121],[.052,.078,metal,.363],[.078,.102,gasket,.063],[.102,.871,0,0],
      [.871,.896,gasket,.074],[.896,.919,tall?metal:smoke,.265],[.919,1,paint,.119]]){
      for(let j=0;j<7;j++){
        const tint=col||[paint,black,pane,smoke,pane,black,paint][j];
        const matte=col?shine:tint===pane?-.51:tint===paint?.12:.18;
        patch(steps(j===2||j===4?4:1),steps(col?1:5,a,b),(u,t)=>{
          const cols=end(t);
          return canopy(lerp(cols[j],cols[j+1],u),t,s)
        },side(s),tint,matte,true,tint===pane?(u,t)=>glassAO(t,u):null)
      }
    }
    // Mirrors, stems, door reveals and pulls follow the changing belt.
    for(const [key,u,lo]of [[-1,-1.176,.219],[0,-.226,.043],[1,.843,.047]]){
      const path=(t,k)=>u+(key===-1?.263*(1-t):key*.078*t*(1-t))+.0093*(k-.5);
      patch(two,steps(7,lo,1),(k,t)=>{
        const v=path(t,k);
        return [v,s*(waist(v,t)+.007),lerp(bottom(v),belt(v),t)]
      },side(s),0x3e4649,.064,false);
    }
    for(const u of [-.963,-.031]){
      const y=belt(u)-.134;
      const pull=(x,w)=>[u+x*.113,s*(W+.004+.027*(1-x*x)-w*w*.006),y+.017*w*(1-.46*x**6)];
      patch(steps(6,-1,1),signed,pull,side(s),metal,.414,false);
      patch(steps(6,-1,1),signed,(t,w)=>[u+.119*t,s*W,y-.016+.029*w*(1-.54*t**4)],side(s),smoke,.11,false);
      for(const v of signed)patch(steps(6,-1,1),two,(x,b)=>{
        const q=pull(x,v);q[1]-=s*b*.027;return q
      },[0,0,v],satin,.247,false);
    }
    const mirror=(a,b)=>{
      const rr=sqrt(max(.025,1-b*b));
      return [.738+.09*cos(a)*rr,s*(.935+.12*sin(a)*rr),belt(.74)+.107+.079*b]
    };
    const rimArc=steps(12,-PI*.62,PI*.62);
    patch(rimArc,[-1,-.829,-.327],mirror,F,smoke,.124,false);
    patch(rimArc,[-.327,.084,.618,.926,1],mirror,F,paint,.164,false);
    patch(steps(8,-1,1),[-1,-.829,-.327,.084,.618,.926,1],(x,b)=>{
      const q=mirror(PI*.62,b);
      q[1]=s*(.935+(abs(q[1])-.935)*x);return q
    },R,pane,.73,false);
    patch(steps(8,0,PI*2),two,(x,b)=>[lerp(.799,.733,b)+.037*sin(x),s*(.766+.119*b),belt(.741)+.053+.031*b+.023*cos(x)],
      up,gasket,.069,false);
  }
  // Mouldings trace the wrapped corners. The centre of each bumper is
  // gently crowned. The glass in the lamps gets its own short cowl.
  for(const a of signed){
    const front=a===1;
    const orient=[a,0,0],limit=shoulder(half),height=belt(a*half);
    function brow(w,y,top=0){
      const t=(y-floor)/(height-floor),dent=waist(half,t)-limit;
      const theta=max(0,(abs(w)-limit)/.272);
      const x=half+.017*sin(PI*t)*max(0,1-(w/limit)**2);
      const radial=.27+dent+top;
      return [a*(x+top-radial*(1-cos(theta))),(w<0?-1:1)*
             (abs(w)>limit?limit+dent+radial*sin(theta):abs(w)*(1+dent/limit)),y]
    }
    const strip=(a,b,y,h,d,col,shine,n=8,far=false)=>
      patch(steps(n,a,b),two,(x,t)=>brow(x,y+h*t,d),orient,col,shine,far);
    patch(steps(20,-1.049,1.049),[0,.24,1],(x,t)=>brow(x,floor-.014+.09*t,.012-.008*cos(t*PI*2)),orient,black,.071,true);
    strip(-.847,.847,floor+.016,.018,.025,satin,.317,16);
    if(front){
      const grid=(w,t,d)=>brow(w*(tall?.457-.031*t:sport?.553-.169*t:.501-.076*t),floor+.095+.37*t,d);
      patch(steps(10,-1,1),steps(5), (w,t)=>grid(w,t,.012),F,black,.044,true);
      for(const s of signed){
        patch(two,steps(4),(x,t)=>grid(s*(.983+.035*x),t,.021),F,metal,.297,false);
      }
      for(const t of [0,1]){
        patch(steps(12,-1,1),two,(x,b)=>grid(x,t+(b-.5)*.053,.021),F,metal,.317,false);
      }
      const n=sport?4:6;
      for(let j=1;j<=n;j++){
        patch(steps(6,-.985,.985),two,(x,b)=>grid(x,j/(n+1)+b*.037,.019),F,sport?satin:metal,.245,false);
      }
      for(const s of signed){
        const opening=[.557,.643,.733,.806,.924];
        patch(opening,two,(w,t)=>brow(w*s-.017*t*s,floor+.096+(.128-.064*(w-.6))*t,.018),F,smoke,.051,true);
        strip(.627*s,.869*s,floor+.152,.025,.025,metal,.412,5)
      }
    }else{
      strip(-.586,.586,.714,.039,.017,red,.24,10,true);
      strip(-.473,.473,.66,.019,.019,metal,.313);
      strip(-.751,.751,floor+.103,.035,.018,satin,.137,14,true);
      for(const s of signed)strip(s*.573,s*.858,floor+.152,.035,.022,red,.218,6)
    }
    for(const s of signed){
      const base=front?floor+.329:.621,glow=front?0xc8d7d5:0xc13634;
      const head=(u,t,off)=>{
        const w=lerp(front?(tall?.41:.432):.312,1.073,u);
        return brow(s*(w+t*.034),base+.092*u+.023*u*u+(front?.124:.149)*t*(1-.58*u**3),off)
      };
      const x=steps(12),hint=[a,.416*s,0];
      patch(x,two,(u,v)=>head(u,v,.021),hint,front?gasket:0x853030,.226,true);
      patch(steps(10,.037,.94),two,(u,v)=>head(u,.138+.694*v,.031),hint,front?0x79868d:glow,.453,true);
      patch(steps(10,.031,.978),two,(u,v)=>head(u,.644+.172*v,.034),hint,front?0xf4f1dd:0xff8a61,.222,false);
      for(let j=0;j<3;j++){
        const t=.083+j*.153;
        patch(steps(4,t,t+.129),[0,.5,1],(u,v)=>head(u,.22+.39*v,.038),hint,
          front?(j<2?glow:0xe9c086):0xe24b3e,.413,false,(u,v)=>v===.5?1.16:.535)
      }
      for(const b of [0,1]){
        patch(x,two,(q,v)=>head(q,b,.023*v),b?up:dn,smoke,.086,false)
      }
    }
    const mid=front?.444:.53;
    const plate=(w,y,h,col,offset)=>strip(-w,w,mid+y-h/2,h,offset,col,.067,6,false);
    plate(.242,0,.151,black,.033);
    plate(.224,.002,.131,0x335a8b,.038);
    for(const side of signed)strip(.217*side,.22*side,mid-.048,.103,.04,metal,.087,1);
    // Studio plates carry the episode label only, never a real registration.
    const glyphs=['111101111110101','101101101101111','111100100100111','000000010000000',
                  '010110010010111','111100111101111'];
    for(const [j,letter]of glyphs.entries()){
      for(let row=0;row<5;row++){
        const line=letter.slice(row*3,row*3+3);
        for(const run of line.matchAll(/1+/g)){
          const x=(-.163+.057*j+.014*run.index)*(-a);
          strip(x,x-.014*a*run[0].length,mid+.026-.014*row,.014,.043,0xdfe6d9,.064,1);
        }
      }
    }
    // A satin centre medallion sets off the wide, dark grille.
    const badge=(q,t,off)=>brow(.053*cos(q)*t,front?floor+.36+.038*sin(q)*t:.779+.041*sin(q)*t,off);
    patch(steps(20,0,2*PI),[.784,1],(q,t)=>badge(q,t,.033),orient,rim,.33,false);
    patch(steps(20,0,2*PI),[.115,.786],(q,t)=>badge(q,t,.031),orient,0x3b444f,.169,false);
  }

  // A flattened contact patch, shoulder fillet, brake disc and cast spokes.
  // Keep the four round silhouettes in flight. Elide sidewall ribs and
  // recessed parts when an entire wheel is under about eight pixels high.
  for(const s of signed)for(const a of signed){
    const start=p.length/3;
    const u=a*track,w=s*.779,ang=steps(32,-PI/2,1.5*PI),out=side(s);
    const ring=(q,r,d)=>[u+cos(q)*r,w+s*d,max(-.001,h0+sin(q)*r)];
    function lathe(bands,col,gloss,hint,far,segments=ang){
      patch(segments,bands,(q,[r,d])=>ring(q,r,d),hint,col,gloss,far)
    }
    lathe([[.174,-.087],[.294,-.09],[.321,-.081],[.334,-.058],[.334,.061],[.322,.083],[.299,.096],[.242,.098],[.218,.093]],
      rubber,.013,up,true);
    for(const rad of [.27,.292]){
      lathe([[rad-.004,.099],[rad,.102],[rad+.003,.099]],0x303334,.023,out,false)
    }
    lathe([[.241,.091],[.234,.103],[.217,.101],[.21,.096],[.207,.064]],metal,.353,out,true);
    lathe([[.21,.064],[.016,.065]],smoke,.054,out,true);
    lathe([[.191,.071],[.18,.074],[.069,.074]],satin,.147,out,false,steps(20,0,2*PI));
    const n=tall?6:sport?7:5;
    for(let i=0;i<n;i++){
      const q=i*2*PI/n+.37;
      for(const b of signed){
        const pt=(v,t,d)=>ring(q+.146*v*v+b*(.096+.086*v)+(t-.5)*(.261-.184*v),.045+.178*v,d);
        patch(two,[0,.39,.78,1],(t,v)=>pt(v,t,.113-.017*v*v),out,rim,.447,true);
        patch(two,[0,.39,.78,1],(t,v)=>pt(v,b<0?0:1,lerp(.113-.017*v*v,.075,t)),[cos(q+1.57*b),0,sin(q+1.57*b)],satin,.206,false)
      }
    }
    const band=steps(16,0,2*PI);
    lathe([[.069,.087],[.065,.113],[.054,.117],[.034,.118]],metal,.347,out,true,band);
    lathe([[.034,.118],[.013,.122]],0x47505a,.103,out,false,band);
    quad((v,t)=>[u+.032*(v-.5),s*.9,h0+.032*(t-.5)],out,smoke,.074);
    motion.push([start,p.length/3,s*a])
  }
  // The compact version shortens the rear cabin. The axle, tyre and
  // arch move together with no scaling of the round parts.
  if(inset)for(let j=2;j<p.length;j+=3)p[j]-=inset*min(1,max(0,p[j]/.944));
  const geo=new T.BufferGeometry();
  for(const [key,l,n]of [['position',p,3],['color',c,3],['glint',g,1]])geo.setAttribute(key,new T.Float32BufferAttribute(l,n));
  geo.setIndex(idx);geo.computeVertexNormals();
  // The two door skins sit on the same sill rail. Use the analytic
  // normal there so the short wheel-arch triangles never ripple across a
  // long panel when a reflection crosses it.
  const normals=geo.attributes.normal;
  for(const [i,u,t,s]of fair){
    const d=.0004;
    const q=(u,t)=>[u,waist(u,t),lerp(bottom(u),belt(u),t)];
    const x=q(u+d,t),y=q(u-d,t),z=q(u,t+d),w=q(u,t-d);
    const delta=x[2]-y[2],rise=z[2]-w[2];
    const b=(z[1]-w[1])/rise,tilt=(x[1]-y[1]-delta*b)/(2*d);
    const len=Math.hypot(1,b,tilt);
    normals.setXYZ(i,s/len,-b/len,tilt/len)
  }
  const paintSkin=geo.attributes.position;
  for(const [lo,hi,q]of motion)if(twist){
    for(let i=lo;i<hi;i++)paintSkin.setY(i,paintSkin.getY(i)+twist*q)
  }
  geo.distant16=new Uint16Array(lod);
  return geo
}
