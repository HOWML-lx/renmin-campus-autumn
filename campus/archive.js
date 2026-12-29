'use strict';
// Old stacks and archives. The centre elevation is readable in the front view
// at 04:35 of BV1yHKQzDEuD. Its 03:10 close-up gives the door divisions.
function buildArchive(A){
  const {T,C,wall,door,group,mesh,facets,part,frame,skin,lining,windowBay,curtain,plates,raisedRoof,
    coveredDoor,stairs,kiosk,pipe,rod,box,perimeter,heatPump,rails,condenser,gutter,steel,iron,slate}=A;
  const id=280166018,h=16.9;
  const green=0x22453e,foil=0x53786a,oxidized=0x31584d,graphite=0x475459,
        gray=0x899093, ivory=0xdededa, marble=0xe5e3de,light=0xd3d5d1;
  group('Stacks - recessed archive doors');
  const f=door('stacks'),base=stairs(f);
  const w=7.68,jamb=1.032;
  // A genuine deep reveal. Four stone uprights flank the three upper lights.
  skin(f,'chalk',0,.046,.012,10.062,17.563);
  function pier(x,d,y,width,top,depth){
    f.B(x,d,y,width,depth,top-y,ivory);
    const count=Math.max(1,Math.round((top-y)/.807));
    for(let i=1;i<count;i++){
      const v=y+i*(top-y)/count;
      f.B(x,d,v,width+.006,depth+.011,.014,0x868680)
    }
  }
  for(const k of [-1,1]){
    pier(k*(w*.5+jamb/2),.622,.014,jamb,18.105,1.357);
    f.B(k*4.362,.624,.023,1.048,1.44,.219,0xafa9a3)
  }
  const lintel=base+3.983;
  f.B(0,.611,lintel,8.043,1.373,.965,marble);
  f.B(0,.576,lintel-.028,w,1.36,.034,0xbcb8aa);
  for(let k=-3;k<=3;k++)f.B(k*1.282,1.302,lintel+.023,.01,.013,.926,0xb3b5ae);
  f.label('藏书馆',0,1.327,lintel+.092,2.375,.742,'bronze',false,1.117);
  f.B(0,.112,base,w,.193,4.024,0x142e2c);
  const xs=[-3.84,-2.815,-1.108,1.108,2.815,3.84],d=.221;
  // Transom, an opaque frieze and five framed panels, two leaves in the middle.
  for(let i=0;i<5;i++){
    const u=(xs[i]+xs[i+1])/2,t=xs[i+1]-xs[i];
    f.pane(u,d+.016,base+3.207,t-.064,.701,true,0,.396);
    f.B(u,d+.051,base+2.52,t-.064,.093,.649,green);
    f.B(u,d+.103,base+2.615,t-.207,.044,.451,0x2e5349);
    for(const k of [-1,1])f.B(u+k*t*.179,d+.141,base+2.84,.038,.031,.042,0x738379);
    if(i===2)continue;
    f.pane(u,d+.021,base+.761,t-.092,1.696,true,0,.211);
    f.B(u,d+.05,base+.012,t,.139,.728,green);
    f.B(u,d+.126,base+.142,t-.217,.025,.448,oxidized);
    for(const k of [-1,0,1])pipe(f.pt(u+t*k*.226,d+.127,base+.362),
        f.pt(u+t*k*.226,d+.177,base+.362),.028,k?0x9a9681:0x788276);
    for(const v of [.085,.64])f.B(u,d+.154,base+v,t-.155,.041,.033,0x193a34)
  }
  for(const x of xs)f.B(x,d+.092,base,.113,.156,3.983,green);
  for(const v of [2.468,3.176,3.946])f.B(0,d+.087,base+v,w,.167,.099,green);
  for(const k of [-1,1]){
    const u=k*.532;
    f.B(u,.346,base,1.048,.19,2.464,0x416d5f);
    f.B(u,.451,base+.147,.888,.067,2.164,0x27413b);
    f.pane(u,.496,base+.18,.814,2.098,true,0,.163);
    f.B(u,.488,base+.048,.918,.053,.105,steel);
    const x=k*.141;
    f.post(x,.568,base+.722,.628,.017,0x243635);
    for(const z of [.722,1.345])pipe(f.pt(x,.493,base+z),f.pt(x,.602,base+z),.028,0xb3a27c);
    f.B(x,.509,base+1.402,.092,.042,.091,0xddbb65)
  }
  f.B(0,.383,base+2.487,2.588,.433,.102,0xabc3b2);
  f.B(0,.387,base+2.446,2.471,.421,.043,0x45564f);
  // On the right of the entrance the archive name is legible. The second
  // plaque is modelled at the scale of its much smaller inscription.
  const plaqueX=4.352;
  plates(f,plaqueX,1.333,2.413,.905,.579);
  f.label('中国人民大学',plaqueX,1.4,2.791,.594,.081,'sans');
  f.label('档案馆',plaqueX,1.405,2.497,.737,.232,'ink',false,1.039);
  f.B(plaqueX,1.333,1.706,.902,.075,.642,0x797f7a);
  f.B(plaqueX,1.386,1.743,.868,.053,.597,0xe0d9be);
  f.label('信息资源管理学院',plaqueX,1.426,2.065,.739,.102,'ink');
  f.label('教学科研实践基地',plaqueX,1.426,1.907,.739,.102,'ink');
  f.B(-4.364,1.331,2.39,.883,.07,.558,0x596162);
  f.B(-4.365,1.339,1.747,.301,.079,.445,0xdfa444);
  f.label('禁烟',-4.365,1.391,1.825,.248,.124,'seal');
  group('Stacks - front stone piers and cornice');
  for(const k of [-1,1])pier(k*1.951,.589,5.259,1.009,18.155,1.103);
  for(let j=0;j<3;j++){
    const y=5.246+3.798*j;
    f.B(0,.443,y-.025,w,.874,.43,0xbebdb5);
    f.B(0,.47,y+.38,w,.919,.079,0xa4a49b);
    const sash=(x,width,n)=>{
      f.B(x,.124,y+.37,width+.107,.162,3.276,0x888884);
      f.pane(x,.237,y+.681,width-.041,2.469,false,0,.348);
      for(let i=0;i<=n;i++){
        const u=x+width*((n===3?[0,.23,.77,1][i]:i/n)-.5);
        f.B(u,.293,y+.677,.067,.089,2.482,0x343f41)
      }
      for(const t of [.674,2.536,3.131])f.B(x,.287,y+t,width+.048,.117,.072,0x384746);
      f.B(x,.38,y+.476,width+.044,.477,.204,0x878886)
    };
    sash(0,2.664,3);
    for(const k of [-1,1]){
      const x=3.142*k;
      sash(x,1.245,1);
      for(const a of [.452,.64,.826])f.B(x,.966,y+a,1.464,.067,.041,0x65716e);
      if((k>0)!==(j===1))condenser(f,x,.508,y+.068,.737)
    }
  }
  f.B(0,-.827,16.568,9.672,4.081,1.623,ivory);
  f.B(0,.665,17.884,9.79,1.34,.323,marble);
  for(let j=-3;j<=3;j++)f.B(j*1.211,1.269,16.642,.013,.105,1.513,0x979693);
  f.B(0,.934,17.363,9.712,.739,.021,0x86888a);
  f.B(0,-.714,18.181,9.962,4.301,.118,0xcac8bd);

  // Projecting grey screen, pale green perforated infill and narrow opening
  // light on each side of the fixed pane. The step in plan stays visible.
  function wing(g,n){
    const L=g.length,pitch=(L-.396)/n;
    skin(g,'ash',0,.043,.029,L,h+.124);
    for(let j=0;j<=n;j++){
      const x=(j-n*.5)*pitch;
      g.B(x,.401,.021,.297,.915,h-.179,0x878580);
      g.B(x,.961,.035,.183,.394,h-.37,graphite);
      for(let k=0;k<4;k++)g.B(x,1.166,.173+k*3.982,.233,.074,.067,0x9b9c97)
    }
    for(let k=0;k<4;k++){
      const y=.185+k*3.99;
      g.B(0,.501,y,L,1.231,.149,0x727877);
      g.B(0,1.076,y+.114,L,.164,.094,graphite);
      for(let i=0;i<n;i++){
        const x=(i+.5-n/2)*pitch,t=pitch-.477;
        const sash=t*.738;
        g.B(x,.086,y+.289,sash+.223,.13,3.302,0x797773);
        g.pane(x,.171,y+.735,sash,2.562,false,0,.321);
        for(const q of [-.5,-.184,.184,.5])g.B(x+sash*q,.239,y+.72,.068,.099,2.612,0x465052);
        for(const v of [.736,2.662,3.268])g.B(x,.247,y+v,sash+.088,.077,.065,0x344246);
        g.B(x,.295,y+.622,sash+.312,.581,.139,0xa8a7a1);
        if((i*3+k)%5===0)condenser(g,x+.279,.608,y+.184,.825);
        const v=1.132;
        for(let q=0;q<7;q++)g.B(x,v,y+.293+q*.124,t,.075,.036,0x758c86);
        g.B(x,v+.076,y+.291,t*.613,.075,.632,0x597e75);
        for(const j of [-1,0,1])g.B(x+j*t*.132,v+.12,y+.601,.049,.021,.047,0x294842);
        g.B(x,v+.016,y+1.136,t,.079,.072,0x909d95);
        if(i%2===1){
          g.B(x+t*.493,.301,y+.034,.17,.546,3.907,0xb3b0a7);
          g.B(x-t*.493,.301,y+.034,.17,.546,3.907,0xb3b0a7)
        }
      }
    }
    g.B(0,.389,16.021,L,1.176,1.124,0xaaa59d);
    g.B(0,1.045,16.012,L,.438,.089,0x696c6a);
    for(let i=0;i<=n*3;i++)g.B((i/(n*3)-.5)*(L-.167),.996,16.095,.018,.052,1.157,0x848781);
    g.B(0,.393,17.096,L+.107,1.544,.186,0xc6c6be)
  }
  for(const sign of [-1,1]){
    const a=sign<0?-21.179:4.895,b=sign<0?-4.895:21.179;
    wing(part(f,a,b),3);
    f.B(21.034*sign,.127,.013,.465,1.657,17.194,light)
  }
  for(const [a,b] of [[7,6],[11,10]]){
    group('Stacks - '+(a===7?'east':'west')+' screens');
    wing(wall(id,a,b),5)
  }
  group('Stacks - reading rooms, returns and north face');
  for(const i of [0,1,2,3,4,5,7,9,11,12,13,14,15]){
    const g=wall(id,i+1,i),W=g.length;
    lining(g,'cream',h+.285);
    if(i===7||i===9)continue;
    const n=i===0?10:Math.max(2,Math.round(W/3.591));
    const step=(W-.652)/n;
    g.B(0,.109,.016,W+.041,.278,.819,0x96928e);
    for(let j=0;j<n;j++){
      const x=(j+.5-n/2)*step;
      for(let k=0;k<4;k++){
        const y=.971+k*3.943;
        const small=i===1||i===15||i===11||i===5;
        if((i===0&&j===5||i===12&&j===2)&&!k){
          coveredDoor(g,x,.016,2.496,.188);continue
        }
        if(small){
          for(const t of [-1,1])windowBay(g,x+t*.239*step,y+.229,step*.294,2.342,'slit',.117)
        }else windowBay(g,x,y+.17,step*.694,2.33,'stone',.133);
        if((j+2*k)%5===0&&k>0&&!small)condenser(g,x+.347,.377,y-.682,.731)
      }
      if(j>0&&j%2===0)g.B(x-step*.5,.075,.122,.323,.354,h+.038,light)
    }
    for(const q of [.825,4.335,8.278,12.22,16.354])g.B(0,.201,q,W+.025,.306,.119,0xb8b5ac);
    g.B(0,.103,h-.2,W+.172,.828,.428,ivory);
    if(W>9.714)gutter(g,-W/2+.369,h+.288,.345)
  }
  group('Stacks - shallow roof wells and rear plant');
  perimeter(id);
  const plane=frame([333.412,105.18],[.99999,-.0044]);
  raisedRoof(plane,0,-.554,h+.331,37.383,21.865,0x8f8a7c);
  const connector=frame([333.75,85.097],[.99999,-.0044]);
  for(const j of [-1,1]){
    const x=j*11.712;
    raisedRoof(connector,x,-.491,h+.331,7.608,16.808,0x55514b);
    for(let v=0;v<5;v++)connector.B(x+(v-2)*1.333,-.417,h+.414,1.242,15.538,.029,0x504e4c);
    connector.B(j*20.532,0,h+.333,9.766,11.475,.557,0xe1dbd1);
    heatPump(connector,j*4.917,-5.832,h+.425,1.371);
    const off=j>0?34.637:-34.831;
    f.B(off,-7.774,h+.338,21.947,10.95,.061,0xd6d0c4);
    heatPump(f,j*43.623,-7.81,h+.412,1.18,2);
    for(let k=-2;k<=2;k++)f.B(off,-7.774+k*2.043,h+.393,21.81,.039,.022,0xb8ae9f)
  }
  plane.B(0,-4.538,h+.391,9.296,11.137,1.094,0x77746b);
  plane.B(0,-4.538,h+1.478,9.563,11.435,.124,0x62675e);
  for(let k=-4;k<=4;k++)plane.B(k*1.011,-4.538,h+1.599,.077,11.43,.052,0x85877d)
}
