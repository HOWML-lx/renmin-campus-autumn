/* 15 · Low roofs near Mingzhi Road and the small pedestrian gate beside
   Teaching 4. The street frontage and the alumni courtyards are separate
   models so they can be checked in the four-view building selector. */
function buildNortheast(k){
  const {H,block,sector,name}=k;
  cultureSquare(k,block.culture);
  alumniGables(k,block.alumni);
  fourRidges(k,block.terracotta);
  for(const key of ['switch','property','eastRow','rearCourt'])shortHouse(k,block[key]);
  shortCourt(k);
  northFootway(k);
  k.flush()
}

function fourRidges(k,b){
  const {H,sector,name,frames,side,flat,sheet,choice,pipe,frame}=k;
  const f=frames.terra,green=0x315a53,deep=0x314841,leaf=0x4e7266,brick=0xb46447,stone=0xb6aba0;
  k.shell(b);
  sector(name('Lawn / red brick and oxidised green'));
  k.corners(k.geom(b),g=>{
    k.streetWall(g,b,b.height+.033,'clay',0xffeee3);
    k.streetWall(g,b,.924,'pearl',0xd3c5b7,.044);
    g.B(0,.082,.873,g.length+.079,.185,.135,stone);
    g.B(0,.137,b.height-.161,g.length+.111,.412,.227,deep);
    if(g.length>5&&g.u[0]>.64){
      for(let j of [-1,1])k.sash(g,j*1.531,.074,1.879,.9,1.762,2,{c:deep,lip:.118,mirror:.29})
    }
  });
  const edge=side(f.pt(-17.21,0),f.pt(20.133,0));
  k.pitch(edge,edge.length,4.885,b.height+.036,.412,1.383,0x727773,
          {steel:0x596b62,gable:brick,trim:0x375349,ribs:.343});
  // Hood, profiled eaves, four seams that converge to a smaller neck,
  // and a circular collar. Each stack is visible above the library walk.
  H.towers.forEach((s,i)=>{
    const x=s-200.05,center=f.pt(x,.864),level=14.256;
    f.B(x,.864,.023,3.861,3.857,6.256,0x9b4e3e);
    f.B(x,.864,.021,4.021,4.031,1.159,0x988f84);
    for(let j=0;j<4;j++){
      const a=j*Math.PI*.5+.0051,g=frame(center,[Math.cos(a),Math.sin(a)]);
      const pt=(q,y,h)=>g.pt(q,y,h);
      k.cap(g,0,1.579,.914,2.727,5.545,.387,0xa9563b,0x884c39);
      k.skin(g,0,1.978,.978,2.741,5.459,'clay',0xffe3d9,2.847);
      k.cap(g,0,1.691,1.114,3.157,.461,.519,0xa7a199,0x988d84,stone);
      k.cap(g,0,1.989,1.525,1.811,4.605,.194,0x984c38,0x713c2f);
      k.skin(g,0,2.188,1.599,1.771,4.429,'clay',0xe3cdb9,3.22);
      k.cap(g,0,2.142,2.912,1.501,.236,.231,green,deep,leaf);
      k.cap(g,0,2.128,3.19,1.364,.143,.209,0x829480,deep,0x748876);
      k.cap(g,0,2.17,4.66,.898,.162,.228,0xbfb39f,0x675844);
      k.cap(g,0,2.114,5.964,1.799,.432,.126,0x534b40,deep);
      for(const t of [-1,1])g.B(t*1.284,1.897,1.374,.227,.557,4.872,0xa65b42);
      const lo=6.142,hi=9.736,w=2.383,r=1.116,face=sheet('trim').face;
      face([pt(-w,w,lo),pt(w,w,lo),pt(r,r,hi),pt(-r,r,hi)],i%2?0x48685e:leaf);
      g.B(0,w-.069,lo-.171,2*w+.062,.318,.218,deep);
      for(let n=-6;n<=6;n++)k.stretch(pt(n*w/6,w+.018,lo),pt(n*r/6,r+.021,hi),.055,.063,n%6?0x728b78:0x3d564b);
      for(let n=1;n<14;n++){
        const v=n/14,y=lo+(hi-lo)*v,d=w+(r-w)*v;
        flat(g,0,d+.029,y,d*2,.029,0x304e48)
      }
      // Narrow triangular blind, green frame and its individual cover.
      g.hole([[-.82,lo],[.82,lo],[0,lo+1.418]],2.345,.198,0x2c453e);
      for(let t of [-1,1])g.span(t*.938,lo-.01,0,lo+1.571,2.547,.127,.26,green);
      for(let n=0;n<7;n++)flat(g,0,2.551,lo+.123+n*.154,1.334-.16*n,.063,0x626e5e)
    }
    f.B(x,.864,9.683,2.291,2.249,.206,0x405548);
    const tube=new k.T.CylinderGeometry(1,1,1,28);
    const shaft=(a,b,r,c)=>pipe(f.pt(x,.864,a),f.pt(x,.864,b),r,c,tube);
    shaft(9.81,level-.06,.819,0x375c55);
    for(let y of [9.881,10.182,13.725,13.884,14.083])shaft(y,y+.105,.903,0x253d39);
    shaft(level-.064,level,.922,0x222825);
    tube.dispose()
  });
  sector(name('Lawn / rooflights and low clipped shrubs'));
  for(const [x,z,w,d]of H.roofLights){
    const f=frame([x,z],[.99981955,.01899665]);
    f.B(0,0,.078,w,d,.419,0x928e81);
    f.B(0,0,.493,w+.193,d+.221,.128,0xc8c0aa);
    for(let sign of [-1,1]){
      const pt=(u,r,z)=>f.pt(u,sign*r,z);
      for(let i=0;i<16;i++){
        const a=w*(i/16-.5),b=a+w/16;
        sheet('trim').face([pt(a,0,1.38),pt(b,0,1.38),pt(b,d/2,.616),pt(a,d/2,.616)],
          choice([0x8dacae,0x789d9f,0x779695,0x668c93]),null,sign<0);
        k.stretch(pt(a,0,1.399),pt(a,d/2,.631),.062,.068,0xbabeb3)
      }
      f.B(0,sign*d*.5,.591,w,.088,.106,0xc3cec6)
    }
    for(const s of [-1,1]){
      const a=s*w/2;
      sheet('trim').face([f.pt(a,-d/2,.619),f.pt(a,d/2,.619),f.pt(a,0,1.378)],0x749297)
    }
    f.B(0,0,1.35,w,.119,.105,0xb2beba)
  }
  for(let [x,z]of H.planters){
    for(let i=0;i<13;i++){
      const a=k.rand()*6.283,r=i/10;
      const p=[z+Math.sin(a)*r,.31+.063*k.rand()-r*.101,-x-Math.cos(a)*r];
      const g=new k.T.IcosahedronGeometry(.48);
      k.push(g,choice([0x667634,0x475e2e,0x708034,0x49612a]),p,[1,.804,1]);
      g.dispose()
    }
  }
  sector(name('Coach court / warm grey and green'));
  for(const [j,[x,z]]of H.coaches.entries()){
    const f=frame([x,z],[1,0]),accent=[0x2c6861,0x4e7271,0x3c6978,0x3f716a,0x36546a][j];
    const cream=choice([0xeeeade,0xf4eee0,0xe5e2d7]),trim=0x303939;
    f.B(0,0,.376,2.476,10.628,2.837,cream);
    f.B(0,0,3.205,2.258,10.41,.156,0xd4d0c7);
    f.B(0,.08,3.34,1.756,4.086,.227,0xd1cec5);
    f.B(0,-1.037,3.571,1.34,1.424,.021,0x9ea09a);
    for(let s of [-1,1]){
      const g=frame([x+s*1.234,z],[0,-s]);
      g.B(0,.027,.527,10.529,.063,.259,accent);
      g.B(0,.044,1.399,10.523,.064,1.728,trim);
      for(let i=0;i<7;i++){
        const u=(i-3)*1.498;
        flat(g,u,.084,.891,1.457,.449,cream);
        g.pane(u,.096,1.573,1.444,1.409,true,0,.216);
        flat(g,u,.106,1.62,.016,1.383,0x48504d)
      }
      for(let u of [-3.534,3.558]){
        for(let [r,c,d]of [[.479,0x2e3030,.13],[.268,0xabaeab,.143],[.174,0x595854,.152]]){
          pipe(g.pt(u,-.153,.499),g.pt(u,d,.499),r,c)
        }
      }
      const end=frame([x,z+s*5.31],[s,0]);
      end.B(0,.038,.43,2.451,.152,.383,accent);
      k.glass(end,0,.068,s>0?1.126:1.792,2.346,s>0?1.927:1.225,1,1,{door:true,c:trim,mirror:.31,bar:.107});
      for(let a of [-1,1])end.B(a*.984,.127,.631,.275,.094,.256,s>0?0xf5edcc:0xa84d32);
      end.B(0,.145,.668,.428,.053,.164,0xa38d4c)
    }
  }
  k.flush()
}


function shortHouse(k,b){
  const {H,sector,name,sash,skin,flat,cap,glass,side,pipe,frames,entries,block}=k;
  const street=b.key==='switch',courtyard=b.key==='rearCourt',store=b.key==='eastRow',
    property=b.key==='property',h=b.height;
  const trim=0xd5c7b5,base=0x9e9181,dark=0x2a4f46,roof=street?0x6c756b:0x6c777a;
  k.shell(b);
  sector(name('Yard / '+b.key+' / eaves and return walls'));
  k.corners(k.geom(b),f=>{
    const w=f.length,ns=Math.abs(f.u[0])>.61,north=f.u[0]>.71;
    k.streetWall(f,b,h,courtyard?'pearl':'kiln',courtyard?0xeee8d9:0xffe7d9,.038,.031,3.016);
    k.streetWall(f,b,street?.611:.675,'pearl',0xc7bbab,.059);
    for(const [v,d,l,r,color]of [[h-.356,.128,.207,.111,0x7e503e],
          [h-.212,.219,.383,.141,0x5e5144],[h-.105,.242,.476,.13,trim]])
      f.B(0,d*.5,v,w+.223,l,r,color);
    for(const t of [-1,1]){
      if(w>7.114&&(!street||!north||t<0))k.down(f,t*(w*.5-.384),h-.216,.147)
    }
    if(street&&north)return;
    if(street&&!ns){
      for(const x of [-1.111,1.111]){
        f.B(x,.048,3.16,.945,.118,.612,0x4a3a35);
        for(let j=0;j<7;j++)flat(f,x,.113,3.171+j*.086,.931,.033,0x736557)
      }
      return
    }
    if(w<3.12)return;
    const n=Math.max(1,Math.floor(w/(street?4.182:3.185)));
    for(let i=0;i<n;i++){
      const x=w*(i+.5-n/2)/n;
      const v=f.pt(x,0);
      if(entries(b.key).some(e=>Math.hypot(v[0]-e.center[0],v[1]-e.center[1])<2.491))continue;
      const wide=ns||!property,y=wide?1.229:1.766;
      const ww=Math.min(w/n*(courtyard?.682:.581),street?1.372:1.846);
      const height=street?1.981:wide?1.794:1.216;
      sash(f,x,.094,y,ww,height,street?2:3,{c:street?dark:courtyard?0xb2b9b6:0x4a6056,
        lip:.116,split:.741,grate:!courtyard&&i%2===0,bar:.051,mirror:.207});
      f.B(x,.118,y+height+.041,ww+.24,.284,.11,trim);
      const tight=(courtyard&&north)||(store&&f.u[0]<-.71)||
                  (store&&f.u[1]<-.71)||(property&&f.u[1]>.71);
      if(i%3===2&&!tight)k.condenser(f,x,.084,y-.883)
    }
  });
  function tile(f,w,d,h,rise,tone=roof){
    k.pitch(f,w,d,h+.031,.317,rise,tone,{ribs:.337,trim:0x52645f,
       steel:0x687371,gable:street?0x99513e:0xa7846e,ribColor:0x77827b})
  }
  if(street){
    const f=frames.switchFace;
    tile(f,f.length,8.219,h,1.208);
    k.laneDoor(k.entry('northService'),{unit:true,blind:true,depth:1.027,
      stone:0xc6baac,lip:trim,color:0x35584d});
    for(const x of [-6.298,-.584]){
      const ww=2.845;
      f.B(x,.087,.119,ww+.206,.129,3.121,trim);
      f.B(x,.143,.154,ww,.086,2.992,0x2f5452);
      for(let s of [-1,1]){
        f.B(x+s*.703,.203,.21,1.376,.072,2.904,0x427273);
        for(let t of [.327,1.366,2.911])f.B(x+s*.719,.268,t,1.326,.044,.051,0x447170)
      }
      f.B(x,.123,3.437,ww+.206,.127,1.126,trim);
      f.B(x,.191,3.511,ww,.107,.991,0x394442);
      for(let j=0;j<13;j++)flat(f,x,.255,3.543+j*.072,ww,.028,0x627165);
      for(let j=-10;j<=10;j++)flat(f,x+j*.139,.27,3.507,.026,1.001,0x7a8474)
    }
    f.B(4.536,.155,1.516,1.159,.122,.496,0xefeadb);
    flat(f,4.536,.226,1.831,1.117,.154,0x245740);
    k.raised(f,'汇贤路',4.536,.238,1.582,.764,.216,'#485451','sans');
    for(let sign of [-1,1])f.B(6.678+sign*1.967,.091,.721,.189,.123,3.277,0x8b4939)
  }else if(property){
    const e=k.entry('yardApron');
    k.laneDoor(e,{unit:true,color:dark,lip:trim,depth:1.449});
    tile(side([355.346,222.014],[384.258,222.387]),28.91,10.271,h,1.637);
    tile(side([355.178,224.573],[363.692,224.631]),8.514,3.172,h,.58);
    const f=frames.yardApron;
    cap(f,-2.049,.057,1.633,1.442,.438,.174,0x784632,0x663727);
    k.raised(f,'物业管理部',-2.05,.243,1.656,1.324,.373,'#f8dfab','sans')
  }else if(store){
    tile(side([317.384,221.97],[353.438,222.372]),36.06,12.37,h,1.371);
    tile(side([317.617,232.44],[326.945,232.51]),9.33,11.083,h,1.054);
    k.roofUnit(side([317.581,232.508],[326.966,232.574]),1.074,-6.13,5.02,2.906,2.698,.493,2,0xc6c1b9)
  }else{
    tile(side([319.792,208.312],[346.15,208.58]),26.358,7.712,h,.691,0x9ea9a6);
    tile(side([320.006,201.148],[335.933,201.374]),15.931,7.816,h,.689,0x9aa5a4)
  }
  k.flush()
}

function shortCourt(k){
  const {H,sector,name,side,flat,frames,pipe,skin,sheet,choice,rand}=k;
  sector(name('Short lane / vine and recessed side door'));
  // Green door on the eastern gable seen from the short path in BV1x.
  const f=side([415.246,208.662],[415.253,230.673]);
  f.B(0,.138,.081,2.823,.416,3.226,0xa4573f);
  f.B(0,.341,.113,2.272,.236,2.962,0x9e9082);
  f.B(0,.456,.13,2.078,.083,2.804,0x164338);
  for(let s of [-1,1]){
    f.B(.514*s,.517,.169,.992,.066,2.748,0x254d42);
    f.B(.094*s,.612,.961,.031,.089,.37,0xbfbcaa)
  }
  f.B(0,.753,3.018,3.151,1.464,.192,0xdccfb7);
  k.canopyLight(f,0,.816,3.002,.091);
  const v=frames.switchFace;
  // Ivy climbs over the eastern return as seen when walking west.
  const foliage=sheet('trim').face;
  for(let i=0;i<177;i++){
    const u=-11.326+rand()*1.792,y=.263+rand()*4.783,d=.146+rand()*.104;
    const w=.149+rand()*.107;
    foliage([v.pt(u-w,d,y),v.pt(u-w*.26,d+.265,y+w),v.pt(u+w,d+.03,y-.075),v.pt(u+.046,d+.11,y-.377)],
         choice([0x6e7833,0x668144,0x477137,0x855a28,0xa64f2f]))
  }
  for(let x of [411.491,413.601,409.328]){
    const a=k.frame([x,203.384],[1,0]);
    if(x>410.81&&x<412.392)continue;
    a.post(0,0,.045,.227,.246,0x8d8980);
    const geo=new k.T.IcosahedronGeometry(.283,1);
    k.push(geo,0xbeb9ac,[203.384,.296,-x]);geo.dispose()
  }
  k.flush()
}

function northFootway(k){
  const {H,sector,name,side,flat,frames,frame,skin,box,cap}=k;
  const f=frames.corner;
  sector(name('Northeast / pedestrian entrance and threshold'));
  // A footway between the classroom and information wings. The gate
  // architecture is a restrained reconstruction, not the monumental
  // square portal of the East Gate.
  for(const s of [-1,1]){
    const x=4.131*s,green=0x294a45,ink=0x334a42;
    f.B(x,0,.044,1.113,1.269,2.978,0xb6ac9b);
    f.B(x,0,.019,1.266,1.374,.483,0x908576);
    f.B(x,0,.412,1.286,1.442,.119,0xc7baab);
    f.B(x,0,2.897,1.288,1.411,.232,0x948f80);
    f.B(x,0,3.104,1.391,1.471,.13,0xccc4b2);
    f.B(x,0,3.221,1.136,1.321,.176,0xb6a58e);
    for(const j of [-1,1]){
      const g=frame(f.pt(x,0),[j,.005*j]);
      k.skin(g,0,.643,.565,1.116,2.311,'pearl',0xf3e8da,4.171);
      g.B(0,.673,1.101,.446,.057,1.615,0x7b3934);
      for(let l=0;l<3;l++)k.raised(g,'东北门'[l],0,.718,2.228-l*.479,.338,.414,'#f2dfb4','thin');
      g.B(0,.683,.749,.457,.143,.134,ink)
    }
    f.B(s*3.21,0,.096,.531,.45,1.71,green);
    for(let j=0;j<8;j++)f.B(s*(3.02+j*.051),0,.219,.034,.584,1.463,0x48655b);
    for(let z of [.311,.911,1.584])f.B(s*3.117,0,z,.698,.657,.081,ink)
  }
  f.B(0,-.004,.071,5.72,.115,.018,0x827870);
  for(const d of [-1.701,1.749]){
    for(let j=-6;j<=6;j++)f.B(j*.447,d,.071,.409,.476,.025,0xd6bb77)
  }
  const farLines=roadInk16(k.T,name('North avenue paint'),k.mesh);
  // Distant ground beyond the wall has a continuous footpath and a
  // narrow strip of street. Neither is a second campus.
  for(const [a,b]of [[[36,473.843],[130.316,472.692]],[[130.316,472.692],[516.379,476.511]],
           [[516.379,476.511],[612.113,469.484]]]){
    const t=side(a,b),l=t.length;
    t.B(0,0,-.057,l+.239,5.433,.084,0xb5ad9f);
    t.B(0,2.631,.009,l+.34,.251,.09,0xc8bfae);
    t.B(0,8.36,-.058,l+.387,11.32,.086,0x706e6d);
    const n=Math.ceil(l/7.14);
    for(let j=0;j<n;j++)farLines.line(t,l*((j+.5)/n-.5),8.229,.029,3.657,.093,0xd1b570)
  }
  farLines.add();
  sector(name('Zhongguancun / paving and avenue'));
  for(let j=1;j<H.promenade.length;j++){
    const t=side(H.promenade[j-1],H.promenade[j]),l=t.length;
    t.B(1.349,1.15,.069,l-2.71,.451,.011,0xd6ad6e);
    for(let r of [-1,1])t.B(0,1.154+.103*r,.081,l,.026,.007,0xc19454);
    if(j!==5&&j!==6)t.B(0,2.762,.042,l,.137,.096,0xc1b9a9)
  }
  const t=side([-54.768,181.962],[-41.495,179.849]);
  for(let j=-2;j<=2;j++)t.B(-2.518,j*1.071,.081,2.544,.426,.022,0xe6ddc4);
  // Full-height paving to the entrance under the eastern overhang.
  for(const s of [-1,1]){
    const g=frames.eastFace;
    g.B(8.61*s,-1.591,.068,.166,7.04,.016,0x947f69);
    g.B(8.959*s,-1.591,.068,.419,7.04,.016,0xb4a08e);
    for(let j=0;j<6;j++)g.B(s*8.8,-5+j*1.026,.082,.54,.041,.009,0x867667)
  }
}
