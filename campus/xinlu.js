/* 《新路》. Three open folded plates, six exposed sheet ends. This is a
   reconstruction from public views and the artist's design studies. */
function buildNewRoad({T,C,mesh,material,facets,group,box,rod,pipe,frame,push,soft,rand,choose}){
  const D=C.dims,[s,r]=D.center,[w,h,H]=D.plinth,top=H+.012;
  const noise=terrainNoise(61905);
  function mineral(key,size){
    return painted(key,()=>{
      const n=size,c=paper(n),img=c.createImageData(n,n),buf=img.data,R=studyRandom(2504);
      const steel=key==='Weathered corten',rose=key==='Seal stone',pink=key==='West relief';
      for(let i=0;i<n*n;i++){
        const x=i%n,y=Math.floor(i/n),v=4*i;
        const a=noise(x*.012,y*.012),b=noise(x*.041,y*.035),f=noise(x*.188,y*.188);
        const t=noise(x*.56,y*.51),u=R()-.5,grain=18*u+f*8+t*5;
        const v1=noise(.023*x+.035*y+b*.48,.032*y+f*.25);
        if(steel){
          const streak=noise(x*.34,y*.019);
          const l=10*a+10*b+grain*1.19+6*streak+18*Math.max(0,f+b-.55);
          buf[v]=182+l;buf[v+1]=74+l*.91;buf[v+2]=42+l*.73
        }else if(rose||pink){
          const crack=Math.max(0,1-Math.abs((v1+a*.31+b*.27)*9))*49;
          const flecks=grain*1.4+a*14+f*33-crack+v1*40+22*noise(x*.078,y*.085);
          const umber=rose?12*noise(.021*x,.013*y):0;
          buf[v]=(rose?185:216)+flecks*.93+umber;
          buf[v+1]=(rose?148:178)+flecks+21*b+umber;
          buf[v+2]=(rose?119:156)+flecks+22*a-umber
        }else{
          const k=grain*.56+v1*3-Math.max(0,a+.34*b+f*.26-.43)*27;
          buf[v]=219+k;buf[v+1]=219+k;buf[v+2]=217+k
        }
        buf[v+3]=255
      }
      c.putImageData(img,0,0);return c
    })
  }
  function slab(name,build,ctx,opt={}){
    const part=facets();
    function quad(pts,tone,uv,flip=false){
      part.face(pts,tone,uv,flip)
    }
    build(quad);
    const m=material(name,ctx,{vertexColors:true,...opt});
    m.bumpMap=m.map;m.bumpScale=name.includes('fold')?.0034:.006;
    m.shadowSide=T.BackSide;
    return mesh(name,part.geometry(),m,true)
  }
  // Enlarge only the steel and its contact patch. The photographed stone
  // outline, rail, lights and clear walking ring keep their map dimensions.
  const plan=D.fold_plan_scale,lift=(D.highest-H)/(6.84-H);
  const V=(a,b,y)=>[s+a*plan,r+b*plan,y>H?H+(y-H)*lift:y];
  const rect=(u,v,y,x=0,z=0)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([a,b])=>[x+a*u,z+b*v,y]);
  const mix=(a,b,t)=>a.map((v,j)=>v+(b[j]-v)*t);
  group('New Road - silver grey plinth');
  box(s,r,.012,w+.06,h+.06,.045,0x7c7778);
  box(s,r,.057,w,h,.057,0xb0a9a4);
  const tint=mineral('Pale veined granite',512);
  const apron=rect(w*.5,h*.5,.115,s,r),island=rect(2.77*plan,3.57*plan,top,s,r+.98*plan);
  slab('New Road - bevel and stone panels',put=>{
    for(let i=0;i<4;i++){
      const a=apron[i],b=apron[(i+1)%4],c=island[(i+1)%4],d=island[i];
      const n=i%2?6:9;
      for(let k=0;k<n;k++){
        const u=k/n,v=(k+1)/n;
        const patch=[mix(a,b,u),mix(a,b,v),mix(d,c,v),mix(d,c,u)];
        put(patch,choose([0xeceff7,0xffffff,0xfdfbfa,0xf3f4f6]),[[u*4,0],[v*4,0],[v*4,1],[u*4,1]]);
        pipe(patch[0],patch[3],.0067,0x8e8585)
      }
      pipe(a,b,.011,0xe4e3df);pipe(d,c,.008,0xaaa6a2)
    }
    put(island,0xffffff,[[0,0],[0,3],[2,3],[2,0]])
  },tint,{roughness:.65});
  const corten=mineral('Weathered corten',768);
  // Vertices in plan order. Every ridge joins at the leading arris, the
  // two trailing edges of a pair stay apart at the foot. Never close the void.
  function fold(which,T0,F,heel,base,inner){
    // The continuation past each shoulder and the sloping stone contact
    // are solved ON the same plane as the fold. No triangles fan across
    // the hollow between plates, and brushed metal keeps a constant scale.
    const vector=p=>new T.Vector3(...p);
    const calc=(A,B)=>vector(A).sub(vector(B));
    const wrap=(p,r,y,n)=>[p[0]-((r-p[1])*n.y+(y-p[2])*n.z)/n.x,r,y];
    const r0=which==='south'?.46:which==='northeast'?-.164:-.405;
    slab('Xinlu - '+which+' fold',put=>{
      for(let i=0;i<2;i++){
        const A=base[i],B=base[1-i];
        const n=calc(F,T0).cross(calc(A,T0)).normalize();
        if(n.dot(calc(B,A))<0)n.negate();
        const lip=wrap(T0,T0[1]+r0,T0[2]-(i?.086:.03),n);
        const p=[T0,F,wrap(A,heel[0],heel[1],n),wrap(A,inner[0],inner[1],n),A,lip];
        const out=p.map(v=>V(...v));
        const back=p.map(v=>V(...vector(v).addScaledVector(n,.039).toArray()));
        // The (s,r,h) to (r,h,-s) transform changes handedness. Orient
        // both sides consistently so that the shadow bias also points out.
        const flip=calc(F,T0).cross(calc(A,T0)).dot(n)<0;
        const axis=new T.Vector3(-n.y,n.x,0).normalize();
        const tex=p.map(a=>[axis.dot(vector(a))/5.6+.2*i,a[2]/6.9]);
        put(out,0xfff7ec,tex,flip);
        put(back,which==='south'?0x9b6553:0x7d524a,tex,!flip);
        for(let j=0;j<p.length;j++){
          const k=(j+1)%p.length;
          put([out[j],back[j],back[k],out[k]],j===5?0xffe0b2:0xdd9b75,
              [[0,0],[.024,0],[.024,1],[0,1]],flip)
        }
      }
    },corten,{roughness:.78,metalness:.13,side:T.FrontSide})
  }
  fold('northwest',[0.331,-0.598,6.84],[2.794,4.197,0.914],[4.205,0.367],
    [[2.623,0.71,0.663],[-0.438,0.181,0.666]],[3.42,0.645]);
  fold('northeast',[-0.008,0.502,4.286],[-3.074,3.04,0.848],[3.011,0.421],
    [[-1.556,0.602,0.666],[0.254,2.13,0.667]],[2.57,0.663]);
  fold('south',[0.335,-1.176,2.783],[0.327,-4.523,0.724],[-4.56,0.317],
    [[1.63,-0.071,0.656],[-0.728,0.079,0.666]],[-2.72,0.618]);
  group('Xinlu - low stainless rail');
  const light=new T.CylinderGeometry(1,1,1,14);
  const [rw,rh]=D.rail,rail=rect(rw/2,rh/2,.347,s,r);
  for(let i=0;i<4;i++){
    const n=i%2?4:6,A=rail[i],B=rail[(i+1)%4];
    pipe(A,B,.0315,0x77828a);pipe(A.map((x,i)=>i===2?x+.025:x),B.map((x,i)=>i===2?x+.025:x),.013,0xccd0ce);
    for(let k=0;k<n;k++){
      const [a,b]=mix(A,B,k/n);
      rod(a,b,.012,.329,.022,0x777f87);rod(a,b,.012,.028,.067,0x8f9091)
    }
    for(const q of (i%2?[.117,.885]:[.062,.342,.656,.923])){
      const [a,b]=mix(A,B,q),x=s+(a-s)*(i%2?1:.954),z=r+(b-r)*(i%2?.954:1);
      const dir=new T.Vector3(r-z,3.9,s===x?0:x-s).normalize();
      const rot=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),dir);
      rod(x,z,.012,.025,.124,0x575658);
      rod(x,z,.038,.115,.033,0x565359);
      for(const [off,col,d,h] of [[0,0x48494c,.129,.126],[.066,0x7c8381,.136,.023],[.082,0xffe7aa,.107,.01]]){
        push(light,col,[z+dir.x*off,.185+dir.y*off,-x+dir.z*off],[d,h,d],rot)
      }
    }
  }
  function marker(side){
    const a=side<0?1:3,A=apron[a],B=apron[(a+1)%4],U=island[a],V=island[(a+1)%4];
    const q=(t,x)=>mix(mix(A,B,t),mix(U,V,t),x).map((v,i)=>v+(i===2?.006:0));
    const p=paper(512,192);
    p.fillStyle='#a98154';p.fillRect(0,0,512,192);p.strokeStyle='#f6e0ad';p.lineWidth=4;p.strokeRect(10,10,492,172);
    p.fillStyle='#402d20';p.font='bold 72px KaiTi,serif';p.textAlign='center';campusType.film(p,'新 路',256,96);
    p.font='32px SimSun,serif';campusType.film(p,'中国人民大学',256,148);
    const f=facets();
    const corners=[q(.651,.28),q(.782,.28),q(.782,.28+.136*(a===1?2:1)),q(.651,.28+.136*(a===1?2:1))];
    campusType.mounted(T,mesh,p,corners,'新路 · 铜字',true);
    f.face(corners,
       0xffffff,[[0,0],[1,0],[1,1],[0,1]]);
    mesh('Xinlu - plaque',f.geometry(),material('Title',p),false,true)
  }
  marker(1);
  function monument([a,b],east){
    const name=east?'Classroom seal':'Western stone',L=east?2.2:2.52;
    group(name+' - base');
    box(a,b,.012,L,L,.107,0xbdb5a6);
    box(a,b,.119,L-.19,L-.19,.046,0x7a5143);
    const tint=mineral(east?'Seal stone':'West relief',512);
    function truncated(label,lo,hi,color,v){
      slab(name+' - '+label,put=>{
        for(let i=0;i<4;i++){
          const p=(i+1)%4;
          put([lo[i],lo[p],hi[p],hi[i]],color,[[0,0],[1,0],[1,v],[0,v]])
        }
        put(hi,color,[[0,0],[0,1],[1,1],[1,0]])
      },tint,{roughness:.42,metalness:.048})
    }
    const u=rect(L*.419,L*.419,.164,a,b),v=rect(.68,.68,.383,a,b);
    truncated('pediment',u,v,0x885d51,.21);
    for(let k=0;k<4;k++)pipe(mix(u[k],v[k],.14),mix(u[(k+1)%4],v[(k+1)%4],.14),.0085,0xdca85b);
    box(a,b,.38,1.31,1.31,.032,0xa06c58);
    box(a,b,.407,1.156,1.156,.38,0x7a4737);
    box(a,b,.775,1.186,1.186,.028,0x955838);
    if(east){
      const base=rect(.405,.405,.803,a,b),rim=rect(.405,.405,2.01,a,b);
      truncated('carved square',base,rim,0xfff3eb,1.25);
      truncated('cut shoulder',rim,rect(.3,.3,2.234,a,b),0xffede1,.29);
      for(const side of [1,-1]){
        const f=frame([a,b],[0,side]);
        const text=side>0?'中国人民大学':'实事求是';
        f.label(text,0,.408,.859,side>0?.296:.266,.987,'seal',true);
        for(const y of [1.875,1.989])f.B(0,.4065,y,.794,.004,.008,0x572b26);
        for(let j=0;j<9;j++){
          const u=(j-4)*.087;
          for(const [x,z,w,h] of [[-.038,.01,.074,.008],[-.038,.01,.008,.08],
            [-.038,.082,.073,.008],[.027,.024,.008,.06],[-.02,.024,.047,.008],
            [-.02,.028,.008,.042],[-.02,.062,.037,.008],[.011,.046,.007,.021]]){
            f.B(u+x+w/2,.407,1.882+z,w,.003,h,0x654432)
          }
        }
        f.B(0,.583,.43,1.114,.01,.329,0x68372a);
        for(const d of [-1,1]){
          f.B(0,.59,.595+.15*d,.986,.003,.006,0xe0ac62);
          f.B(d*.543,.59,.478,.006,.003,.235,0xe0ac62);
          for(const k of [-1,1])for(const n of [0,.013]){
            f.B(d*(.515-n*.5),.591,.593+k*(.118+n),.062+n,.006,.006,0xc78e40);
            f.B(d*(.49+n),.591,.592+k*.131-.022,.006,.006,.046,0xc78e40)
          }
        }
        if(side===1){
          f.label('中华人民共和国创办的第一所新型正规大学',0,.596,.584,.95,.048,'gold');
          f.label('一九五〇年十月三日  命名组建',0,.596,.507,.715,.046,'gold')
        }
      }
      const fill=studyRandom(34551);
      for(let i=0;i<116;i++){
        const a=i%4,A=u[a],B=u[(a+1)%4],angle=fill()*6.28;
        const [x,z]=mix(A,B,fill());
        push(soft,[0x773125,0x9b5946,0x985542,0x69443e][Math.floor(fill()*4)],
          [z+Math.cos(angle)*.046,.168,-x+Math.sin(angle)*.046],[.021+fill()*.019,.023,.047],angle)
      }
    }else{
      // A compact, irregular carved stone, narrower than its base. The
      // surviving wide views do not resolve a specific inscription.
      const rows=58,cols=92,p=[],uv=[],ix=[],rgb=[],tinting=new T.Color();
      for(let j=0;j<=rows;j++){
        const t=j/rows,k=Math.max(0,(t-.811)/.189);
        const scale=(1-.68*k**1.7)*(.91+Math.min(1,t*14)*.08);
        for(let i=0;i<=cols;i++){
          const u=i/cols,angle=2*Math.PI*u;
          const f=v=>Math.sign(v)*Math.pow(Math.abs(v),.707);
          const x=f(Math.cos(angle)),z=f(Math.sin(angle));
          const n=noise(2.19*x+2.736*t,2.85*z+7.3*t);
          const band=Math.sin(6*Math.PI*t+.43*Math.sin(4*angle)+.54*Math.sin(8.61*angle+t*8));
          const relief=t<.092?.02:.061*band+.11*n+.031*noise(6.36*x,4.1*z+15.7*t);
          const v=scale*(1+relief),y=.802+t*1.427+k*(.063*x-.077*z+.038*n);
          p.push(b+.46*z*v-.054*t*t,y,-a-.474*x*v-.037*t);
          uv.push(u*2,t*1.079);
          const s=.853+.145*band+.104*n;
          tinting.setRGB(s,s*.94,s*.82);rgb.push(...tinting.toArray());
          if(i&&j){
            const l=j*(cols+1)+i;
            ix.push(l-cols-2,l-1,l,l-cols-2,l,l-cols-1)
          }
        }
      }
      for(let i=1;i<cols-1;i++)ix.push(rows*(cols+1),rows*(cols+1)+i+1,rows*(cols+1)+i);
      const g=new T.BufferGeometry();
      for(const [name,data,n] of [['position',p,3],['color',rgb,3],['uv',uv,2]])g.setAttribute(name,new T.Float32BufferAttribute(data,n));
      g.setIndex(ix);g.computeVertexNormals();
      const m=material('Western Shoushan stone',tint,{roughness:.56,vertexColors:true});
      m.bumpMap=m.map;m.bumpScale=.022;
      mesh('Western stone - approximate relief',g,m,true);
      for(let j=0;j<4;j++){
        const f=frame([a,b],[[1,0],[0,1],[-1,0],[0,-1]][j]);
        f.B(0,.579,.426,1.104,.009,.31,0x613735);
        for(const y of [.441,.721])f.B(0,.59,y,1.056,.016,.006,0xb18954)
      }
    }
  }
  monument(D.east_seal,true);monument(D.west_stone,false)
}
