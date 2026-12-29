/* Three distinct approaches seen in the street walk. The coffee counter
   has a sill. The eight steps run down the alley, not across it. There is
   just one open bay in the two-level perforated wall of Dongfeng 1. */
function buildDongfengCourt(k){
  const {H,sector,block,entries,stepFor,faceOf,side,frame,geom,corners,stucco,slab,skin,glass,rim,flat,
         pipe,cap,stretch,caption,panel,box,choice,rand,black,steel,charcoal,cream}=k;
  const ash=0xb9b7ad,dark=0x232a2b,stone=0xc8c5b8,light=0xe1ded2,brick=0x6b352b;
  const C=H.court;
  sector('11 / screen / pierced garden wall');
  const main=frame([C.x,C.y],[1,0]),beam=0xbbb9ac;
  function grille(f,x,d,y,w,h){
    const bar=(u,v,b,z)=>f.B(x+u,d,y+v,b,.073,z,0x232725);
    const l=w*.5;
    for(const q of [-1,1]){
      for(const x0 of [l-.031,l-.254])bar(q*x0,0,.047,h);
      for(const v of [.205,h-.806])bar(q*(l-.286),v,.034,.611);
      for(const v of [.343,h-.408])bar(q*(l-.296),v,.52,.04);
      bar(q*w*.236,h*.39,.034,h*.292);
      bar(q*w*.134,h*.336,.031,h*.137)
    }
    for(const v of [0,h-.036,.21,h-.253])bar(0,v,w,.042);
    for(const v of [.451,h-.483])bar(0,v,w-.454,.036);
    for(const v of [.336,.478,.654])bar(0,h*v,w*.471,.042);
    bar(0,h*.352,.042,h*.179);
    for(const i of [-2,-1,0,1,2])for(const v of [.032,h-.228])bar(i*w*.146,v,.036,.186)
  }
  for(const [u,v]of H.joints){
    const f=frame([(u+v)*.5,C.y-.212],[1,0]),w=v-u,p=(w-.396)/C.bays;
    for(const [z,h]of [[.029,.49],[3.015,.388],[5.978,.44]]){
      f.B(0,0,z,w,.519,h,ash);
      for(let i=1;i<=C.bays;i++)flat(f,(i-C.bays*.5-.48)*p,.268,z,.014,h,0x837e74);
      if(z>2)f.B(0,.257,z,.0+w,.047,.052,0x877e71)
    }
    for(let i=0;i<=C.bays;i++){
      const x=(i-C.bays/2)*p;
      f.B(x,0,.141,.407,.557,6.157,0xc8c6b9);
      for(let j=1;j<8;j++)flat(f,x,.284,j*.8,.411,.012,0x9b988d);
      if(i<C.bays){
        grille(f,x+p/2,.017,.497,p-.399,2.537);
        grille(f,x+p/2,.017,3.351,p-.399,2.694)
      }
    }
    f.B(0,.012,6.417,w+.054,.603,.113,light)
  }
  const w=C.clear,z=C.head;
  main.B(0,-.237,z,w+.139,.567,6.417-z,stone);
  main.B(0,-.166,z-.051,w,.568,.105,0x9a9384);
  main.B(0,-.198,6.418,w+.119,.635,.112,light);
  skin(main,0,.058,z+.041,w,6.364-z,'pearl',0xfffbf0,5.64);
  for(const q of [-1,1]){
    main.B(q*(w/2+.008),-.217,.04,.218,.61,6.35,stone);
    main.B(q*(w/2+.026),-.217,.045,.262,.636,.51,ash);
    for(const sign of [1,-1]){
      const f=frame([C.x,C.y-.234],[sign,0]);
      if(q>0){
        caption(f,'东 风 一 楼',0,.341,5.114,4.88,.839,'#51402e','KaiTi,serif');
        caption(f,'东 风 一 楼',-.023,.391,5.151,4.88,.839,'#c39150','KaiTi,serif');
        caption(f,'Dongfeng Building 1',0,.371,4.733,3.41,.273,'#70502d','Georgia,serif')
      }
    }
  }
  // Yellow no-parking hatch in front, with both returns clear of the posts.
  const hatch=frame([320.46,-105.98],[1,.01785]),A=6.36,B=1.84;
  const yellow=0xe2ac48;
  for(const q of [-1,1]){
    hatch.B(0,q*B,.061,A*2,.107,.012,yellow);
    hatch.B(q*A,0,.061,.104,B*2,.012,yellow);
    for(let j=-A-B+.9;j<A+B;j+=1.82){
      const l=Math.max(-B,-A-j),r=Math.min(B,A-j);
      stretch(hatch.pt(j+l,q*l,.066),hatch.pt(j+r,q*r,.066),.081,.012,yellow)
    }
  }
  for(const h of [block.circle,block.youyiEat]){
    sector('11 / '+h.key+' / shop stone');
    corners(geom(h),(f,i)=>{
      stucco(h,f,i,.051,.042,h.height-.068,0xfffaed,h.key==='circle'?'tufa':'pearl',4.273);
      stucco(h,f,i,.106,.041,.177,0xcecbbc,'mica',3.8);
      f.B(0,.042,h.height-.027,f.length+.12,.236,.174,0xb2aa9b);
      f.B(0,.042,h.height+.122,f.length+.145,.311,.082,0x7b776d)
    });
    slab(geom(h),h.height+.046,'slate',4.68);
    const g=frame(h.key==='circle'?[296.3,-117.71]:[347.62,-118.73],[1,0]);
    for(let j=-2;j<=2;j++){
      g.B(j*2.279,-1.382,h.height+.071,1.763,1.472,.257,steel);
      for(let i=-3;i<=3;i++)g.B(j*2.279+i*.202,-1.382,h.height+.323,.136,1.258,.052,charcoal)
    }
  }
  // Draw the warm-lit room beyond the shopfronts. The glass mullions,
  // counter ledges and frames are geometry. The interior is scenery only.
  const rooms=new Map();
  function room(kind,index){
    const key=kind+index;
    if(rooms.has(key))return rooms.get(key);
    const cv=paper(768,448),coffee=kind==='cafe',cabinet=kind==='counter'||kind==='market';
    const rect=(x,y,w,h,c)=>{cv.fillStyle=c;cv.fillRect(x,y,w,h)};
    const line=(a,b,x,y,w,c)=>{
      cv.beginPath();cv.moveTo(a,b);cv.lineTo(x,y);cv.lineWidth=w;cv.strokeStyle=c;cv.stroke()
    };
    const disc=(x,y,a,b,col)=>{
      cv.beginPath();cv.ellipse(x,y,a,b,0,0,2*Math.PI);cv.fillStyle=col;cv.fill()
    };
    const grad=cv.createLinearGradient(0,0,0,448);
    for(const [v,c]of [[0,coffee?'#776152':'#b98966'],[.34,'#f7d49e'],[.68,coffee?'#977459':'#e6ae75'],[1,'#554230']])
      grad.addColorStop(v,c);
    rect(0,0,768,448,grad);
    const shift=index*47-83;
    for(let j=-1;j<=3;j++){
      const u=j*246;
      line(u,0,u*.582+143+shift,143,4,'#cda57d');
      line(u+41,0,(u+41)*.582+143+shift,143,2,'#f7cc96')
    }
    for(const z of [21,105,154]){
      rect(0,z,768,10,'#ffdab0');rect(0,z+10,768,4,'#b0835b')
    }
    for(let j=0;j<6;j++){
      const u=j*157-21,t=34+97*rand();
      disc(u,t,14,5,'#fff0cf');
      const glow=cv.createRadialGradient(u,t,2,u,t,73);
      glow.addColorStop(0,'#fff4bfda');glow.addColorStop(1,'#fff5cd00');rect(u-73,t-73,146,146,glow)
    }
    if(cabinet||index===1||coffee){
      for(let i=0;i<5;i++){
        const u=i*154;rect(u,211,146,76,coffee?'#48382c':'#d3b088');
        rect(u+4,217,65,58,['#a3773f','#d0ab71','#b9764e','#a44a2b','#c78137'][i]);
        for(let j=0;j<4;j++)rect(u+75,225+12*j,42+rand()*21,4,'#e2d3b7')
      }
      rect(0,328,768,15,'#443b2d');
      for(let i=0;i<30;i++){
        const u=i*27,h=21+rand()*21;
        rect(u,328-h,15,h,choice(['#e0d4b9','#dd9945','#674634','#b3754f']));
        rect(u+2,322-h,11,7,'#f3e6c4')
      }
    }else{
      rect(0,229,768,64,'#9a5b38');rect(0,234,768,9,'#ffe6aa');
      rect(0,275,768,13,'#6a3c25');rect(0,325,768,13,'#805436')
    }
    for(let j=0;j<7;j++){
      const x=113*j;
      rect(x+18,371,72,77,'#72523f');rect(x+22,375,62,59,'#a2704f');
      if(j%3===1){
        disc(x+48,363,75,8,'#ecbf86');
        rect(x+26,333,32,29,'#72553f');
        for(let m=0;m<13;m++)disc(x+rand()*78,309+rand()*31,15,12,choice(['#3c5333','#717843','#43542b']))
      }
    }
    if(kind==='market'){
      // The street windows have their own shelf lighting, seen through
      // the same warm autumn reflection as the neighbouring shop fronts.
      // A local seed keeps unrelated windows unchanged.
      const sample=studyRandom(1924+index);
      const tones=index?['#c89646','#dbb574','#a54829','#d97652','#527762','#dfdeb2']:
                        ['#539689','#ad5c44','#e5c16f','#7898b2','#d4dcc4','#7f9965'];
      rect(0,142,768,306,index?'#71513c':'#324749');
      for(let bay=0;bay<3;bay++){
        const left=bay*260-3,w=248;
        const lamp=cv.createLinearGradient(0,156,0,425);
        lamp.addColorStop(0,index?'#ffe8bc':'#e3efda');
        lamp.addColorStop(1,index?'#b78a5e':'#8aab9a');
        rect(left,145,w,305,lamp);
        rect(left,148,w,8,'#fff6cf');
        for(let level=0;level<5;level++){
          const y=207+level*53;
          const slots=index?8:10,pitch=w/slots;
          for(let slot=0;slot<slots;slot++){
            const x=left+slot*pitch+3,h=29+sample()*12;
            const shade=tones[(bay+Math.floor(slot/2)+level)%tones.length];
            const width=pitch-6;
            if(index){
              rect(x+2,y-h-4,width-1,h,shade);
              rect(x,y-h-6,width+1,4,'#e5c891');
              rect(x+5,y-h+4,width-7,7,'#f7e4b7');
              rect(x+4,y-13,width-5,2,'#b0845d')
            }else{
              rect(x+width*.31,y-h-5,width*.4,8,shade);
              rect(x,y-h,width,h,shade);
              rect(x,y-h*.72,width,h*.33,'#e8e5c2');
              rect(x+3,y-h+2,3,h-4,'#ffffff50')
            }
          }
          rect(left,y-1,w,7,index?'#755239':'#4b5751');
          rect(left,y-1,w,2,'#fff9dc');
          for(let j=0;j<4;j++)rect(left+j*61+12,y+1,21,4,'#ead395')
        }
        if(!index){
          rect(left+5,157,3,291,'#fcffeb');
          rect(left+w-11,157,3,291,'#d5d8c6');
          rect(left+w-21,259,5,67,'#637373')
        }
      }
    }
    const sheen=cv.createLinearGradient(0,0,0,448);
    sheen.addColorStop(0,'#667c977a');sheen.addColorStop(.37,'#d6d2bf21');sheen.addColorStop(1,'#31363470');
    rect(0,0,768,448,sheen);
    for(let i=0;i<4;i++){
      const x=rand()*768;line(x,0,x-70,448,rand()*93,'#c9ecff0f')
    }
    rooms.set(key,cv);return cv
  }
  function showcase(f,u,y,w,h,n,kind,index,transom=.289){
    rim(f,u,.085,y,w,h,.214,.089,0x726759,0x878579);
    panel(f,'11 / '+kind+' / room '+index,room(kind,index),u,.113,y,w,h);
    for(let j=0;j<=n;j++){
      const x=u+w*(j/n-.5);
      f.B(x,.225,y,.081,.129,h,dark);flat(f,x+.032,.298,y,.015,h,0x7d827d)
    }
    f.B(u,.234,y+transom*h,w,.138,.091,dark);
    f.B(u,.217,y-.058,w+.172,.322,.082,0x847c6e)
  }
  // The east end of the current restaurant appears in the live street walk
  // just before Dongfeng 2. The logo and raised window boxes are visible
  // in the reopening photograph. The kitchen elevations remain estimates.
  for(const h of [block.training,block.friend]){
    const restaurant=h.key==='training',e=entries(h.key)[0],f=faceOf(e),z=h.height;
    const cocoa=0x483331,beige=0xb8aea0,ashlar=0x666570,chalk=0xf8f6e9;
    sector('11 / '+h.key+' / service walls');
    const outline=geom(h);
    slab(outline,z+.007,'pearl',4.141,restaurant?0x756e69:0xb6afa3);
    corners(outline,(wall,j)=>{
      const L=wall.length;
      const gable=L<18;
      stucco(h,wall,j,.038,.064,z-.087,j===e.edge&&restaurant?cocoa:0xb7a697);
      stucco(h,wall,j,.077,.046,.498,ashlar,'marble',1.76);
      wall.B(0,.038,z-.119,L+.049,.206,.252,0x746454);
      wall.B(0,.079,z+.12,L+.124,.342,.072,0xb2a89c);
      if(e.edge===j)return;
      stucco(h,wall,j,.054,.551,z-.643,restaurant?0xc09a8b:0xc2baad,restaurant?'oxide':'pearl',3.08);
      const m=Math.floor(L/(gable?3.3:4.14));
      for(let i=0;i<m;i++){
        const x=(i+.5-m*.5)*L/m;
        if(i%4===1){
          cap(wall,x,.079,1.49,1.618,1.014,.104,0x42403d);
          for(let l=0;l<10;l++)flat(wall,x,.209,1.514+l*.097,1.571,.043,0xa3927f)
        }else{
          glass(wall,x,.103,1.916,1.91,1.118,3,1,{bar:.041,mirror:.178,c:0x7b7d78});
          rim(wall,x,.101,1.916,1.91,1.118,.145,.081,0x746d67,beige)
        }
      }
      for(const q of [-1,1]){
        wall.post(q*(L*.5-.42),.149,.345,z-.387,.063,0x8b8e8e);
        for(let a=0;a<3;a++)wall.post(q*(L*.5-.42),.149,.517+1.72*a,.048,.093,0x4a5353)
      }
    });
    if(restaurant){
      sector('11 / training / Minyuan');
      const front=k.edgeOf(h,e.edge);
      const length=front.length;
      // Dark vertical blades run the length of the shop. The sign sits east
      // of the door. A narrow strip of light returns under the cornice.
      cap(front,0,.084,3.489,length+.164,1.298,.471,0x312626,0x453533,0x6b5350);
      for(let j=0;j<262;j++){
        const x=((j+.5)/262-.5)*length;
        flat(front,x,.593,3.499,.055,1.266,j%3===1?0x644b3c:0x5b4539)
      }
      front.B(0,.398,3.441,length+.068,.227,.049,0xe8c991);
      front.B(0,.511,3.417,length+.132,.115,.109,0x3b2b25);
      for(const [u,v,x,y]of [[-2.71,4.02,-1.49,4.499],[-1.49,4.499,-1.17,3.81],[-1.17,3.81,-2.71,4.02]])
        pipe(f.pt(u,.677,v),f.pt(x,.677,y),.024,0xf6f0e2);
      flat(f,-.952,.648,3.801,.022,.75,chalk);
      caption(f,'民园餐厅',.104,.654,4.023,1.697,.421,'#fff4da','Microsoft YaHei');
      caption(f,'MINYUAN   RESTAURANT',.101,.657,3.852,1.63,.117,'#e3d3bd','Georgia');
      for(const q of [-1,1]){
        const len=length/2-q*e.offset-2.068,x=q*(len*.5+2.068);
        f.B(x,.347,.025,len,.658,.544,0x646373);
        f.B(x,.338,.573,len,.698,.078,0x97979f);
        for(let i=1;i<len/1.337;i++)flat(f,q*(2.068+i*1.337),.686,.059,.021,.502,0x443f42);
        f.B(q*1.152,.234,.552,.159,.358,2.902,0xefe4cb);
        f.B(q*1.152,.418,.568,.031,.021,2.839,0xaea18c);
        for(let j=0;j<3;j++){
          const u=q*(4.413+j*4.534),w=2.92,y=.984,t=1.934;
          cap(f,u,.091,y-.167,w+.363,t+.334,.419,0xf7f4eb,0xbfbfb7,0xe0ddd4);
          // A recessed dark pane catches the tree line. Low sills, head
          // flashes and separately modelled returns give depth at an angle.
          glass(f,u,.524,y,w,t,1,1,{c:0x272c2c,bar:.043,mirror:.167});
          rim(f,u,.531,y,w,t,.127,.17,0xf4f3eb,0xc6c6bd);
          f.B(u,.621,y-.117,w+.341,.198,.068,0xf4f2ea);
          f.B(u,.458,y+t+.154,w+.415,.45,.038,0xf0ede8)
        }
      }
      // A small blue ceramic street plaque on the stone plinth.
      for(const x of [-12.297,7.73]){
        flat(f,x,.694,.285,.593,.227,0x2e657f);
        for(let j=0;j<3;j++)flat(f,x,.7,.346+j*.045,.416-j*.039,.012,0x9fd1d5)
      }
      for(const x of [-11.92,-7.96,-3.47,.83,4.69,9.82]){
        const d=x<0?-6.9:-4.93;
        f.B(x,d,z+.07,2.134,2.103,.831,0xabaaa7);
        f.B(x,d,z+.911,2.193,2.166,.097,0xd5d3c6);
        f.post(x,d,z+1.022,.027,.77,0x494949);
        for(let j=-4;j<=4;j++)f.B(x+j*.147,d,z+1.06,.024,1.49-.045*j*j,.033,0x868884);
        f.B(x,d-1.41,z+.102,.595,1.14,.448,0x888987)
      }
      f.B(-2,-9.127,z+.104,25.81,.657,.375,0xa7a6a2)
    }else{
      sector('11 / friend / south shop');
      // The small storefront is at the east end of the low white wing.
      // Leave the rooms to its west closed: a POI does not imply a second door.
      f.B(0,.403,3.204,8.328,.891,.858,0x394c43);
      f.B(0,.861,3.215,8.237,.047,.804,0xe5e2cd);
      // Both student directories put the 7-11 in this building. Preserve
      // one shop and one entrance. Band proportions are an approximation.
      for(const [bottom,height,tint]of [[3.276,.138,0xb04031],[3.466,.285,0x217455],[3.8,.153,0xe97a2d]]){
        f.B(0,.896,bottom,8.236,.039,height,tint)
      }
      f.B(0,.926,3.238,2.28,.061,.757,0xf7efe0);
      caption(f,'7-ELEVEN',0,.984,3.385,1.918,.443,'#236749','Arial,sans-serif');
      for(const x of [-2.582,2.582]){
        showcase(f,x,.568,2.59,2.47,2,'market',x>0?0:1,.726);
        f.B(x,.31,.111,2.812,.46,.392,0xa39a8d)
      }
      const left=4.591,right=25.064,len=right-left;
      cap(f,14.819,.129,3.39,len,.337,.294,0x736459);
      for(let i=0;i<5;i++){
        const x=left+len*(i+.513)/5;
        glass(f,x,.119,1.152,2.387,1.69,3,1,{mirror:.174,c:0xe2ded4,bar:.077});
        rim(f,x,.119,1.152,2.387,1.69,.131,.12,0x867669,0xd7d2c1);
        f.B(x,.231,1.03,2.657,.405,.094,0xe1ddd0);
        for(let j=-2;j<3;j++)flat(f,x+j*.432,.242,1.16,.022,1.66,0x394337)
      }
      k.plaque(f,4.855,1.516,'友谊楼','YOUYI BUILDING',.772,.183);
      for(const [x,d,w,b]of [[-2.19,-12.48,8.775,24.41],[11.657,-20.814,18.82,8.51],[8.28,-6.83,5.113,12.72]]){
        f.B(x,d,z+.037,w,b,.964,0xc4bcb0);f.B(x,d,z+.994,w+.16,b+.12,.099,0xe8e5de);
        for(let a=-w/2+.12;a<w/2;a+=.54)f.B(x+a,d,z+1.08,.043,b+.117,.044,0xb4b2a9)
      }
    }
  }
  sector('11 / youyiEat / north windows');
  const foyer=frame([336.67,-110.6],[1,0]);
  for(let i=0;i<4;i++){
    const x=2.431+i*4.198;
    showcase(foyer,x,1.058,3.69,2.846,2,'supper',i);
    for(let j=0;j<3;j++)skin(foyer,x+1.236*(j-1),.154,.159,1.224,.81,'pearl');
    foyer.B(x,.138,3.991,4.185,.236,1.351,0xb6b7b4);
    for(const u of [-1,0,1])flat(foyer,x+1.28*u,.272,4.006,.021,1.327,0x85867e)
  }
  const eat=faceOf(entries('youyiEat')[0]);
  eat.B(0,.247,3.582,3.666,.582,.905,0x4a3c32);
  caption(eat,'友 谊 餐 厅',0,.567,3.734,3.192,.646,'#ffeac4');
  caption(eat,'FRIENDSHIP   RESTAURANT',0,1.437,3.318,2.51,.168,'#fff1c8','Georgia');
  const end=frame([357.51,-114.464],[0,-1]);
  cap(end,.052,.063,2.63,3.917,.982,.132,0x57483f);
  caption(end,'友 谊 餐 厅',0,.213,2.908,3.406,.542,'#ffedc8');
  caption(end,'Friendship',0,.215,2.701,1.734,.18,'#f5e9d9','Georgia');
  for(const x of [3.481,7.637])showcase(end,x,1.097,3.2,2.526,2,'supper',1);
  // Dark sign over the north-facing set of four sliding takeaway panes.
  sector('11 / circle / counter');
  const counter=frame([300.16,-110.75],[1,0]),night=0x20282e;
  showcase(counter,-7.06,1.021,6.507,3.418,4,'cafe',1,.542);
  showcase(counter,0,1.046,5.703,2.432,2,'counter',2,.486);
  counter.B(0,.238,3.237,5.749,.228,1.561,night);
  counter.B(1.42,.188,.451,2.919,.289,1.769,night);
  const cursive='"Segoe Script","Brush Script MT",cursive';
  caption(counter,'Circle',-1.034,.385,3.723,2.614,.889,'#c4dfef',cursive);
  caption(counter,'TAKE AWAY',-1.049,.386,3.438,1.515,.224,'#d8e6ef','Arial');
  flat(counter,.552,.364,3.414,.026,1.167,0x99abb6);
  [...'外賣部'].forEach((s,i)=>caption(counter,s,1.533,.395,4.261-.369*i,.426,.417,'#e0e4e4','KaiTi,serif'));
  caption(counter,'Circle',1.411,.361,1.087,1.956,.638,'#d1e6ef',cursive);
  caption(counter,'Since 2013',1.405,.359,.754,1.164,.224,'#d1e6ef','Georgia');
  for(let i=0;i<5;i++){
    counter.B(-i*.701,.274,1.159,.124,.142,1.138,dark);
    if(i<4)counter.B(-i*.701-.093,.364,1.544,.027,.051,.305,steel)
  }
  counter.B(-1.415,.213,1.087,2.993,.343,.078,light);
  counter.B(-1.414,.249,2.167,2.884,.197,.138,black);
  for(const x of [-3.424,3.37])counter.B(x,.183,3.824,.125,.183,.257,charcoal);
  // The east face and the stairs round the corner from the counter.
  sector('11 / circle / cafe and timber portal');
  const cf=faceOf(entries('circle').find(e=>e.key==='coffee'));
  showcase(cf,3.534,.986,3.876,3.337,2,'cafe',2,.557);
  showcase(cf,-2.316,1.164,1.89,3.139,1,'cafe',3,.546);
  cf.B(0,.172,4.364,8.781,.367,.28,black);
  caption(cf,'是 饭 咖 啡 厅',.842,.241,4.661,3.897,.596,'#fff1d5');
  cf.B(0,.628,.148,2.566,.745,.019,brick);
  cf.B(0,.227,3.792,2.622,.507,.169,dark);
  const meal=entries('circle').find(e=>e.key==='meal'),mf=faceOf(meal),top=stepFor(meal).top;
  const depth=.073-meal.inset;
  rim(mf,0,depth-.043,top,meal.opening,2.844,meal.inset+.064,.082,0x553e34);
  for(const q of [-1,1]){
    const x=q*.487;
    mf.B(x,depth,top,.947,.099,2.714,0x472f28);
    mf.B(x,depth+.058,top+.091,.737,.039,1.161,0x54382f);
    glass(mf,x,depth+.084,top+1.367,.442,.869,1,1,{bar:.061,mirror:.31,c:0x271e1b});
    mf.B(q*.111,depth+.117,top+.84,.042,.137,.564,black)
  }
  mf.B(0,.192,3.988,2.553,.541,.622,0x332928);
  caption(mf,'是 饭 餐 厅',0,.491,4.035,2.126,.497,'#ffdda2','KaiTi,serif');
  for(const v of [.683,1.016]){
    pipe(mf.pt(-1.158,0,top+v),mf.pt(-1.158,.962,top+v),.032,steel);
    pipe(mf.pt(-1.158,.962,top+v),mf.pt(-1.158,2.937,v+.037),.032,steel)
  }
  for(const v of [.061,.952,1.914,2.907])mf.post(-1.158,v,top*Math.min(1,(2.976-v)/2.016),1.039,.029,steel);
  const menu=frame([289.4,-121.049],[0,1]);
  menu.B(0,.219,.891,2.669,.239,2.916,0x46443d);
  for(const [i,s] of ['是饭餐厅','自选餐','热干面','风味小炒','小食','麻辣香锅'].entries()){
    const u=i%2?.624:-.624,z=2.973-.781*Math.floor(i/2),c=i===3?0xf3c343:0xf4e9d4;
    menu.B(u,.368,z,1.108,.153,.651,c);
    caption(menu,s,u,.456,z+.124,1.009,.336,'#79322c','KaiTi,serif')
  }
  // Shallow joints, steps and grilles remain visible in a neutral clay pass.
  for(const [x,y,u,v]of [[304.3,-119.54,304.3,-111.18],[336.59,-120.58,336.59,-111.18]]){
    const f=side([x,y],[u,v]);
    for(let j=0;j<6;j++)f.B(0,0,.78+j*.782,f.length,.047,.042,0x787366)
  }
}
