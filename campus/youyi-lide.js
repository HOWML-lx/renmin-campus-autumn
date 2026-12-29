/* Lide. Twelve bays on the teaching wings, six on the north end.
   Horizontal bands follow the visible glazing courses, not a floor count.
   No part of the elevated link blocks the service road at ground level. */
function buildLide(k){
  const {H,block,side,shift,sector,skin,flat,glass,rim,sheet,pipe,frame,slab,corners,entries,stepFor,faceOf,edgeOf,
         rand,choice,cap,stucco,geom,plaque,caption,cream,smoke,alum,steel,charcoal,black}=k;
  const L=block.lide,P=block.podium,D=block.resLide,{tower,dorm,bridge}=H;
  const a=L.coords[0],b=P.coords[0],c=D.coords[0];
  const stone=0xccba9b,shadow=0x736853,powder=0xf5e2bd,post=0x333638,sill=0xc6b694;
  const series=[0x363f42,0x2e363b,0x38464d,0x29353a,0x3b4749];
  function pane(f,x,y,w,h,dark,res,first){
    const d=.132,lip=first?.316:.238;
    const tone=dark?0x392d2b:choice(series),dim=dark?0x100f0e:0x252b2c;
    flat(f,x,d-.031,y-.025,w+.117,h+.058,dim);
    const n=w<1.78?1:w>4?(res?4:3):2,t=w/n;
    const q=dark?.103:first?.292+rand()*.139:res?.153+rand()*.137:.267+rand()*.135;
    const tiers=res?3:2;
    // A solid reveal and indented sill help the openings read against the
    // sky, particularly when all materials are disabled for inspection.
    rim(f,x,d,y,w,h,lip,.058,shadow,sill);
    for(let z=0;z<tiers;z++){
      const v=y+h*z/tiers,th=h/tiers;
      if(!dark){
        if(res&&n===4){
          // Each broad bay actually serves two rooms at each level.
          // Keep separate reflections and blind heights behind the centre jamb.
          for(const q0 of [-1,1])f.pane(x+q0*w*.25,d+.008,v+.01,w/2-.053,th-.032,false,0,q*(q0===1?.88:1.058))
        }else f.pane(x,d+.008,v+.01,w-.029,th-.027,!res,0,q);
        if(res){
          flat(f,x,d+.048,v,w,.558,0x272b2e);
          flat(f,x,d+.043,v+th-.255,w,.25,tone);
          for(let j=0;j<n;j++){
            const xx=x+w*((j+.5)/n-.5);
            if((j===0||j===n-1)&&w>2.4){
              flat(f,xx,d+.057,v+th*.39,t-.041,.102,0x262929);
              if(z===0||j===0)flat(f,xx,d+.068,v+th*.39,t-.077,.026,0xa9aba3)
            }
            if(rand()<.16)flat(f,xx,d+.059,v+.54,t*.13,th-.941,choice([0xc0afa0,0xb5b1a5,0x6f7474]))
          }
        }else for(const z0 of [.32,.68])flat(f,x,d+.067,v+th*z0,w,.048,tone)
      }
      flat(f,x,d+.078,v-.012,w,res?.106:.074,tone);
      if(!res&&z>0)flat(f,x,d+.089,v-.023,w,.106,dim)
    }
    for(let j=0;j<=n;j++){
      const u=x-w/2+t*j;
      if(first)f.B(u,d+.074,y,.069,.163,h,tone);
      else flat(f,u,d+.11,y,j>0&&j<n?.08:.122,h,tone);
      if(j===2&&res&&w>3.5)flat(f,u,d+.113,y,.247,h,0x282f31)
    }
    if(dark){
      // The ventilated upper panels have a bronze shadow gap.
      const m=Math.round(h/.225);
      for(let i=1;i<m;i++)flat(f,x,d+.069,y+i*h/m,w,.036,0x372b24);
      for(let i=1;i<4;i++){
        const u=x+w*(i/4-.5);
        flat(f,u,d+.117,y,.097,h,0x58453b);
        flat(f,u-.048,d+.13,y,.035,h,0x917660)
      }
      for(let i=1;i<=3;i++)flat(f,x,d+.129,y+i*h/4,w,.067,0x635046)
    }
    const bar=first?.109:.077;
    for(const q of [-1,1]){
      const u=x+q*(w/2+.192);
      flat(f,u,d+lip-.021,y-.061,.271,h+.12,stone);
      if(first)f.B(u,d+lip-.06,y-.055,.31,.195,h+.11,stone);
      flat(f,x+q*(w/2+.024),d+lip+.049,y-.022,bar,h+.045,powder)
    }
    if(first)f.B(x,d+.221,y-.069,w+.21,.314,.064,0x98917e)
  }
  function elevation(f,levels,n,opt={}){
    const {key='',res=false,min=0,max=levels.at(-1),windows=null,lo=0,
           dark=()=>false,cuts=[],skip=()=>false,margin=.217}=opt;
    const pitch=(f.length-2*margin)/n;
    for(let j=lo;j<levels.length-1;j++){
      const ground=j===0,spandrel=res?.89:j===lo&&min>0?.87:1.057;
      const base=Math.max(levels[j]+(ground?.281:spandrel*.5),min+.247);
      const h=Math.min(levels[j+1]-spandrel*.5,max-.325)-base;
      if(h<.69)continue;
      for(let i=0;i<n;i++){
        const [x,w]=windows?windows[i]:[(i-(n-1)*.5)*pitch,pitch-(ground?.947:res?1.14:1.292)];
        if(w<.63||skip(i,j))continue;
        const above=ground&&cuts.some(e=>Math.abs((e.center[0]-f.pt(x,0)[0])*f.u[0]+
          (e.center[1]-f.pt(x,0)[1])*f.u[1])<(e.opening+w)/2+.66);
        const y=above?block[key].lintel+.386:base;
        if(y<base+h-.659)pane(f,x,y,w,base+h-y,dark(i,j),res,ground)
      }
    }
    if(!res){
      for(const y of levels.slice(1,-1)){
        if(y<min+.22||y>max-.36)continue;
        flat(f,0,.129,y-.028,f.length,.023,0xa5987b)
      }
    }
  }
  function stoneBody(h){
    sector('11 / '+h.key+' / limestone');
    corners(geom(h),(f,i)=>{
      if(h===L&&i>=5&&i<=11)return;
      stucco(h,f,i,.076,.055,h.height-.06,0xfff6e6,'tufa',5.12);
      stucco(h,f,i,.116,.024,.219,0x99968e,'pearl',3.2)
    })
  }
  function coping(g,y,style='pearl',skip=()=>false){
    slab(g,y+.017,style,4.68,0xe4e0d6);
    corners(g,(f,i)=>{
      if(skip(i))return;
      f.B(0,-.025,y-.46,f.length+.112,.318,.589,0xc6b497);
      f.B(0,-.046,y+.126,f.length+.211,.371,.101,0xdac8ac);
      f.B(0,.121,y-.159,f.length,.052,.117,0x867d6f)
    })
  }
  // The uninterrupted high wall is split at its intersection with the low
  // roof. Avoid a second facade in the shared wall below the roof terrace.
  stoneBody(L);stoneBody(P);
  sector('11 / lide / high tower');
  const front=side(a[0],a[2]);
  skin(front,0,.092,P.height,front.length,L.height-P.height,'tufa',0xfff6e9,5.12);
  elevation(front,tower.levels,12,{dark:(i,j)=>i>=2&&i<=6&&j>=6,
    skip:(i,j)=>j<6&&i>=2});
  const north=side(a[13],a[14]);
  elevation(north,tower.levels,6);
  for(const [p,q]of [[a[14],a[15]],[a[13],a[12]]]){
    const f=side(p,q);
    f.B(0,.145,.052,f.length,.224,L.height,stone)
  }
  const east=side(a[5],a[12]);
  skin(east,0,.087,tower.sideHeight,east.length,L.height-tower.sideHeight,'tufa');
  elevation(east,tower.levels,13,{min:tower.sideHeight,dark:(i,j)=>j>6&&i>4&&i<8});
  elevation(side(a[4],a[5]),tower.levels,6,{min:P.height});
  sector('11 / lide / east gallery');
  // The shallow wedge on the road side is lower than the tower behind.
  corners(tower.returnWall,(f,i)=>{
    if(i===7)return;
    skin(f,0,.107,.077,f.length,tower.sideHeight-.077,'tufa');
    if(f.length>8)elevation(f,[0,7.9,15.8,23.7,31.6,39.38],Math.round(f.length/4.24))
  });
  // The west face returns all the way to the south end behind the bridge.
  sector('11 / podium / teaching wing');
  const lower=side(b[1],b[3]);
  elevation(lower,tower.low,12,{dark:(i,j)=>i>=6&&i<=8&&j>3});
  elevation(side(b[5],b[6]),tower.low,7);
  elevation(side(b[6],b[7]),tower.low,2);
  // The lobby faces the east-gate forecourt at the north end of the
  // recessed wing. The west elevation keeps twelve glazed bays.
  const door=faceOf(entries(P.key)[0]);
  pane(door,0,P.lintel+.27,5.94,3.414,false,false,true);
  for(const q of [-1,1]){
    door.B(q*3.41,.175,.02,.56,.616,8.78,stone);
    door.B(q*3.41,.305,.035,.59,.531,.386,0x9a9184)
  }
  plaque(door,3.41,1.606,'立德楼','LIDE BUILDING',.774,.49);
  for(const j of [4,8]){
    const pitch=(lower.length-.434)/12,x=(j-5.5)*pitch;
    lower.B(x,.388,.058,.793,.897,8.811,stone);
    lower.B(x,.412,.035,.833,.94,.461,0x877d67)
  }
  sector('11 / lide / terrace and plant');
  coping(tower.top,L.height);coping(tower.returnWall,tower.sideHeight,'pearl',i=>i===7);
  coping(geom(P),P.height,'smoke',i=>i>=7);
  const top=shift(front,-1.1,-12.4),height=L.crown-L.height;
  top.B(1,0,L.height,34.55,12.56,height-.09,0xc7b79b);
  top.B(1,0,L.crown-.18,34.88,12.78,.18,0xe1d1b3);
  top.B(1,0,L.crown-.052,34.26,12.2,.05,0xb5afa1);
  for(const d of [-1,1])for(const u of [-11,-6.1,7.85,11.61]){
    top.B(u,d*6.321,L.height+1.76,3.32,.112,1.216,0x333838);
    for(let i=0;i<5;i++)top.B(u,d*6.39,L.height+1.862+i*.209,3.42,.052,.058,0x8b806e)
  }
  for(const u of [-10.32,1.73,12.57]){
    top.B(u,.17,L.crown,.107,.104,.444,steel);
    top.post(u,.17,L.crown,.89,.036,0x7c8076)
  }
  for(let i=0;i<12;i++){
    const u=lower.length*(i/12-.483)+.99;
    lower.B(u,-3.292,P.height+.03,3.33,2.87,.332,0x9e8c77);
    lower.B(u,-3.292,P.height+.35,3.51,3.028,.088,0xc8b99f);
    lower.B(u,-3.292,P.height+.43,3.04,2.61,.026,0x71695e);
    lower.B(u+.29,-3.951,P.height+.453,.606,1.456,.29,0xaea18d)
  }
  // The unphotographed
  // rear is a lower, separately capped strip with smaller windows.
  sector('11 / resLide / student apartment');
  const main=side(c[6],c[0]);
  corners(geom(D),(f,i)=>{
    const h=i<=2?dorm.sideHeight:D.height;
    stucco(D,f,i,.082,.051,h-.051,0xfffff0,'tufa',4.67);
    stucco(D,f,i,.151,.029,.284,0x918876,'pearl');
    if(i===1)elevation(f,[0,4.39,13.65,22.91,32.17,41.43,47.97],17,{res:true})
  });
  const nearEdge=side(dorm.top.coordinates[0][0],dorm.top.coordinates[0][1]);
  skin(nearEdge,0,.083,dorm.sideHeight,nearEdge.length,D.height-dorm.sideHeight,'tufa');
  elevation(nearEdge,[dorm.sideHeight,50.69,59.95],17,{min:dorm.sideHeight,res:true});
  const wide=main.length/87.9;
  const bays=[[2.82,2.04],[6.38,2.127],[12.57,2.43],...Array.from({length:8},(_,i)=>[17.76+i*7.377,6.134]),
              [75.58,2.271],[81.24,2.279],[85.03,3.32]].map(([u,w])=>[u*wide-main.length/2,w*wide]);
  elevation(main,dorm.levels,bays.length,{key:D.key,res:true,windows:bays,cuts:entries(D.key).filter(e=>e.side==='N')});
  for(let i=0;i<8;i++){
    const [x,w]=bays[i+3];
    main.B(x,.291,4.43,.297,.209,D.height-4.87,post);
    main.B(x,.394,4.43,.125,.051,D.height-4.87,0x282e2f)
  }
  const westEnd=side(c[0],dorm.top.coordinates[0][0]);
  skin(westEnd,0,.082,dorm.sideHeight,westEnd.length,D.height-dorm.sideHeight,'tufa');
  elevation(westEnd,dorm.levels,1,{res:true,windows:[[0,1.46]],lo:1,min:4.05});
  const gable=side(c[5],c[6]);
  elevation(gable,dorm.levels,2,{res:true,windows:[[-1.775,1.01],[1.775,1.01]]});
  for(const e of entries(D.key)){
    const f=faceOf(e);
    if(e.key==='growth'){
      // The official location drawing places the student centre on the
      // short west wall, between the two bicycle bays. The sign is indicative.
      plaque(f,3.665,1.47,'立德学生成长空间','STUDENT CENTRE',1.02);
      f.B(0,2.191,3.451,4.16,.098,.31,0x263538);
      caption(f,'立 德 学 生 成 长 空 间',0,2.255,3.487,3.128,.242,'#f6e7c2','Microsoft YaHei');
      for(const q of [-1,1]){
        f.B(q*2.37,.172,.158,.397,.246,3.289,0x9a8870);
        f.B(q*2.37,.304,.19,.292,.037,3.233,0xcfbfa3)
      }
      continue
    }
    plaque(f,e.key==='np'?4.029:4.677,1.526,e.key==='np'?'立德餐厅':'立德公寓',
           e.key==='np'?'NEW PATTERN':'LIDE RESIDENCE');
    if(e.key==='np'){
      f.B(0,2.693,3.501,4.148,.091,.408,0x263538);
      caption(f,'NEW  PATTERN',0,2.753,3.539,3.413,.34,'#f4edd9','Arial')
    }
  }
  sector('11 / resLide / two roof heights');
  coping(dorm.top,D.height);coping(dorm.rear,dorm.sideHeight,'pearl',i=>i===2);
  for(const [x,w] of [[-39.04,11.32],[31.45,12.15]]){
    main.B(x,-5.216,D.height,w,10.609,D.crown-D.height-.085,stone);
    main.B(x,-5.216,D.crown-.135,w+.111,10.765,.135,cream);
    main.B(x,-4.93,D.crown-.077,w-.418,9.98,.069,0x9e9482)
  }
  for(let i=0;i<17;i++){
    const x=-32.49+i*3.596;
    main.B(x,-6.49,D.height,2.84,1.867,.621,0x897f6f);
    for(const a of [-1,1])main.B(x+a*.619,-6.49,D.height+.596,1.204,1.734,.119,0x4e5e65)
  }
  sector('11 / link / hanging curtain');
  const f=side(...bridge.axis),l=f.length,d=bridge.width,y=bridge.floor,h=bridge.cap-y;
  f.B(0,0,y,l,d,h,0x343c41);
  for(const q of [-1,1]){
    const panel=q>0?f:side(...bridge.axis.slice().reverse());
    const W=shift(panel,0,d/2);
    glass(W,0,.086,y+.333,l,h-.607,Math.round(l/1.134),11,
          {mirror:.583,c:0x19282b,bar:.068,continuous:true});
    for(let i=0;i<=17;i++){
      const x=l*(i/17-.5);
      W.B(x,.147,y+.071,.078,.176,h-.059,charcoal);
      if(i%4===0)W.B(x+.046,.228,y+.074,.039,.066,h-.081,0x877453)
    }
    for(let j=1;j<11;j++)flat(W,0,.193,y+j*h/11,l,.067,0x202c32);
    W.B(0,.124,y,l,.336,.329,0x364045);
    W.B(0,.079,bridge.cap-.28,l,.288,.326,charcoal)
  }
  for(let j=0;j<11;j++)f.B(0,d*((j+.5)/11-.5),y-.082,l,.07,.109,0x566266);
  for(const s of [-1,1])for(let j=0;j<5;j++)f.B(l*((j+.5)/5-.5),s*2.319,y-.094,.66,.272,.059,0xffe7bc);
  f.B(0,0,bridge.cap-.027,l,d-.281,.081,0x9a9e93)
}

/* A shallow glazed air lock within the 1.78 m cut in the teaching wing.
   The outer leaves transmit the reflections of the inner lobby. Everything
   sits behind the original step and the clear ramp edge. */
function teachingVestibule16(k,f,e,t,a){
  const {T,mesh,sector,pipe,caption}=k;
  const {B,post,pt}=f,{canopy}=threshold16(k);
  const width=e.opening-.158,h=4.463,y=t.top+.015,d=-.172;
  const metal=0x273234,edge=0x585f5e,steel=0xbac1bf,light=0xf9e6b0;
  sector('16 / Lide / vestibule');
  const pane=new T.MeshPhongMaterial({color:0x738b8f,specular:0xc8d8d7,shininess:72,
    opacity:.224,transparent:true,depthWrite:false,side:T.FrontSide});
  pane.name='16 / Lide / outer safety glass';
  const geo=new T.PlaneGeometry(width,h-.103);
  const screen=mesh('16 / Lide / transparent outer leaves',geo,pane,false);
  const [sx,rx]=pt(0,d);
  screen.position.set(rx,y+h*.5,-sx);screen.rotation.y=f.angle;
  const pitch=width/6;
  B(0,d-.694,4.347,width,1.472,.161,0xad906c);
  // Deep side jambs with recessed joints and warm illumination.
  for(const q of [-1,1]){
    B(q*(width/2+.01),-.873,y,.056,1.428,h,edge);
    for(let i=0;i<5;i++)B(q*(width/2-.027),-1.492+i*.276,y,.041,.252,h,0x9f907b);
    B(q*(width/2-.051),-.423,y+.133,.026,.046,3.759,light);
    B(q*(width/2-.049),-.772,y+.044,.038,1.38,.111,0x4c4842)
  }
  for(let i=0;i<7;i++){
    const x=(i-3)*pitch;
    B(x,d+.033,y,i%2===0?.093:.047,.123,4.271,metal);
    if(i===6)break;
    const u=x+pitch/2,q=i%2?-1:1;
    const handle=u+q*(pitch/2-.139);
    B(u,d+.047,y+.04,pitch-.049,.067,.116,edge);
    B(u,d+.085,y+1.023,pitch-.058,.021,.117,0x953128);
    B(u,d+.086,y+1.178,pitch-.051,.012,.013,0xd6b986);
    caption(f,'中国人民大学',u,d+.103,y+1.057,.519,.071,'#faebd8');
    post(handle,d+.218,y+.519,1.483,.022,steel);
    for(const z of [.626,1.921])pipe(pt(handle,d+.036,y+z),pt(handle,d+.218,y+z),.018,steel);
    for(const z of [.292,2.159])post(u-q*(pitch/2-.056),d+.086,z,.143,.018,0x969792);
    B(u-q*.231,d-.648,2.625,.534,.138,.067,steel);
    pipe(pt(u-q*.231,d-.648,2.64),pt(u,d,2.689),.012,edge)
  }
  for(const [z,t] of [[2.608,.147],[2.806,.051],[3.89,.071],[4.271,.119]])B(0,d+.032,z,width+.081,.141,t,metal);
  for(let i=0;i<3;i++){
    const x=(i-1)*pitch*2;
    B(x,d+.128,2.672,.236,.118,.065,edge);
    B(x,d+.192,2.69,.052,.034,.016,0x8ec29c);
    B(x,-.821,4.305,.996,.09,.043,light)
  }
  // Anodised dark canopy, bronze soffit blades, black rubber entrance mat,
  // nosing strips and the two rows of tactile warning dots.
  const W=a.width,D=a.depth,U=a.shift||0;
  canopy(f,U,.074,D,4.341,W,.251,metal,0x76593d);
  B(U,D+.058,4.394,W,.042,.028,0x8f8f83);
  for(let j=0;j<18;j++)B(U,.258+j*.166,4.23,W-.269,.067,.058,0x957550);
  for(let j=0;j<6;j++){
    const x=U+(j-2.5)*1.48;
    for(const z of [.682,2.771]){
      post(x,z,4.201,.076,.097,metal);
      post(x,z,4.188,.022,.069,0xffe7a7)
    }
  }
  // Return over the west windows. Share the outside edge of the north
  // fascia. A narrow metal drip edge covers the butt joint.
  const lip=U+W/2,span=2.626,run=10.808,mid=lip-span/2,d0=.074-run/2;
  B(mid,d0,4.341,span,run,.251,metal);
  B(lip-.025,d0,4.412,.108,run,.039,0x262f30);
  B(mid,d0-.025,4.592,span+.124,run-.04,.078,0xcecdc7);
  B(mid,d0,4.278,span-.23,run-.09,.067,0x76593d);
  B(mid,.068,4.666,span+.123,.115,.014,edge);
  B(lip-.116,d0,4.252,.081,run-.09,.154,edge);
  for(let j=0;j<15;j++)B(lip-.18-j*.162,d0,4.232,.062,run-.146,.056,0x957550);
  for(let j=0;j<6;j++){
    const v=-.936-1.716*j;
    B(mid,v,4.214,.658,.152,.076,metal);
    B(mid,v,4.202,.547,.083,.021,0xffe7a7)
  }
  for(const q of [-1,1]){
    const x=q*2.794;
    pipe(pt(x,.316,5.792),pt(x,2.937,4.638),.03,steel);
    B(x,.246,5.78,.169,.239,.203,edge);
    B(x,2.927,4.637,.157,.27,.093,edge)
  }
  for(let j=-1;j<=1;j++){
    const x=j*pitch*2;
    B(x,.656,y,pitch*2-.047,1.157,.018,0x403f39);
    for(let i=0;i<18;i++)B(x,.151+i*.058,y+.017,pitch*2-.116,.019,.007,0x5b5954)
  }
  B(0,1.574,y,t.width-.225,.049,.012,steel);
  for(const s of [-1,1])for(let j=0;j<27;j++)for(let i=0;i<2;i++)
    post(s*2.38+.044*(j-13),1.324+i*.068,.112,.012,.014,0xb49c65);
  // Two tiers of freestanding brass letters on the NORTH roof edge.
  // The tops of the small uprights sit behind the script, not across its face.
  const crest=4.672,gold='#efc479',rack=0x554733;
  B(0,D-.117,crest-.017,3.074,.128,.037,rack);
  B(0,D-.122,crest+.261,2.887,.04,.032,rack);
  for(const j of [-1,0,1]){
    const x=j*1.021;
    for(const dir of [-1,1]){
      B(x+dir*.108,D-.12,crest,.029,.04,.576,rack);
      pipe(pt(x+dir*.108,D-.131,crest+.458),pt(x+dir*.108,D-.561,crest-.012),.014,rack)
    }
    B(x,D-.098,crest+.466,.417,.054,.022,rack)
  }
  const title=paper(1152,350);
  title.font='bold 307px "STXingkai","KaiTi","STKaiti",serif';
  title.textAlign='center';title.textBaseline='middle';
  for(const [i,ch]of [...'立德楼'].entries())campusType.text(title,ch,192+384*i,181,323,gold);
  k.panel(f,'立德楼 · 雨棚金字',title,0,D-.063,crest+.245,3.063,.848);
  const en=paper(1392,150);
  en.font='bold 120px Georgia,"Times New Roman",serif';en.textAlign='center';en.textBaseline='middle';
  campusType.text(en,'Lide Building',696,74,1326,gold);
  k.panel(f,'Lide Building',en,0,D-.053,crest+.003,3.20,.297);
  for(const q of [-1,1]){
    for(let j=0;j<9;j++)B(q*3.41,.49,.82+j*.794,.541,.018,.016,0x978970);
    B(q*3.41,.509,1.226,.177,.077,.263,edge);
    B(q*3.41,.591,1.207,.254,.191,.316,metal);
    B(q*3.41,.696,1.356,.194,.041,.113,0x204349);
    B(q*3.41,.701,1.286,.172,.047,.019,0x9fcaba)
  }
}
