/* Century Hall. U faces west, V north. The mapped perimeter registers
   the metal roof. Ground walls, stairs and plate glass sit below it. */
function buildCentury({T,D,frame,entry,skin,panes,doorSet,group,mesh,facets,pipe,push,soft,stretch}){
  const m=D.century,g=frame(m.center,m.axis),{pt}=g,ivory=0xe5e3dd,marble=0xd4d2cb,steel=0x979d9a,
        shadow=0x495857,ink=0x233d40,brass=0xdab56f,claret=0x722e31,plinth=3.71;
  const [n,s]=[entry('century'),entry('centurySouth')];
  const west=frame(pt(m.flank,0),m.north.map(v=>-v)),east=frame(pt(-m.flank,0),m.north);
  // The mapped hall is skewed about 0.95° to the track. The retaining wall
  // must follow the seats and pennants over its full 117 m length. Keep the
  // original setback at midfield and take up the skew behind the seating.
  const [deckS]=pt(-m.flank,0),[,deckR]=D.terrace.center;
  const gallery=frame([deckS,deckR],[0,1]);
  const glass=[0x288a88,0x278b81,0x237770,0x3d9691,0x369185];
  function jade(f,u,d,y,w,h,cols=1,rows=1){
    // Restrained changes between panes instead of one opaque turquoise band.
    f.B(u,d-.032,y-.051,w+.105,.1,h+.098,ink);
    const a=w/cols,b=h/rows;
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
      const v=u+(i-(cols-1)*.5)*a,c=glass[(i*2+j+Math.floor(Math.abs(u)))%5];
      f.B(v,d+.018,y+j*b+.018,a-.033,.016,b-.035,c)
    }
    for(const x of [-w/2,w/2])f.B(u+x,d+.057,y,.056,.119,h,shadow);
    for(const v of [y,y+h])f.B(u,d+.058,v-.015,w,.126,.054,0x344544)
  }
  function light(f,u,d,y){
    const [x,z]=f.pt(u,d);
    f.post(u,d,y,.321,.038,0x4f4c40);
    f.post(u,d,y+.294,.051,.111,brass);
    push(soft,0xffefbe,[z,y+.424,-x],[.126,.128,.126])
  }
  // Small raised calligraphy, cut to individual characters. Separate faces
  // keep the strokes legible from the far side of the track.
  const strokes=[
    ['M4 43 Q31 39 66 32 Q92 26 97 34 Q62 33 13 48 Z',
     'M19 29 Q24 25 29 31 C25 48 27 69 30 75 Q86 66 92 76 Q94 81 80 78 Q51 77 28 84 Q20 84 21 73 Q23 48 19 29Z',
     'M40 15 Q44 11 49 19 Q45 27 48 54 L62 51 L47 62 Q42 66 40 60 Q44 29 40 15Z',
     'M62 7 Q72 5 73 15 L62 54 Q60 67 53 65 Q63 24 62 7Z'],
    ['M29 9 Q40 12 34 21 L16 42 L39 37 L37 42 Q17 46 12 51 L8 44 Q28 26 29 9Z',
     'M36 30 Q44 29 43 36 L19 60 L34 55 L39 56 Q30 58 12 69 L10 62 Q29 44 36 30Z',
     'M6 78 Q23 73 40 63 Q32 74 10 85Z',
     'M44 24 Q57 24 73 17 Q83 14 87 19 Q80 31 73 45 L66 49 L69 41 L77 23 Q47 36 44 24Z',
     'M47 47 L72 40 L78 45 L50 52Z',
     'M44 45 Q53 45 52 52 C49 80 51 85 82 76 L88 57 Q89 70 95 79 C96 88 55 91 48 83 C40 77 48 59 44 45Z'],
    ['M20 6 Q31 6 27 15 Q20 31 4 40 Q18 18 20 6Z',
     'M16 29 L33 23 Q45 21 38 30 L27 41 L32 29 L20 34Z',
     'M19 40 Q25 40 25 46 L22 71 L36 59 Q32 70 21 82 Q15 88 15 78Z',
     'M55 7 Q67 7 67 17 L62 20 Q58 17 55 7Z',
     'M42 22 Q49 31 42 40 L37 37Z',
     'M43 27 Q66 23 83 18 Q96 17 94 24 L80 35 L83 25 Q62 27 45 33Z',
     'M47 37 L54 40 Q49 69 50 89 L45 92Z',
     'M51 39 L75 33 Q83 33 80 39 L75 52 L49 56 L48 51 L70 48 L72 39 L51 44Z',
     'M49 66 L80 58 Q87 59 84 66 L79 86 L72 88 L73 82 L48 86 L48 80 L74 77 L76 65 L49 71Z']
  ];
  const letters=strokes.map((paths,i)=>{
    const cv=paper(256,256);cv.scale(2.56,2.56);cv.transform(1,-.035,-.07,1,3,2);
    for(const z of paths)cv.fill(new Path2D(z));
    campusType.script(cv,'#ffca69',cv,'世纪馆 · '+'世纪馆'[i]);
    return new T.MeshBasicMaterial({map:paintMap(T,cv),alphaTest:.325,side:T.FrontSide})
  });
  function sign(f,d,y,w=6.82,h=1.638){
    for(let i=-1;i<=1;i++){
      const glyph='世纪馆'[i+1];
      const obj=f.panel('世纪馆 · '+glyph,i*w*.384,d,y-h*.538,h*1.186,h*1.076,letters[i+1],false,true);
      obj.userData.inscription=glyph
    }
  }
  function canopy(f,d,y,w=16.2,depth=3.15){
    // Six projecting blades with open returns below the front white lip.
    const {B}=f;
    B(0,d-depth*.5,y+1.742,w,depth,.267,0xb9bbb8);
    B(0,d-.129,y+1.101,w,.258,1.008,0xd2d3cd);
    B(0,d-.193,y+.963,w-.168,.167,.14,0x6b7070);
    for(const side of [-1,1]){
      B(side*(w/2-.71),d-depth*.5,y,1.42,depth,1.681,0xd2d4d6);
      B(side*(w/2-.71),d+.012,y,1.43,.037,1.121,ivory)
    }
    B(0,d-depth*.46,y+.51,w-2.85,depth*.873,.151,0x5d6465);
    for(let i=0;i<6;i++){
      const x=(i-2.5)*(w-4.74)/6;
      B(x,d-depth*.49,y-.081,.414,depth+.33,1.228,ivory);
      B(x,d+.194,y-.09,.447,.054,1.246,0xdddedd)
    }
    for(let j=0;j<5;j++)B(0,d-.189-j*(depth-.32)/5,y+.23,w-2.43,.087,.113,0xdadad6)
  }

  // The lower rim is shallow in the centre and rises at both tips.
  // Five true voids per end continue down from the georeferenced roof
  // cap. Every well has its own sidewalls, longitudinal bar and louvres.
  group('Century Hall - folded eaves');
  const W=m.radius,L=m.span,H=m.top,lip=H-.19;
  const bottom=v=>{
    const t=Math.abs(v);
    return t<=m.wall?17.174+2.048*(t/m.wall)**2:19.222+4.387*(t-m.wall)/(L-m.wall)
  };
  const skinMetal=facets();
  const band=(a,b,l,h,col)=>skinMetal.face([pt(l,a,bottom(a)),pt(h,a,bottom(a)),pt(h,b,bottom(b)),pt(l,b,bottom(b))],b>56?0x797e83:col);
  const rimline=(x,sign,v,y)=>pt(x*sign,v,y);
  const ribs=[-L,-63.84,-61.15,-58.46,-m.wall];
  for(let i=1;i<29;i++)ribs.push(m.wall*(i/14.5-1));
  ribs.push(m.wall,58.46,61.15,63.84,L);
  for(let k=1;k<ribs.length;k++){
    const a=ribs[k-1],b=ribs[k],y0=bottom(a),y1=bottom(b);
    if(Math.abs((a+b)*.5)<58.459||Math.abs((a+b)*.5)>63.841)band(a,b,-W,W,0x909390);
    else{
      let l=-W;
      for(const x of m.well_x){
        const right=x+m.well_w/2;
        band(a,b,l,x-m.well_w/2,0xc5c7c6);
        for(const u of [x-m.well_w/2,right])skinMetal.face([pt(u,a,y0),pt(u,b,y1),pt(u,b,lip),pt(u,a,lip)],0xb4bdc1);
        l=right
      }
      band(a,b,l,W,0xc5c7c6)
    }
    for(const side of [-1,1]){
      const at=(v,h)=>rimline(W,side,v,h);
      skinMetal.face([at(a,y0),at(b,y1),at(b,lip),at(a,lip)],k%3?0xdfdedb:0xd9dad9);
      const line=(t,u=0)=>pipe(rimline(W+.008,side,a,y0+(lip-y0)*t+u),
                               rimline(W+.008,side,b,y1+(lip-y1)*t+u),.019,0x9a9c9c);
      for(let i=0;i<=6;i++)line(i/6);
      // A narrow black joint follows the lower edge of the silver skin.
      if(Math.abs(a+b)<111.9)skinMetal.face([at(a,y0),at(b,y1),at(b,y1+.11),at(a,y0+.11)].map(([s,r,y])=>
        [s+side*.024*m.axis[0],r+side*.024*m.axis[1],y]),0x494845);
      for(const pct of [0,.5]){
        const v=a+(b-a)*pct;
        pipe(at(v,bottom(v)),at(v,lip),.019,0xa8a9a6)
      }
    }
  }
  for(const t of [-1,1]){
    g.B(0,t*(L-.065),23.604,2*W,.164,.298,0xe9e9e6);
    for(const x of m.well_x){
      for(const v of m.well_span){
        const a=x-m.well_w/2,b=x+m.well_w/2;
        skinMetal.face([pt(a,t*v,bottom(v)),pt(b,t*v,bottom(v)),pt(b,t*v,lip),pt(a,t*v,lip)],0xbac3c6)
      }
      for(const side of [-1,1])g.B(x+side*1.92,t*61.15,H,.15,5.61,.091,0xabaea8);
      for(let j=0;j<11;j++){
        const v=58.54+j*.519;
        g.B(x,t*v,bottom(v)+.03,3.841,.176,.139,j%2?0xe0e1e1:0xd7d9da)
      }
      pipe(pt(x,t*58.46,bottom(58.46)+.022),pt(x,t*63.84,bottom(63.84)+.022),.056,0xb4bcba);
      for(let i=-1;i<=1;i++)g.B(x+i*1.249,t*61.15,H-.087,.074,5.57,.103,0xc1c3c3)
    }
    for(let i=-21;i<=21;i++){
      const x=i*1.226;
      const inside=m.well_x.some(u=>Math.abs(x-u)<1.959);
      for(const [a,b]of inside?[[56,58.46],[63.84,L]]:[[56,L]])
        pipe(pt(x,t*a,bottom(a)-.007),pt(x,t*b,bottom(b)-.007),.014,0x878e8c)
    }
  }
  mesh('Century Hall - brushed aluminium ceiling',skinMetal.geometry(),
       new T.MeshStandardMaterial({vertexColors:true,roughness:.7,metalness:.072,side:T.DoubleSide}));
  group('Century Hall - roof lantern');
  g.B(0,0,H,42.21,37.59,1.142,0x999e9d);
  g.B(0,0,H+1.125,42.46,37.82,.204,ivory);
  for(let i=-39;i<=39;i++){
    const x=i*.648;
    if(Math.abs(x)<21.09)g.B(x,0,H+1.328,.035,37.841,.031,0xbdbdb9);
    for(const t of [-1,1])g.B(x,t*37.27,H,.039,36.75,.036,0xbabbb6)
  }
  for(const t of [-1,1]){
    for(const v of [-14.76,-10.58,9.88,14.31]){
        g.B(11.1*t,v,H+1.314,1.389,1.296,.197,steel);
        g.post(11.1*t,v,H+1.401,.534,.537,0x8d9190);
        g.post(11.1*t,v,H+1.887,.175,.637,ivory)
    }
    for(const v of [-24.16,24.16])for(const u of [-9,9]){
      g.B(u,v,H,1.281,1.706,.188,steel);
      g.B(u,v,H+.184,.759,1.062,.623,0xe8e5df)
    }
    g.B(t*23.67,0,H,.076,111.68,.161,0xaeadaa);
    for(const v of [-47.83,-33.43,32.58,48.1])g.B(0,v,H+.033,49.129,.07,.062,0xaaaead);
    for(const v of [19.82,55.16])g.B(0,t*v,H,49.6,.24,.166,0xe2e2dd)
  }

  function entrance(f,north){
    const {B}=f;
    group('Century Hall - '+(north?'north screen court':'south entrance'));
    B(0,.224,3.553,40.32,.75,15.984,claret);
    skin(f,0,.607,plinth,40.27,15.723,'wine',0xddcacc,8.02);
    B(0,.478,18.83,47.23,1.476,.906,0x6d5c59);
    B(0,-.621,17.621,46.633,1.769,1.641,0x685a56);
    for(const t of [-1,1]){
      const screen=north&&t>0;
      // Two changes in level on the inner shoulder of each wing.
      B(t*16.912,1.319,.017,13.116,2.687,14.226,0xc7c5c0);
      skin(f,t*16.912,2.674,.024,13.103,14.218,'marble',0xfffdf9,7.36);
      B(t*17.71,1.295,14.235,11.52,2.654,1.277,marble);
      skin(f,t*17.71,2.635,14.236,11.512,1.276,'marble',0xfffdf9,7.36);
      B(t*17.71,1.322,15.477,11.554,2.695,.053,0xebe9e5);
      B(t*21.98,.556,15.51,2.976,1.655,4.102,marble);
      skin(f,t*21.98,1.401,15.51,2.976,4.061,'marble');
      jade(f,t*19.405,.661,15.535,1.682,3.832,1,3);
      jade(f,t*15.08,2.693,4.5,1.429,8.564,1,7);
      jade(f,t*19.568,2.693,12.129,.899,.846);
      B(t*20.325,2.754,12.119,.191,.297,.908,0xf2f1eb);
      for(let i=0;i<3;i++)B(t*16.92,2.687,8.851+.399*i,13.1,.014,.123,0xb6b5af);
      // Continue the vertical glass slit across the fine stone bands.
      B(t*15.079,2.709,8.706,1.387,.011,1.238,0x267972);
      B(t*15.079,2.716,9.319,1.412,.012,.032,ink);
      jade(f,t*5.905,.636,11.685,2.854,2.766,2,2);
      B(t*9.712,.911,plinth,.772,.676,9.457,0x793738);
      // A recessed service bay. Keep the aisle clear behind the screen.
      B(t*18.635,2.681,.021,8.98,.083,3.283,0x3b4141);
      panes(f,t*18.635,2.766,.018,8.469,3.06,7,2,0x545e5e,.089,.188,true);
      const reach=screen?6.42:4.826,mid=(2.68+reach)*.5,span=reach-2.68;
      B(t*19.523,mid,3.232,13.251,span+.552,.483,0x858989);
      B(t*19.509,mid,3.672,13.214,span+.55,.122,0xbcbcb7);
      for(const x of [15.85,24.6]){
        B(t*x,reach,.016,.684,.678,3.472,0xa8a6a0);
        B(t*x,mid,3.044,.686,span+.458,.39,0x939692)
      }
      for(let j=0;j<3;j++){
        const u=t*(13.196-j*.152),v=3.734+j*2.186;
        B(u,v,.016,1.412,2.197,3.617,marble);
        B(u,v,3.618,1.483,2.217,.174,ivory)
      }
      if(!north||t<0){
        B(t*19.49,4.94,3.56,13.284,.414,.939,0xc7c4be);
        skin(f,t*19.49,5.163,3.567,13.272,.928,'marble',0xfffdfb,6.947);
        B(t*19.49,4.978,4.484,13.39,.481,.049,ivory);
        for(let i=-1;i<=1;i++)light(f,t*(19.61+i*3.873),4.97,4.529);
      }
      for(let j=0;j<5;j++){
        const u=t*(14+j*2.51);
        B(u,3.897,3.111,1.069,.139,.087,0xede9d8)
      }
      if(north&&t<0){
        for(let i=0;i<=11;i++)f.post(-20.07-i*.513,4.87,4.472,.702,.025,0x858481);
        B(-22.889,4.87,5.133,5.7,.086,.064,0xada9a2)
      }
    }
    B(0,.629,3.634,7.709,.331,4.802,ink);
    doorSet(f,6,7.512,plinth,.824,2.207,.103);
    for(let k=-1;k<=1;k++){
      B(k*2.504,.946,3.711,.051,.089,2.213,0x708787);
      for(const t of [-1,1])B(k*2.504+.112*t,1.047,4.316,.034,.073,.821,0xbec7bc)
    }
    jade(f,0,.824,5.937,7.512,2.468,6,3);
    for(const y of [5.936,6.364,6.764,7.58,8.396])B(0,.934,y,7.521,.055,.043,steel);
    for(let i=-2;i<=2;i++){
      B(i*1.252,.998,5.564,.097,.097,2.891,0xc7c9bf);
      for(let j=0;j<3;j++)B(i*1.252,1.066,5.917+j*1.021,.122,.045,.123,steel)
    }
    jade(f,0,.641,11.273,7.478,3.156,6,2);
    canopy(f,.7+3.15,9.204);
    sign(f,.716,16.315,8.72,1.637);
    if(north){
      centuryDisplay(f,T);
    }else{
      B(-6.58,.799,4.023,3.312,.137,.952,0x9c9284);
      B(-6.58,.879,4.045,3.237,.044,.894,0xe1d4ba);
      f.label('中国人民大学  世纪馆',-6.58,.914,4.321,2.744,.321,'ink');
      for(let i=0;i<3;i++)B(4.719+i*.532,.734,4.901,.343,.137,.422,0xbeb6a8)
    }
    // Tiled upper landing, in the same frame as the physical stairs.
    for(let i=-11;i<=11;i++)B(i*1.049,6.072,3.713,.015,6.764,.006,0x8a8983);
    for(let j=0;j<8;j++)B(0,2.769+j*.89,3.714,24.371,.013,.006,0x8c8c86)
  }
  entrance(n,true);
  entrance(s,false);

  // From the pitch the upper panes recede under a sloping soffit. Each
  // column stops at the local roof height. Its upper band stays in shade.
  function clerestory(f,t,field){
    const glassWall=facets(),{B}=f;
    const edge=x=>Math.abs(x)<16?17.62:bottom(x);
    const x1=field?15.92:12.15,x2=54.851,step=(x2-x1)/23;
    B(t*34.978,.312,15.38,46.917,1.099,3.869,0x283030);
    if(field){
      B(t*13.766,1.16,15.159,4.546,.905,2.733,0x968f86);
      B(t*15.762,1.577,15.169,.528,.947,3.01,ivory)
    }
    for(let i=0;i<23;i++){
      const a=t*(x1+i*step),b=t*(x1+(i+1)*step),pitch=field?.924:.965;
      const at=(x,v)=>f.pt(x,pitch,15.441+(edge(x)-15.441)*v);
      const hues=field?[0x368a72,0x2c836f,0x338771,0x2b806a]:[0x286f65,0x256862,0x296e65,0x276662];
      for(const [base,top,c] of [[0,.67,hues[i%4]],[.67,.84,0x25584a],[.84,1,0x18322e]])
        glassWall.face([at(a,base),at(b,base),at(b,top),at(a,top)],c);
      B(a,pitch+.035,15.502,.032,.067,edge(a)-15.503,0x365850);
      for(const q of [.65,.867])pipe(at(a,q),at(b,q),.012,0x354a45)
    }
    mesh('Century Hall - shaded upper panes '+(field?'field ':'west ')+t,glassWall.geometry(),
      new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.365,metalness:.052}))
  }
  function longSide(f,field){
    const {B}=f;
    group('Century Hall - '+(field?'track ribbon':'street ribbon'));
    B(0,.08,plinth,23.192,.86,13.891,claret);
    skin(f,0,.534,plinth,23.121,13.918,'wine',0xe5d4d7,7.47);
    for(const t of [-1,1]){
      // Long clerestory in shadow. The flanking walls end in solid piers.
      clerestory(f,t,field);
      B(t*56.39,.643,14.13,2.79,1.362,5.17,0xcac7ba);
      skin(f,t*56.39,1.338,15.61,2.79,3.713,'marble');
      // Each half has just one horizontal band and a line of ten vents.
      B(t*35.11,.688,3.544,47.111,2.129,11.952,0xb8b7b1);
      skin(f,t*35.116,1.764,3.554,47.101,11.934,'marble',0xfffdfb,8.351);
      B(t*35.11,.81,15.484,47.16,2.179,.122,ivory);
      for(const y of [8.864,9.295,9.726])B(t*35.116,1.781,y,47.081,.019,.145,0xb6b5af);
      jade(f,t*15.527,1.799,4.101,1.397,8.945,1,7);
      jade(f,t*(field?38.535:37.764),1.794,field?5.63:5.164,field?35.482:36.752,1.051,25,1);
      B(t*(field?38.535:37.764),1.886,field?6.613:6.144,field?35.516:36.791,.159,.117,0x394142);
      for(let i=0;i<10;i++){
        const u=t*(field?21.063+i*3.515:19.914+i*3.949);
        B(u,1.797,11.983,1.133,.09,1.117,0xb9b8b0);
        B(u,1.861,12.064,1.003,.027,1.001,0x323a38);
        B(u,1.883,12.104,.9,.023,.853,i%4===0?0x32695e:0x474d49);
        B(u+.736,1.99,12.011,.185,.483,1.117,0xe4e1d9);
        B(u,1.961,12.014,1.074,.12,.065,0xe7e1d8)
      }
      // Long projecting balcony with a rhythmic series of exposed joists.
      const balcony=field?gallery:f,length=field?46.672:33.72,center=t*(58.554-length/2);
      balcony.B(center,1.461,3.234,length,3.296,.483,0xb7b5ad);
      balcony.B(center,2.964,3.649,length,.368,.944,0xc9c6bd);
      skin(balcony,center,3.157,3.473,length,.994,'marble',0xf5f2ee);
      balcony.B(center,2.991,4.578,length,.41,.069,ivory);
      for(let j=0;j<length/3.97;j++){
        const u=t*(56.36-j*3.86);
        balcony.B(u,1.532,2.957,.286,2.989,.305,0xb2b1aa);
        if(j%2===0)light(balcony,u,2.948,field?4.647:4.657)
      }
      if(!field){
        skin(f,t*41.16,.033,.013,30.638,3.349,'marble',0xe2dfd4);
        for(let j=0;j<7;j++){
          const x=t*(29.362+j*4.06);
          if(!j){
            panes(f,x,.119,.023,1.42,2.491,2,1,0x8b8b87,.063,.145,true);
            B(x+t*1.199,.093,1.75,.434,.084,.319,0x3d5555);
            continue
          }
          B(x,.066,.664,1.044,.104,1.919,0x37403c);
          for(let k=-3;k<=3;k++)B(x+k*.144,.155,.612,.025,.055,2.03,0xa99f8c);
          B(x,.138,1.627,1.046,.096,.052,0x94917f)
        }
      }
    }
    if(!field){
      for(const t of [-1,1]){
        B(t*25.11,1.095,.017,10.793,2.107,2.894,0xb8b5ac);
        skin(f,t*25.11,2.157,.016,10.792,2.851,'marble',0xdedbd2);
        B(t*23.029,2.731,.016,6.726,1.462,3.611,0xbdbdb4);
        B(t*23.029,2.76,3.621,6.852,1.483,.08,0xcccac1);
        B(t*25.954,1.209,2.811,8.466,2.371,.25,0xb1afa4)
      }
      const board=entry('centuryWest'),w=.951,cn=paper(256,512);
      cn.fillStyle='#cfddba';cn.fillRect(0,0,256,512);
      cn.fillStyle='#82ae77';cn.fillRect(0,20,256,84);
      cn.textAlign='center';cn.fillStyle='#f4f2e2';cn.font='bold 49px Microsoft YaHei,sans-serif';
      campusType.film(cn,'体育活动',128,81);
      cn.fillStyle='#447664';cn.beginPath();cn.moveTo(0,282);cn.quadraticCurveTo(164,152,256,211);cn.lineTo(256,136);cn.quadraticCurveTo(103,114,0,282);cn.fill();
      for(let j=0;j<5;j++)cn.fillRect(18,304+j*28,j%2?152:214,7);
      cn.fillRect(0,472,256,27);
      for(const x of [3.331,4.016])board.B(x,10.861,.012,.052,.406,.143,0x545852);
      board.B(3.671,10.861,.094,w,.136,1.939,0x4f5854);
      board.panel('West steps - notice',3.671,10.945,.157,w-.06,1.836,
        new T.MeshStandardMaterial({map:paintMap(T,cn),roughness:.744}),false)
    }
    // The centre of each long wall differs from both entrance ends.
    const front=field?.891:1.094;
    B(0,front-.241,plinth,10.376,.441,6.413,ink);
    doorSet(f,8,9.886,plinth,front,2.497,.141);
    if(field){
      jade(f,0,front,plinth+2.536,9.878,3.328,6,3);
      for(const h of [6.373,6.816,7.274,7.712,8.323,8.938])B(0,front+.092,h,9.974,.051,.057,0xa9b1ac);
      for(const x of [-3.292,-1.646,0,1.646,3.292])B(x,front+.091,5.136,.092,.118,4.457,0xc3c1b5)
    }else panes(f,0,front,plinth+2.52,9.886,3.541,8,3,0xa6a69c,.09,.186);
    for(const t of [-1,1])jade(f,t*6.912,front,4.51,2.113,5.305,1,3);
    canopy(f,field?4.153:4.224,field?9.527:10.532,16.536,field?3.631:3.68);
    sign(f,.726,field?14.805:15.221,8.92,1.814)
  }
  longSide(east,true);longSide(west,false);
  // A continuous podium meets both stairs on Zhixing Road. The shops are
  // ground-floor elevations below the gallery, not doors into the gym.
  group('Century Hall - west arcade');
  const {B}=west;
  B(0,3.367,.018,39.439,6.722,3.316,0x76756f);
  B(0,3.689,3.31,39.442,7.426,.391,0xc5c1b9);
  B(0,7.235,3.679,39.51,.338,1.032,ivory);
  skin(west,0,7.41,3.193,39.507,1.503,'marble');
  B(0,7.253,4.688,39.532,.367,.119,0xb9b8b4);
  for(let i=-18;i<=18;i++)B(i*1.05,3.956,3.712,.016,5.845,.008,0x958f85);
  for(let j=0;j<6;j++)B(0,1.57+j*.91,3.714,39.403,.014,.008,0x92908a);
  for(const u of [-18.061,-9.336,0,9.336,18.061])light(west,u,7.214,4.798);
  const shop=(u,w,title,colour)=>{
    const n=Math.round(w/1.284);
    B(u,6.893,.032,w-.058,.237,3.352,ink);
    B(u,7.091,3.11,w-.035,.516,1.354,0xe3dfd9);
    B(u,7.378,3.159,w-.033,.032,1.253,0xe7e6e2);
    B(u,7.211,3.03,w-.026,.409,.098,0x454b48);
    B(u,7.023,.017,w,.424,.202,0x838485);
    for(const side of [-1,1])B(u+side*w*.5,7.126,.013,.274,.418,4.446,0xb9bbba);
    for(let i=0;i<n;i++){
      const x=u+((i+.5)/n-.5)*(w-.413),door=i===Math.floor(n*.58);
      if(door){
        panes(west,x,7.067,.067,(w-.433)/n,2.988,2,1,0x4c5a57,.072,.244,true);
        B(x,7.165,.766,.022,.087,.986,ivory)
      }else{
        west.pane(x,7.034,.286,(w-.413)/n-.044,2.718,false,0,.559);
        if(u>2){
          B(x,7.061,.547,(w-.413)/n-.055,.021,1.948,i%2?0x9cafa5:0xabb8af);
          B(x,7.084,.854,(w-.413)/n-.051,.02,.046,0x849695)
        }
        B(x,7.123,2.586,(w-.398)/n,.04,.054,0xa9b6ae)
      }
      B(x+(w-.413)/n/2,7.116,.016,.053,.105,3.203,0x717976)
    }
    const cv=paper(1024,152);
    cv.fillStyle='#e3e1db';cv.fillRect(0,0,1024,152);
    cv.fillStyle=colour;cv.textBaseline='middle';cv.textAlign='center';
    cv.font='bold 74px Microsoft YaHei, SimHei, sans-serif';
    if(title==='24'){
      cv.font='bold 109px Arial';campusType.onBoard(cv,'24',474,80);
      cv.font='bold 45px Microsoft YaHei, sans-serif';campusType.onBoard(cv,'小时自助服务区',729,57);
      cv.font='23px Arial';campusType.onBoard(cv,'Self Service',719,107)
    }else{
      campusType.onBoard(cv,title,573,77);
      cv.strokeStyle=colour;cv.lineWidth=9;cv.beginPath();cv.arc(295,75,37,0,Math.PI*2);cv.stroke();
      cv.beginPath();cv.moveTo(270,65);cv.lineTo(295,53);cv.lineTo(320,65);cv.lineTo(320,86);cv.lineTo(295,98);cv.lineTo(270,86);cv.closePath();cv.stroke()
    }
    west.panel('West arcade fascia '+title,u,7.439,3.232,w-.364,1.073,
      new T.MeshStandardMaterial({map:paintMap(T,cv),roughness:.798,side:T.FrontSide}),false)
  };
  shop(-14.79,9.86,'金融服务','#985048');
  shop(-4.93,9.86,'自助银行','#416960');
  shop(4.93,9.86,'校园服务','#983640');
  shop(14.79,9.86,'24','#a72e44');
  // Back of the blue seating, with the central presentation terrace.
  group('Century Hall - track dais');
  const overlap=Math.abs(m.north[0])*58.554;
  gallery.B(0,1.627-overlap/2,.016,116.472,3.256+overlap,3.521,0xb2b1aa);
  gallery.B(0,1.731-overlap/2,3.531,116.552,3.462+overlap,.168,0xc9c6bd);
  gallery.B(0,3.429,3.411,23.61,.213,.947,0xd1c8b9);
  for(let i=-4;i<=4;i++)light(gallery,i*2.66,3.395,4.344);
  for(const [x,r,len]of D.stands){
    const u=r-deckR,depth=deckS-x-2.54;
    gallery.B(u,(depth+3.02)*.5,.03,len-.23,Math.abs(depth-3.02)+.47,2.642,0xbcb6ab);
    gallery.B(u,depth-.048,2.623,len-.07,.359,.574,0xdedbd4);
    for(let i=0;i<Math.floor(len/2.24);i++)gallery.B(u-len/2+1.74+i*2.24,depth+.051,3.107,.096,.106,.892,0x959e98);
    gallery.B(u,depth+.051,3.956,len-.216,.136,.083,0xa7aead)
  }
}
