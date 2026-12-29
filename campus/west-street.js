/* Outside the main campus, a single public footway between the western name
   wall and the northern return. Suzhou Jie walk, Dly-OpIMYRM, 03:20–08:00.
   Decorative patterns are drawn here. No photographs are used as assets. */
function suzhouFrontage(k){
  const {T,Y,frame,side,sector,skin,facets,mesh,rod,material,push,box}=k;
  const iron=0x373b38,red=0x995244,grey=0xa6a094;
  sector('West boundary - brick and ashlar returns');
  const grille=facets(),loc=studyRandom(2712414),lamp=new T.SphereGeometry(.171,10,8);
  // One repeated transparent sheet between iron bars, including spearheads,
  // the two circle bands and the tiny bronze squares at the joints.
  const tile=painted('07 • Street ironwork',()=>{
    const g=paper(512,1024);
    g.strokeStyle='#292d29';g.lineCap='round';
    for(let i=0;i<4;i++){
      const x=64+i*128;
      for(const [y,r]of [[137,56],[893,56]]){
        g.lineWidth=10;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.stroke();
        g.fillStyle='#555449';g.fillRect(x-16,y-16,32,32)
      }
      for(const y of [75,202,829,962]){
        g.fillStyle='#706555';g.fillRect(x-14,y-21,28,42)
      }
      g.fillStyle='#373b38';g.beginPath();g.moveTo(x,5);g.lineTo(x+19,44);
      g.lineTo(x,65);g.lineTo(x-19,44);g.closePath();g.fill()
    }
    return g
  });
  for(const [b,list]of Y.boundary.entries())for(let j=1;j<list.length;j++){
    const g=side(list[j-1],list[j]),len=g.length;
    const back=b===1&&j>2,south=b===0;
    const sub=south?.099:back?.571:.382;
    const total=south?.605:back?1.037:.804;
    const height=south?2.259:back?2.522:2.439;
    const c=Math.ceil(len/(south?5.32:5.11)),run=len/c;
    const count=Math.max(4,4*Math.round((run-.33)/.753));
    const gap=(run-.352)/count;
    if(!south){
      g.B(0,0,.003,len,.396,sub,0x9c8b7a);
      for(let h=0;h<2;h++)g.B(0,0,(h+1)*sub/2,len,.414,.013,0x7e7367);
      for(let i=0;i<len/.731;i++){
        const u=i*.731-len/2;
        for(const h of [0,1])g.B(u+h*.273,0,h*sub/2,.007,.402,sub/2,0x756350)
      }
    }else g.B(0,0,.002,len,.445,sub,grey);
    g.B(0,0,sub,len,.359,total-sub,red);
    for(const d of [1,-1])skin(g,0,d*.182,sub,len,total-sub,'oxide');
    g.B(0,0,total-.036,len,.412,.071,0xae664e);
    for(const h of [total+.11,total+.237,height-.357,height-.163])g.B(0,0,h,len,.047,.036,iron);
    for(let i=0;i<c;i++){
      const mid=(i+.5)*run-len/2,left=i*run-len/2;
      const solid=south&&j===1&&i<Math.round(c*.606);
      const top=height+(south?.167:.104);
      g.B(left,0,sub,.424,.419,top-sub,red);
      for(const d of [1,-1])skin(g,left,d*.213,sub,.423,top-sub,'kiln');
      g.B(left,0,top-.079,.456,.46,.077,0x995040);
      g.B(left,0,top,.469,.48,.068,south?0xc4ab93:0xa96249);
      if(solid){
        g.B(mid,0,total,run,.288,1.831,red);
        for(const d of [1,-1])skin(g,mid,d*.149,total,run,1.831,'kiln');
        g.B(mid,0,total+1.79,run,.399,.149,0xc1b29e);
        continue
      }
      if(south&&j===1){
        const [s,r]=g.pt(left,0);
        rod(s,r,top+.069,.156,.108,iron);
        push(lamp,0xf1e9c9,[r,top+.328,-s])
      }
      for(let n=0;n<count;n++){
        const pos=left+.176+(n+.5)*gap;
        g.B(pos,0,total,.023,.025,height-total-.066,0x30332f)
      }
      const a=left+.176,v=a+run-.352,m=count/4;
      grille.face([g.pt(a,-.016,total),g.pt(v,-.016,total),g.pt(v,-.016,height),g.pt(a,-.016,height)],
        0xffffff,[[0,0],[m,0],[m,1],[0,1]])
    }
  }
  const materialRail=material('Suzhou Jie • ironwork',tile,{alphaTest:.51,side:T.DoubleSide});
  materialRail.map.wrapS=T.RepeatWrapping;materialRail.map.anisotropy=8;
  mesh('West boundary - wrought iron circles',grille.geometry(),materialRail,true,false);
  lamp.dispose();
  sector('West boundary - pavement and tree pits');
  // Follow the measured tilt of the fence instead of forcing world axes.
  const [[s0,r0],[s1,r1]]=Y.outerFront.face;
  const face=(r,x)=>[s0+(r-r0)*(s1-s0)/(r1-r0)+x,r];
  const curb=side(face(242.11,7.13),face(422.82,7.13));
  curb.B(0,0,.018,curb.length,.157,.091,0xaaa394);
  for(const [x,r]of Y.outerFront.row){
    const g=frame([x,r],[.01049,.999945]);
    for(let a of [-1,1]){
      g.B(a*.763,0,.024,.094,1.47,.1,0x918c81);
      g.B(0,a*.659,.021,1.52,.113,.102,0x9b978a)
    }
    g.B(0,0,.024,1.391,1.197,.039,0x574639);
    for(let i=0;i<22;i++){
      const u=loc()*1.251-.626,v=loc()*1.104-.55;
      g.B(u,v,.066+loc()*.004,.068,.037,.003,loc()<.48?0xac6934:0x927334)
    }
  }
  // Light ochre line of tactile tiles runs past, never through, the pits.
  for(const [p,q] of [
    [[984.27,190.37],[984.41,211.02]],[[984.61,226.08],face(242.04,4.06)],
    [face(242.04,4.06),face(424.56,4.06)]]){
    const f=side(p,q),tone=0xd2b36a;
    f.B(0,0,.028,f.length+.027,.457,.006,0xba955b);
    for(let j=-2;j<=2;j++)f.B(0,.088*j,.034,f.length,.053,.007,tone);
    for(let x=-f.length/2+.45;x<f.length/2;x+=.452)f.B(x,0,.041,.011,.445,.0016,0x9a7449)
  }
  // The crossing is over the short west drive, entirely on the footway.
  const zebra=roadInk16(k.T,'West gate • approaches',k.mesh);
  for(let i=0;i<12;i++)zebra.stripe(984.43,211.57+i*1.229,.02286,4.151,.544,0xe2dfd0);
  for(let i=0;i<10;i++)zebra.stripe(979.15+i*1.134,437.54,.02286,.536,8.934,0xe5e4da);
  zebra.add();
  // Dark metal posts at the two ends. Leave an open central walking lane.
  for(const [x,r]of Y.outerFront.posts){
    rod(x,r,.016,.607,.054,0x343839);
    for(const y of [.314,.496])rod(x,r,y,.066,.056,0xddaa37)
  }
}


// From the double passage one sees the office return and the narrow sides
// of the student residences. These are scenery only, based on the turn in
// BV1w1421i7Xj from 25:30 to 26:28. There is no route inside that district.
function jinqinReturn(k){
  const {Y,frame,sector,box,caption}=k;
  // Phase 09 replaces the dormant facades and the false ground plane.
  sector('West context - Jinqin return');
  // Segregated cycle path and the parking marker in front of the pines.
  for(const d of [0,1]){
    box(800.81+d*3.542,340.94,.031,.096,20.22,.007,0xe3ddcf);
    box(802.57,331.01+19.81*d,.032,3.57,.097,.007,0xe3ddcf)
  }
  const sign=frame(Y.cyclePost,[1,0]);
  sign.B(0,0,.027,1.08,.237,2.816,0x555351);
  sign.B(0,0,1.477,1.161,.338,1.589,0x942e38);
  caption(sign,'P',0,.188,1.963,.845,.946,'#f6f1df','Arial');
  for(const d of [-1,1])sign.B(0,d*.182,1.842,.896,.024,.036,0xe6dcca);
  for(const r of [262.68,287.13,315.67]){
    const x=802.23;
    for(let j=0;j<2;j++)box(x+(j-.5)*2.472,r,.026,.071,6.21,.003,0xe3ded9)
  }
}

// The last few metres of the return lead to a narrow residential street.
// Follow the junction and the two rows of poles in the street walk. All
// geometry beyond the footway is visual context, with no playable extension.
function suzhouJunction(k){
  const {Y,frame,side,sector,rod,box,pipe}=k;
  const grey=0x919187,ice=0xc8c8c1,iron=0x444848;
  sector('Suzhou Street - north corner and overhead lines');
  const bearing=side([985.32,438.074],[795.6,450.6]);
  bearing.B(0,-6.7,-.037,bearing.length,2.87,.095,0xb0a599);
  bearing.B(0,-7.966,.061,bearing.length,.725,.491,0x99917d);
  bearing.B(0,-7.966,.552,bearing.length,.853,.089,0xb3a899);
  for(let i=0;i<135;i++)bearing.B((i-67)*1.404,-7.966,.057,.022,.749,.497,0x746e63);
  const n=studyRandom(889329);
  for(let j=0;j<151;j++){
    bearing.B((j-75)*1.236,-8.117,.635,1.335,1.311,.332+.211*n(),n()>.75?0x697b39:0x485f34)
  }
  const light=0xded7c5;
  for(const [i,row]of Y.outerFront.backdrop.entries()){
    for(const [j,[s,r]]of row.entries()){
      rod(s,r,.013,10.477,.147,grey);
      rod(s,r,.032,.782,.226,0x595956);
      for(let m=0;m<3;m++)rod(s,r,.136+m*.227,.088,.231,0xdfa94d);
      const pole=frame([s,r],i?[1,0]:[0,1]);
      for(const y of [9.68,10.138]){
        pole.B(0,0,y,3.478,.149,.083,iron);
        for(const a of [-1.436,-.61,.61,1.436])pole.B(a,0,y+.08,.098,.123,.161,0x595959)
      }
      if(j===0)continue;
      const [x,z]=row[j-1];
      for(let m=0;m<5;m++){
        const pt=t=>{
          const dx=(m-2)*.72,c=.672-.029*m;
          const h=(m>1?10.38:9.887)-4*c*t*(1-t);
          return [x+(s-x)*t+(i?dx:0),z+(r-z)*t+(i?0:dx),h]
        };
        for(let k=0;k<7;k++)pipe(pt(k/7),pt((k+1)/7),.021,0x363937)
      }
      if(i)continue;
      pipe([s+3.59,r-.67,7.807],[s+3.59,r-3.706,8.752],.065,grey);
      rod(s+3.59,r-.67,.02,7.88,.107,grey);
      box(s+3.59,r-3.526,8.638,.399,1.221,.083,light)
    }
  }
  const crossing=roadInk16(k.T,'Suzhou Street • crossing',k.mesh);
  for(let j=0;j<22;j++)crossing.stripe(989.63+1.185*j,429.94,.013,.594,4.07,0xe7dfd5);
  crossing.add();
  for(const [x,z,sideOfStreet]of [[991.16,424.97,1],[1011.76,440.6,-1]]){
    rod(x,z,.021,7.667,.139,0x545956);
    rod(x,z,.021,.946,.241,iron);
    const over=side([x,z],[x+sideOfStreet*8.251,z]);
    over.B(0,0,7.551,8.32,.196,.185,iron);
    over.B(3.151,0,7.176,2.557,.294,.811,0x343739);
    for(let j=-1;j<=1;j++){
      const [s,r]=over.pt(3.155+j*.79,0);
      pipe([s,r-.171,7.594],[s,r+.171,7.594],.168,j===1?0xab4b34:0x1b3037)
    }
  }
  // Contrasting red masonry, limestone bands and the blue-glass return
  // across the road are read through the last gap in the canopy.
  const frontage=side([962.7,468.09],[922.96,467.02]);
  for(let j=0;j<7;j++)frontage.B(0,.048,j*24.37/7,frontage.length,.647,.277,j%3?ice:0x994f45);
  for(let j=-4;j<=4;j++){
    frontage.B(j*4.613,.122,.374,.537,.696,23.978,j%4?0xa05b52:0xd1c4b2)
  }
  for(const [q1,q2] of [
    [[974.64,478.17],[969.21,478.02]],[[969.21,478.02],[962.7,468.09]],
    [[974.16,496.05],[974.64,478.17]],[[977.36,496.15],[974.16,496.05]]]){
    const a=side(q1,q2);
    for(let i=-1;i<=1;i+=2)a.B(i*a.length*.47,0,0,.851,.791,24.412,0xa85448);
    for(const h of [4.75,8.99,23.09,23.8])a.B(0,0,h,a.length+.226,.697,.247,0xdae0d5)
  }
  const red=side([1087.99,458.47],[1034.18,457.17]);
  for(const v of [red,side([1025.01,451.35],[1025.92,431.3]),side([1025.92,431.3],[1039.86,431.67]),
               side([1039.86,431.67],[1039.23,445.23]),side([1039.23,445.23],[1088.34,447.11])]){
    for(const h of [1.43,3.311,7.479,18.73,19.26])v.B(0,0,h,v.length+.561,.739,.273,0xd4c3ae)
  }
}

function suzhouPlanting(k,leaf){
  // Same procedural boxwood atlas as in the garden. Short autumn clusters
  // on a hedge, with gaps through which the two brick wings can be seen.
  const {Y,side,pipe,sector}=k;
  sector('West boundary - clipped verge');
  const f=side(...Y.outerFront.face),n=studyRandom(4487427);
  const half=f.length/2;
  const step=.509;
  for(let j=0;j<2;j++){
    const d=j?1.96:.84;
    for(let u=-half+14.82;u<half-8.53;u+=step){
      const h=.546+n()*.242;
      const v=n()<.74?3:j?0:7,tone=n()<.54?0xbebfa4:0xe5e5c4;
      for(let i=0;i<3;i++){
        const [x,z]=f.pt(u+n()*.21,-d+(n()-.5)*.447);
        const a=(i===0?.464:1.64)+n()*.729;
        leaf([x,z,.087],.464*Math.cos(a),.464*Math.sin(a),h+.17*n(),v,tone,.2)
      }
      const [x,z]=f.pt(u,-d+.353);
      leaf([x,z,h-.15],0,.473,.938,v,0xe2e6db,.121,true)
    }
  }
  for(let i=0;i<32;i++){
    const u=-half+15.58+i*5.147;
    const d=.844+n()*.24,H=1.421+n()*.724;
    const foot=f.pt(u,-d,.043);
    for(const j of [-1,0,1]){
      const stem=f.pt(u+j*.47,-d+n()*.232,H*.695);
      pipe(foot,stem,.031,0x685345);
      for(let z=0;z<5;z++){
        const [x,y]=f.pt(u+j*.529+n()*.329,-d-.231+n()*.602);
        const a=n()*3.14;
        leaf([x,y,H*.484+n()*.353],.577*Math.cos(a),.577*Math.sin(a),.869+n()*.494,i%7?3:1,0xd3d6c5,.22)
      }
    }
  }
}

// The tall buildings behind the auditorium form a fairly distinctive
// silhouette through the main colonnade. No ground routes on this side.
function northSilhouettes(k){
  const {Y,frame,box,sector,flat,rod,skin}=k;
  const sand=0xcda888,ice=0xedd9bb,marl=0xbc7a63,sienna=0xa35d4f,plum=0x814a3a,pearl=0xd6ccb5;
  const rand=studyRandom(571168);
  function mullions(f,x,d,z,w,h,n,m,transoms=true){
    const ww=w/n,hh=h/m;
    for(let j=0;j<m;j++){
      for(let i=0;i<n;i++){
        const u=x+(i+.5-n*.5)*ww;
        flat(f,u,d,z+hh*j,ww-.1,hh-.138,rand()>.22?(rand()>.5?0x345770:0x547188):0x87a0b1)
      }
      if(transoms)flat(f,x,d+.013,z+(j+.759)*hh,w,.087,ice)
    }
  }
  {
    const [s,r,h,gap]=Y.skyline.glass.o;
    sector('Distant skyline - bronze fins and glazed crown');
    const f=frame([s,r],[-1,0]);
    const base=23.91,w=35.04,roof=h-3.043;
    f.B(0,-11.19,base,w,22.38,roof-base,marl);
    for(const y of [33.74,45.9,roof-1.88,roof-.54,roof]){
      f.B(0,-11.216,y,w+.512,22.981,.351,ice);
      f.B(0,.233,y-.319,w+.376,.574,.218,0x925e48)
    }
    for(const i of [-1,1]){
      for(const x of [8.14,12.483,14.279]){
        const u=x*i;
        f.B(u,.025,base,1.763,.159,roof-base-.07,0x3e4f57);
        mullions(f,u,.113,base,1.72,roof-base,1,12)
      }
      f.B(i*gap*.5,.317,base,.723,.89,h-base,ice);
      f.B(i*gap*.5-.427,.428,base,.211,1.141,h-base-.72,0xa48367);
      f.B(i*gap*.5,-.89,h-2.78,.649,3.819,.884,pearl);
      const g=frame([s+i*w*.5,r+11.19],[0,-i]);
      flat(g,0,.073,base+.276,20.689,roof-base-2.34,0x7a665b);
      mullions(g,0,.095,base+.49,20.62,roof-base-3.31,8,12);
      for(let x=-4;x<=4;x++)g.B(2.481*x,.152,base,.736,.407,roof-base,marl)
    }
    flat(f,0,.031,base+.036,10.99,roof-base-.058,0x1b393a);
    mullions(f,0,.08,base+.205,10.876,roof-base-1.608,6,16);
    for(let j=0;j<3;j++)f.B(0,.411,roof-3.257+.72*j,10.987,.617,.17,0xe2c7a1);
    for(let j=-5;j<=5;j++)f.B(j*1.069,.506,roof-3.26,.18,.426,2.73,ice);
    for(let i=0;i<=24;i++){
      const t=i*Math.PI/24;
      f.B(5.51*Math.cos(t),.633,roof-4.51+1.27*Math.sin(t),.771,.77,.41,ice)
    }
    for(const j of [-1,1])f.B(j*5.682,.392,base,.641,.793,roof-base,sand);
    for(const y of [51.37,53.42])f.B(0,.296,y,11.547,.89,.36,ice);
    for(let j=-2;j<=2;j++)f.span(j*2.158-1.09,51.51,j*2.158+1.09,53.45,.86,.259,.26,ice);
    const x=s+gap*.91;
    rod(x,r+4.54,22,h-36.73,1.93,0xb89479);
    rod(x,r+4.54,h-14.731,2.27,1.579,0x554a3d);
    for(let i=0;i<7;i++)rod(x,r+4.54,h-12.46+i*.181,.191,1.69*Math.sqrt(1-(i/7)**2),i<2?pearl:0x8a7854)
  }
  {
    const [s,r,h,w]=Y.skyline.red.o;
    sector('Distant skyline - stepped apartment facade');
    const f=frame([s,r],[-1,0]);
    f.B(0,-21.749,.052,36.81,29.42,h-7.12,sienna);
    for(const [offset,d,ww,cut]of [[0,0,11.1,0],[-9.91,-2.65,9.18,2.38],[9.91,-2.65,9.18,2.38],
        [-16.11,-5.14,4.36,8.61],[16.11,-5.14,4.36,8.61]]){
      const high=h-cut;
      f.B(offset,d-6,.033,ww,12,high-.05,marl);
      f.B(offset,d-5.883,high-.637,ww+.23,12.3,.611,pearl);
      f.B(offset,d+.22,high-1.301,ww,.816,.196,sand);
      for(const i of [-1,1])f.B(offset+i*ww*.421,d+.136,.21,.512,.341,high-1.09,sienna);
      const n=cut>5?2:cut?4:6;
      const dy=(high-2.41)/Math.round(high/3.2);
      const rows=Math.round(high/3.2);
      for(let j=0;j<rows;j++){
        const y=.79+dy*j;
        flat(f,offset,d+.076,y,ww*.765,2.266,0xd6cccc);
        mullions(f,offset,d+.126,y+.144,ww*.747,2.039,n,1,false);
        if(j%4===0||j===rows-1){
          f.B(offset,d+.176,y-.407,ww+.1,.342,.362,pearl);
          f.B(offset,d+.207,y+1.289,ww*.744,.163,.131,pearl)
        }
      }
      if(Math.abs(offset)>15){
        const i=Math.sign(offset),q=frame([s-i*18.416,r+21.753],[0,i]);
        flat(q,0,.024,.012,28.687,high-1.22,0xa4766a);
        mullions(q,0,.063,1.531,26.46,high-4.13,8,18,false);
        for(let i=-4;i<=4;i++)q.B(3.33*i,.118,.128,.824,.344,high-1.06,marl)
      }
    }
    const rear=frame([s,r+36.462],[1,0]);
    mullions(rear,0,.036,1.715,34,h-10.317,14,18,false);
    for(let i=-7;i<=7;i++)rear.B(i*2.437,.081,1.21,.552,.232,h-8.79,marl);
    f.B(0,-25.61,h-7.156,12.779,14.863,2.051,0x9e887d)
  }
  {
    const [s,r,h,w]=Y.skyline.arch.o;
    sector('Distant skyline - east pediment');
    const f=frame([s,r-.55],[-1,0]);
    f.B(0,0,.098,w,.554,h-2.066,0xc3aa8c);
    for(const i of [-1,1]){
      f.B(i*9.453,.244,.131,9.111,.636,h-2.42,marl);
      mullions(f,i*9.453,.592,1.06,8.231,h-4.055,4,14);
      for(let j=0;j<14;j++)f.B(i*9.453,.594,1.86+j*3.117,8.34,.34,.353,pearl)
    }
    f.B(0,.12,h-14.41,11.61,.621,14.41,ice);
    mullions(f,0,.594,h-14.171,8.116,11.596,4,6);
    for(let i=0;i<23;i++){
      const a=Math.PI*i/22;
      f.B(4.24*Math.cos(a),.996,h-4.77+2.892*Math.sin(a),.751,.75,.68,pearl)
    }
  }
}
