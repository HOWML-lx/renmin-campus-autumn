/* Inner court of Mingde. All plan offsets below are in the local frame of
   the colonnade. Apertures, landings and steps share the navigation data. */
function buildMingdeCourt(k,tools){
  const {T,Y,frame,edge,md,shift,rod,sector,pipe,push,stretch,
    panel,caption,textTile,skin,flat,glass,windowBay,door,corners,rand,take,
    granite,cream,stone,grout,claret,red,biscuit,copper,metal,silver,shadow}=k;
  const {solid,pt,upper,bayEnd,stoneBase,parapet,openRail,glassBlade,balcony,emblems,bronze}=tools;
  const d=Y.courtyard.passage.model,e=Y.courtyard.journalism.model;
  const relief=(f,u,y,w,h,c=red)=>{
    f.B(u,.253,y,w,.887,h,c);
    skin(f,u,.701,y,w,h,'oxide');
    flat(f,u-w*.464,.709,y,w*.049,h,0xb7674b)
  };
  const label=(f,x,y,c,t,w=4.87)=>{
    caption(f,c,x,.768,y+.43,w,.678,'#b7a990');
    caption(f,t,x,.766,y+.087,w*1.17,.37,'#8f806a','Georgia')
  };
  // Aprons at the north end of each portico. The broad stone framing and
  // the basement windows read as one band behind the bicycle parking.
  function apron(f,n,h,doorAt,face){
    skin(f,0,.069,.032,f.length,h,'pearl');
    const w=f.length/n,y=4.986;
    const tint=0xc4c0b4,tone=0xbbb7ad;
    for(let i=0;i<=n;i++){
      const x=-f.length/2+i*w;
      f.B(x,.253,.008,i===n?.711:.988,.504,h-.01,tint);
      skin(f,x,.515,.016,i===n?.698:.942,h-.017,'marble');
      for(let v=.19;v<h;v+=1.224)flat(f,x,.527,v,.94,.011,0x948a80)
    }
    f.B(0,.291,h-1.083,f.length+.86,.606,1.138,tint);
    skin(f,0,.603,h-1.083,f.length+.86,1.099,'marble');
    f.B(0,.29,h-.124,f.length+.997,.772,.145,cream);
    for(let i=0;i<n;i++){
      const x=-f.length/2+(i+.5)*w,span=w-1.134;
      const entry=Math.abs(x-doorAt)<w*.53;
      if(!entry){
        windowBay(f,x,.982,span-.147,3.351,{n:5,ledge:true,shelf:true,d:.219,stonework:true,split:.51});
        f.B(x,.238,.088,span+.066,.472,.72,0xb2aa99);
        f.B(x,.386,4.37,span+.288,.56,.616,tone)
      }
      if(!entry||face==='F')
        windowBay(f,x,5.471,span-.13,h-6.734,{n:5,ledge:true,shelf:true,d:.229,stonework:true,split:.51})
    }
    if(face==='D'){
      caption(f,'D',doorAt-8.55,.767,h-.968,.966,.94,'#6f6353','Georgia');
      label(f,doorAt-5.249,h-1.03,'明德国际楼','Mingde International Building',4.543);
      label(f,f.length*.5-2.848,h-1.05,'明德国际楼','Mingde International Building',4.123);
      // The D door is in a double-height recess, with solid pale fins.
      door(f,doorAt,.195,d.thresh,d.door,4.09,{depth:0,columns:4});
      glass(f,doorAt,.239,4.472,5.557,4.355,4,3,{heavy:true,mirror:.132,c:0x5d5341});
      for(const lr of [-1,1]){
        const a=doorAt+lr*3.049;
        f.B(a,.788,.081,.521,1.43,6.658,granite);
        skin(f,a,1.513,.104,.528,6.463,'marble');
        f.B(a,1.16,.139,.753,1.163,.693,stone);
        f.B(a,1.387,5.9,.761,1.377,.583,tint)
      }
      for(let i=-4;i<=4;i++){
        const a=doorAt+i*.972;
        f.B(a,1.549,6.192,.486,2.604,.548,granite);
        f.B(a,1.437,6.589,.639,2.416,.229,cream)
      }
      f.B(doorAt,2.692,6.587,d.spanD,.392,.429,tint);
      f.B(doorAt,1.529,6.832,d.spanD,2.46,.113,0x8b938b);
      textTile(f,'D',doorAt+3.045,1.541,2.087,.416,.314,'#ece3d0','#393d39')
    }else{
      door(f,doorAt,.224,e.riser,e.door,4.046,{depth:0,columns:6});
      f.B(doorAt,1.516,4.972,e.width,3.023,.659,granite);
      skin(f,doorAt,3.036,4.988,e.width,.667,'pearl');
      f.B(doorAt,1.788,4.848,e.width+.344,2.764,.155,stone);
      for(let j=-3;j<=3;j++){
        f.B(doorAt+j*1.153,1.741,4.823,.236,.244,.049,0x655b4b);
        f.B(doorAt+j*1.153,1.741,4.807,.176,.188,.032,0xffedc4)
      }
      for(const a of [-1,1]){
        f.B(doorAt+a*3.853,.31,.24,.587,.666,3.91,tint);
        for(let j=0;j<3;j++){
          f.B(doorAt+a*3.854,.667,1.64+j*.47,.611,.065,.361,0xc9ae7d);
          for(let n=0;n<3;n++)flat(f,doorAt+a*3.854,.706,1.707+j*.47+n*.097,n? .462:.322,.019,0x754c38)
        }
      }
      caption(f,'F',doorAt-11.74,.768,h-.998,.923,.884,'#8f856d','Georgia');
      label(f,doorAt+7.394,h-1.114,'明德新闻楼','Mingde Journalism Building',4.228)
    }
  }
  sector('Mingde - D stone entrance, academic offices and west return');
  const iw=edge(-58.42,18.74,-58.42,70.46),ind=edge(-58.42,36.57,-58.42,69.112);
  upper(edge(-58.42,20.06,-58.42,68.69),6,d.base,d.high,7,{split:4,small:2,ribs:1.067});
  // A slender return with single windows before the lower classroom wing.
  for(let i=0;i<7;i++){
    const h=d.base+.692+i*3.964;
    windowBay(iw,25.01,h,.831,2.061,{n:1,ledge:i%2===0,depth:.13,mirror:.148})
  }
  const intdoor=d.entry-(36.57+69.112)*.5;
  apron(ind,4,d.base,intdoor,'D');
  const itr=edge(-58.42,18.74,-58.42,36.57);
  stoneBase(itr,2,d.base,{lo:4.759,n:2});
  itr.B(0,.291,4.089,17.838,.727,.741,cream);
  const intStreet=edge(-77.24,74.09,-77.24,18.74);
  upper(intStreet,7,d.base,d.high,7,{small:2,split:3,air:true,ribs:.904});
  stoneBase(edge(-77.24,74.09,-77.24,36.57),5,d.base,{n:2,doors:[1]});
  const dex=edge(-77.24,36.57,-77.24,18.74);
  stoneBase(dex,2,d.base,{lo:4.759,n:2});
  dex.B(0,.247,4.089,dex.length,.578,.672,cream);
  for(const [x1,x2,end,start,h]of [[-77.24,-58.42,36.57,18.74,4.759],[55.44,74.74,35.883,18.74,9.283]]){
    for(const index of [-1,1]){
      const f=index===1?edge(x1,end,x2,end):edge(x2,start,x1,start);
      skin(f,0,.059,.024,f.length,h-.012,'pearl');
      f.B(0,.047,.009,f.length,.128,.171,grout);
      if(index===1){
        glass(f,-1.7,.126,.032,2.03,2.896,2,1,{heavy:true,door:true,mirror:.107});
        if(h>6)for(const j of [-1,1])windowBay(f,5.32*j,5.553,1.245,1.87,{n:2,stonework:true})
      }
      if(h>6){
        f.B(0,.117,4.487,f.length,.396,.239,granite);
        for(let j=-2;j<=2;j++)f.B(j*3.84,.078,.049,.271,.177,8.781,0xc1b8a6)
      }
      for(let i=0;i<5;i++){
        const u=(i-2)*3.342;
        f.B(u,.158,2.841,.342,.228,.22,0x82786d);
        f.B(u,.228,2.833,.277,.194,.137,0xe5d6ae)
      }
    }
  }
  const low=edge(-58.42,70.46,-35.03,70.46);
  bayEnd(low,6,d.annex,4,{doors:[2,3],ribs:.676});
  for(let i=0;i<3;i++)low.B(1.763,.581+i*.411,.026,6.17,.46,.302-.097*i,granite);
  bayEnd(edge(-35.03,87.53,-58.42,87.53),5,d.annex,4,{air:true});
  bayEnd(edge(-35.03,70.46,-35.03,87.53),4,d.annex,4,{ribs:.59});
  for(let j=0;j<7;j++)solid(-30.57,71+j*2.179,13.307,9.53,.359,.445,0x743331);
  const intlTail=edge(-58.42,84.86,-71.37,84.86);
  bayEnd(intlTail,2,d.high,10,{ribs:.83});
  bayEnd(edge(-71.37,74.09,-77.24,74.09),1,d.high,10,{ribs:.759});
  bayEnd(edge(-71.37,84.86,-71.37,74.09),2,d.high,10,{ribs:.765,air:true});
  const drum=Y.houses.find(h=>h.key==='international').volumes.find(v=>v.tag==='drum');
  corners(drum.foot,(f,i)=>{
    for(let j=0;j<10;j++){
      const h=.875+j*3.841;
      if(i%4!==3)glass(f,0,.044,h,f.length-.048,2.542,1,1,{bar:.047,mirror:.321,split:.67});
      f.B(0,.038,h-.122,f.length+.058,.217,.101,0xa58570)
    }
    f.B(0,0,d.tower-.36,f.length+.084,.76,.364,cream)
  });
  const [rotS,rotR]=md(-67.16,84.91);
  rod(rotS,rotR,d.tower,.128,4.45,0x686965);
  for(let i=0;i<24;i++){
    const t=i*Math.PI/12;
    pipe(pt(-67.16,84.91,d.tower+.818),pt(-67.16+4.72*Math.cos(t),84.91+4.72*Math.sin(t),d.tower+.09),.064,0xd7d7ca)
  }

  // The left serif is F in the SICSS still and W at 25:18.
  sector('Mingde - F stone entrance and two-bay undercroft');
  const inner=edge(55.44,68.571,55.44,35.883);
  apron(inner,4,e.cap,(68.571+35.883)*.5-e.entry,'F');
  for(const f of [edge(55.44,35.883,55.44,18.74),edge(74.74,18.74,74.74,35.883)]){
    f.B(0,.274,8.62,f.length,.73,1.883,0xbab7a9);
    skin(f,0,.645,8.625,f.length,1.818,'marble');
    f.B(0,.309,9.293,f.length,.768,.091,cream);
    f.B(0,.328,10.291,f.length+.167,.757,.18,cream);
    for(const u of [-7.699,.412,8.229]){
      f.B(u,.273,.022,1.31,.561,9.24,granite);
      skin(f,u,.56,.02,1.321,9.27,'pearl');
      f.B(u,.298,.031,1.529,.721,1.447,granite);
      f.B(u,.308,1.466,1.576,.755,.123,cream)
    }
  }
  // Three floors of paired office windows, two long bands behind balustrades,
  // one stairwell with two narrow strips of glazing and an open upper frame.
  const media=edge(55.44,68.571,55.44,19.643);
  const w=media.length/6;
  const roof=e.top-4.016;
  skin(media,0,.047,e.cap,media.length,roof-e.cap,'kiln');
  for(let j=0;j<6;j++){
    const x=w*(j-2.5),W=w-1.111;
    relief(media,x-w/2,e.cap,.998,e.top-e.cap-.074);
    for(let i=0;i<6;i++){
      const y=e.cap+i*4.327;
      if(i===5&&j!==1&&j!==2)continue;
      if(j===2){
        for(const q of [-1,1])glass(media,x+q*1.85,.143,y+.425,2.396,i===5?2.11:3.153,2,3,{mirror:.364,bar:.058,c:0x433735});
        relief(media,x,y,.761,i===5?2.94:4.33)
      }else if(i<=2){
        for(const q of [-1,1]){
          windowBay(media,x+q*1.844,y+.734,2.584,2.646,{n:3,split:.744,mirror:.332,ledge:!i});
          media.B(x+q*1.844,.119,y+2.754,2.706,.248,.128,0x8c4537)
        }
      }else{
        const t=i===5?3.18:4.367;
        balcony(media,x,y,W,t,6,{rail:j>3||j===0,out:.438,wide:true,light:j===5?0xb0a493:0x8f4d39});
        if(j===5||j===0)for(let k=0;k<4;k++)media.B(x+1.602*(k-1.5),.466,y+1.234,.048,.041,2.39,0xbbb4a2)
      }
    }
    for(let q=-3;q<=3;q++)media.B(x+q*1.017,-2.06,35.431,.143,5.396,.201,0x894732)
  }
  relief(media,media.length*.5,e.cap,.998,e.top-e.cap-.09);
  media.B(0,.244,31.582,media.length+.81,.853,.713,copper);
  skin(media,0,.68,31.582,media.length+.81,.712,'kiln');
  parapet(media,e.top,media.length+.911,.331);
  const newsOuter=edge(74.74,18.74,74.74,68.571);
  upper(newsOuter,6,e.cap,e.top,5,{small:2,ribs:1.041,air:true,split:2,pergola:true,pitch:4.323});
  stoneBase(edge(74.74,35.883,74.74,68.571),4,e.cap,{n:2,doors:[1]});
  const northStreet=edge(74.74,68.571,74.74,88.59);
  upper(northStreet,3,9.13,31.104,5,{small:2,ribs:.912,air:true,split:1});
  stoneBase(northStreet,3,9.13,{n:2,doors:[1]});
  for(const flag of [1,-1]){
    const f=edge(65.09-flag*9.622,flag>0?18.74:68.571,65.09+flag*9.622,flag>0?18.74:68.571);
    for(let j=-3;j<=3;j++)f.B(j*3.088,.076,31.89,.72,.757,4.087,red);
    parapet(f,e.top)
  }
  // Real level change at the junction of the newsrooms and the north return.
  const mediaBack=edge(66.54,98.24,39.57,98.24);
  bayEnd(mediaBack,5,26.01,7,{small:2,continuous:false,ribs:.59,air:true});
  bayEnd(edge(74.74,88.59,66.54,88.59),2,31.104,8,{ribs:.597});
  bayEnd(edge(66.54,88.59,66.54,98.24),2,26.01,7);
  bayEnd(edge(39.57,98.24,39.57,78.62),4,26.01,7,{ribs:.71,air:true});
  const eastLow=edge(34.9,70.12,51.94,70.12);
  bayEnd(eastLow,4,16.47,4,{doors:[1],ribs:.69});
  glassBlade(edge(51.94,70.12,51.94,78.62),7.78,.437,15.42,5,8,2);
  const elbow=edge(51.94,78.08,55.44,78.08);
  for(let n=0;n<4;n++)windowBay(elbow,0,.85+3.911*n,1.977,2.537,{n:2});
  const crown=edge(39.57,78.62,55.44,78.62);
  upper(crown,3,16.47,26.01,2,{end:true,ribs:.669});
  upper(edge(55.44,78.62,55.44,68.571),2,16.47,31.104,4,{end:true,ribs:.769});
  for(const [x,z,r]of [[65.109,25.323,roof],[65.109,43.956,roof],[65.109,59.822,roof],[-67.441,26.524,d.high],[-67.441,42.529,d.high],[-67.441,61.832,d.high]]){
    solid(x,z,r+.019,4.86,7.14,.374,0x866456);
    for(let i=-2;i<=2;i++){
      solid(x,z+i*1.214,r+.381,3.34,1.137,.632,0xb6aaa1);
      for(const t of [-.893,.893]){
        const [a,b]=md(x+t,z+i*1.214);
        rod(a,b,r+1.006,.095,.439,0x5a5a50);
        rod(a,b,r+1.088,.039,.153,0xa5aa9c)
      }
    }
  }

  sector('Mingde Hall - nine stone columns and deeply inset glazing');
  const front=edge(-24.27,60.18,13.39,60.18),xc=-5.44,marble=0xddd5c3;
  glass(front,0,.083,d.floor,37.66,d.soffit-d.floor,27,11,{mirror:.125,c:0x282723,bar:.078,heavy:true,continuous:true});
  for(let i=-3;i<=3;i++){
    const u=i*4.177;
    glass(front,u,.236,1.37,4.146,2.969,4,1,{door:true,heavy:true,c:0x463a2e});
    for(const lr of [-1,1])front.B(u+lr*1.779,.344,1.434,.058,.088,2.91,0x534c42)
  }
  solid(xc,58.727,.018,37.666,3.108,1.344,0xcfc4b6);
  for(let j=-13;j<=13;j++)solid(xc+j*1.395,58.709,1.365,.011,2.972,.003,0x777065);
  for(const [x,z]of Y.supports.find(o=>o.key==='hall').grid){
    const [s,r]=md(x,z);
    for(const [y,h,w,c]of [[1.348,.138,.779,stone],[1.487,.103,.736,cream],[1.59,d.soffit-1.81,.681,marble],
       [d.soffit-.227,.146,.699,marble],[d.soffit-.116,.106,.753,granite]])rod(s,r,y,h,w,c);
    for(let i=0;i<12;i++){
      const y=2.287+i*1.078;
      rod(s,r,y,.015,.685,0xaba290);
      rod(s,r,y+.016,.012,.687,0xf3e9d5)
    }
    for(let i=0;i<6;i++){
      const t=i*Math.PI/3;
      rod(s+.679*Math.cos(t),r+.679*Math.sin(t),1.63,d.soffit-1.92,.006,0xb7ad9a)
    }
  }
  const surround=edge(-26.26,56.64,27.12,56.64);
  for(const [x,w]of [[-25.265,1.989],[26.336,1.568]]){
    skin(surround,x-.43,.066,.051,w,d.soffit,'oxide');
    solid(x,54.22,.048,w,4.82,1.296,granite)
  }
  skin(surround,0,.066,d.soffit,53.38,d.roof-d.soffit,'oxide');
  surround.B(0,0,d.roof-.066,53.43,.32,.096,0xac7966);
  surround.B(0,-1.726,d.soffit-.039,49.817,3.491,.053,stone);
  for(let j=0;j<26;j++){
    const x=d.hall_axis+(j-10)*d.pitch*.5;
    if(x>25.25||x< -24.24)continue;
    solid(x,58.42,d.soffit-.332,.362,3.341,.311,0xbeb9ac);
    if(j%2)solid(x,58.367,d.soffit-.349,.231,.489,.057,0xf1dfc1)
  }
  openRail(surround,0,-.449,d.roof,52.968,38,metal);
  // Fixed artwork in the place of the varying LED content seen in the walk.
  const billboard=edge(13.39,58.08,25.552,58.08);
  const bh=d.width*9/16,bu=d.screen-19.471;
  skin(billboard,0,.038,2.108,billboard.length,12.689,'oxide');
  billboard.B(0,.158,2.159,billboard.length,.433,.164,0x8f4c38);
  billboard.B(0,.158,12.858,billboard.length,.416,.262,granite);
  billboard.B(bu,.253,d.display-.369,d.width+.616,.542,bh+.629,0x42312d);
  billboard.B(bu,.516,d.display-.107,d.width+.176,.058,bh+.187,0xa5a098);
  billboard.B(bu,.529,d.display-.053,d.width+.113,.048,bh+.095,0x2e282c);
  const poster=paper(1024,548);
  const grd=poster.createLinearGradient(0,0,950,512);
  grd.addColorStop(0,'#541529');grd.addColorStop(.53,'#982627');grd.addColorStop(1,'#df7444');
  poster.fillStyle=grd;poster.fillRect(0,0,1024,548);
  campusType.seal(poster,'#e9e6d8','',40,40,88);
  poster.fillStyle='#f8ebc7';poster.font='bold 32px "Microsoft YaHei"';campusType.onBoard(poster,'中国人民大学',149,93);
  poster.font='bold 118px "STXingkai","KaiTi",serif';campusType.onBoard(poster,'明 德 堂',69,336);
  poster.font='28px Georgia';campusType.onBoard(poster,'M I N G D E    H A L L',77,427);
  poster.strokeStyle='#efb670';poster.lineWidth=2;
  for(let j=0;j<22;j++){
    poster.beginPath();poster.moveTo(490+j*4,548);poster.quadraticCurveTo(694+j*12,256,1024,149-j*6);poster.stroke()
  }
  panel(billboard,'明德堂海报',poster,bu,.578,d.display,d.width,bh);
  const corner=edge(27.12,60.18,34.92,60.18);
  skin(corner,0,.031,.082,7.8,d.roof-.11,'kiln');
  glass(corner,.088,.123,.137,6.78,4.859,7,3,{bar:.106,c:0x43332c,heavy:true,mirror:.108});
  corner.B(-.286,.247,.112,1.247,.51,5.044,0x904433);
  corner.B(0,.158,5.113,7.823,.512,.397,copper);
  // Jointed sidewalls of the stairs and two specimen pines.
  const planter=(a,b,lo,hi,tree,h=1.473)=>{
    const w=b-a,z=(hi+lo)/2,x=(a+b)/2,r=hi-lo;
    solid(x,z,.018,w,r,h-.071,0xb6ac96);
    solid(x,z,h-.052,w+.043,r+.042,.116,0xd9cdb3);
    const f=edge(a,lo,b,lo);
    skin(f,0,.016,.051,w,h-.089,'pearl');
    const n=Math.round(w/1.249);
    for(let j=1;j<n;j++)flat(f,w*(j/n-.5),.024,.042,.016,h-.121,grout);
    for(const t of [a,b])for(let j=1;j<4;j++)solid(t,lo+r*j/4,.073,.029,.017,h-.131,grout);
    if(!tree)return;
    solid(x,z,h+.066,w-.32,r-.32,.033,0x514936);
    const [s,q]=md(x,z);
    const bud=new T.IcosahedronGeometry(1,1);
    let root=[s,q,h+.121];
    for(let j=0;j<5;j++){
      const next=[s+Math.cos(j*1.66)*.154,q+Math.sin(j)*.123,h+.582+j*.449];
      pipe(root,next,.149-.016*j,0x574339);
      root=next;
      for(let i=0;i<3;i++){
        const th=i*2*Math.PI/3+j*2.328,b=1.052-j*.19;
        const t=[s+Math.cos(th)*b,q+Math.sin(th)*b,root[2]+rand()*.206];
        pipe(root,t,.047,0x614637);
        for(let n=0;n<4;n++){
          const size=.267+rand()*.196;
          push(bud,take([0x4e612e,0x394b2b,0x405632,0x2e482e]),[t[1]+(rand()-.5)*.546,t[2]+rand()*.194,-t[0]+(rand()-.5)*.561],[size,.156+rand()*.112,size])
        }
      }
    }
    bud.dispose()
  };
  planter(-26.47,-22.236,51.57,56.73,false);
  planter(-17.34,-13.19,51.43,55.89,true);
  planter(15.408,18.989,51.54,55.59,true);
  planter(13.387,18.989,55.579,58.036,false,1.308);
  const ramp=k.sheet('trim').face,hx=x=>1.344-1.282*(x-18.98)/15.86;
  for(const z of [51.56,54.55,57.46]){
    ramp([pt(18.98,z,.03),pt(34.84,z,.03),pt(34.84,z,hx(34.84)),pt(18.98,z,hx(18.98))],granite,null,z>57);
    for(let i=0;i<21;i++){
      const x=18.98+i*.793,[s,r]=md(x,z);
      rod(s,r,hx(x),.923,.032,silver);
      rod(s,r,hx(x),.11,.059,0x848a7e);
      if(z<52)solid(x,z,hx(x)*.01+.029,.029,.062,hx(x)-.05,0x988c79)
    }
    for(const y of [.514,.907])pipe(pt(18.98,z,hx(18.98)+y),pt(34.84,z,hx(34.84)+y),.061,0xbbc1be)
  }
  ramp([pt(18.98,51.56,1.344),pt(34.84,51.56,.062),pt(34.84,57.46,.062),pt(18.98,57.46,1.344)],granite);
  planter(-29.89,-26.213,62.146,67.67,false,1.327);
  for(let i=0;i<9;i++)solid(-28.026,58.702+i*.402,.022,3.682,.417,.145*(i+1),granite);
  for(const x of [-29.789,-26.464]){
    for(let i=0;i<=5;i++){
      const [s,r]=md(x,62.47+.972*i);
      rod(s,r,1.359,1.077,.042,silver)
    }
    for(const y of [1.76,1.89,2.41])pipe(pt(x,62.449,y),pt(x,67.417,y),.063,silver)
  }

  sector('Mingde Hall - returns, backstage and fly tower');
  for(const east of [-1,1]){
    const X=east>0?34.92:-26.26;
    const q=east>0?edge(X,60.18,X,93.03):edge(X,93.03,X,56.64);
    skin(q,0,.054,.051,q.length,d.roof-.131,'oxide');
    const n=east>0?8:9,W=q.length/n;
    for(let j=0;j<n;j++){
      const u=-q.length/2+W*(j+.5);
      if((j!==n-1||east>0)&&j!==0){
        glass(q,u,.106,8.49,W-1.067,d.roof-10.004,3,4,{mirror:.112,bar:.067,c:0x342d2b});
        if(east<0&&j===n-2)door(q,u,.212,1.375,2.703,3.54,{depth:.88});
        else windowBay(q,u,1.598,W-1.078,4.526,{n:3,m:3,mirror:.102,split:.643});
        if(east>0||j<n-2)q.B(u,.329,6.717,W-1.064,.932,.359,0xa88c76)
      }
      for(const [y,h]of [[.095,6.752],[8.36,7.185]]){
        q.B(u-W/2,.298,y,.978,.959,h,0x864235);
        skin(q,u-W/2,.794,y,.984,h,'oxide')
      }
    }
    q.B(0,.487,6.831,q.length+.08,.753,1.579,0x853c31);
    skin(q,0,.878,6.831,q.length,1.58,'oxide');
    if(east>0)door(q,6.315,.593,.106,3.164,3.013,{depth:1.263});
    parapet(q,d.roof);
    openRail(q,0,-.273,d.roof,q.length-.097,25,metal)
  }
  const backhall=edge(34.92,93.03,-26.26,93.03);
  skin(backhall,0,.055,.035,61.18,d.roof-.044,'oxide');
  for(let j=0;j<14;j++){
    const u=(j-6.5)*4.332;
    if(j>1&&j<5)continue;
    backhall.B(u,.156,.126,.62,.639,15.871,claret);
    if(j===0||j===6||j===11)backhall.post(u,.559,.25,15.91,.067,0x7b5140);
    for(const y of [1.501,11.648]){
      if(y<2&&(j===10||j===9))continue;
      windowBay(backhall,u+2.021,y,2.316,2.459,{n:2,mirror:.146})
    }
    backhall.B(u,.372,7.16,4.23,.524,.327,0x955844)
  }
  bayEnd(edge(25.67,95.49,12.79,95.49),3,19.73,5,{doors:[1],ribs:.58});
  door(backhall,14.517,.689,.109,4.57,3.86,{columns:4});
  parapet(backhall,d.roof);
  openRail(backhall,0,-.311,d.roof,61.17,38,metal);
  for(const f of [edge(-16.84,66.71,9.28,66.71),edge(9.28,66.71,9.28,89.26),
    edge(9.28,89.26,-16.84,89.26),edge(-16.84,89.26,-16.84,66.71)]){
    parapet(f,21.71);
    const n=Math.floor(f.length/4.7);
    for(let i=0;i<n;i++){
      const u=f.length*((i+.5)/n-.5);
      f.B(u,.148,17.679,2.923,.351,2.523,0x302e28);
      for(let j=0;j<13;j++)f.B(u,.413,17.687+j*.193,2.923,.249,.084,0x8f6754)
    }
  }
  for(const lr of [-1,1]){
    const x=-3.78+lr*7.18;
    solid(x,78.01,21.736,5.042,11.754,.227,0xb09d8e);
    for(let j=-2;j<=2;j++){
      solid(x,78.01+j*2.051,21.976,4.525,1.827,.586,0xb9b9b1);
      solid(x,78.01+j*2.051,22.565,4.099,1.497,.058,0x686a61);
      for(let t=0;t<6;t++)solid(x,77.376+j*2.051+t*.245,22.626,4.142,.118,.049,0xbbbbb0)
    }
  }
}
