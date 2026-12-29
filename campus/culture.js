/* 15. The pale frame faces Zhongguancun Street at a different angle from
   the west elevation that closes the view down Huixian Road. The two
   notches and the arrival arcade are empty space all the way to the soffit. */
function cultureSquare(k,b){
  const {H,name,side,sector,sheet,flat,skin,glass,cap,rim,poly,frames,pipe,choice,rand}=k;
  const A=H.tower,U=frames.eastFace,p=A.faces,w=A.w/2,x=A.throat/2,W=A.bay;
  const [arcade,sill,base,topCut,endCut,roof]=A.level;
  const pearl=0xc2bfb6,shade=0x787874,lip=0xd8d5cc,steel=0x47525c,slate=0x7a858d,
        pale=0xb9bfbd,recess=0x394956,red='#ea3644',inscription='#922332';
  const face=(i,j=i+1)=>side(p[i],p[j]);
  const fWest=face(13,0),south=face(0),north=face(12),
        sw=face(4),nw=face(8),cheek=[face(5),face(7)];
  k.shell(b,k.geom(b),arcade);
  for(const [g,lo,hi]of [[A.typical,arcade,sill],[A.slot,sill,base],[A.typical,base,topCut],
         [A.terrace,topCut,endCut],[A.typical,endCut,81.21]])
    poly(g,hi-lo,b.tone,lo);
  // Seams in the granite are scaled with each bay, independently of the
  // window count. Returns show in silhouette from both oblique approaches.
  function slab(f,u,y,l,h,d=.036,style='pearl',hue=0xf7fbff,r=7.15){
    skin(f,u,d,y,l,h,style,hue,r)
  }
  function frontBay(f,u,z,l,h,v=.053,accent=true){
    const D=v+.174,t=.115,main=l*.573,y=z+.777,hh=h*.504;
    flat(f,u,v,z+.031,l-.014,h-.042,choice([0xa2a39d,0xa2a4a2,0x9c9d99]));
    const bar=0x364752;
    glass(f,u,v+.047,y,main,hh,2,1,{bar:.045,c:bar,split:.848,mirror:.302+rand()*.218});
    rim(f,u,v+.083,y,main,hh,.134,.051,0x626d74,lip);
    flat(f,u,D+.006,y-.088,main+.021,.072,0xdad6cc);
    flat(f,u,D+.012,y+hh+.048,main+.08,.073,0x777773);
    for(const [start,dh] of [[z+.01,.63],[y+hh+.128,h-hh-.918]]){
      if(dh<0)continue;
      cap(f,u,v+.009,start,l*.695,dh,t,0xbbb9b0,0x8c8d87,0xd0cfc6);
      if(start>y)flat(f,u,v+.128,start+dh-.103,l*.666,.024,0x848888)
    }
    for(const j of [-1,1]){
      const a=u+l*j*.371;
      cap(f,a,v+.048,z+.008,l*.133,h-.014,.178,pearl,0x8c8e8c,lip);
      if(accent)flat(f,a,v+.231,z+.106,l*.109,h-.132,0xc9c8bf)
    }
    cap(f,u-l*.5,v+.073,z+.104,l*.134,.548,.169,pearl,0x767c7d,lip);
    flat(f,u-l*.5,v+.247,z+.203,l*.081,.298,0x989993);
    if(z<22)flat(f,u-l*.5,v+.251,z+.245,l*.065,.213,0xcaccc4)
  }
  function grid(f,u,z,width,n,m,h,skip=()=>false){
    const l=width/n;
    for(let i=0;i<n;i++)for(let j=0;j<m;j++){
      if(skip(i,j))continue;
      frontBay(f,u+l*(i+.5-n/2),z+h*j,l,h,.053,z<22)
    }
    for(let x of [u-width*.5,u+width*.5])
      cap(f,x,.039,z,.318,h*m,.27,pearl,shade,lip)
  }
  function curtain(f,u,y,width,h,n,m,d=.092,blue=true){
    const cell=width/n,pitch=h/m;
    flat(f,u,d-.016,y,width,h,0x374855);
    for(let i=0;i<n;i++){
      const x=u+cell*(i+.5-n/2);
      // Narrow strips of sky and dark spandrels catch the sunlight at
      // different angles on the curved and flat curtain walls.
      for(let j=0;j<m;j++){
        const low=y+j*pitch;
        f.pane(x,d,low+.023,cell-.028,pitch-.038,j===0&&y<4,0,
               blue?.544+rand()*.194:.371+rand()*.213);
        if(blue){
          flat(f,x,d+.006,low+.04,cell-.03,pitch*(j%2?.196:.074),
               choice([0x5e8596,0x4c778e,0x76a0b6,0x5d7e92]));
          if(rand()>.967&&y>4){
            flat(f,x,d+.017,low+.369,cell*.963,pitch*.34,0x415e6c);
            f.B(x,d+.081,low+.337,cell,.124,.05,0x889598)
          }
        }
      }
    }
    for(let i=0;i<=n;i++){
      const j=u+cell*(i-n/2);
      flat(f,j,d+.039,y,i===n||i===0?.125:.052,h,blue?0x416378:steel);
      if(i%3===0||y<10)f.B(j,d+.065,y,.047,.091,h,blue?0x618899:steel)
    }
    for(let j=0;j<=m;j++){
      const z=y+pitch*j;
      flat(f,u,d+.056,z-.019,width,.046,blue?0x47697e:0x324249);
      if(j%2===0)flat(f,u,d+.057,z+.036,width,.017,0x839ba5)
    }
  }
  function edgeStrip(f,y=0){
    const width=f.length;
    slab(f,0,y,width,roof-y);
    cap(f,0,.044,roof-.197,width+.024,.176,.108,pearl,shade,lip);
    flat(f,0,.058,y+.02,width,.13,shade)
  }
  function soffit(f,a,b,z,back,col){
    const face=sheet('trim').face;
    face([f.pt(a,-back,z),f.pt(b,-back,z),f.pt(b,.17,z),f.pt(a,.17,z)],col);
    const n=Math.ceil((b-a)/1.31);
    for(let j=0;j<=n;j++){
      const x=a+(b-a)*j/n;
      f.B(x,-back*.5,z-.022,.012,back,.021,0x656968)
    }
    for(let j=0;j<back;j+=1.48)f.B((a+b)*.5,-j,z-.021,b-a,.014,.022,0x63686a)
  }
  sector(name('Culture / angled stone grid'));
  for(const sign of [-1,1]){
    const m=sign*(w+x)/2;
    slab(U,m,.033,w-x,roof-.033,.11,'pearl',0xeef3f8,7.924);
    cap(U,sign*x,.115,base-.217,.121,roof-base+.217,.157,pearl,shade,lip);
    U.B(sign*(w-.09),.047,.05,.187,.119,roof-.05,0xb5b3a9);
    slab(U,m,.042,w-x,.52,.157,'mica')
  }
  // Rows 19 to 21 stop at a terrace four bays wide.
  grid(U,0,base,A.throat,10,A.upper,A.floor,(i,j)=>j>=12&&j<15&&i<4);
  for(const [z,h]of [[arcade,.759],[sill-.341,.34],[base-.592,.665],[topCut-.129,.23],[endCut-.091,.203]]){
    const t=z===topCut-.129||z===endCut-.091;
    cap(U,t?-x+W*2:0,-.046,z,t?W*4:A.throat,h,.333,0xb3b2ab,shade,0xd1d2ce)
  }
  slab(U,0,81.073,A.throat,roof-81.073,.094,'pearl',0xf5f8fa);
  cap(U,0,.142,roof-.151,A.w+.024,.15,.149,0xbdbdb6,0x918e83,lip);
  const tx=-x+W*2;
  for(const [u,z,h,width,back] of [[tx,topCut,endCut-topCut,W*4,7.463],
                                    [0,sill,base-sill,A.throat,6.75]]){
    curtain(U,u,z+.094,width-.046,h-.124,Math.ceil(width/1.391),Math.round(h/1.794),-back+.081,false);
    for(const sign of [-1,1]){
      const a=u+sign*width*.5,v=k.elevation(U,a,0,a,-back);
      slab(sign===1?v:side(v.q,v.p),0,z,v.length,h,.026,'mica',0xd1d5d8);
      U.B(a,.018,z,.066,.167,h,0x92999a)
    }
    soffit(U,u-width/2,u+width/2,z+h-.021,back-.031,0x626661);
    U.B(u,-back*.5,z+.016,width,back,.069,slate)
  }
  // A low railing inside the high cut, set back behind the edge beam.
  k.rail(U,tx-W*2+.09,topCut+.07,tx+W*2-.09,topCut+.07,-.813,0x687279,1.574);
  grid(U,0,arcade+.621,A.throat,10,2,(sill-arcade-.755)*.5);
  // Individual three-dimensional red characters and their feet, visible
  // against the void from the pavement, not painted across the lower bays.
  const text='文化大厦';
  for(let i=0;i<4;i++){
    const u=(i-1.5)*3.468;
    for(const b of [-.422,.422]){
      U.B(u+b,-.197,sill+.072,.111,.11,.862,0x64434b);
      U.B(u+b,-.51,sill+.047,.227,.923,.112,steel);
      pipe(U.pt(u+b,-.224,sill+.836),U.pt(u+b,-1.215,sill+.08),.037,0x433d3d)
    }
    k.raised(U,text[i],u,.193,sill+.365,3.281,2.891,red,'STXingkai,KaiTi,serif')
  }
  k.seal(U,'Culture Square / upper crest',-15.212,.367,81.174,1.463,inscription,'');
  k.raised(U,'中国人民大学文化科技园',-5.077,.39,81.204,17.915,1.385,inscription,'sans');

  sector(name('Culture / two curtain walls and narrow returns'));
  for(const i of [0,1,2,3,4,5,7,8,9,10,11,12])edgeStrip(face(i));
  for(const [j,f] of [sw,nw].entries()){
    const side=f.length,ret=j===0?-1:1;
    // The large panes start beyond the cleft next to the three-column
    // end of the rear bar. Both are set in heavy stone frames.
    curtain(f,.03,.573,side-.531,arcade-.743,Math.round(side/1.636),6,.073,false);
    curtain(f,.03,arcade+.241,side-.621,sill-arcade-.343,Math.round(side/1.376),4,.121);
    flat(f,0,.194,sill,side-.26,.536,0x404e55);
    curtain(f,0,sill+.592,side-.313,base-sill-1.059,Math.round(side/1.211),2,.073,false);
    curtain(f,0,base,side-.493,roof-base-.422,Math.ceil(side/1.285),2*A.upper,.106);
    for(let a of [-1,1])f.B(a*(side/2-.151),.155,.067,.272,.379,roof-.173,0xa7a9a6);
    for(let [y,h]of [[arcade-.237,.391],[sill-.272,.291],[base-.52,.552],[roof-.366,.321]])
      f.B(0,.058,y,side+.022,.513,h,0x9fa5a4);
    const small=j===0?south:north,wing=small.length;
    grid(small,0,base,wing*.658,3,A.upper,A.floor);
    curtain(small,0,1.047,wing*.658,base-2.251,6,11,.094,false);
    small.B(0,.098,.038,wing-.072,.192,.862,0x888881);
    const plane=cheek[j];
    for(let y=4.19;y<77;y+=3.62)flat(plane,0,.082,y,plane.length-.01,.017,0x878d8f);
    const reveal=face(j?10:2);
    curtain(reveal,0,1.176,reveal.length-.159,roof-1.913,2,40,.056,false);
    flat(reveal,ret*(reveal.length/2-.153),.131,.112,.23,roof-.277,0x747c80)
  }
  sector(name('Culture / western cornice and college crest'));
  edgeStrip(fWest);
  const end=fWest.length/2-8.652,mid=28.218;
  for(const s of [-1,1]){
    const u=end*s;
    grid(fWest,u,base,10.541,3,A.upper,A.floor);
    curtain(fWest,u,.866,10.528,base-1.072,6,11,.175,false);
    for(let j=0;j<22;j++){
      const z=j<6?j*3.749+.763:base+(j-6)*3.62+.729;
      k.sash(fWest,16.264*s,.079,z,.755,1.941,1,{c:steel,light:lip,lip:.112,mirror:.34})
    }
    for(let u of [14.759,17.661,28.447])
      cap(fWest,u*s,.051,.043,.201,roof-.064,.193,0xb2b1aa,0x868984,0xc5c4b9)
  }
  grid(fWest,0,base,mid,8,A.upper-1,A.floor);
  grid(fWest,0,.584,mid,8,6,(base-.584)/6);
  fWest.B(0,.057,77.749,mid+.798,.338,.739,0x28343b);
  cap(fWest,0,.094,78.418,mid+1.124,4.202,.438,0xbcb9b2,shade,0xd8d6d0);
  k.seal(fWest,'Culture Square / west crest',-6.183,.654,79.005,2.889,inscription,'');
  k.raised(fWest,'文化大厦',1.611,.66,80.048,10.96,2.021,inscription,'STXingkai,KaiTi,serif');
  k.raised(fWest,'CULTURE    SQUARE',1.615,.654,78.957,10.654,.923,inscription,'Georgia,serif');
  k.flush();
  cultureArcade(k,b);
  cultureRoof(k,b)
}


function cultureArcade(k,b){
  const {H,name,frames,sector,side,sheet,cap,flat,rim,glass,pipe,skin,rail}=k;
  const f=frames.eastFace,A=H.tower,g=0x3c505a,steel=0xb3b7b3,ch=0xd4d1c6,
    dark=0x414b50,granite=0x878887,top=A.level[0];
  sector(name('Culture / curved atrium, stainless drum doors'));
  for(const [a,b]of [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[7,8],[8,9],[9,10],[10,11],[11,12],[12,13],[13,0]]){
    const e=side(A.faces[a],A.faces[b]);
    if(e.length<2.42)continue;
    cap(e,0,.059,.024,e.length,.488,.134,granite,dark,steel)
  }
  const roof=sheet('trim').face;
  for(let i=1;i<A.arc.length;i++){
    const seg=side(A.arc[i-1],A.arc[i]),l=seg.length;
    const middle=i===9;
    const bottom=middle?3.614:.347;
    // The middle section is a chord beneath one continuous metal arch.
    if(!middle){
      seg.B(0,.046,.032,l,.193,.304,0x686c69);
      flat(seg,0,.081,.348,l,top-.348,0x465662);
      glass(seg,0,.143,.371,l,2.93,1,1,{bar:.041,c:dark,mirror:.592,continuous:true});
      seg.B(0,.153,3.309,l,.139,.124,g);
      seg.B(0,.163,3.478,l,.153,.099,dark)
    }
    const panels=middle?8:1;
    for(let j=0;j<panels;j++){
      const u=l*((j+.5)/panels-.5),w=l/panels;
      seg.pane(u,.104,3.541,w-.016,top-3.6,true,0,.683);
      for(let a=0;a<6;a++){
        const y=3.561+a*1.426;
        flat(seg,u,.14,y,w,.036,0x364b56);
        if((j+i)%5===0&&a===4)flat(seg,u,.142,y+.043,w,.111,0x78868b)
      }
      seg.B(u-w/2,.141,bottom,.042,.121,top-bottom,g);
      flat(seg,u-w/2+.019,.206,bottom,.012,top-bottom,0x789498)
    }
    const aa=A.arc[i-1],bb=A.arc[i],ptx=point=>point.map((v,j)=>v-A.faces[6][j]).reduce((s,v,j)=>s+v*f.u[j],0)-A.w/2;
    roof([[...aa,top-.043],[...bb,top-.043],f.pt(ptx(bb),.028,top-.043),f.pt(ptx(aa),.028,top-.043)],0x777a78);
    if(i%2===0){
      const x=ptx(aa),y=ptx(bb);
      k.canopyLight(f,(x+y)*.5,-1.34,top-.053,.146)
    }
  }
  for(let j=0;j<8;j++)f.B(0,-j*1.357,top-.028,Math.max(1,A.throat-(j>3?(7-j)*4:0)),.011,.024,0x596161);
  const E=side(A.arc[8],A.arc[9]);
  k.streetWall(E,b,3.548,'slate',0xffffff,.022,.018,5.326);
  glass(E,0,.217,.176,1.573,3.116,1,1,{c:steel,bar:.043,mirror:.585,door:true,heavy:true});
  for(const s of [-1,1]){
    E.B(s*.789,.172,.155,.04,.273,3.174,0xb1aba0);
    E.B(s*.023,.273,.169,.011,.093,3.17,0x415157)
  }
  E.B(0,.312,3.302,13.541,.776,.731,0x898e8a);
  skin(E,0,.708,3.328,13.627,.669,'mica',0xf2f8fc,5.234);
  for(const s of [-1,1]){
    E.B(s*6.452,.315,.06,.534,.761,3.309,0x828883);
    flat(E,s*6.661,.699,.069,.055,3.199,0xb4b1a4);
    E.B(s*5.737,.103,.122,.462,.354,3.095,0x444b4d);
    for(let d of [-.231,-1.519,-2.948])k.canopyLight(f,s*5,d,top-.049,.097)
  }
  function rotary(e){
    const t=k.stepFor(e),q=frames[e.key],z=t.top,d=-e.inset,w=e.opening;
    k.tread(q,t,e.inset);
    rim(q,0,d+.013,z,w-.086,e.head-z-.068,e.inset+.111,.086,steel,0x908c83);
    flat(q,0,d+.019,z+.012,w-.1,e.head-z-.105,0x27363d);
    // Fixed side leaves, then two faceted drum sides with a clear mouth.
    // The two-part rotating leaf is at the threshold, behind the opening.
    for(const sign of [-1,1]){
      const x=sign*1.789;
      glass(q,x,d+.073,z+.025,1.009,2.721,1,1,{c:steel,bar:.082,mirror:.46,door:true,heavy:true});
      q.B(x-sign*.513,d+.331,z+.019,.108,.728,2.79,steel);
      q.B(x+sign*.527,d+.681,z+.043,.132,.529,2.78,steel);
      q.B(x,d+.627,z+2.746,1.124,.606,.147,steel);
      q.B(x-sign*.359,d+.275,z+.635,.032,.059,1.165,0xe7dfcd);
      for(const y of [.689,1.746])q.B(x-sign*.359,d+.196,z+y,.027,.154,.03,0xc7c6b8)
    }
    const a=1.175;
    function p(t,y,r=a){return q.pt(Math.sin(t)*r,d+.135+Math.cos(t)*r,z+y)}
    const n=24;
    for(let j=0;j<n;j++){
      const T=Math.PI*(j/n-.5),R=Math.PI*((j+1)/n-.5);
      const part=side(p(T,0),p(R,0));
      if(j<7||j>=17){
        const h=2.493;
        part.pane(0,.018,z+.042,part.length+.008,h,true,0,.475);
        part.B(part.length/2,.021,z+.027,.017,.042,h,dark);
        for(const y of [.036,1.133,2.411])part.B(0,.043,z+y,part.length+.003,.044,y===1.133?.029:.089,steel)
      }
      const f=sheet('trim').face;
      f([p(T,2.479,1.277),p(R,2.479,1.277),p(R,2.782,1.277),p(T,2.782,1.277)],j%7?0xbabbb4:0xa2a7a7);
      f([q.pt(0,d+.135,z+2.782),p(R,2.782,1.277),p(T,2.782,1.277)],0x9a9b92);
      f([q.pt(0,d+.135,z+2.479),p(T,2.479,1.277),p(R,2.479,1.277)],0x666b6a);
      pipe(p(T,2.464,1.255),p(R,2.464,1.255),.015,ch)
    }
    q.post(0,d+.139,z+.022,2.49,.055,steel);
    for(const s of [-1,1]){
      const bank=[q.pt(0,d+.141),q.pt(s*1.102,d+.19)];
      const wing=s<0?side(bank[1],bank[0]):side(bank[0],bank[1]);
      glass(wing,0,.012,z+.064,wing.length,2.364,1,1,{c:ch,door:true,mirror:.27,bar:.037,heavy:true});
      wing.B(0,.079,z+1.053,wing.length,.049,.034,0xa84445);
      q.B(s*.871,d+.332,z+.681,.023,.062,1.071,ch)
    }
    for(let a=0;a<4;a++)q.B(0,.531+a*.171,z+.008,1.526,.141,.014,0x767266);
    q.B(0,t.landing-.041,z-.024,t.width,.067,.033,0xc09859)
  }
  for(const e of k.entries(b.key))rotary(e);
  const D=frames.cultureSouth,r=H.ramps[0],end=-3.167,start=end-r.length;
  D.hole([[start,.021],[end,.021],[end,.143],[start,.071]],.063,1.759,0xbcb9ac);
  for(let d of [.102,1.804])rail(D,start,.071,end,.143,d,steel,1.173);
  D.B(-4.805,.099,.1,3.295,.041,.054,0xb9b6aa);
  k.raised(E,'甲59号',-6.446,.727,1.557,.422,.159,'#f8e9d4','sans');
  for(const s of [-1,1]){
    const e=frames[s<0?'cultureSouth':'cultureNorth'];
    e.B(0,1.263,.151,2.136,.354,.013,0x5e5a58);
    for(let j=-7;j<=7;j++)e.B(j*.136,1.261,.165,.012,.351,.008,0x948a78)
  }
  k.flush()
}

function cultureRoof(k,b){
  const {H,sector,name,flat,pipe,side,poly,frame,cap}=k;
  const A=H.tower,h=b.height;
  sector(name('Culture / stepped plant court'));
  // A lower roof deck with the open west service court and a raised
  // parapet around the angled eastern end. The roofline is 82.75 m.
  poly(A.typical,.084,0x9a9990,81.2);
  for(let j=0;j<A.faces.length;j++){
    const f=side(A.faces[j],A.faces[(j+1)%A.faces.length]);
    f.B(0,-.201,81.16,f.length+.031,.446,h-81.16,0xabaaa4);
    f.B(0,-.215,h-.067,f.length+.099,.522,.067,0xd1cfc0)
  }
  const f=side(A.faces[13],A.faces[0]);
  for(let s of [-1,1]){
    const u=23.248*s;
    k.roofUnit(f,u,-8.39,81.278,13.052,13.574,1.139,7);
    f.B(u,-7.589,82.542,3.251,4.769,.11,0xbcbcb2);
    f.B(u,-6.42,82.651,1.067,2.216,.067,0x535e5e)
  }
  for(let j=-3;j<=3;j++)k.chill(f,j*4.383,-7.87,81.306,3.691,2.686,2);
  for(let d of [-11.99,-4.741]){
    f.B(0,d,81.284,30.873,.514,.196,0x77776f);
    for(let j=0;j<3;j++)pipe(f.pt(-15.3,d+j*.131,81.637),f.pt(15.3,d+j*.131,81.637),.058,0xadaea7)
  }
  f.B(0,-17.231,81.279,38.417,1.263,.688,0xadaea4);
  for(let i=-4;i<=4;i++){
    f.B(i*4.281,-17.234,81.905,3.739,1.292,.112,0x86877f);
    for(let j=-3;j<=3;j++)f.B(i*4.281+.412*j,-17.231,82.022,.063,1.388,.052,0xb7b8ac)
  }
  for(let x of [-16.1,-11.94,0,11.94,16.1]){
    const g=k.frames.eastFace;
    for(let j=0;j<2;j++)g.B(x+j*.261,-5.619,81.29,.074,10.317,.126,0x6b7578)
  }
}
