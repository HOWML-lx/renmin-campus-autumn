/* South-facing arcades on Mingzhi Road. Three portal bays lead to one
   recessed lobby. The adjoining bays have sills and green balustrades. */
function createScienceArcade(k){
  const {T,H,frames:{lab:L,labDoor:Q},sector,elevation,shell,side,extent,apron,raised,seal,doorSet,canopyLight,
    poly,condenser,cap,flat,skin,glass,sash,rim,pipe,course,shadeBand,roofUnit,chill,rail,down,push,rand,
    choice,sheet,granite,edge,steel,dark,oxide,shadow,ribbon}=k;
  const bone=0xddd7cb,ash=0xb8b4a7,pale=0xd1cdc2,pewter=0x91928e,flint=0x667473,
    shade=0x747267,glassGreen=0x467976,turquoise=0x82aba3,green=0x386765;
  const view=(...args)=>elevation(L,...args);
  const bay=3.68,head=5.836;
  shell('science',head);
  sector('12 / Science · archivolts');
  // Stair nosings sit between the columns. The plinths descend to the
  // footway outside, with a level landing behind the three flights.
  const {t}=k.school('labDoor');
  k.tread(Q,t,3.28);
  for(const x of [-5.478,5.478]){
    Q.B(x,-.48,.06,.136,2.13,1.015,0xaaa698);
    Q.B(x,-.482,1.064,.197,2.136,.072,bone)
  }
  // The stones are wedges. Inner curves are exposed all the way into the
  // arcade, so the arches also work in silhouette and from the side ramp.
  const arch=(x,y,r,theta)=>[x+r*Math.cos(theta),y+r*Math.sin(theta)];
  function fillet(f,x,y,r,b,d,depth,tone,n=17){
    const a=[];
    for(let i=0;i<=n;i++)a.push(arch(x,y,r,i*Math.PI/n));
    for(let i=n;i>=0;i--)a.push(arch(x,y,r+b,i*Math.PI/n));
    f.hole(a,d,depth,tone)
  }
  function horseshoe(f,x,main,ramp,blind=false){
    const y=main?3.624:3.125,spring=main?5.812:5.275,d=main?.41:.318;
    // Two voussoirs at the impost turn into full piers. The opposite side
    // of the sloping floor remains clear at the bottom of the ramp.
    let archway=[[x-bay/2,spring],[x+bay/2,spring],[x+bay/2,y]];
    for(let i=0;i<=20;i++)archway.push(arch(x,y,1.516,Math.PI*i/20));
    f.hole([...archway,[x-bay/2,y]],d-.538,.527,pale);
    fillet(f,x,y,1.459,.057,d-.416,.509,0xb8b3a9);
    fillet(f,x,y,1.498,.144,d-.053,.137,0xd7d1c4);
    fillet(f,x,y,1.629,.074,d-.072,.178,0xf0e8d7);
    fillet(f,x,y,1.712,.037,d-.07,.13,0xb0aaa0);
    for(let i=0;i<=10;i++){
      const a=Math.PI*i/10,[p,v]=arch(x,y,1.537,a),[u,w]=arch(x,y,1.706,a);
      f.span(p,v,u,w,d+.097,.014,.04,0x999589)
    }
    f.hole([[x-.092,y+1.453],[x+.092,y+1.453],[x+.152,y+1.824],[x-.152,y+1.824]],d+.076,.094,0xe8ddca);
    for(let j=-3;j<=3;j++)f.B(x+j*.157,d+.057,spring-.107,.062,.136,.104,0x96958a);
    if(!main){
      const back=ramp?-3.363:.058;
      f.B(x,back-.01,.039,bay-.04,.081,4.886,0x9b9a91);
      const z=ramp?.253+Math.max(0,(x+15.52)/10)*t.top:.956;
      glass(f,x,back+.088,z+.099,2.113,2.58,2,1,{bar:.08,split:.817,c:0x313d3e,mirror:.28,heavy:true});
      rim(f,x,back+.147,z+.11,2.171,2.632,.122,.062,0x918974,bone);
      glass(f,x,back+.08,z+2.882,2.068,.453,3,1,{bar:.05,c:0x384746});
      for(let j=0;j<6;j++)for(const q of [-1,1])flat(f,x+q*1.348,back+.099,z+.482*j,.466,.016,0x6e685d);
      if(!ramp){
        f.B(x,.244,.04,3.194,.487,.911,0x9f9e95);
        f.B(x,.292,.883,3.25,.566,.162,0xc7c2b3);
        guard(f,x,.509,1.044,3.277,true)
      }else{
        f.B(x,-1.669,4.71,3.772,3.52,.884,0x8b877b)
      }
    }
    f.B(x,d-.117,spring,bay+.086,.741,.136,bone);
    f.B(x,d-.063,spring+.136,bay+.129,.863,.095,0xf0e8d9)
  }
  function guard(f,x,d,y,w,front=false){
    const plane=front?green:glassGreen,capTone=front?0x6a7b74:0x9eaaa2;
    const height=.922;
    for(let j=0;j<=6;j++)flat(f,x,d+.033,y+j*.144,w,.033,capTone);
    for(let j=-1;j<=1;j++)f.B(x+j*w*.489,d,y,.035,.046,height,capTone);
    f.B(x,d,y+height-.053,w+.011,.078,.054,0xb8b9ad);
    const size=w*.604;
    cap(f,x,d-.01,y+.018,size,.749,.061,plane,0x344b4d,0x657d78);
    if(front){
      for(let i=0;i<14;i++)for(let j=0;j<4;j++)flat(f,x+size*(i/14-.469),d+.061,y+.133+j*.168,.041,.044,0x6d9085)
    }else flat(f,x,d+.057,y+.708,size,.022,0x8ea59a)
  }
  for(let j=-5;j<=5;j++)horseshoe(Q,j*bay,Math.abs(j)<=1,j>=-5&&j<=-2);
  for(let j=-6;j<=5;j++){
    const x=(j+.5)*bay,front=j>=-2&&j<=1,rb=front?.409:.318,y=front?3.624:3.125;
    Q.B(x,rb-.313,.029,.633,.648,y+.458,0xbebbb2);
    if(j===-5)Q.B(x+.691,-3.341,.016,1.514,.062,5.11,shade);
    for(let q of [-1,1]){
      Q.B(x+q*.196,rb-.043,.59,.157,.246,y-.23,bone);
      Q.B(x+q*.286,rb+.063,.604,.057,.118,y-.282,0xefe6d6);
      Q.B(x+q*.286,rb-.107,.786,.112,.268,y-.691,0xaca99f);
      Q.B(x+q*.227,rb+.111,.576,.015,.012,y-.36,0x99978d)
    }
    for(const [z,w,l,c]of [[.033,.88,.479,ash],[.496,.91,.077,bone],[.573,.788,.11,0xb9b5ad],[y-.105,.827,.114,0xd9d6c8],[y+.012,.873,.116,bone],[y+.129,.824,.081,0xb5b1a8]]){
      Q.B(x,rb-.239,z,w,.833,l,c)
    }
    // Inset pilaster with a capital, square abacus and eight-petal roundel.
    const h=front?5.831:5.3;
    Q.B(x,rb-.207,y+.212,.36,.713,h-y-.288,0xb6b1a5);
    Q.B(x,rb+.153,y+.194,.301,.067,h-y-.515,0xe6dfd0);
    Q.B(x,rb+.038,h-.823,.706,.222,.711,0xcac5b9);
    flat(Q,x,rb+.156,h-.724,.528,.487,0xb3afa6);
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4;
      Q.span(x+.033*Math.cos(a),h-.475+.033*Math.sin(a),x+.146*Math.cos(a),h-.475+.146*Math.sin(a),rb+.197,.063,.074,bone)
    }
    Q.B(x,rb+.151,h-.133,.77,.237,.097,0xf5eddb);
    Q.hole([[x-.126,y+.444],[x,y-.51],[x+.126,y+.444]],rb+.149,.081,0xd8d1c2)
  }
  // Coffered ceiling. Only the back plane below it receives door leaves.
  Q.B(0,-1.47,5.356,11.16,3.768,.486,0xaba597);
  for(let j=0;j<6;j++)Q.B(0,-.314-.56*j,5.213,11.21,.24,.177,0xccc3af);
  for(let x of [-bay,0,bay]){
    Q.B(x,-3.177,1.012,3.691,.188,4.332,0x686458);
    doorSet(Q,x,-3.007,t.top,2.825,3.339,2,0x303e3c,.216,{handle:0xc6b68d,beam:2.478});
    for(let d of [-.914,-2.43])canopyLight(Q,x,d,5.253);
    Q.B(x,-3.021,4.384,3.62,.343,.605,0x9c9484)
  }
  for(const q of [-1,1]){
    Q.B(q*1.844,-2.869,.866,.686,.904,4.53,0xafa89a);
    for(let j=0;j<7;j++)flat(Q,q*1.844,-2.407,1.25+j*.519,.666,.019,0x7d786e)
  }
  Q.B(0,.201,5.703,12.037,1.096,.133,bone);
  course(Q,0,.753,5.719,12.037,.116,.809);
  // Wheelchair ramp descending west, behind the outer row of arches.
  const [lo,hi]=H.rampRail;
  const flank=[[-15.52,.012],[-5.511,.013],[-5.511,t.top+.009]];
  Q.hole(flank,-3.215,1.643,0xb3afa6);
  Q.span(lo,.038,hi,t.top,-2.393,.063,1.669,0xc6c1b5);
  for(let j=0;j<28;j++){
    const a=j/28,x=lo+(hi-lo)*a;
    Q.B(x,-2.39,.066+(t.top-.039)*a,.043,1.655,.016,0x96958d)
  }
  for(const d of [-3.206,-1.58])rail(Q,lo,.055,hi,t.top,d,0x919a95);
  Q.B(lo-2.315,-2.397,.021,4.686,1.693,.049,0xb8b09d);
  sector('12 / Science · turquoise balconies and mullions');
  function labs(f,n,rows,y0,h,variant='main',front=false){
    const w=f.length,pitch=w/n;
    const link=variant==='annex';
    skin(f,0,.025,y0-.037,w,rows*h+.117,'pearl',link?0xfff3e6:0xdfdcd5,4.323);
    for(let i=0;i<n;i++){
      const x=(i+.5-n/2)*pitch,narrow=(i%5===0&&variant==='side');
      for(let j=0;j<rows;j++){
        const y=y0+j*h,starts=y+.329,gw=pitch*(narrow?.477:.673);
        const inset=variant==='back'?.213:.688;
        if(j||!front)shadeBand(f,x,inset+.034,y,pitch+.011,.219,inset+.046,'pearl');
        glass(f,x,.093,starts,gw,h-.764,2,1,{bar:.073,mirror:.292+rand()*.17,c:dark,split:.771});
        rim(f,x,.157,starts,gw,h-.752,.123,.048,pewter,ash);
        for(const q of [-1,1])flat(f,x+q*gw*.415,.169,starts+h*.56,.022,h*.19,0x929d98);
        if(!front||j)guard(f,x,inset-.029,y+.228,pitch-.256,false);
        if(!narrow&&rand()<(variant==='back'?.54:.16)&&!(i===6&&front)){
          const u=x+pitch*.31;
          condenser(f,u,.195,y+.338);
          if(j>0&&rand()>.68)condenser(f,u,.195,y+1.114)
        }
      }
    }
    for(let i=0;i<=n;i++){
      const x=(i-n*.5)*pitch,large=front&&(i===6||i===0||i===n);
      const width=large?1.015:link?.316:.348,b=variant==='back'?.447:.843;
      f.B(x,b/2,y0-.017,width,b,rows*h+.29,large?bone:0xb7b7b1);
      skin(f,x,b+.013,y0-.039,width+.014,rows*h+.316,'pearl',0xf2f1ed,5.1);
      flat(f,x-width*.5,b+.026,y0,.032,rows*h,edge);
      if(large)for(let j=0;j<rows*6;j++)flat(f,x,b+.03,y0+h*j/6,width,.013,0x98978e)
    }
    const z=y0+rows*h;
    f.B(0,.274,z-.019,w+.461,1.097,.347,0xa39e95);
    shadeBand(f,0,.836,z+.241,w+.603,.484,.522,'marble');
    f.B(0,.219,z+.719,w+.76,1.351,.163,edge)
  }
  const south=view(58.235,0,0,0);
  labs(south,16,8,5.688,3.384,'main',true);
  // Three stand-off bronze letters on one cornice in r 08:46. The older
  // vertical name on the centre pier (x 13:05) is a different installation.
  Q.B(0,.347,5.824,12.113,1.367,.125,0xe2dbcc);
  Q.B(0,.958,5.939,12.162,.164,.053,0xaea99c);
  Q.B(0,.987,6.084,3.887,.088,.052,0x826f53);
  for(let i=-1;i<=1;i++){
    const u=i*1.356;
    for(const q of [-1,1]){
      Q.B(u+.254*q,.962,5.967,.051,.07,.683,0x927c54);
      Q.B(u+.254*q,.855,5.946,.122,.301,.048,0x7f7665)
    }
    raised(Q,'理工楼'[i+1],u,1.055,5.952,1.529,1.287,'#c7955c')
  }
  // Shallow meander below the dentils. The brass wall lights sit on
  // the four main piers. Build the globes as hollow rings with pole fans.
  const tile=sheet('trim').face;
  for(let j=-5;j<=5;j++){
    const main=Math.abs(j)<=1,d=main?.686:.608,y=main?5.473:4.941;
    const w=bay-.693,unit=w/14;
    Q.B(j*bay,d-.148,y-.014,w,.292,.182,0xb5b3aa);
    for(let i=0;i<14;i++){
      const a=j*bay+(i-6.5)*unit;
      flat(Q,a,d,y,unit+.001,.022,0xddd9cd);
      for(const q of [-1,1])flat(Q,a+q*.056,d+.002,y+.022,.023,q>0?.076:.109,0xddd9cd);
      flat(Q,a-.014,d+.004,y+.11,.104,.022,0xe4dfd3);
      flat(Q,a+.032,d+.004,y+.068,.061,.023,0xe4dfd3)
    }
  }
  for(const x of [-5.52,-1.84,1.84,5.52]){
    const amber=0xae8550,h=3.931,d=.949;
    Q.B(x,.679,h-.329,.146,.094,.279,amber);
    pipe(Q.pt(x,.684,h-.224),Q.pt(x,d,h-.224),.028,amber);
    Q.post(x,d,h-.285,.155,.043,amber);
    Q.post(x,d,h-.18,.055,.101,0xc79c53);
    const pt=(i,j)=>{
      const a=i*Math.PI/5,r=.145*Math.sin(j*Math.PI/7);
      return Q.pt(x+r*Math.cos(a),d+r*Math.sin(a),h-.173*Math.cos(j*Math.PI/7))
    };
    for(let i=0;i<10;i++)for(let j=0;j<7;j++){
      const ring=[pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1)];
      if(j===0)ring.shift();
      if(j===6)ring.pop();
      tile(ring,0xffefc4)
    }
  }
  for(const [f,n,kind]of [
      [view(70.788,3.621,58.235,3.621),3,'side'],[view(58.236,3.618,58.236,0),1,'back'],
      [view(.022,0,.161,25.432),7,'side'],[view(.161,25.433,55.09,25.45),15,'back'],
      [view(55.09,25.45,70.794,25.45),4,'back'],[view(70.794,25.45,70.788,3.621),6,'side']]){
    labs(f,n,9,.482,3.587,kind);
    f.B(0,.077,.029,f.length+.027,.199,.488,0x77776f)
  }
  // Stone ground-floor bays to the west of the projecting colonnade.
  const tail=extent(Q,-37.997,-20.195);
  skin(tail,0,.075,.04,17.8,5.653,'pearl');
  for(let j=-2;j<=2;j++){
    const x=j*3.558;
    ribbon(tail,x,.177,1.172,2.604,3.186,2,{trim:dark,mirror:.254,split:.838});
    guard(tail,x,.455,1.133,2.609,true);
    tail.B(x-1.781,.195,.057,.457,.472,5.74,ash)
  }
  tail.B(0,.219,5.206,17.829,.872,.503,pale);
  for(const i of [-6,-3,2,5])down(Q,(i+.5)*bay,32.803,1.016);
  sector('12 / Science · rooftop plant');
  const base=33.729;
  roofUnit(L,32.62,13.823,base,10.427,12.272,2.783,6,0xc5bfaf);
  roofUnit(L,54.24,17.426,base,7.706,7.43,2.279,5);
  for(const v of [2.047,23.718])L.B(30,v,base,51.147,.267,.41,0xbebbad);
  for(const d of [6.12,9.001,12.094])chill(L,18.696,d,base,13.046,1.748,8);
  for(const x of [41.625,47.054,62.91])chill(L,x,8.124,base,4.486,1.531,3);
  for(let j=0;j<3;j++){
    const y=base+.31+j*.159;
    pipe(L.pt(8.343,13.821,y),L.pt(46.66,13.821,y),.074,0x838786);
    pipe(L.pt(46.66,13.771,y),L.pt(46.66,8.35,y),.071,steel)
  }
  // The annex wraps behind the taller wing. Its entrance is flush with
  // the end of the lane, with a deep soffit and a freestanding title slab.
  shell('annex',4.966);
  sector('12 / Science Annexe · recessed foyer and west galleries');
  const {f:R,t:S}=apron('annexDoor',[1]);
  const color=0xbeb5a5;
  for(const q of [-1,1]){
    const w=q===1?2.962:2.078;
    R.B(q*(4.045+w/2),-.089,.027,w,.49,7.772,color);
    skin(R,q*(4.045+w/2),.174,.061,w,7.764,'pearl',0xeae1d4,4.88);
    R.B(q*4.042,-.947,S.top,.262,2.338,4.628,0xb3a997);
    R.B(q*3.345,-1.947,S.top,1.031,.411,4.092,0x827d70)
  }
  R.B(0,.178,4.748,8.224,1.339,3.084,color);
  R.B(0,-.431,4.72,8.205,2.918,.183,0xe4dfcf);
  for(const x of [-2.81,0,2.81])canopyLight(R,x,.244,4.717,.196);
  shadeBand(R,0,.952,4.862,13.081,2.868,1.036,'pearl',0xece6db);
  R.B(0,.229,7.719,13.598,1.811,.272,edge);
  R.B(0,-1.94,3.895,6.493,.482,1.081,0xada392);
  doorSet(R,0,-1.853,S.top,5.904,3.147,4,0x214137,.136,{panel:true});
  for(const q of [-1,1])R.B(q*2.957,-1.702,S.top,.151,.163,3.206,0x284f3c);
  R.B(-4.476,1.017,.041,2.421,.594,4.77,0xc8bba6);
  skin(R,-4.476,1.339,.091,2.388,4.688,'white',0xfffcf7,11.47);
  R.B(-4.476,1.024,.039,2.541,.697,.691,ash);
  seal(R,'理工配楼 · 校徽',-4.476,1.374,3.207,.604,'#63513d','');
  raised(R,'中国人民大学',-4.476,1.391,2.724,1.898,.489,'#594738');
  raised(R,'理工配楼',-4.476,1.388,2.374,1.102,.34,'#42392f','sans');
  R.B(4.69,.204,2.668,.953,.126,.648,0x898682);
  flat(R,4.69,.276,2.727,.875,.543,0xebe8de);
  raised(R,'理工配楼',4.69,.295,2.832,.806,.308,'#5c5855','sans');
  // Horizontal ribbons of green screening with vine brackets on the
  // west lane. The other facades have exposed balcony rails and AC units.
  const west=view(84.082,59.596,83.54,24.852);
  labs(west,9,4,.412,3.463,'annex');
  for(let j=0;j<4;j++)for(let i=-4;i<=4;i++){
    const u=i*west.length/9,y=.724+3.463*j;
    west.B(u,.736,y,2.208,.093,.893,0x416d62);
    for(let m=0;m<7;m++)flat(west,u,.789,y+m*.126,2.199,.019,0x7d9987);
    for(const q of [-1,1])west.post(u+q*1.113,.738,y,.964,.027,0x568166)
  }
  labs(view(55,59.59,84.082,59.596),8,4,.412,3.463,'back');
  labs(view(55.09,25.45,55,59.59),8,4,.412,3.463,'annex');
  const upper=view(83.54,24.848,70.801,25.45);
  labs(upper,3,2,7.641,3.309,'back');
  const westEnd=extent(R,-6.19,-4.349);
  for(const y of [1.366,4.884])sash(westEnd,0,.37,y,1.243,2.216);
  roofUnit(L,75.052,51.923,15.174,6.231,6.127,1.249,3);
  chill(L,60.524,39.43,15.183,6.715,1.627,4);
  // The two-storey glass neighbour is mapped separately. No speculative
  // building or business name appears on its facade.
  shell('link',3.633);
  sector('12 / Silver return opposite Central Canteen');
  for(const f of [
     view(-9.53,12.914,-9.367,29.591),view(-9.367,29.591,.209,29.489),
     view(.21,29.489,.16,25.434)]){
    const w=f.length,n=Math.max(1,Math.round(w/1.645));
    for(let j=0;j<2;j++){
      const y=.364+3.691*j;
      glass(f,0,.106,y,w-.074,3.104,n,1,{bar:.072,c:j?0x335368:0x879499,heavy:true,mirror:j?.56:.341,split:.746});
      f.B(0,.17,y-.311,w+.117,.479,.359,0xaaadaa);
      f.B(0,.144,y+3.073,w+.116,.363,.299,0xd2d2c9)
    }
    for(let i=0;i<=n;i+=2){
      const x=w*(i/n-.5);
      f.B(x,.208,.073,.204,.354,7.384,0xb2b4b1)
    }
    f.B(0,.261,7.349,w+.486,.443,.317,0xb4bcc0);
    f.B(0,.194,7.643,w+.459,.649,.134,0xc5cbcb)
  }
  // The return sits back from the arch line. Five steps, one pair of
  // light-coloured doors and full-height flanking glass (x 13:13).
  const {f:J,t:low}=apron('linkDoor',false,0xbdb9af);
  const left=-5.229,right=4.331,mid=(left+right)/2,width=right-left;
  for(const [u,v,n]of [[left,-1.224,3],[1.224,right,2]]){
    const x=(u+v)/2,w=v-u;
    J.B(x,.046,.045,w,.183,.691,0xb8b6ae);
    glass(J,x,.107,.747,w-.069,2.811,n,1,{c:0xbcc1bb,bar:.047,heavy:true,mirror:.222,split:.769});
    for(let j=0;j<=n;j++)J.B(u+w*j/n,.171,.702,.074,.148,2.919,0x909b9b)
  }
  for(const q of [-1,1]){
    J.B(q*1.146,-.399,.701,.166,1.213,2.932,0x9ea3a1);
    J.B(q*1.131,.207,.702,.198,.184,2.91,0xa4aaa8);
    J.B(q*1.093,.303,.733,.054,.04,2.836,0xc4c7c4)
  }
  J.B(0,-.382,3.529,2.267,1.068,.108,0x737c7c);
  doorSet(J,0,-.849,low.top,2.09,2.831,2,0xdedbce,.316,{cross:true,beam:2.223,handle:0xd6d4c8});
  canopyLight(J,0,-.365,3.523,.098);
  J.B(mid,.356,3.568,width+.141,.997,.927,0xb1b9bc);
  J.B(mid,.849,3.521,width+.204,.182,.086,0x70797a);
  J.B(mid,.48,4.493,width+.212,1.051,.086,0xd3d8d9);
  for(let i=0;i<=11;i++){
    const u=left+width*i/11;
    J.B(u,.872,3.62,.023,.053,.856,0x838e90)
  }
  J.B(2.131,.903,3.627,1.143,.095,.825,0x98343d);
  J.B(left+1.311,.082,4.559,2.636,.328,2.947,0xc4c1b9);
  for(let i=0;i<10;i++)J.B(left+1.292,.309,4.812+.118*i,1.993,.19,.061,0x889397);
  glass(J,.865,.137,4.588,6.791,2.834,5,1,{c:0x496a7e,bar:.054,heavy:true,mirror:.528,split:.447});
  for(const x of [left,-2.586,right])J.B(x,.212,4.54,.154,.268,2.931,0xaeb8c1);
  J.B(mid,.211,7.389,width+.314,.477,.265,0xb8c1c2);
  J.B(mid,.176,7.654,width+.399,.576,.106,0xd0d3d1);
  chill(L,-5.922,24.96,7.488,3.768,1.32,2)
}
