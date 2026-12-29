/* Two oblique entrances to Chongde, connected to the side colonnades.
   The gates, window axes, capping courses and path all share the dimensions
   fitted in survey07/chongde-fit.json. X increases east, Z north. */
function buildChongde(api){
  const {D,frame,entry,skin,panes,doorSet,bay,box,pipe,push,soft,round,poly,forms,faces,T,stretch}=api;
  const K=westFabric(api);
  const {side,shift,flat,rim,glass,sector,panel,rand,take}=K;
  const c=D.chongde,d=c.model,[a,b]=c.east;
  const pos=(x,z)=>[c.center[0]+a*x+b*z,c.center[1]+b*x-a*z];
  const ivory=0xe8e4dc,sand=0xd7cec0,warm=0xc5bcae,mortar=0xa59c90,cream=0xe1d9ca;
  const stone=0xd4cec4,bronze=0x70685b,iron=0x505051,brown=0x4d4542,shade=0x464441;
  function solid(arr,y,h,tone){
    poly({type:'Polygon',coordinates:[[...arr,arr[0]]]},h,tone,y)
  }
  // Arched spandrel with a real underside. Do not fill the opening with
  // an opaque picture. Heights are measured from the local ground.
  function head(f,u,d0,gap,outer,base,rise,top,thick,tone){
    const pts=[[u-outer,base],[u-outer,top],[u+outer,top],[u+outer,base]];
    for(let i=0;i<=24;i++){
      const t=Math.PI*i/24;
      pts.push([u+gap*Math.cos(t),base+rise*Math.sin(t)])
    }
    f.hole(pts,d0-thick,thick,tone)
  }
  function band(f,u,d0,r,base,rise,w,dep,tone,n=18){
    for(let i=0;i<n;i++){
      const t=Math.PI*i/n,q=Math.PI*(i+1.014)/n;
      f.span(u+r*Math.cos(t),base+rise*Math.sin(t),u+r*Math.cos(q),base+rise*Math.sin(q),d0,w,dep,tone)
    }
  }
  function opening(f,x,y,w=1.766,h=1.788,n=3,depth=.246,options={}){
    const {d0=.095,lip=true,bars=iron,split=.713}=options;
    flat(f,x,d0-.015,y-.103,w+.22,h+.216,0x68645c);
    glass(f,x,d0,y,w,h,n,1,{c:bars,split,bar:.066,mirror:.244,continuous:rand()>.36});
    rim(f,x,d0+.011,y-.043,w+.053,h+.064,depth,.066,warm,stone);
    if(lip){
      f.B(x,d0+depth-.028,y-.19,w+.384,depth*1.05,.154,0xcec5b8);
      flat(f,x,d0+depth*1.538,y-.241,w+.324,.055,mortar);
      if(rand()<.049)f.B(x,d0+depth,y-.02,w+.07,.198,.174,0x508d7f)
    }
  }
  function rib(f,u,y=8.56,top=37.56,depth=.49){
    // Twin pale blade edges frame a narrow strip of dark horizontal
    // louvers. The pair continues above the parapet line.
    f.B(u,depth*.485,y,.918,depth,top-y-.102,0xd7cebf);
    flat(f,u,depth+.009,y+.027,.251,top-y-.496,0x5c5350);
    for(const j of [-1,1]){
      f.B(u+j*.284,depth+.061,y,.337,.17,top-y,0xe0d8ca);
      flat(f,u+j*.435,depth+.159,y+.17,.028,top-y-.597,0xbaafa2)
    }
    for(let k=1;k<57;k++)flat(f,u,depth+.028,y+k*.466,.219,.031,0x8a8077);
    f.B(u,depth*.52,top-.131,.962,depth+.381,.177,cream);
    f.B(u,depth+.142,36.033,.279,.306,.288,0xb9afa0);
    f.B(u,depth+.285,36.121,.242,.152,.136,0x7e8280)
  }
  function crown(f,lo,hi,deep=0){
    const span=hi-lo,A=(lo+hi)/2;
    f.B(A,deep+.218,35.746,span+.158,.499,.262,0xada699);
    f.B(A,deep+.223,35.993,span+.241,.618,.15,cream);
    f.B(A,deep+.18,36.112,span,.373,.456,stone);
    f.B(A,deep+.188,36.561,span+.108,.482,.112,ivory)
  }
  function verticalBay(f,w,top=40.11){
    // A shallow segmental arch high above the oblique entrance. Between
    // it and the parapet sit four short, narrow slits.
    const gap=2.013,start=35.269;
    for(const lr of [-1,1]){
      f.B(lr*(f.length+2*gap)*.25,.41,8.56,(f.length-2*gap)/2,.914,top-8.65,stone);
      skin(f,lr*(f.length+2*gap)*.25,.888,8.661,(f.length-2*gap)/2,top-8.752,'marble',0xf1ebe1,5.72)
    }
    head(f,0,.855,gap,f.length/2,start,.988,top-.066,.789,0xddd5c9);
    for(let j=0;j<3;j++){
      const k=gap+j*.209,dist=1.124-j*.145;
      for(const lr of [-1,1])f.B(k*lr,dist,8.654,.227,.34,start-8.631,ivory);
      band(f,0,dist,k,start,.988+.176*j,.223,.34,ivory,23)
    }
    for(let j=0;j<8;j++){
      const y=d.low+d.rise*j;
      glass(f,0,.139,y-1.021,w,1.911,4,1,{c:iron,bar:.078,split:.674,mirror:.386,continuous:true});
      if(j<7){
        f.B(0,.242,y+.887,w+.061,.492,d.rise-1.902,0xbfb7aa);
        skin(f,0,.499,y+.912,w+.021,d.rise-1.957,'marble',0xe4dbcf,5.466)
      }
    }
    for(let j=-1.5;j<=1.51;j++)opening(f,j*.921,37.473,.429,1.708,1,.115,{d0:.877,lip:false});
    for(const s of [-1,1])f.B(s*(f.length*.5-.072),.668,8.73,.302,1.026,top-8.76,0xe3dbcd);
    f.B(0,.459,top-.172,f.length+.31,1.063,.176,cream)
  }
  function skirt(f){
    if(f.length<1)return;
    skin(f,0,.023,.014,f.length,8.704,'marble',0xdad2c7,4.81);
    for(const [y,n,a,c] of [[.015,.37,.203,0x756f66],[.382,.934,.169,0x86827a],
         [1.287,.198,.351,0xb3a99d],[8.192,.434,.349,stone],[8.604,.165,.627,cream],[8.743,.094,.457,mortar]]){
      f.B(0,a*.409,y,f.length+.092,a,n,c)
    }
  }
  function splay(name,sign){
    const P=(x,z)=>pos(sign*x,z),run=(u,v)=>sign>0?side(u,v):side(v,u);
    const y0=8.676,wall=d.line-.134;
    const [A,B,C,D0,E,F,G,H]=[[19.466,3.192],[28.41,wall],[57.652,wall],[60.81,14.964],
                                 [60.81,22.537],[57.633,25.232],[28.265,25.232],[12.57,9.954]].map(x=>P(...x));
    const body=[A,B,C,D0,E,F,G,H],R=P(21.481,18.855),S=P(50.423,wall),U=P(50.423,25.232);
    sector('Chongde - '+name+' / twin ribs and stepped towers');
    solid(body,y0,36.092-y0,0xc8c1b5);
    solid(body,36.09,.46,0x908e88);
    solid([A,B,R,H],36.522,3.493,0xc9c0b1);
    solid([A,B,R,H],40.01,.103,0xa39d93);
    solid([S,C,D0,E,F,U],36.521,2.741,0xd3ccbd);
    solid([S,C,D0,E,F,U],39.243,.139,0xa39c91);
    const face=run(B,C),back=run(F,G);
    for(const g of [face,back]){
      const front=g===face,draw=front?1:-1;
      skin(g,0,.036,8.779,g.length,27.209,'marble',0xe4ddcf,6.111);
      crown(g,-g.length/2,g.length/2);
      const left=front?28.41:28.265;
      const u=j=>sign*draw*(d.bay0-d.pitch*(7-j)-left-g.length/2);
      for(let col=0;col<8;col++){
        const x=u(col);
        for(let j=0;j<8;j++){
          const y=d.low+j*d.rise;
          opening(g,x,y-.884,1.82,1.788,3,.282,{d0:.134,bars:0x464344});
          if(j===7)g.B(x,.253,y+1.062,2.482,.477,.174,0xc0b8ac)
        }
      }
      for(let j=0;j<=8;j++)rib(g,u(j-.5),front?8.668:.44,37.448+(j%2)*.13,front?.567:.828);
      if(front)continue;
      for(let i=0;i<8;i++){
        const x=u(i);
        const kg=shift(g,x,0,2.72);
        kg.B(0,.35,.077,2.649,.938,8.792,0xcfc6ba);
        for(let j=0;j<2;j++)opening(kg,0,1.334+j*3.756,1.736,2.29,3,.259,{d0:.831});
        kg.B(0,.39,8.647,2.632,.83,.245,0xcfc7bb)
      }
    }
    // Windowless element at midshaft and the two stair and service lights
    // wrapping around the inner corner above the auditorium.
    const slant=run(A,B),inner=run(H,A),rear=run(G,H);
    verticalBay(slant,4.011);
    skin(inner,0,.041,8.675,inner.length,31.342,'marble',0xeee6dc,5.59);
    for(const x of [.901,2.854])for(let j=0;j<8;j++)
      opening(inner,sign*x,16.243+3.044*j,1.253,1.334,2,.133,{lip:false});
    for(const [v,u,h,w]of [[.124,-.521,22.621,.255],[.255,-.941,22.48,.269],[.126,-.731,22.721,.159]])
      inner.B(sign*u,v,16.63,w,.328,h,u===-.731?bronze:cream);
    for(let j=0;j<53;j++)flat(inner,-.699*sign,.338,16.866+j*.414,.209,.052,0x786b58);
    inner.B(0,.193,35.891,inner.length+.18,.59,.319,0xc8bfb0);
    inner.B(0,.236,36.183,inner.length+.23,.631,.083,cream);
    skin(rear,0,.031,8.681,rear.length,27.483,'marble',0xe6e0d8,5.522);
    skin(rear,sign*(rear.length/2-6.28),.032,36.14,12.51,3.849,'marble',0xe9e3da,5.51);
    rear.B(0,.134,35.734,rear.length+.4,.488,.32,0xb5ae9f);
    for(const [i,q]of [-7.479,-3.517,2.437,6.754].entries()){
      const x=q*sign;
      for(let j=0;j<8;j++)opening(rear,x,9.756+j*d.rise,i===1?1.965:1.195,1.594,i===1?3:2,.135,{lip:false})
    }
    rear.B(.69*sign,.188,8.441,.347,.403,27.19,0xc2bbad);
    rear.B(.22*sign,.204,8.441,.204,.366,27.19,0xd8d0c2);
    const outside=run(D0,E),near=run(C,D0),far=run(E,F);
    for(const g of [near,outside,far]){
      skin(g,0,.036,8.689,g.length,30.665,'marble',0xe5e1d9,5.44);
      crown(g,-g.length/2,g.length/2);
      g.B(0,.103,39.117,g.length+.121,.343,.238,0xd8cfbe);
      if(g===outside)continue;
      const x=0;
      for(let j=0;j<8;j++)opening(g,x,d.low+j*d.rise-.878,2.82,1.802,3,.169,{lip:false});
      band(g,0,.25,1.484,35.345,.491,.176,.248,stone,16)
    }
    const high=run(S,C);
    // Narrow side elevations, roof joints, grey equipment and raised seals.
    skin(high,0,.056,36.431,high.length,2.881,'marble',0xe5ded5,5.635);
    const last=run(F,U);
    skin(last,0,.056,36.431,last.length,2.881,'marble',0xede7de,5.635);
    for(const g of [high,last])for(const j of [-1,1])opening(g,1.473*j,37.574,.846,1.198,1,.148,{lip:false});
    panel(outside,'崇德楼 · 校标',westSeal('#ac702e','',true),0,.098,30.73,2.131,2.131);
    panel(outside,'崇德楼 · 竖题',westHand('崇德楼','#bd863b',true),0,.112,21.168,2.237,8.415);
    // The two slight changes of roof height have raised flashing. The
    // parapets also close the chamfered ends in views from the flight mode.
    for(const [p,q,h] of [[A,B,40.11],[B,R,40.11],[R,H,40.11],[H,A,40.11],[S,C,39.381],
           [C,D0,39.381],[D0,E,39.381],[E,F,39.381],[F,U,39.381],[U,S,39.381]]){
      const g=side(p,q);
      g.B(0,0,h-.036,g.length+.044,.209,.227,0xbcb3a5);
      g.B(0,0,h+.18,g.length+.08,.267,.067,cream)
    }
    const roof=frame(P(38.68,18.79),c.east);
    for(let j=-5;j<=5;j++)roof.B(j*1.981,0,36.546,.06,11.446,.097,0xa9a7a1);
    for(let j=-1;j<=1;j++){
      const x=j*4.591;
      roof.B(x,.18,36.552,3.566,3.097,.61,0xb3b1ab);
      roof.B(x,.18,37.162,3.628,3.169,.093,0xc0bcb3);
      for(let i=0;i<11;i++)roof.B(x+i*.286-1.43,.18,37.265,.127,2.837,.017,0x797770)
    }
  }
  function base(name,sg){
    sector('Chongde - '+name+' / two-storey arched podium');
    faces(name,(g,i)=>{
      skirt(g);
      const w=g.length;
      if(i===0||w<3.29)return;
      if(i===6){
        // Smaller arched shoulder at the ground, as opposed to the tall
        // centre arch above each doorway. Pillars have incised bed joints.
        const spacing=w/8;
        for(let j=0;j<8;j++){
          const x=(j-3.5)*spacing,gap=(spacing-1.009)*.5;
          const m=side(g.pt(x-spacing/2,0),g.pt(x+spacing/2,0));
          m.B(0,.048,1.37,spacing,.163,6.739,0x7c7062);
          opening(m,0,1.468,2.14,2.317,3,.19,{d0:.167,bars:0x564642,lip:false});
          opening(m,0,5.032,2.12,1.633,3,.22,{d0:.174,bars:0x4a4240,lip:false});
          for(let row=0;row<5;row++)m.B(0,.286+row*.058,.473+row*.148,spacing-.779,.132,.077,0x686663);
          m.B(0,.454,1.259,spacing-.49,1.071,.185,0xb4ac9e);
          m.B(0,.637,1.423,spacing-.502,.834,.067,0xbcb6ae);
          m.B(0,.267,3.825,spacing-.366,.545,.969,0x948271);
          m.B(0,.634,4.689,spacing-.47,.862,.165,0x846e5e);
          m.span(-gap,4.804,gap,4.804,.698,.05,.689,0xb59e86);
          for(let s of [-1,1]){
            const o=s*(gap-.194);
            for(let k=0;k<6;k++)flat(m,o,.553,4.047+k*.082,.38,.038,0x594f4a)
          }
          head(m,0,.994,gap,spacing*.5+.014,6.504,1.127,8.251,.927,0xcfc6b9);
          band(m,0,1.006,gap+.052,6.493,1.19,.079,.111,cream,13)
        }
        for(let j=0;j<=8;j++){
          const x=(j-4)*spacing;
          g.B(x,.534,.023,.978,1.032,8.174,0xd6cfc4);
          g.B(x,.524,.018,1.106,1.139,1.136,0xafa898);
          g.B(x,.558,1.176,1.218,1.22,.221,stone);
          g.B(x,.662,1.395,1.269,1.137,.118,sand);
          for(let z=2.196;z<8.17;z+=.768){
            g.B(x,1.054,z,1.04,.047,.028,0x877e72);
            for(let s of [-1,1])g.B(x+s*.489,.561,z,.016,1.036,.022,mortar)
          }
          g.B(x,.579,5.421,1.116,1.151,.157,stone);
          g.B(x,.679,5.569,1.186,1.079,.107,cream)
        }
        g.B(0,.684,8.153,w+.662,1.234,.415,0xd2cabb);
        g.B(0,.68,8.551,w+.796,1.516,.271,cream);
        g.B(0,.684,8.807,w+.748,1.433,.071,0xb4ac9e);
        return
      }
      if(i===7)return;
      const n=i===2?8:Math.max(1,Math.floor(w/4));
      for(let j=0;j<n;j++){
        const x=w*((j+.5)/n-.5);
        for(const h of [1.452,5.07])opening(g,x,h,Math.min(w/n-1,1.833),1.917,2,.197,{lip:false});
        if(i===1)g.B(x+w/(n*2),.213,1.192,.297,.631,7.055,0xcfc8bd)
      }
    })
  }
  function portal(name,sg){
    const t=entry(name).step,sign=sg<0?'西楼':'东楼',f=frame(t.portal,t.unit);
    const {B,pt}=f,z=t.top+.014,outer=d.width/2,gap=d.clear/2,near=-d.set,far=near-d.depth;
    const base=d.arch-d.curve;
    sector('Chongde - '+name+' / vaulted walk through '+sign);
    const top=d.cap;
    const jamb=(left,right,front,back,high)=>{
      const w=right-left,u=(left+right)/2,dep=front-back,q=(back+front)/2;
      B(u,q,.014,w,dep,high-.014,0xe2dcd2);
      B(u,q,.025,w+.042,dep+.042,d.belt-.117,0xc7bfb1);
      for(const [y,dh,k,col]of [[d.belt-.127,.061,.132,mortar],[d.belt-.069,.117,.191,0xc7beb0],[d.belt+.043,.067,.246,sand]])
        B(u,q,y,w+k,dep+k,dh,col);
      for(let j=0;j<6;j++){
        const y=d.belt+.612+j*.738;
        flat(f,u,front+.009,y,w,.015,0xb7aea1);
        for(const edge of [left,right])B(edge,q,y,.007,dep,.012,0xc1b9ab)
      }
    };
    // Four structural piers, two side arches and a clear diagonal route
    // from the drive through the front arch to the dark glazed doors.
    const center=(near+far)/2,size=d.sideGap;
    for(let lr of [-1,1]){
      const w=outer+(lr===sg?d.cheek:0),x=(gap+w)*.5;
      const [l,r]=lr===1?[gap,w]:[-w,-gap];
      jamb(l,r,near,center+size,base+.148);
      jamb(l,r,center-size,far,base+.156);
      // Shallow front projections and the shadow of the stepped reveal.
      B(lr*(w-.238),near+.032,d.belt+.113,.484,.152,d.rim-d.belt-.275,ivory);
      B(lr*(gap+.135),near+.092,.036,.271,.247,base+.25,0xe6e1d8);
      for(const y of [base-.032,base+.041])B(lr*(gap+.117),near+.123,y,.387,.34,.081,cream);
      const gx=side(pt(lr*w,center+lr*d.depth*.5),pt(lr*w,center-lr*d.depth*.5));
      head(gx,0,.013,size,d.depth/2,base,d.curve-d.offset,d.rim+d.trim,w-gap,0xdad5c8);
      for(const j of [-1,1]){
        const x=j*(size+.063);
        gx.B(x,.022,base-.196,.299,.181,.205,0xc8bdb0);
        gx.B(x,.051,base+.008,.343,.222,.082,cream)
      }
      gx.B(0,.096,d.arch-d.offset-.032,.754,.159,.846,0xcec7bb);
      gx.B(0,.067,d.rim+d.trim-.239,d.depth+.108,.239,.152,0xbdb5a9);
      gx.B(0,.073,d.rim+d.trim-.087,d.depth+.228,.322,.165,ivory);
      for(const z0 of [near,far]){
        B(lr*x,z0,base,w-gap,.061,d.rim-base-.05,cream);
        B(lr*x,z0,d.rim-.187,w-gap+.147,.186,.134,warm)
      }
      // Wall lamp on the inside of the arch.
      B(lr*(gap-.118),-.561,4.184,.328,.08,.066,brown);
      B(lr*(gap-.258),-.564,4.211,.112,.115,.143,bronze);
      const [s,r0]=pt(lr*(gap-.258),-.564);
      push(soft,0xe4ba68,[r0,4.442,-s],[.133,.165,.136])
    }
    head(f,0,near+.009,gap,outer,base,d.curve,d.rim,1.046,0xe3ded4);
    head(f,0,far+1.011,gap,outer,base,d.curve,d.rim+.23,1.034,0xcfc8bd);
    band(f,0,near+.047,gap+.038,base,d.curve+.023,.074,.151,ivory);
    // Canopy, projecting centre and the two gold characters.
    B(0,center,8.762,outer*2+.106,d.depth+.008,.371,0xcfc7bb);
    B(0,center,9.094,outer*2+.024,d.depth-.016,d.trim-.137,0xb2ada4);
    B(0,near+.016,d.rim-.128,2*outer+.411,.244,.159,cream);
    B(0,near+.088,8.159,d.crest,.26,top-8.208,0xe4dfd6);
    B(0,near+.152,top-.171,d.crest+.354,.31,.103,0xb5ab9d);
    B(0,near+.178,top-.091,d.crest+.487,.422,.132,ivory);
    for(let j of [-1,1]){
      B(j*(d.crest*.5+.04),near+.148,8.172,.147,.227,1.518,cream);
      B(j*(outer-.343),near+.069,7.788,.234,.193,1.299,cream);
      B(j*(outer-.244),near+.156,8.761,.429,.267,.175,ivory)
    }
    const letters=westHand(sign,'#bc893f');
    panel(f,sign+' · 标题',letters,0,near+.312,d.script-.416,d.word*2,.868);
    // Rear transom, darker inset vestibule and visible tile joints.
    const r=entry(name);
    r.B(0,-.985,.021,6.832,1.967,8.648,0xcfc7b9);
    r.B(0,.031,z,3.982,.19,5.601,0x5a534a);
    doorSet(r,4,3.032,z,.223,3.041,.335);
    panes(r,0,.132,z+3.166,3.43,2.138,4,2,brown,.067,.297);
    r.B(0,.412,4.021,4.299,1.191,.274,0xae9d87);
    r.B(0,.452,4.301,4.324,1.216,.063,cream);
    for(let s of [-1,1]){
      r.B(s*2.16,.226,.017,.771,.643,6.632,0xd2cabd);
      r.B(s*2.16,.293,.021,.923,.788,1.292,0x9b9282);
      r.B(s*2.16,.414,1.262,1.038,.751,.142,cream)
    }
    for(let j=1;j<7;j++)r.B(0,j*.759,z,t.width-.096,.016,.004,0x857f79);
    r.B(0,2.762,z,.016,5.201,.005,0xa0998d);
    if(sg>0)ramp(f,z)
  }
  function ramp(f,z){
    const {pt,B}=f,hand=0x6f746e;
    // First leg across the side arch, then down towards the forecourt.
    f.hole([[1.58,.016],[8.91,.016],[8.91,.304],[7.286,.304],[2.85,z],[1.58,z]],-4.846,1.635,0xc8bfb0);
    const q=side(pt(8.135,-3.217),pt(8.135,.309));
    q.hole([[-1.764,.013],[1.777,.013],[1.777,.029],[-1.764,.304]],-.779,1.558,0xc7bfb0);
    for(let k of [0,1]){
      const y=-4.827+k*1.606,X=k?7.371:8.864;
      const path=[[1.68,y,z],[2.85,y,z],[5.04,y,z*.675],[7.36,y,.304],[X,y,.304],[X,-3.038,.287],[X,-1.278,.154],[X,.184,.041]];
      for(const [i,[x,d,h]]of path.entries()){
        pipe(pt(x,d,h),pt(x,d,h+.911),.032,hand);
        if(!i)continue;
        const [a,b,c]=path[i-1];
        for(const level of [.681,.897])pipe(pt(a,b,c+level),pt(x,d,h+level),.029,hand)
      }
    }
  }
  for(const [name,s]of [['westHall',-1],['eastHall',1]]){
    base(name,s);
    splay(name,s);
    portal(name,s)
  }
  sector('Chongde - low lettering and formal planting');
  const name=frame(pos(-d.logo,d.lz),c.east);
  name.B(0,0,.086,3.783,.399,.194,0xb5b5a9);
  name.B(.101,0,.256,3.32,.343,.071,0xcac6bc);
  const badge=paper(600,173);
  badge.fillStyle='#ad1834';badge.font='bold 153px Arial,sans-serif';
  badge.textBaseline='middle';badge.textAlign='center';campusType.text(badge,'NADS',304,94,574);
  panel(name,'NADS',badge,-.479,.169,.268,2.613,.731);
  panel(name,'国家发展与战略研究院',westSeal('#5d89a5','#e1e6df'),1.226,.203,.281,.683,.683);
  const [xs,rs]=c.sphere;
  push(soft,0xc1b6a2,[rs,.304,-xs],[.323,.324,.323]);
  for(const [p,q]of c.hedges){
    const f=side(p,q),h=p[1]>105?.608:.811;
    f.B(0,0,.097,f.length,.771,h*.891,0x435728)
  }
  // Painted bay ends. Keep the shared driving lane open past all three ramps.
  const lines=(s,r,yaw,n,w)=>{
    const f=frame([s,r],[Math.cos(yaw),Math.sin(yaw)]);
    for(let j=0;j<=n;j++)f.B(j*w,0,.017,.068,4.849,.01,0xe6e0d3);
    f.B(n*w*.5,2.415,.017,n*w,.073,.01,0xe6e0d3);
    f.B(n*w*.5,-2.415,.017,n*w,.073,.01,0xe6e0d3)
  };
  lines(153.714,89.064,.033,7,2.874);
  lines(252.469,55.486,1.594,10,2.837);
  K.flush();
  K.unit.dispose()
}
