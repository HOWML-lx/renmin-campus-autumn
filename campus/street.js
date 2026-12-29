/* Lanterns, wheel racks, curbs and signs inferred from the street views. */
function buildStreetLife({T,C,data,group,mesh,material,frame,pipe,push,box,rod,rand,choose,soft,facets,poly}){
  const silver=0x868c88,bronze=0x6f5b40,teal=0x32645e,white=0xece9da,coal=0x373c40;
  const rim=new T.TorusGeometry(1,.081,5,20),inner=new T.TorusGeometry(1,.0335,4,20);
  const hub=new T.CylinderGeometry(1,1,1,6),unit=new T.BoxGeometry();
  const signMaterials=new Map();
  function sign(top,bottom,maroon=false){
    const t=top+bottom;
    if(signMaterials.has(t))return signMaterials.get(t);
    const ctx=paper(maroon?256:640,maroon?896:192);
    const w=ctx.canvas.width,h=ctx.canvas.height;
    ctx.fillStyle=maroon?'#a23439':'#21534a';ctx.fillRect(0,0,w,h);
    ctx.fillStyle='#ece1c3';ctx.fillRect(0,h-9,w,9);
    ctx.fillStyle='#fffcf0';ctx.font=maroon?'bold 140px Arial':'bold 67px Microsoft YaHei,sans-serif';
    ctx.textAlign=maroon?'center':'left';
    if(maroon){
      ctx.strokeStyle='#fffcf0';ctx.lineWidth=6;ctx.beginPath();ctx.arc(128,141,95,0,2*Math.PI);ctx.stroke();
      campusType.onBoard(ctx,'P',128,185);ctx.font='bold 38px Microsoft YaHei,sans-serif';
      campusType.onBoard(ctx,'自行车',128,315);campusType.onBoard(ctx,'停放区',128,381);
      ctx.fillRect(45,421,166,4);ctx.font='bold 74px Arial';campusType.onBoard(ctx,'↔',128,532)
    }else{
      campusType.onBoard(ctx,top,33,86,w-48);
      ctx.font='36px Georgia,serif';campusType.onBoard(ctx,bottom,32,147,w-53)
    }
    const m=material(t,ctx,{roughness:.72});
    signMaterials.set(t,m);return m
  }
  const bannerTexture=()=>{
    const cv=paper(152,640),dye=cv.createLinearGradient(0,0,112,600);
    dye.addColorStop(0,'#bc3741');dye.addColorStop(.62,'#a21b31');dye.addColorStop(1,'#731427');
    cv.fillStyle=dye;cv.fillRect(0,0,152,640);
    cv.fillStyle='#eccb9e';cv.fillRect(0,617,152,4);cv.fillRect(0,607,152,2);
    cv.strokeStyle='#ffe2ab';cv.lineWidth=4;cv.beginPath();cv.arc(76,90,42,0,2*Math.PI);cv.stroke();
    cv.textAlign='center';cv.font='bold 66px KaiTi,serif';campusType.onBoard(cv,'人',76,112);
    cv.font='53px KaiTi,serif';cv.fillStyle='#fff7dc';
    Array.from('中国人民大学').forEach((v,i)=>campusType.onBoard(cv,v,76,229+59*i));
    return material('Chunhua autumn pennant',cv,{side:T.FrontSide})
  };
  const banner=bannerTexture();
  function pennant(s,r){
    rod(s,r,.011,.264,.181,coal);
    rod(s,r,.224,5.438,.063,0x443d39);
    rod(s,r,5.642,.113,.082,bronze);
    const f=frame([s,r],[0,1]);
    for(const u of [-.355,.355]){
      for(const h of [3.053,5.325])f.B(u,0,h,.731,.046,.042,0x665854);
      for(const k of [-1,1]){
        const q=frame([s,r],[0,k]);
        q.panel('Red campus banner',u,.007,3.093,.523,2.221,banner,false,true)
      }
    }
  }
  function torch(s,r){
    // Symmetric banks of long vertical diffusers, short stems and cross ties.
    rod(s,r,.018,.37,.279,0x686967);rod(s,r,.356,5.9,.126,0x736c5f);
    for(let i=0;i<8;i++){
      const t=i*Math.PI/4;
      const dx=Math.cos(t),dy=Math.sin(t);
      const a=.149*dx,b=.149*dy;
      pipe([s+a,r+b,.241],[s+a,r+b,4.044],.046,silver);
      pipe([s+a,r+b,2.532],[s+dx*.738,r+dy*.738,3.117],.031,silver);
      for(let j=0;j<3;j++){
        const q=.738-.193*j,x=dx*q,z=dy*q;
        const base=C.dims.lights.high_top-1.81-(2-j)*.949-.38*(1-i%2);
        rod(s+x,r+z,.86,.26+base,.034,0x737778);
        for(let k=0;k<2;k++){
          const d=base+k*.919;
          rod(s+x,r+z,d,.111,.079,0x64636a);rod(s+x,r+z,d+.106,.736,.073,white);
          rod(s+x,r+z,d+.841,.05,.077,0xbca688)
        }
        pipe([s,r,base+.884],[s+x,r+z,base+.884],.027,0x8c8b7c)
      }
    }
    rod(s,r,6.12,C.dims.lights.high_top-6.12,.12,white)
  }
  function lamp(s,r,dir){
    rod(s,r,.017,.379,.222,0x4e524e);
    rod(s,r,.358,5.87,.081,0x4e5d53);
    rod(s,r,.413,1.077,.123,0x595653);
    rod(s,r,5.947,.561,.099,0x303c35);
    for(const t of [1.409,1.483,5.283,5.623,6.228])rod(s,r,t,.044,.126,0xb79e68);
    const v=[s,r-.892*dir,6.074];
    pipe([s,r,5.519],[s,r-.275*dir,6.031],.055,0x434a42);
    pipe([s,r,6.089],v,.053,0x3e4841);
    rod(s,v[1],5.927,.173,.114,zinc);rod(s,v[1],5.901,.077,.283,0x66665c);
    push(soft,0xffefbf,[v[1],5.791,-s],[.191,.168,.191]);
    rod(s,v[1],5.618,.068,.151,0x4a5046)
  }
  function westLamp(s,r,parking){
    const color=parking?0x343a3e:0x778583;
    const f=frame([s,r],[-1,0]);
    rod(s,r,.017,.117,.177,color);
    rod(s,r,.089,parking?6.02:4.146,parking?.093:.056,color);
    for(const a of [-.123,.123])for(const b of [-.123,.123])
      rod(s+a,r+b,.056,.043,.019,0x737178);
    if(!parking){
      pipe([s,r,3.996],[s+.27,r,4.212],.033,color);
      f.B(-.28,0,4.109,.314,.228,.122,0xe7e8dc);
      f.B(-.28,0,4.082,.227,.178,.03,0xfff2c8);
      return
    }
    pipe([s,r,5.902],[s-1.245,r,6.171],.048,color);
    f.B(1.258,0,6.067,.628,.315,.136,0xb4b9b5);
    f.B(1.265,0,6.043,.577,.272,.027,0xffefcb);
    f.B(0,.123,2.171,.615,.078,1.052,0x697574);
    const cv=paper(240,412);
    cv.fillStyle='#eee9db';cv.fillRect(0,0,240,412);
    cv.fillStyle='#285193';cv.fillRect(6,6,228,400);
    cv.fillStyle='#f8f5ea';cv.textAlign='center';cv.font='bold 257px Arial';campusType.onBoard(cv,'P',119,239);
    cv.font='42px Microsoft YaHei,sans-serif';campusType.onBoard(cv,'机动车',120,308);campusType.onBoard(cv,'停放区',120,367);
    f.panel('Zhixing parking',0,.166,2.175,.609,1.044,
       new T.MeshStandardMaterial({map:paintMap(T,cv),roughness:.76}),false)
  }
  const zinc=0x778586;
  function bench(s,r,k){
    for(let j=-2;j<3;j++)box(s,r+j*.123,.405,2.095,.106,.071,j%2?0x91633a:0xab7341);
    const back=Math.abs(r)>40;
    if(back)for(let j=0;j<3;j++)box(s,r+k*(.271+j*.035),.602+j*.146,2.09,.065,.121,0xa8734b);
    for(const a of [-.841,.841]){
      box(s+a,r,.338,.092,.68,.116,0x374a46);
      if(!back){
        box(s+a,r,.017,.284,.614,.325,0xb0aca1);
        box(s+a,r,.322,.374,.692,.07,0xc9c1b0);
        continue
      }
      for(const n of [-1,1])box(s+a,r+n*.214,.012,.088,.136,.344,coal);
      pipe([s+a,r,.019],[s+a,r+k*.398,.929],.042,coal)
    }
  }
  function bicycle(s,r,dir,lift=0){
    const a=(dir===2?Math.PI/2:dir>0?Math.PI:0)+(rand()-.5)*.457;
    const native=frame([s,r],[Math.sin(a),Math.cos(a)]);
    const f=lift?{angle:native.angle,pt:(x,z,y=0)=>native.pt(x,z,y+lift),
      B:(x,z,y,...dims)=>native.B(x,z,y+lift,...dims)}:native;
    const type=rand(),tyre=type<.112?0x677572:0x2a2d31;
    const col=choose([0xe89b18,0xd6a92a,0x4691c2,0xeab32e,0x6e9993,0x643b36,0x343d47,0x18979c]);
    const rad=.294+rand()*.043,dx=.474+rand()*.071;
    const tube=(a,b,w,tone)=>pipe(f.pt(...a),f.pt(...b),w,tone,hub);
    for(const j of [-1,1]){
      const [x,z]=f.pt(j*dx,0),q=f.angle+(j===1?(rand()-.5)*.4:0);
      push(rim,tyre,[z,lift+rad+.021,-x],[rad,rad,rad],q);
      push(inner,silver,[z,lift+rad+.021,-x],[rad*.906,rad*.906,rad*.906],q);
      for(let k=0;k<4;k++){
        const t=k*Math.PI/4,d=Math.cos(t)*rad*.911,y=Math.sin(t)*rad*.911;
        const u=new T.Quaternion().setFromEuler(new T.Euler(0,q,t,'YXZ'));
        push(unit,0x9c9b8d,[z,lift+rad+.021,-x],[rad*1.825,.006,.007],u)
      }
    }
    const seat=[-.221,0,.828+rand()*.114],axle=[-.069,0,.347],head=[.337,0,.774];
    for(const p of [[-dx,0,rad+.021],seat,head])tube(p,axle,.029,col);
    tube(seat,[-dx,0,rad+.021],.018,col);tube([-.134,0,.641],[.342,0,.603],.025,col);
    tube([dx,0,rad+.021],[.307,0,1.076],.024,col);
    tube([.307,-.233,1.06],[.307,.233,1.06],.021,coal);
    f.B(seat[0],0,seat[2]-.022,.232,.165,.055,0x312e2d);
    if(type>.26){
      f.B(.584,0,.689,.276,.359,.057,coal);
      for(const k of [-1,1])for(let i=0;i<3;i++){
        f.B(.585,.177*k,.721+.07*i,.272,.018,.022,0x4f5653);
        f.B(.591+k*.119,0,.71+.07*i,.023,.369,.024,zinc);
        f.B(.595+k*.127,k*.175,.689,.021,.021,.196,coal)
      }
    }else{
      f.B(-dx,0,.723,.413,.188,.056,zinc);
      tube([-dx-.192,0,.689],[-dx,0,rad+.026],.019,silver)
    }
    tube(axle,[-.174,.157,.02],.011,coal)
  }
  // Open pale forecourt on one side, close ranks of trees on the other.
  function triplet(s,r){
    const drop=r>55?.417:0,iron=0x3c4445,rim=0x5a5545,cap=0x515355;
    for(const [y,h,w,c] of [[.016,.072,.205,iron],[.088,.16,.168,cap],[.238,.41,.133,iron],
       [.641,.046,.154,rim],[.677,.23,.114,iron],[.87,.072,.128,cap],
       [.931,2.61,.064,iron],[3.484,.181,.098,iron],[3.643,.128,.055,rim]])rod(s,r,y>3?y-drop:y,h>2?h-drop:h,w,c);
    for(let i=0;i<3;i++){
      const a=i*2*Math.PI/3+.18,f=frame([s,r],[Math.cos(a),Math.sin(a)]),[x,z]=f.pt(0,.507);
      const arc=[[.045,3.34],[.132,3.52],[.371,3.61],[.517,3.68],[.517,3.794],[.431,3.834],[.378,3.761],[.43,3.722]].map(([d,h])=>[d,h-drop]);
      for(let k=1;k<arc.length;k++)pipe(f.pt(0,...arc[k-1]),f.pt(0,...arc[k]),k>3?.016:.027,iron);
      push(soft,0xffe8ba,[z,3.29-drop,-x],[.158,.247,.158]);
      rod(x,z,3.485-drop,.071,.193,cap);rod(x,z,3.542-drop,.052,.141,iron);rod(x,z,3.591-drop,.061,.067,rim);
      rod(x,z,2.996-drop,.12,.048,cap);
      for(let j=0;j<5;j++){
        const phi=j*1.257,u=Math.sin(phi),v=Math.cos(phi);
        pipe([x,z,3.029-drop],[x+.133*u,z+.133*v,3.207-drop],.012,rim);
        pipe([x+.133*u,z+.133*v,3.207-drop],[x+.181*u,z+.181*v,3.511-drop],.012,iron)
      }
    }
  }
  group('Wu Yuzhang Road - north ochre kerb');
  eachEdge(data.district.wu.stripe,(s,r,a,b,len)=>{
    if(len<.008)return;
    const x=s+a*len/2,z=r+b*len/2;
    box(x,z,.013,len+.005,.138,.076,0xe5a338,-Math.atan2(b,a));
    box(x,z,.088,len+.007,.142,.006,0xffbd43,-Math.atan2(b,a))
  });
  // The fixed academic group is kept small, on layered pale fieldstones.
  function sculpture(){
    group('Wu Yuzhang Road - sculpture garden');
    const f=frame([170.02,49.75],[-1,0]),rng=studyRandom(609);
    const bead=(g,u,v,y,w,d,h,tone)=>{
      const [s,r]=g.pt(u,v);
      push(soft,tone,[r,y,-s],[d,h,w],g.angle-Math.PI/2)
    };
    const slate=new T.DodecahedronGeometry(1);
    for(let n=0;n<8;n++)for(let j=0;j<2;j++){
      const u=-2.115+n*.6,[s,r]=f.pt(u+.2*rng(),j?.34:-.38);
      const k=n<2?.052:n>5?.026:0;
      push(slate,[0xc6b6a1,0xc0b5a5,0xcabfac][(n+j)%3],[r,.152+k/2,-s],[.69,.256+k/2,.62],rng()*2);
      push(slate,0xe0d5c0,[r,.304+k,-s],[.66,.104,.59],rng());
    }
    for(const [u,h,d,w]of [[-1.41,.805,.892,1.62],[.694,.789,.86,1.41],[1.865,.574,.96,.899]]){
      const [s,r]=f.pt(u,-.19);
      for(let i=0;i<3;i++)push(slate,[0xaa9983,0xcabbaa,0xe0d2b9][i],[r,.44+(h-.51)*i*.5,-s],
        [d*.571,.123,w*.658],.018*i)
    }
    const coat=0x70695b,face=0x93866c,dark=0x423d36,light=0xad9067;
    for(const [u,v,turn,lift,standing,gown] of [[-1.27,.213,-.78,.877,false,false],[.335,.228,.405,.843,false,true],[1.036,.233,.591,.839,false,false],
        [1.776,-.146,.736,1.49,true,false]]){
      const speaker=u<0,g=frame(f.pt(u,v),[-Math.cos(turn),-Math.sin(turn)]);
      function ball(x,d,y,w,h,t,c=coat){bead(g,x,d,lift+y,w,h,t,c)}
      function cast(A,B,w,c=coat){
        const p=[...A],q=[...B];p[2]+=lift;q[2]+=lift;
        pipe(g.pt(...p),g.pt(...q),w,c);
        ball(...A,w,w,w,c);ball(...B,w,w,w,c)
      }
      ball(0,-.032,.198,.213,.146,.29);
      ball(0,-.038,.413,.236,.136,.223);
      ball(0,-.033,.591,.084,.087,.136,face);
      for(let i=0;i<5;i++)ball(0,.107,.102+i*.085,.01,.011,.012,light);
      const d=speaker?.024:.035,head=frame(g.pt(0,-.023),[-Math.cos(turn*1.43),-Math.sin(turn*1.43)]);
      bead(head,0,d,lift+.776,.128,.141,.164,face);
      bead(head,0,d-.052,lift+.84,.132,.138,.129,dark);
      bead(head,0,d+.058,lift+.708,.093,.086,.096,face);
      bead(head,0,d+.124,lift+.761,.019,.036,.044,face);
      bead(head,0,d+.139,lift+.709,.034,.006,.006,coat);
      g.B(0,.107,lift+.076,.012,.014,.37,0x564f46);
      g.B(0,0,lift+.021,.375,.25,.139,coat);
      for(const side of [-1,1]){
        if(gown)ball(side*.106,-.048,.68,.061,.104,.172,dark);
        bead(head,side*.048,d+.126,lift+.782,.022,.009,.007,coat);
        bead(head,side*.048,d+.118,lift+.805,.035,.011,.012,face);
        if(!gown){
          g.B(side*.111,.086,lift+.292,.108,.045,.108,coat);
          g.B(side*.111,.106,lift+.37,.124,.02,.026,0x807560)
        }
        bead(head,side*.119,d,lift+.748,.02,.035,.043,face);
        g.span(side*.129,lift+.565,0,lift+.416,.104,.031,.037,light);
        const hip=[.093*side,0,.025],knee=[side*(gown?.081:.158),standing?.018:.39,standing?-.397:.021];
        const ankle=[side*.123,standing?.063:.45,standing?-.813:-.377];
        cast(hip,knee,.092);cast(knee,ankle,.075);
        ball(ankle[0],ankle[1]+.065,ankle[2]-.037,.081,.15,.061,dark);
        const gesture=speaker&&side===1,elbow=[side*.248,gesture?.177:.018,.214+(gesture?.17:0)];
        const hand=gesture?[.294,.477,.452]:standing?(side===-1?[-.108,.29,-.077]:[.218,.084,-.044]):[.061*side,.303,.163];
        cast([side*.17,-.012,.477],elbow,.078);cast(elbow,hand,.059);
        ball(...hand,.061,.092,.041,light)
      }
      if(gown)g.B(0,.216,lift-.135,.371,.492,.185,coat);
      if(speaker||gown)g.B(0,.27,lift+.118,.315,.22,.033,dark)
    }
    f.B(-1.82,.679,.266,.866,.679,.413,0xb4aa97);
    f.B(-1.82,1.028,.334,.729,.031,.285,0x574e41);
    f.label('吴玉章与学生在一起',-1.82,1.047,.419,.651,.125)
  }
  sculpture();
  for(const [kind,s,r,radius,k,count] of C.furniture){
    group('Courts - '+kind+(['bikes','light','chandelier'].includes(kind)?' '+Math.floor(s/52)+(r>0?' north':' south'):''));
    if(kind==='flag')pennant(s,r);
    if(kind==='chandelier')torch(s,r);
    if(kind==='lantern'){
      const lift=C.dims.lights.low_top-3.311;
      rod(s,r,.011,.14,.127,teal);rod(s,r,.142,2.72+lift,.048,teal);
      rod(s,r,2.638+lift,.216,.111,teal);
      push(soft,0xfff5d5,[r,2.99+lift,-s],[.208,.276,.208]);
      rod(s,r,3.127+lift,.073,.271,teal);rod(s,r,3.196+lift,.047,.203,bronze);rod(s,r,3.227+lift,.084,.079,teal)
    }
    if(kind==='triplet')triplet(s,r);
    if(kind==='scarlet'){
      rod(s,r,.014,.032,.084,0x6c6254);rod(s,r,.045,.322,.066,0xb3322d);
      rod(s,r,.368,.018,.07,silver);
      for(const d of [-1,1])box(s+d*.066,r,.054,.006,.037,.299,0xf6efd8)
    }
    if(kind==='bayLamp'||kind==='courtLamp')westLamp(s,r,kind==='bayLamp');
    if(kind==='light')lamp(s,r,k);
    if(kind==='bench')bench(s,r,k);
    if(kind==='bikes'){
      const len=count*.76+.21;
      const side=k===2;
      for(const j of [-1,1]){
        if(side)box(s+j*.959,r,.014,.082,len,.004,0xead8ba);
        else box(s,r+j*.959,.014,len,.082,.004,0xead8ba)
      }
      for(let i=0;i<count;i++){
        const u=(i-(count-1)/2)*.76+rand()*.155-.075,v=rand()*.149-.064;
        bicycle(s+(side?v:u),r+(side?u:v),k)
      }
    }
    if(kind==='bollard'){
      rod(s,r,.012,.055,.124,silver);rod(s,r,.064,.693,.078,0x848481);
      rod(s,r,.538,.059,.082,0xd4a153);rod(s,r,.703,.046,.087,0xd4c6a2)
    }
    if(kind==='sign'||kind==='direction'){
      const f=frame([s,r],[Math.cos(k),Math.sin(k)]),bike=kind==='sign';
      f.B(0,0,.012,bike?.374:.136,.169,2.61,0x424849);f.B(0,0,.012,.421,.293,.144,zinc);
      const top=r>0?'吴玉章路':'春华路',en=r>0?'Wu Yuzhang Road':'Chunhua Road';
      f.B(0,0,bike?.826:2.073,bike?.456:1.918,.196,bike?1.591:.597,0x4d514b);
      for(let j=0;j<2;j++){
        const g=j?frame([s,r],[-Math.cos(k),-Math.sin(k)]):f;
        g.panel(bike?'Bicycle parking':top,0,.103,bike?.835:2.084,bike?.444:1.894,bike?1.563:.573,
          sign(bike?'停放区':top,bike?'':en,bike),false,true)
      }
    }
  }
  const paint=roadInk16(T,'Street markings - interrupted yellow and crossing',mesh);
  group('Chunhua Road • drains and gratings');
  function mark(road){
    eachEdge([road],(s,r,a,b,len)=>{
      const ang=-Math.atan2(b,a);
      const reserve=(p)=>r>0&&p<252||Math.abs(p-133.5)<7||Math.abs(p-256.4)<7||Math.abs(p-336)<9||
         Math.abs(p-411)<6||Math.abs(p-171.11)<4||Math.abs(p-269)<6||Math.abs(p-491)<5||Math.abs(p-518)<5;
      for(let i=2.27;i<len-1;i+=5.27){
        const u=s+a*i,v=r+b*i;
        if(!reserve(u)){
          // Keep both dashes clear of the two southern pedestrian bands.
          const slide=v<0?(Math.abs(u-141.03)<.01?-1.52:Math.abs(u-162.11)<.01?-1.24:0):0;
          paint.stripe(u+a*slide,v+b*slide,.01291,2.58,.103,0xf5c253,ang)
        }
      }
      for(let j=0;j<2;j++){
        for(let t=.96;t<len-1;t+=1.83){
          const u=s+a*t,v=r+b*t;
          if(reserve(u))continue;
          const y=(j?1:-1)*.18;
          if(j===1&&r>0)continue;
          const sign=j?1:-1;
          const walk=(q)=>inPatch(C.road,u-b*sign*q,v+a*sign*q);
          let low=0,hi=5.4;
          if(walk(hi))continue;
          for(let k=0;k<10;k++){const m=(low+hi)/2;if(walk(m))low=m;else hi=m}
          paint.stripe(u-b*(low-.206)*sign,v+a*(low-.206)*sign,.01292,1.835,.084,0xdbaa51,ang)
        }
      }
    })
  }
  mark(C.north);mark(C.south);
  const [ca,cb]=[C.south[0],C.south.at(-1)],slope=(cb[1]-ca[1])/(cb[0]-ca[0]);
  const centre=x=>ca[1]+slope*(x-ca[0]);
  for(const [s,r,n,t] of [[142.88,centre(142.88),9,0],[164.27,centre(164.27),8,0],[141.81,39.45,9,0],[132.9,30.5,10,1]]){
    for(let j=0;j<n;j++){
      const a=(j-(n-1)*.5)*.771;
      paint.stripe(s+(t?a:0),r+(t?0:a),.01318,t?.395:3.036,t?3.036:.395,0xeee8d8)
    }
  }
  for(const [s,r] of [[182.62,40.82],[232,40.34],[281.7,39.37],[323,39.31],[358,39.11],
                      [199,-40.12],[249,-41.94],[312.4,-43.73],[379.6,-43.98],[255.5,-11],[254.9,21]]){
    rod(s,r,.012,.009,.358,0x4f4c4c);rod(s,r,.021,.004,.318,0x78736a);
    for(let j=-3;j<=3;j++)box(s+.067*j,r,.025,.022,.548-Math.abs(j)*.058,.004,0x565650,.03)
  }
  // Keep-clear hatch visible directly beside the foot of the teaching entrance.
  const x0=183.84,x1=194.65,r0=-45.03,r1=-43.047;
  function stripe(x,y,u,v,t=.1,tone=0xeab348){
    const a=u-x,b=v-y;
    if(Math.hypot(a,b)<.065)return;
    paint.stripe((x+u)/2,(y+v)/2,.01304,Math.hypot(a,b),t,tone,-Math.atan2(b,a))
  }
  const hatch=(s,r)=>r+slope*(s-189.12);
  for(const r of [r0,r1])stripe(x0,hatch(x0,r),x1,hatch(x1,r),.136);
  for(const x of [x0,x1])stripe(x,hatch(x,r0),x,hatch(x,r1),.136);
  for(let x=x0+.098;x<x1-.34;x+=2.326){
    const len=Math.min(x1-x,r1-r0);
    stripe(x,hatch(x,r0),x+len,hatch(x+len,r0+len),.123)
  }
  for(const [s,side] of [[195.93,-1],[218.67,-1],[249.91,-1],[293.17,-1],
      [372.08,-1],[433.83,1],[478.61,1],[485.29,-1]]){
    const r=centre(s)+side*4.17;
    box(s,r,.015,.62,.304,.017,0x585251);
    for(let j=0;j<7;j++)box(s+j*.081-.243,r,.032,.047,.229,.011,0x33353a)
  }
  for(const [a,b,y,d] of [[437,456,-38.26,.015],[459,479,-38.01,.013]]){
    for(let x=a;x<b;x+=.829)stripe(x,y+d*(x-a),x+.658,y+d*(x+.658-a),.08,0xd9d0bc)
  }
  paint.add();
  group('Tree grates');
  for(const [s,r,R,h,kind] of data.planting.slice(C.firstTree)){
    if((!inPatch(C.surfaces.walk,s,r)&&!inPatch(data.district.paving,s,r))||inPatch(C.surfaces.beds,s,r))continue;
    group('Tree grates '+Math.floor(s/120)+' '+Math.floor(r/120));
    const rad=.686;
    box(s,r,.012,rad*2,rad*2,.051,0x61554a);
    for(const k of [-1,1]){
      box(s+k*rad,r,.014,.095,1.458,.075,0xbbb3a5);
      box(s,r+k*rad,.014,1.299,.095,.075,0xbdb4a9)
    }
    for(let j=-8;j<=8;j++)for(const k of [-1,1]){
      const offset=Math.abs(j)<5?.325:.031;
      box(s+j*.071,r+k*(.644+offset)/2,.065,.043,.64-offset,.016,0x80786a)
    }
  }

  for(const [s,r,n,along] of data.residence.racks){
    group('08 / parked bikes '+Math.round(s)+' '+Math.round(r));
    for(let j=0;j<n;j++){
      const t=(j-(n-1)/2)*.742+(rand()-.5)*.136;
      bicycle(s+(along?rand()*.16:t),r+(along?t:rand()*.16),along?2:1)
    }
  }
  group('08 / bikes against the south ramp');
  for(const [x,r]of data.residence.vergeCycles)bicycle(x,r,1,.123);
  group('08 / dining grove seats');
  for(const p of data.residence.seats)bench(...p);
  for(const [district,zone] of [['09',data.zhixing],['10',data.honglou],['11',data.youyi],['12',data.arts],...Object.values(data.quarters||{}).map(q=>[String(q.phase),q])])for(const [s,r,n,along] of zone.racks){
    group(district+' / bicycles '+Math.round(s)+' '+Math.round(r));
    for(let j=0;j<n;j++){
      const t=(j-(n-1)/2)*.704+(rand()-.5)*.078;
      bicycle(s+(along?rand()*.098:t),r+(along?t:rand()*.098),along?2:1,.029)
    }
  }
  group('09 / court and garden seats');
  for(const [s,r,angle,style] of data.zhixing.seats)if(style!=='gallery')bench(s,r,-Math.sign(angle));
  group('10 / rose garden seats');
  for(const [s,r,angle,style] of data.honglou.seats)if(style==='wood')bench(s,r,-Math.sign(angle));
  group('11 / garden and street seats');
  for(const [s,r,angle] of data.youyi.seats)bench(s,r,-Math.sign(angle));
  group('12 / Mingzhi seats');
  for(const [s,r,angle] of data.arts.seats)bench(s,r,-Math.sign(angle));
  for(const q of Object.values(data.quarters||{})){
    group(q.phase+' / '+q.label+' seats');
    for(const [s,r,angle] of q.seats)bench(s,r,-Math.sign(angle))
  }
}
