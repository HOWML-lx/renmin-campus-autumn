'use strict';
// Teaching 1. Two independent street walks (BV1w1421i7Xj from 04:59
// and BV1xE421N71C from 16:13) constrain the opposing side views.
function buildTeachingOne(A){
  const {T,C,group,rod,box,push,pipe,stretch,frame,wall,door,line,part,stairs,skin,
    mesh,facets,lining,gutter,curtain,ribbon,vent,glassDoors,coveredDoor,plates,random,
    heatPump,exhaust,raisedRoof,perimeter,windowBay,steel,iron,charcoal,alabaster,limestone}=A;
  const cfg=C.faculty.first,id=298031465,h=cfg.roof_m,redHeight=cfg.hall_m;
  group('Teaching 1 - entrance stair and east ramp');
  const f=door('first'), base=stairs(f), face=wall(id,10,11);
  // Work in station offsets from the accessible entrance, never screen space.
  const at=s=>(s-f.step.center[0])/f.step.unit[0],white=part(f,at(176.78),at(cfg.brick_start_s));
  const east=at(176.78),joint=at(cfg.brick_start_s);
  const pale=0xe2e1dc, tiles=0x994134, oxblood=0x77362e,clay=0x8e4336;
  const red=part(f,joint,at(261.72)), pitch=3.718;
  const H=(u)=>17.148+1.49*(1-(u/16.45)**2);
  const sills=[.97,5.103,8.821,12.539,16.257,19.975];
  function vents(g,u,y,w,d=.289){
    const n=Math.max(1,Math.ceil(w/5.04)),span=w/n;
    g.B(u,d-.132,y,w,d,.995,clay);
    skin(g,'red',u,d+.057,y,w,.911);
    for(let j=0;j<n;j++){
      const x=u+(j+.5-n/2)*span,opening=span-.497;
      g.B(x,d+.061,y+.217,opening,.047,.552,0x353335);
      for(let m=0;m<opening/.144;m++)g.B(x-opening/2+.058+m*.144,d+.104,y+.21,.023,.073,.58,0x75665b);
      for(const k of [-1,1])g.B(x+opening*.5*k,d+.091,y+.162,.094,.126,.709,oxblood)
    }
    g.B(u,d*.69,y+.794,w+.078,d+.238,.222,oxblood);
    g.B(u,d*.72,y+.976,w+.196,d+.275,.091,0xa6523f);
    g.B(u,d*.72,y+.041,w+.123,d+.223,.129,0x8a4332)
  }
  group('Teaching 1 - white classrooms and opening lights');
  lining(white,'chalk',h+.252);
  f.B((east+joint)/2,.022,h-.084,white.length,.486,.44,0xe5e3d9);
  f.B((east+joint)/2,.041,h+.35,white.length+.04,.537,.113,0x9d9894);
  // Three fields of blue curtain wall over the lobby. The low strip windows
  // on the west half pivot out on their top hinges, as in the footage.
  const glassWidth=cfg.glass_width;
  for(let floor=1;floor<6;floor++){
    const y=sills[floor]-.441;
    for(const [x,w,n] of [[-5.88,3.78,3],[.272,7.623,6],[6.643,4.245,3]]){
      curtain(f,x,y,w,2.948,n,2,.178,0x344a56,.397);
      f.B(x,.204,y+1.032,w,.078,.045,0x445261);
      f.B(x,.149,y-.15,w+.11,.34,.129,0xd9dcd5)
    }
    f.B(.431,.098,y-.393,glassWidth-.57,.169,.057,0xd4d1c7)
  }
  for(let j=0;j<6;j++){
    const y=sills[j]+(j?.151:1.18);
    for(let k=0;k<3;k++){
      const x=13.41+7.576*k;
      ribbon(f,x,y,6.922,j?1.58:1.487,8,j?1:2);
      if(j===0)f.B(x,.089,y+1.56,7.24,.224,.087,pale)
    }
    f.B(20.971,.033,y+1.873,23.57,.125,.023,0xc0bbb6)
  }
  vents(f,20.322,.019,21.86);
  // White stair tower at the joint, with a recessed red side and swept shelves.
  const tower=35.525;
  f.B(tower,.023,.011,7.29,.196,h+.336,tiles);
  skin(f,'red',tower,.124,.024,7.285,h+.24);
  f.B(tower-3.501,.175,.013,.737,.378,h+.363,alabaster);
  f.B(tower+3.42,.458,.014,.624,1.373,h+.342,pale);
  f.B(tower+2.846,.515,.017,.42,1.482,h+.229,alabaster);
  for(let i=1;i<6;i++){
    const y=4.38+(i-1)*pitch;
    curtain(f,tower-.138,y,4.94,3.31,4,2,.181,iron,.397);
    const p=facets();
    for(let j=0;j<10;j++){
      const coord=(u,dy,v)=>f.pt(tower-2.64+u*5.42,v?1.226-.943*(1-u)**2:.133,y+dy);
      const a=j/10,b=(j+1)/10;
      p.face([coord(a,0,0),coord(b,0,0),coord(b,0,1),coord(a,0,1)],0xecebe3);
      p.face([coord(a,-.144,1),coord(a,0,1),coord(b,0,1),coord(b,-.144,1)],0xd9d7ca);
      p.face([coord(a,-.144,0),coord(b,-.144,0),coord(b,-.144,1),coord(a,-.144,1)],0xc3c3ba)
    }
    mesh('Teaching 1 - curved white fin '+i,p.geometry(),
      new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.83}))
  }
  for(let j=0;j<4;j++){
    f.B(tower,1.11-j*.211,.011,3.419,.323,(j+1)*.123,0xb5aea4);
    f.B(tower,1.11-j*.211,(j+1)*.123,3.48,.331,.034,pale)
  }
  glassDoors(f,tower,.253,.516,2.41,2.845);
  f.B(tower,.826,3.478,3.892,1.496,.247,alabaster);
  f.B(tower,1.554,3.488,4.001,.143,.28,0xd9d8d0);
  f.B(32.266,.112,3.925,.11,.133,17.383,0x994138);

  group('Teaching 1 - stainless entrance canopy');
  // The canopy bows out in plan. Rounded end caps, short rolled joints,
  // skylight, soffit seams and round lamps are visible from the top step.
  const depth=x=>3.626-.02412*(x+.144)**2, left=-7.23, right=7.636;
  const canopy=facets();
  const y0=4.527,y1=5.146;
  for(let j=0;j<18;j++){
    const a=left+(right-left)*j/18,b=left+(right-left)*(j+1)/18;
    const aa=depth(a),bb=depth(b);
    const plane=(height,q,l=0)=>canopy.face([f.pt(a,l,height),f.pt(a,aa+q,height),
                         f.pt(b,bb+q,height),f.pt(b,l,height)],q<0?0x646f70:0xb1b7b6);
    plane(y0,-.021);plane(y1,0);
    const front=(v,q,c)=>canopy.face([f.pt(a,aa+q,v),f.pt(b,bb+q,v),
             f.pt(b,bb+q,c),f.pt(a,aa+q,c)],j%3===1?0x96a3a7:0x9ca9ac);
    front(y0,0,y1);
    pipe(f.pt(a,aa+.009,y0),f.pt(a,aa+.009,y1),.012,0x565e64);
    for(const h of [y0+.025,y1-.019])pipe(f.pt(a,aa,h),f.pt(b,bb,h),.022,0xcdceca);
    if(j%2===0){
      stretch(f.pt(a,.092,y0-.005),f.pt(a,aa,y0-.005),.023,.018,0x43494c);
      const x=(a+b)/2;
      for(const d of [.921,1.834])if(depth(x)>d+.149){
        f.post(x,d,y0-.063,.07,.149,0x3e4548);
        f.post(x,d,y0-.078,.042,.122,0xf8f0d1)
      }
    }
  }
  mesh('Teaching 1 - rolled silver soffit',canopy.geometry(),
      new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,metalness:.29,roughness:.411}));
  for(const x of [left,right]){
    const p=f.pt(x,0,(y0+y1)*.5);
    pipe(p,f.pt(x,depth(x),(y0+y1)*.5),.311,0x979da0,new T.CylinderGeometry(1,1,1,24));
    for(let j=0;j<3;j++)pipe(f.pt(x,j*.727+.042,4.838),f.pt(x,j*.727+.061,4.838),.32,0x565a5d)
  }
  for(const [x,d,r] of f.step.pillars){
    for(const q of [-.176,.12]){
      const top=q>0?cfg.post_top_m-.071:5.2;
      f.post(x+q*.48,d+q*.578,base,top-base,r*.89,0x969f9e);
      f.post(x+q*.48,d+q*.578,top,.071,r*.937,0x788687);
      for(const a of [-.54,.221])f.post(x+q*.48+a*r,d+q*.578+.77*r,base,top-base,.031,0xd6d5c8)
    }
    // Step beneath the outer half of the shoe is one riser lower.
    f.post(x,d,base-f.step.rise,f.step.rise+.181,.233,0x6e7474)
  }
  for(const x of [-2.217,1.943]){
    glassDoors(f,x,.172,base,3.017,3.223);
    f.B(x,.149,base+3.306,3.311,.288,.129,0xe2e0d9)
  }
  plates(f,.083,.132,2.382,.412,.274);
  f.label('教学一楼',-5.466,.104,2.647,2.41,.447,'seal',false,1.149);
  f.B(-6.824,.139,3.572,.199,.244,.31,0x777c7a);
  f.B(-6.824,.294,3.627,.173,.316,.132,0xd0cfc1);
  // Clerestory. Tall red bays have their own mullion grid, circular lamps
  // and a five-light top strip below an actual curved roof, not a flat decal.
  group('Teaching 1 - five-bay red auditorium');
  const W=red.length,dx=(W-2.078)/cfg.clerestory_bays;
  skin(red,'red',0,.109,.014,W,11.319);
  red.B(0,.073,.012,W,.07,11.246,tiles);
  vents(red,-3.718,.014,23.207,.383);
  for(const k of [-1,1]){
    red.B(k*(W*.5-.507),.314,.014,1.127,.769,17.312,alabaster);
    red.B(k*(W*.5-.875),.686,.011,.191,.227,17.245,pale)
  }
  for(let i=-2;i<=2;i++){
    const x=i*dx;
    const aperture=3.812;
    curtain(red,x,2.826,aperture,5.752,5,3,.21,0x34393a,.313);
    for(const v of [2.918,3.398,4.528,5.824,6.896])red.B(x,.354,v,aperture,.099,.048,0x353e3f);
    for(let n=-2;n<=2;n++){
      if((n+5*i+20)%4===0)vent(red,x+n*aperture/5,3.448,aperture/5-.043,1.067,.297,.171,0x403f3c,.45);
      red.B(x+n*aperture/5,.269,8.038,.023,.122,.491,0x88857e)
    }
    red.B(x,.171,8.533,aperture+.087,.246,1.017,0xe5e3da);
    red.B(x,.199,8.522,aperture+.098,.262,.107,0xbdbdb6);
    for(const side of [-1,1])red.B(x+side*(aperture*.5+.054),.192,2.748,.12,.21,6.738,0x9e453c);
    red.B(x,.23,2.728,aperture+.305,.357,.146,0x913a33);
    const y=11.541,height=H(x)-y-.777;
    curtain(red,x,y,dx-.295,height,4,3,.283,iron,.52);
    red.B(x,.156,y+height-.095,dx,.366,H(x)+.814-y-height,0xdedbd2);
    red.B(x,.239,y-.827,dx+.131,.59,.827,0xe5e0d4);
    red.B(x,.312,y-.101,dx+.115,.692,.134,0x99958d);
    if(i!==2){
      const q=x+dx/2;
      pipe(red.pt(q,.118,9.818),red.pt(q,.367,9.818),.312,0x695b56);
      pipe(red.pt(q,.355,9.818),red.pt(q,.434,9.818),.262,0xfff3d7);
      red.B(q,.267,11.41,.32,.512,H(q)-11.428,pale);
      red.B(q,.886,11.056,.146,1.261,.149,0x616960);
      pipe(red.pt(q,.479,11.164),red.pt(q,1.45,H(q)-.27),.087,0x5f635f);
      red.B(q,1.17,10.923,.151,1.452,.161,0x5c6262)
    }
  }
  // Segmented curved eave with a real underside and a sloped rear flashing.
  const roof=facets();
  for(let j=0;j<36;j++){
    const a=(j/36-.5)*(W+.244),b=((j+1)/36-.5)*(W+.244);
    for(const [d1,h1,d2,h2,c] of [[.012,-.362,1.571,-.362,0x77776d],
             [1.571,-.362,1.571,.468,0x858f94],[1.571,.468,-2.5,.468,0xb9bcb7]]){
      roof.face([red.pt(a,d1,H(a)+h1),red.pt(b,d1,H(b)+h1),red.pt(b,d2,H(b)+h2),
                 red.pt(a,d2,H(a)+h2)],c)
    }
    roof.face([red.pt(a,-2.5,H(a)+.468),red.pt(b,-2.5,H(b)+.468),
               red.pt(b,-4.86,redHeight+.397),red.pt(a,-4.86,redHeight+.397)],0x8d9392);
    red.span(a,H(a)+.48,b,H(b)+.48,1.537,.091,.187,0xd3d4cc);
    if(j%2===0)red.B(a,1.577,H(a)-.365,.02,.027,.841,iron)
  }
  mesh('Teaching 1 - curved barrel eaves',roof.geometry(),new T.MeshStandardMaterial({
    side:T.DoubleSide,vertexColors:true,roughness:.61,metalness:.166}));
  // Steel rail and brick cheek of the service stair.
  glassDoors(red,13.39,.373,2.137,2.259,2.757,0x656b69);
  const lift=x=>.194+(x-8.048)*.162/.308;
  for(let j=0;j<13;j++){
    const x=8.048+j*.308;
    red.B(x,.937,.012,.323,1.278,(j+1)*.162,0x8a4339);
    red.B(x,.94,(j+1)*.162,.336,1.348,.034,limestone);
    if(j%2===0)red.post(x,1.597,lift(x),.918,.034,steel);
    if(j!==12)red.post(x+.154,1.596,lift(x),.818,.014,0x827e72)
  }
  red.B(13.081,.937,.011,2.485,1.279,2.108,0x8b403a);
  red.B(13.081,.937,2.114,2.535,1.358,.045,limestone);
  red.span(7.889,.057,11.823,2.053,1.568,.254,.105,0xa04d41);
  for(const dy of [.166,.921]){
    pipe(red.pt(8,1.591,.154+dy),red.pt(11.831,1.591,2.146+dy),.041,steel);
    pipe(red.pt(11.831,1.591,2.146+dy),red.pt(14.263,1.591,2.146+dy),.041,steel)
  }
  for(let j=0;j<12;j++)red.post(11.98+j*.191,1.592,2.146,.913,.018,steel);
  group('Teaching 1 - east return and red window piers');
  // This elevation is visible at the bend opposite the east canteen.
  const side=wall(id,9,10),n=side.length;
  skin(side,'red',-2.3,.067,.016,n-4.61,h+.146);
  skin(side,'chalk',n*.5-2.306,.068,.016,4.618,h+.146);
  const sidePitch=(n-7.48)/6;
  for(let j=0;j<6;j++){
    const x=-n/2+.8+(j+.5)*sidePitch;
    side.B(x-sidePitch*.5,.195,.018,.883,.52,h+.221,clay);
    skin(side,'red',x-sidePitch*.5,.462,.022,.876,h+.171);
    for(let k=0;k<6;k++){
      const y=sills[k];
      if(!k&&j===5){coveredDoor(side,x,.016,3.48);continue}
      if(k){
        curtain(side,x,y-.121,sidePitch-1.298,2.84,5,2,.193,0x665e5a,.328);
        for(let i=-2;i<=2;i++)side.B(x+i*(sidePitch-1.291)/5,.264,y-.119,(sidePitch-1.74)/5,.079,.783,0xc1bdb3)
      }else ribbon(side,x,1.239,sidePitch-1.696,2.408,5,0)
    }
  }
  for(let k=0;k<6;k++)curtain(side,n*.5-2.588,sills[k],2.44,2.638,2,2,.111,iron,.39);
  side.B(19.69,.249,.019,2.547,.56,h+.285,0x8e3a31);
  const bend=facets();
  for(let j=0;j<18;j++){
    const curve=(u,i)=>{
      const t=i/18;
      return side.pt(19.82+u,.572+1.126*Math.sin(t*Math.PI*1.5+.21)**2,4.025+5.16*t)
    };
    bend.face([curve(-1.06,j),curve(1.06,j),curve(1.06,j+1),curve(-1.06,j+1)],0x9da4a3)
  }
  mesh('Teaching 1 - curved side flashing',bend.geometry(),
    new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.54}));
  vents(side,-6.852,.014,37.497,.378);
  group('Teaching 1 - south stair drum and west service elevation');
  const rear=wall(id,1,2),cut=-rear.length/2+32.69;
  const backHall=part(rear,-rear.length/2,cut),backWhite=part(rear,cut,rear.length/2);
  const end=wall(id,0,1);
  for(const g of [end,backHall]){
    lining(g,'red',redHeight+.271);
    const width=g.length/5;
    for(let i=-2;i<=2;i++){
      const x=i*width;
      curtain(g,x,2.148,width*.64,6.721,4,3,.137,iron,.314);
      g.B(x,.13,8.828,width*.65,.279,.759,alabaster);
      ribbon(g,x,12.278,width*.847,2.24,5,1);
      g.B(x,.09,11.151,width+.015,.238,.196,0xcecbc5)
    }
    vents(g,0,.02,g.length-.81);
    for(const sign of [-1,1]){
      gutter(g,sign*(g.length/2-1.046),redHeight+.179);
      g.B(sign*(g.length/2-.352),.028,.02,.712,.409,redHeight+.292,alabaster)
    }
  }
  for(const i of [2,3,4,5,6,7,8,9]){
    const g=i===9?backWhite:wall(id,i,i+1);
    lining(g,'chalk',h+.19);
    const count=Math.max(1,Math.round(g.length/6.32));
    for(let j=0;j<count;j++){
      const span=g.length/count,x=(j+.5-count/2)*span;
      for(let k=0;k<6;k++){
        if(i===8&&j===1&&!k)coveredDoor(g,x,.021,2.617);
        else if(i<7){
          curtain(g,x,sills[k]-.168,span-.815,2.81,Math.ceil(span/1.545),2,.143,iron,.426);
          if(!j)g.B(-g.length*.5+.075,.183,sills[k]-.481,.192,.537,3.661,pale)
        }else ribbon(g,x,sills[k]+.392,span-.909,1.978,Math.max(3,Math.round(span/.976)),1)
      }
    }
    if(i>=7)gutter(g,-g.length*.5+.448,h,.269,0xe2e2d8);
    if(i<7)for(const y of sills)g.B(0,.057,y-.541,g.length+.097,.308,.21,0xa39f94)
  }
  // Upper party wall sits above the hall only.
  const high=line([228.86,-49.104],[228.86,-78.765]);
  skin(high,'chalk',0,.041,redHeight+.305,high.length,h-redHeight-.028);
  for(let j=-2;j<=2;j++)ribbon(high,j*5.541,19.92,4.89,1.441,6,0);
  group('Teaching 1 - split roofs, fan guards and service runs');
  perimeter(id);
  const roofDatum=h+.324;
  raisedRoof(frame([244.834,-64.27],[.99995,-.01]),0,0,redHeight+.324,30.68,27.584,0x797d7b);
  const eastRoof=frame([186.188,-75.09],[.99998,-.006]);
  raisedRoof(eastRoof,0,0,roofDatum,16.986,48.342,0xc8bfae);
  for(let i=0;i<8;i++)heatPump(eastRoof,1.301,-18.12+3.064*i,roofDatum+.082,1.63);
  for(const i of [-1,1])for(let j=0;j<4;j++)
    heatPump(eastRoof,11.957+j*2.442,i*1.191+4.518,roofDatum+.102,1.739);
  for(let k=0;k<3;k++){
    eastRoof.B(3.153+k*.27,-7.755,roofDatum+.32,.201,24.963,.155,steel);
    eastRoof.B(12.359,4.607-k*.239,roofDatum+.341,18.433,.176,.127,steel)
  }
  box(202.43,-63.26,roofDatum,10.321,6.86,2.153,0xc6beb1);
  box(202.43,-63.26,roofDatum+2.141,10.718,7.33,.266,pale);
  for(let j=-2;j<=2;j++)exhaust(202.41+1.774*j,-63.28,roofDatum+2.412,1.48,1.2);
  const head=frame([215.16,-54.021],[1,0]);
  for(let j=0;j<9;j++){
    head.B(j*1.94-7.76,0,roofDatum+.041,1.868,3.392,.728,0x667e82);
    head.B(j*1.94-7.76,0,roofDatum+.764,1.836,3.328,.068,0x9bb4bb);
    head.B(j*1.94-8.715,0,roofDatum+.548,.103,3.689,.408,steel)
  }
  for(const q of [-1,0,1])head.B(0,q*1.659,roofDatum+.831,17.573,.089,.097,alabaster);
  const drum=new T.CylinderGeometry(1,1,1,48);
  for(const [y,r,t,c] of [[0,9.456,.267,0xaaa494],[.264,9.214,.96,0xcfcbc1],
      [1.216,9.398,.186,0xe1d7c8],[1.402,8.884,.071,0xb8b3a8]]){
    push(drum,c,[-88.63,roofDatum+y+t/2,-205.531],[r,t,r])
  }
  for(let i=0;i<16;i++){
    const a=i*Math.PI/8;
    pipe([205.531,-88.63,roofDatum+1.484],[205.531+8.84*Math.cos(a),-88.63+8.84*Math.sin(a),roofDatum+1.484],.029,0x988e87)
  }
  rod(205.531,-88.63,roofDatum+1.457,.198,1.711,0xd5cbbd)
}
