/* The two strokes and the lawn share the same compactly-supported height
   field as the walking camera. Subdivide only triangles near the mound. */
function buildLideGarden(k){
  const {T,H,height,poly,mesh,atlas,material,box,rod,frame,side,pipe,push,stretch,soft,round,sector,rand,choice,
         sheet,cap,skin,flat,glass,caption,panel,steel,cream,black,charcoal}=k;
  const cold=0x536563,green=0x19463b,pale=0xe5dcc5,grey=0xa6a398;
  const length=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  function grade(patch,base,scalar){
    const g=poly(patch,0,null,0),p=g.attributes.position;
    const v=[],uv=[],faces=[],col=[],pair=new Map(),idx=g.index.array;
    const add=(x,r)=>{
      const i=v.length/3;
      v.push(r,height(x,r)+base,-x);uv.push(x/scalar,r/scalar);col.push(1,1,1);return i
    };
    for(let i=0;i<p.count;i++)add(-p.getZ(i),p.getX(i));
    const sub=(i,j,k)=>{
      const key=Math.min(i,j)*16777216+Math.max(i,j);
      let v0=pair.get(key);
      if(v0==null){
        v0=add(-(v[3*i+2]+v[3*j+2])/2,(v[3*i]+v[3*j])/2);pair.set(key,v0)
      }
      face(i,v0,k);face(v0,j,k)
    };
    const face=(i,j,k)=>{
      const a=v[3*i],b=v[3*j],c=v[3*k],u=v[3*i+2],w=v[3*j+2],z=v[3*k+2];
      if(Math.max(a,b,c)>-85&&Math.min(a,b,c)<-43&&Math.max(u,w,z)>-17.8&&Math.min(u,w,z)<22){
        const L=(a-b)**2+(u-w)**2,M=(a-c)**2+(u-z)**2,N=(b-c)**2+(w-z)**2;
        if(Math.max(L,M,N)>.696){
          if(L>=M&&L>=N)return sub(i,j,k);
          if(N>=M)return sub(j,k,i);
          return sub(k,i,j)
        }
      }
      faces.push(i,j,k)
    };
    for(let i=0;i<idx.length;i+=3)face(idx[i],idx[i+1],idx[i+2]);
    g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(faces);
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('color',new T.Float32BufferAttribute(col,3));
    g.deleteAttribute('normal');g.computeVertexNormals();return g
  }
  function scatter(tag,colors,turf){
    return material('11 • '+tag,painted('11 • '+tag,()=>{
      const c=paper(512),r=studyRandom(turf?18316:9315);
      c.fillStyle=colors[0];c.fillRect(0,0,512,512);
      for(let j=0;j<45153;j++){
        c.fillStyle=colors[1+Math.floor(r()*(colors.length-1))];
        const w=(turf?2.17:1.55)*r()+.77;
        c.fillRect(r()*512,r()*512,w,w*(turf?2:1))
      }
      return c
    }))
  }
  sector('11 / street');
  const lawn=mesh('11 / garden turf',grade(H.green,.104,5.34),
    scatter('grass',['#7b8d43','#788342','#67743d','#8c9543','#8f913f','#69783b','#a3a151','#99a455'],true),false);
  const paved=mesh('11 / Youyi granite',grade(H.paving,.043,4.47),atlas('paving'),false);
  const walk=mesh('11 / two strokes',grade(H.garden.ren,.056,3.93),atlas('white'),false);
  const road=mesh('11 / street paving',grade(H.asphalt,.035,5.37),
    scatter('road',['#737271','#706f6c','#817d75','#82827f','#747574','#656463','#696966']),false);
  // One non-repeating contact map. Map metres along the long road to U;
  // keeping V short gives enough resolution under the garden ornaments.
  const ctx=paper(4096,1024),m=6.4;
  ctx.fillStyle='#fff';ctx.fillRect(0,0,4096,1024);
  ctx.setTransform(m,0,0,m,108*m,178*m);ctx.lineCap='round';ctx.lineJoin='round';
  function shade(points,w,opacity){
    ctx.beginPath();ctx.lineWidth=w;ctx.strokeStyle='rgba(26,21,16,'+opacity+')';
    for(const [s,r]of points)ctx.lineTo(s,r);ctx.stroke()
  }
  const drop=(s,r,w,d,o=.42)=>{
    const i=w>d?w*.361:0,j=w>d?0:d*.361;
    for(const [v,a]of [[1.85,.42],[1.054,1]])shade([[s-i,r-j],[s+i,r+j]],Math.min(w,d)*v,o*a)
  };
  for(const b of H.houses)for(const [w,a]of [[7,.1],[3.3,.186],[1.41,.327],[.557,.42]])shade(b.coords[0],w,a);
  for(const t of H.trees)drop(t[0],t[1],1.472,1.477);
  for(const [x,r]of H.seats)drop(x,r,2.39,.872);
  for(const [t,x,r,w,d]of H.design)drop(x,r,Math.max(w,.51),Math.max(d,.51));
  for(const [x,r,w,d]of H.skylights)drop(x,r,w,d);
  for(const [x,r]of H.spheres)drop(x,r,.712,.713);
  const bays=roadInk16(T,'11 / Youyi bays',mesh);
  for(const [x,r,n,vert]of H.racks){
    drop(x,r,vert?1.813:n*.792,vert?n*.792:1.813);
    for(const a of [-1,1])bays.stripe(x+(vert?a*.989:0),r+(vert?0:a*.989),.044,
          vert?.047:n*.74,vert?n*.74:.047,0xe0d7bd)
  }
  for(const [x,r,angle]of H.cars){
    const a=Math.cos(angle),b=Math.sin(angle);
    shade([[x-a*1.34,r-b*1.34],[x+a*1.34,r+b*1.34]],2.58,.329);
    shade([[x-a*1.48,r-b*1.48],[x+a*1.48,r+b*1.48]],1.76,.458);
    for(const j of [-1,1])bays.stripe(x-b*j*1.264,r+a*j*1.264,.044,4.93,.063,0xebe2cb,-angle)
  }
  bays.add();
  for(const row of H.curb){
    shade(row,1.04,.153);shade(row,.39,.267);
    for(let i=1;i<row.length;i++){
      const a=row[i-1],b=row[i],L=length(a,b);
      if(L<.019)continue;
      const f=side(a,b),n=Math.ceil(L/.925);
      for(let j=0;j<n;j++){
        const p=f.pt(L*(j/n-.5),0),q=f.pt(L*((j+1)/n-.5),0);
        const y1=.119+height(...p),y2=.119+height(...q);
        const tone=choice([0xbfb9aa,0xb5ae9f,0xc1b9b0,0xbeb8a9]);
        stretch([p[0],p[1],y1-.03],[q[0],q[1],y2-.03],.118,.139,tone)
      }
    }
  }
  const ao=new T.CanvasTexture(ctx.canvas);ao.channel=1;
  for(const obj of [lawn,paved,walk,road]){
    const g=obj.geometry,p=g.attributes.position,uv=[];
    for(let i=0;i<p.count;i++)uv.push((108-p.getZ(i))*m/4096,1-(178+p.getX(i))*m/1024);
    g.setAttribute('uv1',new T.Float32BufferAttribute(uv,2));g.setAttribute('uv2',g.attributes.uv1);
    obj.material=obj.material.clone();obj.material.aoMap=ao;obj.material.aoMapIntensity=.94
  }
  sector('11 / skylights and sunken stair');
  const ring=(s,r,w,d,y,z,c)=>{
    for(const q of [-1,1]){
      box(s,r+q*d/2,y,w,.132,z,c);box(s+q*w/2,r,y,.132,d,z,c)
    }
  };
  for(const [s,r,w,d,type,y]of H.skylights){
    const f=frame([s,r],[1,0]),z=height(s,r);
    if(type==='stone'){
      f.B(0,0,.027,w,d,y-.018,0xbdaf93);
      for(const j of [-1,1]){
        const g=frame([s,r],[j,0]);
        skin(g,0,d/2+.021,.074,w,y-.06,'tufa',0xfff6ed,3.76);
        for(let i=0;i<3;i++){
          const u=(i-1)*2.516;
          flat(g,u,d/2+.047,.43,2.19,y-.94,0x2a3030);
          for(let n=0;n<16;n++)flat(g,u,d/2+.061,.57+n*.122,2.19,.036,0x565853)
        }
      }
      f.B(0,0,y,w+.152,d+.142,.148,0xe2d6c1);
      f.B(w*.273,0,y+.128,3.07,3.162,1.59,0xbeb199);
      for(const q of [-1,1]){
        const side=frame([s,r],[0,q]);
        skin(side,0,w*.5+.012,.046,d,y-.045,'tufa');
        for(let i=0;i<5;i++)flat(side,0,w*.5+.02,.664*i+.129,d,.016,0x776d5f);
        skin(side,0,w*.273*(-q)+1.537,y+.117,3.142,1.574,'tufa');
      }
      f.B(w*.273,0,y+1.702,3.162,3.228,.115,0xe2dac8)
    }else{
      const square=type==='glass',n=square?6:21,o=square?6:4;
      if(square){
        f.B(0,0,.018,w,d,y+.143,0xcabca6);ring(s,r,w,d,y,.192,pale)
      }else{
        for(let i=0;i<=5;i++)for(const j of [-1,1]){
          const u=w*(i/5-.5)-.361*(2*i/5-1),v=j*(d/2-.21);
          f.B(u,v,.043,.154,.152,y,steel);f.B(u,v,.031,.294,.296,.161,charcoal)
        }
        for(const q of [-1,1])f.B(0,q*(d/2-.197),y-.374,w,.217,.258,0x636a69)
      }
      for(let j=0;j<=o;j++)f.B(0,d*(j/o-.5),y+.084,w,.09,.099,square?black:steel);
      for(let i=0;i<=n;i++)f.B(w*(i/n-.5),0,y+.094,.112,d,.125,square?black:steel);
      for(let i=0;i<n;i++)for(let j=0;j<o;j++)f.B(w*((i+.5)/n-.5),d*((j+.5)/o-.5),y+.101,
          w/n-.074,d/o-.074,.07,choice(square?[0x435765,0x688292,0x506574]:[0x8ea6ad,0x9fb0af,0xa0afb4]));
      f.B(0,0,y+.002,w,d,.071,charcoal)
    }
  }
  const [[e,y],[a,b]]=[[-6.73,-79.62],[-16.72,-82.39]];
  const w=e-a,d=y-b,M=(a+e)/2,R=(b+y)/2;
  box(M,R,-2.869,w+.27,d+.226,.223,0x82796d);
  for(let j=0;j<16;j++){
    const depth=(j+1)*.163;
    box(e-j*.487-.243,R,-2.673,.492,d,2.683-depth,0xaa9f8f);
    box(e-j*.487-.243,R,.009-depth,.48,d-.09,.023,0xc6bfb2)
  }
  for(const q of [-1,1]){
    box(M,R+q*d*.5,-2.79,w+.14,.197,3.121,grey);box(M+q*w*.5,R,-2.79,.196,d,3.121,grey);
    for(let i=0;i<=9;i++)box(M+w*(i/9-.5),R+q*d*.5,.298,.051,.056,.916,charcoal);
    for(const h of [.447,1.18]){
      box(M,R+q*d*.5,h,w+.072,.067,.066,steel);
      box(M+q*w*.5,R,h,.075,d,.061,steel)
    }
    for(let i=0;i<4;i++)box(M+q*w*.5,R+d*(i/4-.5),.319,.052,.053,.844,charcoal);
    pipe([e-.243,R+q*1.11,.82],[e-7.57,R+q*1.11,-1.65],.038,steel)
  }
  // Small cream seed-head sculptures, visible beside the inclined path
  // in the 2024 east-gate walk. Keep the blades and stems off both paths.
  sector('11 / spherical lights');
  const studs=k.facets(),litter=k.facets(),leaves=k.facets(),tau=Math.PI*2;
  const dot=(G,x,y,z,r,a,c)=>{
    const p=(b,h)=>[x+Math.cos(b)*r,y+Math.sin(b)*r,z+h];
    G.face([p(a,0),p(a+2,r*.81),p(a+3.08,0),p(a+4.63,-r*.79)],c);
    G.face([p(a+1.771,0),p(a+3.112,r*.632),p(a+4.915,0),p(a,-r*.636)],c)
  };
  for(let i=0;i<162;i++){
    const s=-11.5+27.34*rand(),r=-44.41-23.81*rand();
    if(!inPatch(H.green,s,r)||!inPatch(H.green,s+1.12,r)||!inPatch(H.green,s,r+1.17)||
        !inPatch(H.green,s-1.28,r)||!inPatch(H.green,s,r-1.17))continue;
    if(rand()<.37)continue;
    const z=height(s,r)+.118,R=.205+rand()*.173,v=z+.51+rand()*.391;
    pipe([s,r,z-.053],[s,r,v],.016,0x828464);
    for(let j=0;j<87;j++){
      const h=2*(j+.41)/87-1,a=j*2.3999632,t=R*Math.sqrt(1-h*h);
      const x=s+Math.cos(a)*t,y=r+Math.sin(a)*t;
      studs.face([[s-.008,r,v],[x-.014,y,v+h*R],[x+.014,y,v+h*R],[s+.008,r,v]],0xdec991);
      dot(studs,x,y,v+h*R,.026+rand()*.023,a,choice([0xf4e4bd,0xffffe7,0xffe2a7,0xfaf6df]))
    }
  }
  const plant=(x,y,w,d,h)=>{
    const z=height(x,y)+.076;
    const theta=x*2.381+y*.286;
    k.beds16.crown(y,z+h*.581,-x,d*1.06,h*.611,w*1.03,theta,
      [0x506826,0x6e8937,0x97a145,0x697724,0x947a2b][Math.floor(Math.abs(theta*11))%5]);
    for(let j=0;j<37;j++){
      const a=j*2.4,r=Math.sqrt(rand()),u=x+Math.cos(a)*w*r,v=y+Math.sin(a)*d*r;
      dot(leaves,u,v,z+h*(1.1-.63*r*r),.061+rand()*.067,a,choice([0x5a6627,0x6f7734,0x9d9843,0x736f23,0xae812b]))
    }
  };
  for(const row of H.curb){
    for(let i=1;i<row.length;i++){
      const a=row[i-1],b=row[i],n=Math.ceil(length(a,b)/.55);
      if(a[0]<0&&a[1]>-75)continue;
      for(let j=0;j<n;j++){
        const t=(j+.5)/n,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t;
        if(x<37&&x> -15&&y< -45&&y> -87)continue;
        const L=length(a,b);
        for(const q of [-.39,.39]){
          const s=x+q*(a[1]-b[1])/L,r=y+q*(b[0]-a[0])/L;
          if(inPatch(H.green,s,r)&&rand()<.79)plant(s,r,.379,.37,.36+rand()*.19)
        }
      }
    }
  }
  for(const [s,r,R,h,type]of H.trees){
    const lawn=inPatch(H.green,s,r),z=height(s,r);
    if(!lawn&&inPatch(H.paving,s,r)){
      box(s,r,z+.046,1.216,1.216,.018,0x644f3e);
      for(let i=-7;i<=7;i++){
        const a=i*.078,v=Math.abs(a)<R+.118?.58-R-.121:.58;
        for(const q of [-1,1])box(s+a,r+q*(.58-v*.5),z+.064,.054,v,.012,0x4c4940)
      }
    }
    for(let j=0;j<96;j++){
      const t=j*2.39,p=rand()**.73*2.53,x=s+Math.cos(t)*p,y=r+Math.sin(t)*p;
      const l=type==='pine'?.029:.061+rand()*.039,w=.58*l;
      const z0=height(x,y)+(inPatch(H.green,x,y)?.13:.071)+rand()*.011;
      const v=(u,d,a=0)=>[x+u*Math.cos(t)-d*Math.sin(t),y+u*Math.sin(t)+d*Math.cos(t),z0+a];
      litter.face([v(-l,0),v(.23*l,w),v(l,0,.012),v(.23*l,-w)],
        choice(type==='pine'?[0x865229,0xb08037]:[0xd09d3c,0xbd682a,0xd3a039,0xecbe47,0x845129,0xdeb252]))
    }
  }
  for(const [name,g]of [['seed heads',studs],['shrubs',leaves],['fallen leaves',litter]]){
    const m=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.86});
    mesh('11 / '+name,g.geometry(),m,false,false,name!=='seed heads')
  }
  sector('11 / yellow edges and crossings');
  const zebra=roadInk16(T,'11 / southern crossings',mesh);
  for(const [x,y,w,d,swap]of H.stripes){
    const n=Math.floor(d/.799);
    for(let j=0;j<n;j++){
      const u=(j-(n-1)/2)*.779;
      zebra.stripe(x+(swap?u:0),y+(swap?0:u),.0361,swap?.377:w,swap?w:.377,0xe5ddc7)
    }
  }
  zebra.add();
  const gold=0xe3ac45;
  for(const [x,y,u,v]of [[282,-107.79,286.1,-107.77],[289.46,-108.23,313.19,-107.85],
      [330.3,-107.6,357.74,-107.28],[363.29,-107.21,410.1,-106.32],
      [416.86,-106.26,441.81,-106.22],[284.96,-107.78,287.54,-109.21],
      [359.33,-110.16,357.74,-107.28],[-29.17,-51.42,-31.21,-75.81]]){
    const q=side([x,y],[u,v]);q.B(0,0,.045,q.length,.118,.127,gold)
  }
  for(const [s,r]of [[-31.8,-49.8],[-34.11,-77.78],[29.18,-97.12],[112.62,-106.35],[179.47,-110.43],
    [222.44,-106.79],[270.21,-103.83],[286.87,-118.74],[361.55,-117.48],[430.68,-103.51]]){
    rod(s,r,.045,.017,.362,0x514e49);rod(s,r,.061,.009,.307,0x6b6861);
    for(let j=-3;j<=3;j++)box(s+.068*j,r,.071,.032,.578-.055*Math.abs(j),.006,0x454847,.043)
  }
  for(const [s,r]of H.lamps){
    rod(s,r,.048,.337,.152,0x5a6460);rod(s,r,.285,6.18,.075,0x525e59);
    rod(s,r,6.361,.55,.122,0x545c52);
    for(const q of [-1,1]){
      pipe([s,r,5.83],[s+.814*q,r,6.636],.041,cold);
      box(s+.812*q,r,6.56,.447,.428,.173,cold);
      box(s+.812*q,r,6.675,.33,.34,.437,0xffeac2);
      box(s+.812*q,r,7.103,.552,.549,.086,cold)
    }
  }
  for(const [s,r]of H.posts){
    rod(s,r,.031,.129,.134,0x6b7070);rod(s,r,.074,.819,.086,0x516361);
    for(const z of [.435,.656])rod(s,r,z,.097,.094,0xd6d3c5)
  }
  for(const [s,r]of H.spheres){
    rod(s,r,.014,.086,.219,0x958e80);
    push(soft,choice([0xc3bcb4,0xbcb9ad,0xc9c8be]),[r,.319,-s],[.276,.27,.276])
  }
  sector('11 / south edge');
  const south=roadInk16(T,'11 / South road paint',mesh);
  for(let j=1;j<H.border.length;j++){
    const f=side(H.border[j-1],H.border[j]),L=f.length;
    f.B(0,-8.602,-.095,L+.072,8.164,.104,0x787576);
    f.B(0,-3.55,-.058,L+.146,1.979,.083,0xb7ae9d);
    f.B(0,-13.69,-.067,L+.177,2.031,.096,0xc8bead);
    // The continuous campus railing now shares this centreline. Only
    // the service road outside it and its centre dashes belong here.
    const n=Math.ceil(L/3.92);
    for(let i=1;i<=n;i+=2)south.line(f,L*(i/n-.5),-8.56,.01,3.277,.134,0xe4c488)
  }
  south.add();
  for(const [s,r,x,y]of H.fence){
    const f=side([s,r],[x,y]),N=Math.ceil(f.length/.175);
    f.B(0,0,.035,f.length,.32,.399,grey);
    for(const z of [.493,1.72,1.861])f.B(0,0,z,f.length,.072,.057,green);
    for(let j=0;j<=N;j++){
      const w=j%14?.027:.115;f.B(f.length*(j/N-.5),0,.297,w,w,j%14?1.64:1.83,green)
    }
  }
  for(const [type,s,r,w,d,v]of H.design){
    const f=frame([s,r],v?[0,-1]:[1,0]),a=v?d:w,b=v?w:d;
    if(type==='bins'){
      for(const q of [-1,1]){
        const x=q*w*.254,t=q>0?0x276b63:0x3d575a;
        f.B(x,0,.084,.551,d,.84,t);f.B(x,0,.94,.617,d+.07,.078,0x9d9c91);
        flat(f,x,d*.5+.008,.714,.351,.132,black);
        caption(f,q>0?'可回收物':'其他垃圾',x,d*.5+.024,.404,.398,.115)
      }
    }else if(type==='parcel'){
      const cols=Math.floor(a/.478);
      f.B(0,0,.034,a,b,1.991,0xbebeb3);
      for(let j=0;j<cols;j++){
        const u=a*((j+.5)/cols-.5);
        for(let z=0;z<6;z++){
          const h=.14+z*.292;
          flat(f,u,b*.5+.012,h,a/cols-.027,.275,j%4?0x637c74:0x426759);
          flat(f,u-.13,b*.5+.03,h+.203,.082,.035,pale)
        }
      }
      f.B(0,0,2.021,a+.146,b+.148,.124,green)
    }else if(type==='guide'){
      f.post(0,0,.033,2.87,.072,cold);
      for(const [i,t]of (s<160?['东区食堂','立德楼']:['教学二楼','东风一楼']).entries()){
        const u=i?.356:-.356,h=2.66-i*.339;
        f.B(u,0,h,1.334,.113,.302,green);caption(f,(i?'':'‹　')+t+(i?'　›':''),u,.067,h+.043,1.079,.203)
      }
    }else{
      for(const q of [-1,1])f.B(q*w*.439,0,.041,.057,d,2.213,cold);
      f.B(0,0,.831,w,.158,1.421,cold);
      for(const q of [-1,1]){
        const g=frame([s,r],[q,0]),cv=paper(768,555);
        cv.fillStyle='#f1eddf';cv.fillRect(0,0,768,555);
        cv.fillStyle='#7d332c';cv.font='bold 35px "Microsoft YaHei"';campusType.film(cv,'中国人民大学   中关村校区',60,64);
        cv.save();cv.translate(685,405);cv.scale(-.59,-.634);
        cv.fillStyle='#c1cc9e';cv.fillRect(-50,-181,1065,621);
        for(const h of k.data.blocks){
          if(!h.coords)continue;
          cv.fillStyle=h.phase11?'#bb5c3b':'#e6d7ba';cv.beginPath();
          for(const p of h.coords[0])cv.lineTo(...p);cv.fill()
        }
        cv.fillStyle='#98261f';cv.beginPath();cv.arc(s,r,16,0,tau);cv.fill();cv.restore();
        panel(g,'校园地图',cv,0,.097,.899,w-.113,1.28)
      }
    }
  }
}
