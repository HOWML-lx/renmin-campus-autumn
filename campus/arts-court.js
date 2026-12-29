/* The shared block turns twice before the art-school entrance. The high
   ribbon corner looks southeast, the entrance and hall both look north. */
function createArtsCourt(k){
  const {frames:{arts:A},elevation,extent,sector,shell,school,apron,raised,seal,doorSet,canopyLight,
    frame,side,skin,sheet,flat,rim,ribbon,cap,shadeBand,glass,condenser,down,course,
    roofUnit,chill,choice,rand,pipe,granite,steel,edge,shadow,dark,oxide,sash,bar}=k;
  const silk=0xd8d1c2,stone=0xafa89c,blue=0x335963,deep=0x244a41;
  const view=(...args)=>elevation(A,...args);
  // A set of dark strip windows interrupted by heavier cast reveals. These
  // return around the corners instead of ending in a continuous painted band.
  function schoolWing(f,h,floors,w=4.13,slats=false){
    const l=f.length,storey=(h-.76)/floors,N=Math.max(1,Math.round((l-.54)/w)),pitch=(l-.64)/N;
    skin(f,0,.031,.12,l,h-.12,slats?'mica':'pearl',slats?0xefeae5:0xf8f2ed,4.28);
    f.B(0,.122,.007,l+.092,.274,.56,0x888477);
    for(let j=0;j<floors;j++){
      const y=.982+j*storey,opening=Math.min(1.928,storey-.98);
      for(let i=0;i<N;i++){
        const x=pitch*(i-(N-1)/2),width=pitch-(i%3===0?.543:.31);
        ribbon(f,x,.095,y,width,opening,Math.round(width/1.24),{trim:0x39494c,split:.79,lip:.176,mirror:.32+rand()*.125});
        if(j>0&&i%4===1&&rand()<.62)condenser(f,x-.84,.171,y-.728);
        if(!j&&width>2.3)for(let m=0;m<3;m++)flat(f,x,.172,y+.13+.16*m,width,.02,0x657173)
      }
      if(j===floors-1&&!slats)continue;
      const v=y+opening+.19,z=storey-opening-.286;
      shadeBand(f,0,.411,v,l+.286,z,.32,slats?'mica':'pearl');
      if(slats){
        for(let b=0;b<13;b++)flat(f,0,.437,v+.067+b*(z-.089)/13,l+.276,.033,0x5e605c);
        for(let t=0;t<=N*2;t++)flat(f,l*(t/(N*2)-.5),.446,v,.04,z,0xb7b4a7)
      }
    }
    shadeBand(f,0,.527,h-.812,l+.624,.86,.618,'pearl');
    f.B(0,.281,h+.036,l+.856,.772,.128,silk);
    if(l>8)for(const q of [-1,1])down(f,q*(l/2-.332),h-.814,.511)
  }
  function stripes(f,N,kind,yOff=.97){
    const l=f.length,w=l/N,top=15.03;
    skin(f,0,.034,.09,l,top,'marble',0xeae5e0);
    for(let i=0;i<4;i++){
      const y=yOff+i*3.537,open=i?1.632:1.91;
      for(let j=0;j<N;j++){
        const x=w*((j+.5)-N/2);
        ribbon(f,x,.109,y,w-.313,open,Math.ceil(w/1.49),{lip:.106,trim:0x404e4d,split:.805,mirror:i?.38:.264});
        if(i>0&&kind==='back'&&(i+j)%5===0)condenser(f,x+w*.212,.386,y-.708)
      }
      if(i!==3){
        shadeBand(f,0,.486,y+open+.16,l+.109,3.537-open-.235,.39,'pearl',0xf8f8f2);
        f.B(0,.371,y+open+.082,l+.316,.588,.14,0xafa89e)
      }
    }
    shadeBand(f,0,.57,13.609,l+.42,1.66,.51,'marble',0xd7d5cd);
    f.B(0,.319,15.232,l+.85,.962,.171,0xded8c9)
  }
  // At the setback on the car court the three masonry screens bridge
  // recessed glass. The short wall immediately behind them is a return.
  function screen(f,len,signage){
    const n=Math.max(2,Math.ceil(len/1.4));
    for(let j=0;j<3;j++){
      const y=j*4.67;
      ribbon(f,0,.09,y+.32,len-.19,4.248,n,{trim:deep,bar:.069,mirror:.42,lip:.165,split:.654});
      if(!j)for(let i=0;i<3;i++){
        const v=.1+i*1.343;
        shadeBand(f,0,.967,v,len+.09,1.009,.919,'marble');
        course(f,0,.98,v,len,1.009,1.36)
      }
      if(j)shadeBand(f,0,.867,y-.091,len+.858,1.008,.844,'marble')
    }
    shadeBand(f,0,.83,13.855,len+.86,1.331,.759,'marble');
    f.B(0,.563,15.17,len+1.256,1.32,.195,silk);
    if(signage)artPanel(f)
  }
  function artPanel(f){
    // Changeable posters are kept abstract. The permanent school name and
    // the multicolour slogan are all raised, including the school emblem.
    const x=-.1,y=5.12,w=7.21;
    f.B(x,.979,y-.08,w+.09,.231,2.752,0xb1b6b2);
    f.B(x,1.112,y,w,.063,2.59,0xefeee5);
    seal(f,'艺术学院展板 · 校徽',x-1.69,1.161,y+1.561,.774,'#921e32','');
    raised(f,'中国人民大学',x-1.69,1.169,y+1.058,2.73,.534,'#802338');
    raised(f,'RENMIN UNIVERSITY OF CHINA',x-1.69,1.169,y+.893,2.354,.168,'#772636','Georgia');
    raised(f,'艺术学院',x-1.69,1.169,y+.421,1.624,.423,'#344244');
    raised(f,'SCHOOL OF ARTS',x-1.69,1.168,y+.224,1.767,.154,'#414a47','Georgia');
    const cols=['#18799a','#ad3658','#328778','#ad3658','#20817a','#26649a'];
    for(const [i,c]of Array.from('为人民而艺术').entries()){
      const a=x+1.745+(.901*(i%3-1)),v=y+(i<3?1.365:.487);
      raised(f,c,a,1.175,v,.965,1.174,cols[i],'SimHei,"Microsoft YaHei"');
      flat(f,a,1.159,v+.052,.726,.051,[0xc3464f,0x3f8d86,0x305783][i%3])
    }
    raised(f,'ARTS FOR THE PEOPLE',x+1.752,1.176,y+.17,2.755,.247,'#35424d','sans')
  }
  shell('gallery',4.47,15.04);
  sector('12 / Arts · bent studio wing');
  stripes(view(-36.91,44.02,.11,44.02),8,'back');
  stripes(view(-36.93,18.89,-36.92,44.02),5,'street');
  stripes(view(.05,18.89,-36.93,18.89),8,'square');
  for(const x of [-35.67,-18.37,-1.06]){
    A.B(x,44.29,.09,.746,.623,15.127,silk);
    A.B(x,18.63,.09,.769,.684,15.121,stone)
  }
  // Detail the north-facing and west returns separately. The deep column
  // at each break lets the facades read from the pavement as well as above.
  const north=view(0,44.02,17.74,44.02);
  schoolWing(north,19.64,5,4.16,true);
  schoolWing(view(17.74,44.02,17.73,40.88),19.64,5,3.3,true);
  schoolWing(view(17.73,40.88,32.3,40.9),19.64,5,3.9,false);
  const corner=view(32.3,40.9,32.29,25.18);
  skin(corner,0,.031,.08,15.72,19.51,'marble',0xf3f2ed);
  for(let j=0;j<4;j++){
    const y=1.09+4.577*j;
    ribbon(corner,3.82,.11,y,6.43,2.591,5,{mirror:.412});
    if(j>1)ribbon(corner,-3.66,.104,y,5.6,2.591,4,{mirror:.355})
  }
  for(let q of [-1,1])shadeBand(corner,q*7.23,.63,.09,1.172,19.55,.63,'marble');
  shadeBand(corner,0,.8,18.372,16.965,1.374,.746,'marble');
  // Two edge-lit abstract prints sit inside the large fixed exhibition case.
  corner.B(-3.61,.206,3.262,6.65,.299,5.276,0x55544d);
  corner.B(-3.61,.357,3.356,6.5,.092,5.1,0xefece0);
  for(let a=0;a<16;a++){
    const x=-6.84+a*.399,y=4.212+.422*Math.cos(a*.57);
    corner.hole([[x,y],[x+.4,y+.211],[x+.4,5.52+Math.sin(a*.7)],[x,5.72+Math.sin(a*.69)]],.419,.051,
      [0x855057,0x876e77,0x993c4b,0x543d54,0x317a79][Math.floor(a*.3)])
  }
  raised(corner,'艺术学院',-3.61,.474,7.096,3.632,.876,'#373a38');
  raised(corner,'SCHOOL OF ARTS',-3.61,.471,6.754,3.168,.343,'#51575b','Georgia');
  screen(view(32.29,25.17,39.56,25.17),7.27,true);
  screen(view(39.56,25.17,39.56,12.94),12.23,false);
  for(const f of [view(32.29,25.17,39.56,25.17),view(39.56,25.17,39.56,12.94)]){
    const w=f.length;
    ribbon(f,0,.112,16.336,w-.627,2.14,Math.round(w/1.03));
    shadeBand(f,0,.59,18.544,w+.599,1.19,.553,'pearl');
    for(const q of [-1,1])f.B(q*(w*.5-.08),.444,.06,.245,.849,19.638,silk)
  }
  sector('12 / Arts · high rounded library corner');
  // Orange stone spandrels and two continuous blue-glass ribbons. At the
  // round-off, each pane follows its own tangent rather than a hard mitre.
  function topBand(f,interval,extra=.024,curved=false){
    const w=interval,windows=Math.max(1,Math.round(w/1.187));
    for(const [y,height,dy] of [[9.683,2.389,.359],[13.945,2.054,.403],[17.943,1.986,.695]]){
      const d=extra+dy;
      shadeBand(f,0,d,y,w+.012,height,dy+.05,'pearl',0xf1ede3);
      if(!curved)course(f,0,d+.015,y,w,height,.847,0x827f78);
      f.B(0,d-.063,y-.077,w+.019,.186,.092,0x5e605a);
      if(y>16)f.B(0,d-.217,19.897,w+.057,.538,.117,silk)
    }
    for(const [y,h] of [[12.07,1.798],[15.994,1.88]]){
      glass(f,0,extra+.09,y,w+.004,h,windows,1,{c:0x283c4b,mirror:.52,bar:curved?.035:.061,continuous:true});
      flat(f,0,extra+.141,y+h-.147,w,.053,0x1e3239)
    }
  }
  // Paired views from the plaza place this projection between the stone
  // drum and the outer balustrade. Keep the square floor edge covered.
  const bend=.437,rad=2.293;
  for(const f of [view(23.65,bend-rad,bend,bend-rad),view(bend-rad,bend,bend-rad,21.18)]){
    topBand(f,f.length);
    f.B(0,-1.12,9.629,f.length,2.27,10.22,0x374c53);
    f.B(0,-.983,19.842,f.length,2.916,.161,0x8b8b80)
  }
  for(let i=0;i<10;i++){
    const pt=a=>A.pt(bend-rad*Math.sin(a),bend-rad*Math.cos(a));
    const f=side(pt(i*Math.PI/20),pt((i+1)*Math.PI/20));
    topBand(f,f.length+.045,.014,true);
    f.B(0,-1.524,9.71,f.length+.031,3.07,10.172,0x405252);
    f.B(0,-1.22,19.848,f.length+.099,3.495,.117,0x86857c)
  }
  for(const f of [view(23.67,0,14.72,0),view(0,14.4,0,18.9)]){
    skin(f,0,.029,.08,f.length,12,'pearl');
    for(const y of [1.12,5.82])ribbon(f,0,.086,y,f.length-.63,2.092,Math.ceil(f.length/1.3))
  }
  for(const f of [view(37.88,0,23.65,0),view(0,21.18,0,44.03)]){
    for(const y of [15.06,18.36])shadeBand(f,0,.378,y,f.length+.029,1.334,.333,'marble');
    ribbon(f,0,.1,16.41,f.length-.389,1.798,Math.ceil(f.length/1.176))
  }
  roofUnit(A,9.452,35.641,19.74,8.51,6.729,2.17,4);
  roofUnit(A,25.164,19.62,19.735,4.659,5.98,1.51,2);
  chill(A,12.37,25.152,19.809,5.16,1.61,4);
  for(let i=0;i<2;i++)chill(A,-29.1+8*i,38.62,15.135,5.13,1.45,4);
  // Narrow solar louvres only on the shaded roof, well behind the parapet.
  for(let j=0;j<4;j++){
    A.B(-13.267,36.094+j*.847,15.143,8.34,.774,.197,0x506672);
    for(let i=-4;i<=4;i++)A.B(-13.267+i,36.094+j*.847,15.336,.029,.794,.024,steel)
  }
  // The gallery entrance occupies the north return of the adjoining volume.
  shell('museum',5.544,14.08);
  sector('12 / School of Arts · colonnade and recessed north door');
  const {f:F,e,t}=apron('school',false);
  const sideDoor=(q,l,r)=>{
    const f=extent(F,l,r),w=r-l;
    skin(f,0,.021,.024,w,5.69,'mica');
    f.B(0,.112,.012,w,.226,.612,0x8b8476);
    if(w>5){
      for(let j=0;j<4;j++)ribbon(f,w*((j+.5)/4-.5),.082,1.071,w/4-.482,2.3,3,{trim:bar,mirror:.276,split:.775});
      shadeBand(f,0,.351,3.672,w,.976,.32,'mica');
      for(let i=0;i<10;i++)flat(f,0,.382,3.702+i*.092,w,.029,0x605d55)
    }
  };
  sideDoor(-1,-6.67,-3.751);sideDoor(1,3.759,25.361);
  const main=extent(F,-6.67,25.361);
  for(const [j,y]of [5.56,9.36,13.16].entries()){
    const width=main.length;
    for(let i=0;i<8;i++){
      const u=(i-3.5)*width/8;
      ribbon(main,u,.16,y+.203,width/8-.299,2.088,3,{mirror:.315+rand()*.119,lip:.154,trim:0x313f44});
      const d=y+2.385;
      shadeBand(main,u,.421,d,width/8-.04,1.372,.333,'mica');
      for(let v=0;v<13;v++)flat(main,u,.444,d+.047+v*.096,width/8-.045,.046,0x585b57);
      for(let v=-1;v<=1;v++)flat(main,u+v*1.268,.455,d,.026,1.31,0xafa99e);
      if((i+j*3)%6===1)condenser(main,u-1.13,.387,d+.312)
    }
  }
  shadeBand(main,0,.58,16.902,main.length+.599,.558,.461,'marble');
  main.B(0,.33,17.434,main.length+.89,.812,.173,silk);
  // Return walls and a metal, divided screen around the green door.
  for(const q of [-1,1]){
    F.B(q*3.743,-.56,.036,.21,1.55,5.7,0x9f998c);
    F.B(q*3.532,-1.072,t.top,.673,.667,4.64,0x9a9285);
    F.B(q*2.972,-1.238,t.top,.789,.275,3.028,0x567065);
    for(let j=0;j<8;j++)flat(F,q*2.972,-1.085,.89+.301*j,.732,.019,0x9aa08f)
  }
  F.B(0,-1.069,3.498,7.286,.57,2.196,0x888275);
  doorSet(F,0,-1.257,t.top,5.081,2.901,4,deep,.181,{handle:0xcba97f,panel:true});
  for(const q of [-1,1])F.B(q*2.54,-1.131,t.top,.149,.27,2.89,oxide);
  F.B(0,-.86,3.522,5.658,.225,1.692,0x857f73);
  raised(F,'艺术学院',0,-.704,4.088,2.648,.799,'#ecdec7');
  raised(F,'SCHOOL OF ARTS',0,-.696,3.818,2.216,.281,'#e5d9c7','Georgia');
  F.B(0,.278,5.151,8.856,3.231,.483,0xb1ab9e);
  shadeBand(F,0,1.979,5.136,8.887,.581,.263,'marble');
  for(const x of [-3.264,0,3.264])canopyLight(F,x,.592,5.151,.174);
  // Two carved uprights flank the portico. Their shallow fins, vertical
  // tooling and caps remain legible on the walk past the exhibition wall.
  for(const q of [-1,1]){
    const u=q*3.931;
    F.B(u,1.262,.048,.701,.654,5.16,0xb3a188);
    F.B(u,1.265,.019,.904,.917,.614,0x7e7765);
    for(let j=0;j<6;j++)F.B(u,1.298,.7+j*.739,.69,.677,.071,0x92836d);
    for(let j=0;j<13;j++){
      const y=1.088+j*.261,x=u+q*.12*Math.sin(.83*j);
      F.span(x-.126,y,x+.102,y+.199,1.651,.081,.149,0xdbc4a6);
      F.span(x+.112,y+.201,x+.216,y+.196,1.641,.076,.116,0x9b866d)
    }
    F.B(u,1.31,4.858,.78,.784,.25,stone)
  }
  // West side of the museum and its long south facade. Tree-filtered
  // horizontal slots, staggered sill heights, smaller service openings.
  sector('12 / Museum · stone exhibition wings');
  schoolWing(view(71.56,12.93,71.54,-15.47),17.36,4,4.88,true);
  schoolWing(view(71.54,-15.47,39.56,-15.47),17.36,4,4.142,true);
  const wing=view(39.56,-15.47,14.7,-15.48);
  skin(wing,0,.036,.093,wing.length,14.05,'pearl');
  for(let i=0;i<4;i++){
    const y=i*3.421;
    for(let j=0;j<5;j++)ribbon(wing,(j-2)*4.69,.092,y+1.06,4.187,1.495,4,{mirror:.274,trim:dark});
    shadeBand(wing,0,.545,y+2.826,25.06,1.311,.45,'pearl')
  }
  for(let j=0;j<5;j++)wing.B((j-2)*5.974,.37,.096,1.022,.795,14.092,0xb9b5a9);
  wing.B(0,.368,14.152,25.81,.972,.212,silk);
  const turn=view(14.7,-15.477,14.7,-.01);
  skin(turn,0,.039,.016,turn.length,14.1,'pearl');
  for(let j=0;j<13;j++){
    const y=.268+j*1.088;
    turn.B(0,.131,y,turn.length,.368,.07,0x9a998f)
  }
  for(let i=0;i<3;i++)ribbon(turn,2.173,.167,1.219+4.036*i,9.23,2.13,6,{mirror:.291});
  for(const x of [-7.22,7.22])shadeBand(turn,x,.479,.044,.935,14.18,.472,'marble');
  for(const x of [41.78,68.31])A.B(x,-15.151,17.458,6.132,.248,.497,0xbcb2a1);
  roofUnit(A,45.615,-2.005,17.48,8.682,4.046,1.331,4);
  chill(A,62.852,4.472,17.477,5.341,1.59,4);
  for(const y of [-7.635,-4.77])chill(A,53.04,y,17.509,4.806,1.52,3);
  for(let i=0;i<6;i++)A.B(27.491,-12.936+i*.22,14.189,10.69,.163,.112,0xb3aa9b);
  // Music hall: tall solid acoustic walls, high vertical slots to the
  // returns, two pairs of entrance leaves under one projecting canopy.
  shell('music',4.51);
  sector('12 / Concert hall · cantilevered north porch');
  const {f:U,t:T}=apron('concert',false);
  for(const q of [-1,1]){
    shadeBand(U,q*8.483,.22,.05,2.978,11.69,.217,'marble',0xf0eeeb);
    U.B(q*8.331,.197,.023,3.231,.446,.597,stone);
    const a=q*3.42;
    U.B(a,-.538,.765,6.92,.168,3.85,0x7c8072);
    doorSet(U,a,-.489,T.top,5.694,3.231,4,0x214a3e,.24,{beam:2.4,panel:true});
    for(const dx of [-1,1])U.B(a+dx*3.11,-.325,T.top,.579,.597,3.789,0xb5ad9e);
    U.B(a,-.142,3.969,6.97,.773,.768,silk);
    U.B(q*6.977,-.22,T.top,.231,1.04,3.773,silk)
  }
  U.B(0,-.032,4.496,14.042,.443,7.22,0xd7d1c3);
  skin(U,0,.214,4.53,14.126,7.229,'marble',0xf0eeeb);
  for(let i=-4;i<=4;i++){
    const x=1.402*i;
    glass(U,x,.265,4.957,.66,1.603,1,1,{c:bar,mirror:.409});
    rim(U,x,.297,4.95,.66,1.59,.115,.05,0xacaaa3)
  }
  U.B(0,1.325,7.448,16.74,3.677,.831,0xc7bfab);
  shadeBand(U,0,3.214,7.408,16.771,.892,.271,'marble');
  U.B(0,1.514,8.27,16.824,3.57,.138,0xded8ca);
  U.B(-5.91,2.29,.042,.414,.472,7.405,0xc7c3b5);
  U.B(-5.91,2.29,.04,.523,.562,.866,0x99978a);
  for(const q of [-1,1])for(const x of [1.8,6.46])canopyLight(U,q*x,1.57,7.439,.233);
  raised(U,'艺术学院音乐厅',0,3.268,7.485,5.932,.774,'#594f3a');
  for(const q of [-1,1])down(U,q*9.595,11.61,.38);
  const sides=[view(60.526,15.88,60.541,37.94),view(80.492,37.93,80.483,15.869),
    view(80.483,15.869,60.526,15.88)];
  for(let j=0;j<sides.length;j++){
    const f=sides[j],w=f.length;
    skin(f,0,.058,.04,w,11.72,'marble',0xeeedeb,8.09);
    f.B(0,.125,.029,w+.085,.23,.581,0x949385);
    for(let i=-2;i<=2;i++){
      const x=i*(w-5.43)/5+(j===1?1.34:0);
      if(j===1&&i===-2||j===2&&Math.abs(i)<2)continue;
      ribbon(f,x,.108,1.462,j===2?1.524:2.27,j===2?2.192:5.032,2,{trim:0x203b35,lip:.186,split:.619,mirror:.317});
      f.B(x,.15,3.09,2.32,.086,.098,dark)
    }
    f.B(0,.189,11.632,w+.194,.458,.226,silk);
    down(f,w*.5-.823,11.62,.252);
    if(!j)for(let i=0;i<3;i++)condenser(f,-7.122+1.344*i,.196,7.78)
  }
  U.B(0,-11.018,11.827,19.921,22.019,.192,0xa7a699);
  for(let j=0;j<6;j++)U.B(0,-19.829+3.643*j,12.019,19.433,.045,.055,0xc7c3bb);
  for(const q of [-1,1]){
    U.B(q*9.93,-11.024,11.709,.225,22.142,.399,0xdad4c6);
    U.B(0,-11.024+q*11.028,11.71,19.961,.206,.399,0xdad4c6)
  }
}
