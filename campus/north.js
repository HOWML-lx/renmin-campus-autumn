/* Auditorium and service buildings. The seven pairs of columns follow a
   circular arc and two tangents. The glass lobby has a smaller radius.
   Only the wide lower flight fans out. */
function buildYifu(api){
  const {T,D,frame,entry,skin,side,poly,facets,mesh,panes,doorSet,bay,group,
         rod,pipe,push,stretch,soft}=api;
  const f=entry('yifu'),{pt,B,step:t}=f,{terrace:v,lobby,sides}=D.chongde;
  const [offset,radius,angle]=t.fan,[landing,n,run,rise,width]=t.upper,y0=.014+t.top,y1=y0+rise*n;
  const cream=0xe8e3d8,lip=0xd4cfc3,lintel=0xc6beb1,lead=0x515759,mullion=0x484944;
  const arcPt=(a,r,h=0)=>pt(r*Math.sin(a),r*Math.cos(a)+offset,h);
  const ring=(r,alpha=angle,m=52)=>Array.from({length:m+1},(_,i)=>arcPt(alpha*(2*i/m-1),r).slice(0,2));
  function panel(points,h,c,base){
    poly({type:'Polygon',coordinates:[[...points,points[0]]]},h,c,base)
  }
  group('Yifu - radial flight and return ramps');
  for(let j=0;j<=t.count;j++){
    const r=radius-j*t.run,top=.014+Math.min(j+1,t.count)*t.rise;
    const outside=ring(r),inside=j===t.count?[-1,1].map(s=>pt(-s*Math.tan(angle)*-offset,0).slice(0,2)):
                                      ring(r-t.run-.002).reverse();
    panel([...outside,...inside],top-.048,0x9e9b96,.014);
    panel([...ring(r+.014),...inside],.034,0xd3cec3,top-.034);
    if(j<t.count)panel([...ring(r-.059),...ring(r-.078).reverse()],.003,0x8f8981,top);
    else for(let a=-7;a<=7;a++)stretch(arcPt(a*angle/7,-offset/Math.cos(a*angle/7),top+.002),
                               arcPt(a*angle/7,r,top+.003),.024,.005,0xa9a496);
  }
  for(const s of [-1,1]){
    // The landing tapers down into the walkways to either side.
    const inner=side(arcPt(s*angle,-offset/Math.cos(angle)),arcPt(s*angle,radius-9*t.run));
    inner.B(0,-s*.617,.011,inner.length,1.247,y0-.014,0xbcb7ae);
    inner.B(0,-s*.618,y0-.014,inner.length+.06,1.296,.061,lip);
    const [p,q]=sides[s<0?0:1],edge=side(p,q),h=edge.length/2;
    edge.hole([[-h,.011],[h,.011],[h,.037],[-h,y0]],-.982,1.964,0xb4aea5);
    for(const lr of [-1,1]){
      const d=lr*.988;
      edge.hole([[-h,.021],[h,.021],[h,.19],[-h,y0+.195]],d-.128,.256,0xbab4ab);
      edge.span(-h,y0+.195,h,.19,d,.065,.288,lip)
    }
    // Last short splayed parapet borders the curved stair nosings.
    const border=side(arcPt(s*angle,radius-t.advance-.12),arcPt(s*angle,radius+.31));
    const m=border.length/2;
    border.hole([[-m,.017],[m,.017],[m,.228],[-m,y0+.139]],s<0?0:-.466,.466,0xb6afa4);
    border.span(-m,y0+.149,m,.238,-s*.241,.081,.529,cream)
  }
  group('Yifu - south terrace and recessed lobby');
  for(let i=0;i<n;i++){
    const h=(n-i)*rise,d=landing+i*run;
    B(0,d+run*.5,y0,width,run+.006,h,0xaaa59f);
    B(0,d+run*.55,y0+h-.035,width+.04,run+.009,.047,0xd9d2c7)
  }
  B(0,landing/2,y0,width,landing,.147*n,lip);
  skin(f,0,.034,y1,12.908,3.572,'marble',0xe5ddce,5.12);
  doorSet(f,4,4.321,y1,.126,3.382);
  for(const u of [-3.604,3.604])bay(f,u,.093,y1+.951,1.138,1.918,0x554f49,1);
  // The two by two title is on the right when facing the auditorium.
  B(5.067,.089,y1+1.271,1.127,.172,1.208,0x565248);
  B(5.067,.189,y1+1.325,1.043,.072,1.112,0xe1cda3);
  f.label('逸夫',5.067,.243,y1+1.865,.995,.51,'ink');
  f.label('会堂',5.067,.243,y1+1.336,1.018,.505,'ink');
  function curtain(g,u,depth,y,w,h,n,m){
    const c=0x454a4a;
    for(let j=0;j<n;j++){
      const x=u-w/2+(j+.5)*w/n;
      g.pane(x,depth,y,w/n-.012,h,true,0,.366+(j%3)*.021)
    }
    for(let j=0;j<=n;j++)g.B(u+w*(j/n-.5),depth+.044,y,.073,.111,h,c);
    for(let j=0;j<=m;j++)g.B(u,depth+.055,y+j*h/m-.043,w+.054,.101,.072,c)
  }
  function utilities(g,u){
    g.B(u,.598,.002,2.29,1.032,.224,0x8c8c82);
    for(const v of [-.511,.511]){
      g.B(u+v,.52,.231,.968,.784,1.223,0xb8b6aa);
      g.B(u+v,.916,.441,.838,.039,.907,0x686963);
      for(let k=0;k<12;k++)g.B(u+v,.944,.462+k*.076,.852,.018,.023,0x989c94);
      for(const j of [-1,1])g.B(u+v+j*.25,.973,.441,.027,.061,.914,0x999d97)
    }
    for(let j=0;j<2;j++){
      pipe(g.pt(u+1.034,.549,.541+j*.237),g.pt(u+1.373,.54,.542+j*.237),.037,0x9b8f7f);
      pipe(g.pt(u+1.373,.541,.541+j*.237),g.pt(u+1.373,.013,.543+j*.237),.037,0x8f8c80)
    }
  }
  const curve=(a,b,r,w,y,h,c,n,lites=false)=>{
    for(let i=0;i<n;i++){
      const p=a+(b-a)*i/n,q=a+(b-a)*(i+1)/n;
      const m=side(arcPt(p,r),arcPt(q,r));
      m.B(0,0,y,m.length+.035,w,h,c);
      if(lites){
        curtain(m,0,w*.5+.046,y+.024,m.length-.017,h-.061,1,3);
        m.B(-m.length/2,w*.5+.072,y,.074,.134,h,lead)
      }
    }
  };
  // Set a dark interior behind the glass. It closes the radial gap at
  // the centre without blocking the six low steps under the overhang.
  panel([...ring(14.927,.446,22),pt(6.49,-2.16).slice(0,2),pt(-6.49,-2.16).slice(0,2)],8.434,0x928879,5.415);
  curve(-.434,.434,14.724,1.037,5.433,1.724,0xccc2b3,22);
  curve(-.434,.434,14.781,1.041,7.117,.117,lip,22);
  curve(-.439,.439,14.74,.843,7.24,4.867,0x445458,18,true);
  curve(-.432,.432,14.723,.921,12.09,1.793,lintel,22);
  const shaft=new T.CylinderGeometry(.391,.453,1,28);
  const volute=(u,d,h,dx)=>{
    // Flutes in relief and a coiled end on each of the two scrolls.
    pipe(pt(u+dx,d-.49,h),pt(u+dx,d+.49,h),.157,0xd4ccba);
    const at=a=>{
      const r=.142-.0114*a;
      return pt(u+dx+r*Math.cos(a),d+.497,h+r*Math.sin(a))
    };
    for(let a=0;a<9.963;a+=.469)pipe(at(a),at(a+.474),.019,0xf5e9d5)
  };
  for(const [u,d]of t.posts){
    const base=Math.abs(u)<13?y0:.014,[s,r]=pt(u,d),floor=base+.31;
    B(u,d,base,1.094,1.094,.154,0xc7bfb2);
    f.post(u,d,base+.135,.128,.532,0xe5dece);
    f.post(u,d,base+.257,.118,.487,0xd1c8b9);
    push(shaft,0xe6e0d5,[r,(floor+v.post)/2,-s],[1,v.post-floor,1]);
    for(const [dy,sz]of [[-.046,.447],[.038,.498],[.139,.535]])f.post(u,d,v.post+dy,.105,sz,cream);
    for(const dx of [-.424,.424])volute(u,d,v.post+.174,dx);
    B(u,d,v.post+.269,1.169,1.197,.166,cream)
  }
  shaft.dispose();
  group('Yifu - outer entablature and beams');
  const a=Math.PI/4,cornice=v.soffit;
  for(const [rad,depth,y,h,c]of [[19.215,1.384,cornice,.173,0xada69a],[19.21,1.311,cornice+.153,1.715,0xd6cbbb],
        [19.22,1.438,13.868,.118,cream],[19.221,1.526,13.979,.211,0xccc5b9],[19.23,1.636,14.177,.137,cream],
        [17.003,3.932,12.562,.095,0x8d9d9e]]){
    curve(-a,a,rad,depth,y,h,c,36)
  }
  for(let i=-16;i<=16;i++){
    const theta=i*a/16;
    stretch(arcPt(theta,14.922,12.399),arcPt(theta,18.983,12.399),.117,.257,0xb0a99a)
  }
  for(const s of [1,-1]){
    const g=side(arcPt(s*a,19.2),pt(s*27.1,v.edge-27.1-v.back),s<0);
    g.B(0,0,cornice,g.length+.08,1.337,1.873,0xd8cebe);
    g.B(0,0,13.88,g.length+.17,1.44,.12,cream);
    g.B(0,0,13.998,g.length+.17,1.51,.198,lip);
    g.B(0,0,14.178,g.length+.21,1.654,.136,cream);
    g.B(0,-2.684,12.491,g.length+.19,4.205,.169,0xadb0a9);
    for(let i=0;i<=13;i++)g.B(i*g.length/13-g.length/2,-2.782,12.132,.139,4.912,.348,0xc4bbae);
    // Dark, double-height glass behind the two end colonnades. In the
    // approach from the north, the long side of the hall remains masonry.
    const p=lobby.coordinates[0];
    const wall=s>0?side(p[6],p[5]):side(p[12],p[11]);
    const w=wall.length-5.312;
    skin(wall,0,.031,.016,wall.length,16.92,'marble',0xe3dacb);
    curtain(wall,s*.886,.087,1.743,w,8.559,7,4);
    utilities(wall,s>0?-.77:1.46);
    wall.B(s*.886,.156,1.442,w+.354,.39,.321,lip);
    wall.B(s*.886,.161,10.326,w+.471,.519,.302,cream);
    for(let j=-3;j<=3;j++)wall.B(s*.886+j*w/7,.16,1.789,.043,.14,8.533,0x7f8280);
    const stone=s>0?side(p[7],p[6]):side(p[11],p[10]);
    skin(stone,0,.033,.014,stone.length,16.864,'marble',0xe2d8c8);
    for(const z of [2.211,7.192,13.371])bay(stone,0,.08,z,1.013,1.762,lead,1,false);
    const lamp=pt(s*7.213,2.175,3.096);
    B(s*7.213,1.989,2.855,.054,.537,.182,0x5d4e3b);
    push(soft,0xf1cc87,[lamp[1],lamp[2],-lamp[0]],[.135,.141,.135])
  }
  const outline=lobby.coordinates[0];
  for(const i of [0,1,2,3,13]){
    const g=side(outline[i+1],outline[i]);
    skin(g,0,.041,.01,g.length,16.978,'marble',0xebe1d4);
    g.B(0,.058,16.74,g.length+.175,.334,.278,lip);
    if(i===1)panes(g,0,.079,8.442,g.length-.923,4.498,6,2,lead,.097,.312);
    else for(let j=0;j<2;j++)bay(g,(j-.5)*2.653,.106,8.964,1.377,2.773,lead,2,false)
  }
  const g=side(outline[2],outline[1]);
  for(let j=-2;j<=2;j++)bay(g,j*1.968,.102,2.207,1.533,1.424,lead,1,false);
  for(const s of [-1,1]){
    const right=s>0,a=right?2:0,q=side(outline[a+1],outline[a]);
    q.B(0,.968,0,7.916,2.22,.884,0xbbb3a9);
    doorSet(q,2,2.986,.852,.149,3.621);
    q.B(0,1.386,4.502,7.917,3.154,.897,0xdad2c3);
    for(let j=0;j<6;j++)q.B(0,2.29+j*.387,.012,6.776,.391,(6-j)*.143,0xb5b0aa);
    for(let dir of [-1,1])q.B(dir*3.725,1.32,.015,.442,2.937,4.619,cream)
  }
  B(0,-19.81,16.974,21.38,21.28,.653,0xaaa59b);
  B(0,-19.81,17.584,21.32,20.978,.398,0x99988f);
  for(let i=-6;i<=6;i++)B(i*1.551,-19.81,17.963,.063,20.18,.082,0xb8b2a9);
  B(0,-15.122,17.988,2.211,2.198,.411,0xbcb7ab);
  f.post(0,-15.122,18.35,.294,1.011,0x9d9e96);
  f.post(0,-15.122,18.623,.072,1.111,cream);
  for(const s of [-1,1]){
    const u=s*6.117;
    B(u,-7.15,17.021,2.96,8.733,.488,0xbfb5a7);
    B(u,-7.15,17.515,3.025,8.86,.076,0xd1ccc2);
    for(let k=0;k<8;k++)B(u,-10.11+k*.873,17.591,2.783,.023,.018,0xb5aea0)
  }
}

function buildNorthBlock({T,D,entry,frame,forms,side,faces,skin,panes,doorSet,bay,bowl,take,rand,box,rod,group,mesh,pipe,push,soft,facets,stretch}){
  group('Dining hall - glass and light concrete');
  faces('canteen',(g,i,k,b)=>{
    const n=Math.floor(g.length/3.8);
    skin(g,0,.047,.014,g.length,14.581,'marble',0xdddcd6);
    g.B(0,.084,.014,g.length,.179,.824,0x777770);
    g.B(0,.13,14.28,g.length+.251,.56,.439,0xc9c8c2);
    if(n<2)return;
    for(const y of [1.232,5.724,10.35]){
      panes(g,0,.11,y,g.length-.947,2.812,Math.max(2,n*2),1,0x4d5757,.08,.28);
      g.B(0,.24,y+2.35,g.length-.783,.137,.092,0x9b9f99);
      g.B(0,.279,y-.17,g.length-.704,.478,.205,0xcecdc5)
    }
    for(let j=0;j<=n;j++){
      const x=(j/n-.5)*(g.length-.441);
      g.B(x,.207,.757,.371,.518,13.693,0xc1bfb8);
      g.B(x,.493,.796,.127,.067,13.37,0xd3d2cc)
    }
  });
  const roof=frame([285.89,205.489],[1,0]);
  roof.B(0,-1.58,14.64,31.18,29.73,.887,0xb9b5a3);
  roof.B(0,-1.58,15.485,31.84,30.42,.264,0xcecbc0);
  for(let j=-2;j<=2;j++){
    roof.B(j*4.747,-11.847,15.748,3.414,2.27,1.011,0x9d9f99);
    for(let t=-4;t<=4;t++)roof.B(j*4.747+t*.345,-11.845,16.763,.126,2.18,.012,0x787d76)
  }
  for(const key of ['canteen','mealEast']){
    const g=entry(key),y=g.step.top+.014;
    g.B(0,.413,y,8.719,.816,4.78,0x51504a);
    doorSet(g,6,7.669,y,.87,3.354);
    for(const s of [-1,1]){
      g.B(s*4.084,.612,y,.506,.899,4.057,0xbaab97);
      bowl(g,5.12*s,.884,.015,1.07)
    }
    g.B(0,1.25,3.939,10.318,2.65,.287,0xbdbcb5);
    g.B(0,1.33,4.191,10.731,2.748,.238,0xd5d0c9);
    g.B(0,.569,4.429,8.643,.642,1.52,0x745549);
    g.label('中区食堂',0,.95,4.668,5.235,.903,'gold',false,1.14)
  }
  group('Mingzhi - service counters and eaves');
  const service=entry('service');
  faces('service',(g,i,k,b)=>{
    skin(g,0,.039,.023,g.length,5.39,'red');
    g.B(0,.081,.016,g.length,.273,.851,0x86796e);
    g.B(0,.034,5.177,g.length+.881,.907,.356,0x485747);
    const n=Math.floor(g.length/4.684);
    for(let j=0;j<n;j++){
      const u=((j+.5)/n-.5)*g.length;
      const [s,r]=g.pt(u,0);
      if(Math.abs(s-196.45)<6&&r<147.84)continue;
      bay(g,u,.099,1.262,2.481,2.805,0x396456,2);
      g.B(u,.457,4.106,2.856,.916,.166,0x356451);
      for(let i=0;i<6;i++)g.B(u,.346+i*.102,4.885-i*.13,2.806,.136,.138,0x43715d)
    }
  });
  service.B(-1,-10.598,5.357,78.818,21.423,.475,0x707a70);
  for(let side of [-1,1]){
    const q=facets();
    const area=(x,z,h)=>service.pt(x-1,-10.71+side*z,h);
    q.face([area(-39.81,11.269,5.53),area(39.81,11.269,5.53),area(36.49,0,7.627),area(-36.49,0,7.627)],0x63736a);
    q.face([area(side*39.81,11.269,5.53),area(side*39.81,-11.269,5.53),area(side*36.49,0,7.627)],0x51695b);
    mesh('Service centre roof',q.geometry(),new T.MeshStandardMaterial({vertexColors:true,roughness:.94,side:T.DoubleSide}));
    for(let j=-38;j<39;j++)stretch(area(j,11.291,5.566),area(j*.946,0,7.663),.075,.062,0x7c8779)
  }
  service.B(-1,-10.683,7.574,73.33,.38,.234,0x465652);
  service.B(0,.283,.446,10,.68,4.695,0x865343);
  service.B(0,1.057,4.046,11.484,2.309,.365,0x635446);
  service.B(0,1.013,4.403,11.975,2.629,.155,0x87826d);
  service.B(0,.759,4.595,10.06,.642,1.374,0xa26248);
  service.label('综合服务中心',0,1.137,4.692,6.313,.925,'gold',false,1.086);
  doorSet(service,6,7.941,.443,.778,3.574);
  for(const x of [-4.504,4.504]){
    service.B(x,1.439,.44,.467,.453,3.705,0x8b493c);
    service.B(x,1.439,.441,.563,.528,.716,0x9d8f79)
  }
  // The lawn-side coach bay and rooflights use the northeast building frame.
}
