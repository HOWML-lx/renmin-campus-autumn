/* 07 • 图书馆 / 國學館. Coordinates below use the front column axes.
   The lobby and the reading wings are separated by open air. Trees in the
   glass slots are actual geometry in the two light wells. */
function buildReadingCourt(api){
  const {T,D,side,entry,faces,skin,box,rod,frame,group,mesh,facets,push,soft,pipe,stretch,rand,take}=api;
  const k=westFabric(api),{flat,rim,glass}=k,L=D.reading.library.model,G=D.reading.guoxue.model;
  const art=D.art.library,f=entry('library'),{B,pt}=f,q=entry('guoxue');
  const lintel=0xe3e1d8,ink=0x474e50,al=0x959999,stone=0x888b8e,ceiling=0x656865;
  const sill=0x666c71,bronze=0x8a6040,cedar=0xa96030;
  // A surface normal to the main wall. +1 faces east.
  const ret=(wall,u,a,b,s)=>side(wall.pt(u,s>0?b:a),wall.pt(u,s>0?a:b));
  const rear=(u1,u2,d)=>side(pt(u2,d),pt(u1,d));
  const south=(u1,u2,d)=>side(pt(u1,d),pt(u2,d));
  function ledge(u,d,y,w,length,tone=0xdddcd6){
    B(u,d,y,w,length,.27,tone);
    B(u,d,y+.266,w+.13,length+.12,.057,0xbcc2ba);
    B(u,d,y-.074,w-.21,length-.19,.075,0x5b6060)
  }

  // Hand-built roof tiers, trapezoidal hips, fascia, raised ridges and seams.
  function hip(u,d,y,w,h,up,inset,colors,n=38){
    const facetsRoof=facets(),a=w/2,b=h/2,z=y+up;
    const square=(x,r,k)=>[pt(u-x,d-r,k),pt(u+x,d-r,k),pt(u+x,d+r,k),pt(u-x,d+r,k)];
    const p=square(a,b,y),q=square(a-inset,b-inset,z);
    for(let i=0;i<4;i++){
      const j=(i+1)%4;
      const add=(v,x)=>v[i].map((a,k)=>a+(v[j][k]-a)*x);
      const ratio=Math.max(8,Math.round(n*(i%2?b/a:1)));
      for(let l=0;l<ratio;l++){
        const x=l/ratio,t=(l+1)/ratio;
        facetsRoof.face([add(p,x),add(p,t),add(q,t),add(q,x)],take(colors));
        if(l>0)stretch(add(p,x),add(q,x),.064,.065,0x787c76)
      }
      stretch(p[i],q[i],.213,.166,0xb1b5ad)
    }
    facetsRoof.face(q,0x91918a);
    const g=facetsRoof.geometry();
    mesh('Guoxue stepped roof',g,new T.MeshStandardMaterial({vertexColors:true,roughness:.69,side:T.DoubleSide}));
    ledge(u,d,y-.312,w,h,0x717575)
  }

  function column(u,d,a,b,r,outer=false){
    const [x,z]=pt(u,d),shape=new T.CylinderGeometry(.96,1,1,32);
    push(shape,outer?0xeeeae2:0xd1d3ce,[z,(a+b)/2,-x],[r,b-a,r]);
    for(const [y,h,size]of [[a,.048,1.02],[b-.039,.049,1.01]])
      push(shape,y===a?0xbfb9b0:0x565654,[z,y+h*.5,-x],[r*size,h,r*size]);
    shape.dispose()
  }
  function coping(g,u,d,h,w){
    g.B(u,d+.028,h-.167,w,.134,.15,0x7a7d7e);
    g.B(u,d+.023,h-.037,w,.188,.051,0xadb1af)
  }
  function shirt(g,u,d,y,w,h,low=false){
    skin(g,u,d,y,w,h,'blueGranite',low?0xe1e6ee:0xf3f6fa,low?3.99:4.52);
    if(y<.9)flat(g,u,d+.013,y,w,.568-y,sill)
  }
  function grille(g,u,d,y,w,h,n,wide=false){
    const dw=w/n;
    glass(g,u,d,y,w,h,n*2,wide?3:2,{c:0x364044,mirror:.342,bar:.063,continuous:true});
    for(let i=0;i<n;i++){
      const x=u+(i-(n-1)*.5)*dw;
      const v=wide?dw*.778:dw*.613,m=wide?10:7;
      g.B(x-v*.5,d+.212,y,.077,.245,h,0x5b4536);
      g.B(x+v*.5,d+.212,y,.077,.245,h,0x5b4536);
      for(let j=0;j<=m;j++){
        const a=x+v*(j/m-.5);
        flat(g,a,d+.277,y,.045,h,0x51382d);
        flat(g,a+.025,d+.284,y,.023,h,0xb98964)
      }
      const N=Math.round(h/(wide?.146:.131));
      for(let j=0;j<N;j++){
        const b=y+(j+.26)*h/N;
        flat(g,x,d+.262,b,v,.054,take([0x6b4533,0x6c4937,0x865f46]));
        if(wide||j%2===0)flat(g,x,d+.261,b+.055,v,.021,0xb88c66)
      }
    }
    for(let i=0;i<=n;i++){
      const x=u+dw*(i-n*.5);
      g.B(x,d+.178,y,.154,.481,h,0x686d6c);
      flat(g,x,d+.423,y,.073,h,0xbabbaf)
    }
  }
  function slot(g,u,d,y,w,h,rail=0){
    rim(g,u,d+.076,y,w,h,.196,.061,0x666b6d,0x999d9c);
    glass(g,u,d+.083,y,w,h,w>2?3:1,1,{bar:.057,c:0x4c4641,mirror:.243,continuous:true});
    if(!rail)return;
    const x=u+rail*w*(w>2?.025:.215),span=w*(w>2?.535:.463);
    for(let j=0;j<=2;j++){
      g.B(x+span*(j-1)*.5,d+.27,y,.052,.128,h,0x583e32)
    }
    const num=Math.round(h/.149);
    for(let j=0;j<num;j++){
      flat(g,x,d+.31,y+(.5+j)*h/num,span,.081,0x694332);
      flat(g,x,d+.315,y+(.38+j)*h/num,span,.014,0xc08862)
    }
  }

  k.sector('Library - paired colonnade');
  for(const [u,d,r]of f.step.posts){
    const near=!d,outer=Math.abs(u)>8;
    const height=near&&outer?L.outer:L.inner,foot=.618,w=2*r;
    B(u,d,foot,w,w,height-foot,stone);
    B(u,d,foot,w+.106,w+.106,.086,sill);
    B(u,d,height-.046,w+.046,w+.041,.046,0xaeb0af);
    for(const s of [-1,1]){
      const v=ret(f,u+s*r,d-r,d+r,s);
      const a=s>0?south(u-r,u+r,d+r):rear(u-r,u+r,d-r);
      for(const wall of [a,v]){
        shirt(wall,0,.008,foot+.06,w-.008,height-foot-.11,true);
        for(let z=height-.65;z>foot;z-=.651)flat(wall,0,.015,z,w,.018,0x575a5c)
      }
    }
    column(u,d,height,L.parapet+.1058*d+.031,near?.552:.437,near);
    if(near){
      for(const [y,h,width] of [[L.low,1.139,.668],[L.high,.994,.617]])
        B(u,-L.rear/2,y-h/2,width,L.rear+.431,h,0xceccc3)
    }
  }
  for(const z of [0,-L.rear]){
    for(const [y,h,w] of [[L.low,1.195,.727],[L.high,1.038,.618]]){
      B(0,z-.117,y-h/2,3*L.pitch+.43,w,h,z?0xc9ccc6:lintel);
      B(0,z-.119,y-h/2,3*L.pitch+.375,w+.016,.056,0xc4c2ba)
    }
  }
  B(0,-.241,L.low+.531,L.pitch,.436,L.high-L.low-.976,0x858d95);
  for(const j of [-1,0,1]){
    B(0,-.014,L.sign+.524*j,L.pitch,.021,.018,0x676d71)
  }
  readingBronze(k,f,'圖書館',.009,L.sign,L.gx,1.487);
  function eave(a,b,lo,hi,z,pearl=false){
    const u=(a+b)*.5,d=(lo+hi)*.5,w=b-a,l=hi-lo;
    B(u,d,z,w,l,.493,pearl?0x939792:0x93948f);
    B(u,d,z-.028,w-.045,l-.042,.068,ceiling);
    ledge(u,d,z+.471,w+.19,l+.19,0x858988);
    const n=Math.ceil(w/1.062);
    for(let j=0;j<=n;j++){
      const x=a+w*j/n;
      B(x,d,z-.045,.017,l,.019,0x383f40);
      B(x,hi+.019,z+.046,.021,.042,.453,0x595f5e);
      if(!(j%3))B(x,d,z+.791,.036,l+.02,.031,0xb6b8ac)
    }
    for(let j=0;j<l-.96;j+=1.66)B(u,hi-j,z-.042,w,.022,.012,0x424647);
    B(u,hi+.042,z+.043,w+.065,.086,.057,0xbcbdbb);
    B(u,hi+.018,z-.064,w+.073,.092,.057,0x44494b)
  }
  // Rear edge of the sloping plane in W120/W132, above the second beam.
  // Only the north end is open. Looking under it reveals sky over the lobby.
  const frontDrop=.1058,frontZ=3.21,backZ=-19.437;
  const under=d=>L.parapet+frontDrop*Math.max(backZ,d)+.0486*Math.max(0,backZ-d);
  function monoRoof(a,b,lo,hi){
    const g=facets(),w=.613,face=g.face;
    const P=(u,d,h=0)=>pt(u,d,under(d)+h);
    face([P(a,lo,w),P(b,lo,w),P(b,hi,w),P(a,hi,w)],0x898d89,null,true);
    face([P(a,lo),P(b,lo),P(b,hi),P(a,hi)],0x686d6e);
    for(const x of [a,b])face([P(x,lo),P(x,hi),P(x,hi,w),P(x,lo,w)],0x858989,null,x>b-.1);
    for(const d of [hi,lo]){
      const f=d===hi?1:-1;
      face([P(a,d),P(b,d),P(b,d,w),P(a,d,w)],0x979a98,null,f<0);
      B((a+b)*.5,d+f*.015,under(d)+.058,b-a+.046,.066,.041,0xa8aaa5);
      B((a+b)*.5,d+f*.03,under(d)-.069,b-a+.032,.148,.083,0x555957);
      B((a+b)*.5,d+f*.055,under(d)+w-.013,b-a+.044,.071,.041,0xb5b5ae)
    }
    const count=Math.ceil((b-a)/.912);
    for(let i=0;i<=count;i++){
      const x=a+(b-a)*i/count;
      face([P(x,lo,-.018),P(x+.021,lo,-.018),P(x+.021,hi,-.018),P(x,hi,-.018)],0x414644);
      B(x,hi+.011,under(hi)+.05,.022,.043,w-.032,0x606262);
      if(!(i%2))stretch(P(x,hi,w+.017),P(x,lo,w+.017),.039,.058,0x9da19d)
    }
    for(let j=0;j<14;j++){
      const d=hi-(hi-lo)*j/14;
      B((a+b)*.5,d,under(d)-.018,b-a,.023,.017,0x444744)
    }
    mesh('Reading • folded south eave',g.geometry(),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.876}))
  }
  monoRoof(-78.76,94.13,backZ,frontZ);
  // Ends of the stone cheeks, two heights on the same flight.
  for(const s of [-1,1]){
    B(s*(L.toe+.774),-8.404,.017,1.498,21.1,.562,0xaaa8a3);
    B(s*(L.toe+.774),-8.398,.565,1.502,21.158,.063,0xb5b3ad);
    B(s*(L.toe+.46),2.129,.014,.96,.417,.54,0x777a79);
    B(s*(L.toe+.46),2.122,.533,.981,.446,.084,0xb4b4b0);
    const w=L.wall-L.toe-1.506;
    B(s*(L.wall-.5*w),-8.46,.016,w-.008,20.908,.59,0x9f9e97);
    B(s*(L.wall-.5*w),-8.46,.598,w-.008,20.907,.018,0xaaa8a4)
  }

  k.sector('Library - recessed bronze and glass lobby');
  const doorY=.619,z=-L.doorZ-.366,nose=-L.canopyDepth;
  B(0,-15.42,doorY,20.31,7.709,6.659,0x263131);
  B(0,nose-4.581,L.canopyTop-1.215,L.canopy*2,9.162,1.21,0x666a6c);
  B(0,nose-4.587,L.canopyTop-.096,L.canopy*2+.065,9.231,.108,0x999c99);
  for(const s of [-1,1]){
    const wall=ret(f,s*10.166,-21.584,-11.568,s);
    glass(wall,0,.014,doorY,10.01,6.674,8,5,{bar:.079,mirror:.307,c:0x545b5b,continuous:true,heavy:true});
    B(s*10.13,-11.61,.62,.186,.187,6.61,ink)
  }
  for(let j=-10;j<=10;j++)flat(f,L.canopy*j/10,nose+.032,L.canopyTop-1.188,.025,1.11,0x404444);
  for(const a of [-1,1]){
    const w=10.196-L.entrance;
    glass(f,a*(L.entrance+w*.5),-11.517,doorY,w,6.609,5,5,
      {bar:.084,mirror:.304,c:0x54595a,continuous:true,heavy:true})
  }
  glass(f,0,-11.536,L.doorH,L.entrance*2,7.245-L.doorH,10,3,{bar:.081,mirror:.304,c:0x515a5b,continuous:true,heavy:true});
  B(0,z-.12,doorY,2*L.entrance,.766,L.doorH-doorY,0x312922);
  glass(f,0,z+.297,doorY,5.61,2.906,6,1,{bar:.094,mirror:.156,c:bronze,heavy:true,continuous:true});
  for(let i=0;i<=6;i++)B((i-3)*.933,z+.399,.623,.022,.079,2.864,0xc09d69);
  for(const x of [-1.866,0,1.866])for(const s of [-1,1]){
    B(x+s*.134,z+.476,1.476,.047,.066,1.215,0xd4ac72);
    for(const h of [1.522,2.621])B(x+s*.134,z+.406,h,.045,.142,.051,0xa87d50)
  }
  for(const h of [.682,2.129,3.467]){
    B(0,z+.369,h,5.73,.12,.044,0xbd9356)
  }
  for(const s of [-1,1]){
    for(let j=0;j<15;j++){
      const u=s*(2.918+.157*j);
      B(u,z+.361,doorY,.077,.204,2.986,0x7a573c);
      flat(f,u-.024,z+.465,doorY,.027,2.964,0xd4b479)
    }
    B(5.252*s,z+.246,doorY,.141,.46,3.125,0x79543c);
    B(5.281*s,z+.479,doorY,.065,.069,3.125,0xc79c68);
    // Low dark planters on the approach, clear of the central passage.
    const u=6.48*s;
    B(u,-10.015,doorY,1.114,1.046,1.087,0x484744);
    B(u,-10.015,1.651,1.186,1.127,.085,0x635f56);
    for(let j=0;j<24;j++){
      const [x,r]=pt(u+.945*(rand()-.5),-10.024+.85*(rand()-.5));
      push(soft,take([0x809639,0x526d37,0xa8b753,0xe4d694]),[r,1.739+.215*rand(),-x],[.243,.242,.214])
    }
  }
  B(0,z+.269,L.doorH-.353,10.706,.765,.34,0x694931);
  for(const a of [0,.251,.302])B(0,z+.661,L.doorH-.344+a,10.607,.081,.027,0xc59a68);
  B(0,z+.287,L.doorH-.018,10.933,.933,.062,0x476c6a);
  B(0,z+.755,L.doorH+.002,10.937,.041,.061,0x8a9c98);
  // Courtyard bridge. A narrow glass box rises above a lower two-storey
  // connector. The two long translucent roof lights are visible in flight.
  const deck=art.connector_m+.32;
  B(0,-39.881,deck-.061,19.704,42.339,2.473,0x495456);
  for(const s of [-1,1]){
    const wall=ret(f,s*9.878,-61.64,-19.64,s);
    glass(wall,0,.032,deck,41.82,2.492,27,2,{continuous:true,mirror:.396,c:ink});
    const low=ret(f,s*9.88,-52.44,-21.63,s);
    glass(low,0,.061,.631,30.73,deck-.711,19,3,{bar:.062,c:0x737474,continuous:true});
    low.B(0,.124,deck-.362,30.74,.414,.371,0x9c9c98)
  }
  B(0,-40.114,7.215,20.73,41.328,1.15,0x737678);
  ledge(0,-40.124,8.306,20.883,41.522,0x979997);
  for(const u of [-5.46,5.46]){
    B(u,-40.464,8.615,2.377,39.654,.253,0x888c8d);
    B(u,-40.432,8.861,2.12,39.45,.123,0xb1bfc0);
    for(let i=-10;i<=10;i++)B(u,-40.464+i*1.878,8.984,2.243,.098,.066,0xdadad2)
  }
  for(const j of [-1,1]){
    const x=j*18.644;
    // Flush brass directory and two small wall-mounted lamps.
    B(x,2.143,1.616,.799,.074,.404,0x9e875d);
    for(const v of [-.37,.37]){
      B(x+v,2.246,3.694,.047,.213,.078,0xddd9ce);
      B(x+v,2.391,3.774,.181,.271,.117,0xd2d3cf);
      B(x+v,2.527,3.774,.142,.014,.082,0x8e9c99)
    }
  }
  for(const j of [-1,1]){
    const u=18.771+.261*j;
    B(u,2.381,.015,.49,.521,.762,0x4d5658);
    B(u,2.669,.163,.387,.022,.421,j<0?0x375779:0x575959);
    B(u,2.664,.633,.326,.03,.093,0x262423)
  }
  B(18.769,2.381,.772,1.066,.612,.076,0x83817a);

  // Grey limestone turns into the court on both sides. The low western
  // return reveals the reading room behind it. The east wall is nearly blank.
  k.sector('Reading rooms - louvres and courtyard returns');
  const w=L.wall,t=L.setback,H=L.podium,lo=L.lower,west=-art.west_setback_m+t;
  const northEnd=-18.83,westEdge=-69.83;
  function dressed(g,y=0,h=H,c=0xf3f6fd,cover=true){
    skin(g,0,.078,y,g.length,h-y,'blueGranite',c,4.73);
    if(cover)coping(g,0,.056,h,g.length);
    if(y<1)flat(g,0,.103,y,g.length,.638-y,0x686d70)
  }
  for(const [u,h,s]of [[-w,lo,1],[w,H,-1]]){
    const end=ret(f,u,northEnd,t,s);
    dressed(end,0,h,s>0?0xd1d7dd:0xc3c8cf);
    if(s<0){
      const x=end.length*.5-4.694;
      glass(end,x,.193,.623,1.376,14.13,1,5,{bar:.066,mirror:.263,heavy:true});
      rim(end,x,.129,.643,1.448,14.1,.162,.074,0x5d6365);
      for(let j=1;j<3;j++)end.B(x,.232,j*4.633,.97,.219,.503,0xa6a7a1)
    }else{
      end.B(-end.length*.5+4.66,.142,3.08,5.59,.328,1.219,0x484440);
      for(let l=0;l<9;l++)flat(end,-end.length*.5+4.66,.309,3.116+.134*l,5.58,.064,0x76594a);
      slot(end,.376,.143,1.574,1.213,2.484,0)
    }
  }
  const east=south(w,92.51,t);
  dressed(east);
  for(let j=0;j<16;j++){
    const x=w+5.76+j*4.27,du=x-w-east.length/2;
    for(const h of [2.1,6.86,11.61]){
      if(j===3||j===11)continue;
      slot(east,du,.061,h,1.648,2.516,j<7?-1:1)
    }
  }
  for(const j of [3,11]){
    const u=5.76+j*4.27-east.length/2;
    glass(east,u,.12,.649,2.13,13.66,2,5,{c:ink,bar:.088});
    rim(east,u,.132,.64,2.17,13.71,.094,.071,0x616969)
  }
  // Blue-grey upper rooms and bronze solar screens. Segment the high
  // gallery by the same structural grid as the colonnade.
  function upper(u1,u2,d1,d2,high,count,slant=true,turn=false){
    const h=high-H,m=(u1+u2)*.5,l=(d1+d2)*.5,w=u2-u1,b=d2-d1;
    B(m,l,H-.027,w,b,h+.015,0x393f40);
    if(slant){
      const tri=facets();
      for(const x of [u1,u2]){
        tri.face([pt(x,d1,high-.021),pt(x,d2,high-.021),pt(x,d2,under(d2)),pt(x,d1,under(d1))],0x505657)
      }
      B(m,d2-.052,high-.033,w,.122,under(d2)-high+.049,0x555d5c);
      mesh('Reading • end of pitched screen',tri.geometry(),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}))
    }
    grille(south(u1,u2,d2),0,.089,H+.066,w-.14,(slant?under(d2):high)-H-.131,count,true);
    grille(rear(u1,u2,d1),0,.071,H+.059,w-.18,h-.152,count,true);
    for(const s of [-1,1]){
      const g=ret(f,s===1?u2:u1,d1,d2,s),dh=slant?under(d2)-high:0;
      if(turn&&s>0)glass(g,0,.086,H+.037,b-.202,h-.122,Math.ceil(b/1.064),3,{mirror:.296,bar:.067,continuous:true});
      else grille(g,0,.075,H+.036,b-.207,h-.111,Math.max(1,Math.round(b/8.6)),true);
      if(slant)for(let i=0;i<30;i++){
        const x=(i+.5)/30;
        flat(g,(.5-x)*b*s,.219,high-.077,.092,dh*x+.069,0x684c3d)
      }
    }
  }
  upper(19.112,91.29,-18.44,1.072,21.427,8,true,true);
  // A group of three recessed grilles is visible from above the east block.
  for(let j=0;j<3;j++){
    const u=47.39+j*7.74,d=-12.518;
    B(u,d,under(d),7.317,5.712,.967,0x596060);
    B(u,d,under(d)+.961,7.513,5.888,.206,0x9c9d99);
    B(u,d,under(d)+1.163,7.121,5.487,.091,0x444c4e);
    for(let l=-8;l<=8;l++)B(u+.409*l,d,under(d)+1.243,.121,5.488,.113,0x7c8785)
  }

  // Three light wells, then the shorter north building. Derive all the
  // reveals from the mapped outlines so no wing spans a courtyard.
  function returning(g,z=H,slats=true){
    if(g.length<.2)return;
    dressed(g,0,z,0xd5dbe2);
    const n=Math.floor((g.length-.82)/(slats?3.922:4.49));
    for(let j=0;j<n;j++){
      const x=(j+.5-n*.5)*g.length/n;
      for(let l=0;l<3;l++){
        const y=1.74+l*4.605;
        if(y+2.549>z)break;
        if(slats&&!(j%6))slot(g,x,.111,y,2.118,2.47,1);
        else glass(g,x,.134,y,slats?1.747:1.345,2.47,slats?2:1,1,{mirror:.219,bar:.063,split:.69})
      }
    }
  }
  faces('newLibrary',(g,i,ring)=>{
    if(ring){
      if(ring===1&&(i===5||i===4))return;
      returning(g);return
    }
    if(i===6||i===7||i===8)returning(g,H,false);
    if(i===9)returning(g,H,false);
    if(i===10||i===11)returning(g,deck,false)
  });
  const innerEast=rear(17.663,43.52,-20.18);
  returning(innerEast);
  glass(f,27.473,-32.139,deck+.146,12.77,H-deck-.486,11,4,{mirror:.227,c:ink,continuous:true});
  const innerW=ret(f,-26.467,-37.026,-18.844,1);
  returning(innerW);
  returning(rear(-26.53,-w,-18.823));
  returning(south(-26.403,-9.94,-37.047),deck,false);
  // Setbacks at the north and west sides of the Guoxue reading room.
  const closeWest=ret(f,-105.13,-69.31,t,-1);
  returning(closeWest,lo,false);
  returning(rear(-105.13,-26.47,-67.391),lo,false);
  returning(rear(westEdge,-26.47,-56.236),H,false);
  for(const [u1,u2,d1,d2,v]of [[25.66,47.49,-98.38,-61.83,22.663],[66.91,91.87,-98.38,-20.29,22.684],
      [25.69,47.57,-53.46,-33.87,23.421],[47.59,66.95,-98.38,-79.23,22.661],
      [47.73,66.91,-58.61,-46.19,20.402]]){
    upper(u1,u2,d1,d2,v,Math.max(2,Math.round((u2-u1)/8.98)),false,true);
    eave(u1-1.868,u2+1.856,d1-1.646,d2+1.752,v,true)
  }
  // Full-height screen on the side of the north stair tower.
  const bendEast=ret(f,10.216,-53.029,-45.786,-1);
  dressed(bendEast,deck,H,0xcbd1d3);
  glass(bendEast,0,.098,deck+.594,bendEast.length-.475,H-deck-1.416,6,4,{mirror:.303,continuous:true});
  glass(f,17.326,-45.675,deck+.633,14.039,H-deck-1.33,11,4,{mirror:.33,heavy:true,continuous:true});
  const tower=ret(f,24.374,-54.906,-33.343,-1);
  grille(tower,0,.221,1.16,10.431,21.841,2,true);
  for(const i of [-1,1])tower.B(5.449*i,.272,.72,.451,.462,22.542,ink);
  for(const u of [55.32,60.07,64.83]){
    B(u,-93.56,23.431,4.647,9.398,1.56,0xb4b5ab);
    B(u,-93.56,24.967,4.719,9.597,.223,0xd2cec2)
  }
  // Lower terrace and the column return. At the SW corner the upper
  // colonnade only turns north. A planted parapet continues farther west.
  k.sector('Guoxue - western terrace and upper gallery');
  const last=art.west_gallery_u.at(-1);
  for(const x of art.west_gallery_u)column(x,0,lo,L.parapet+.045,.511,true);
  for(let j=1;j<=7;j++)column(last,-j*L.pitch,lo,under(-j*L.pitch)+.024,.506,true);
  const zone=south(-105,-w,t+.013);
  dressed(zone,0,lo);
  const jog=south(westEdge,-w,west);
  dressed(jog,lo,H,0xe0e4ea);
  const westWall=ret(f,westEdge,-56.21,west,-1);
  dressed(westWall,lo,H,0xe1e4e4);
  const stepWall=ret(f,-w,-18.815,west,1);
  dressed(stepWall,lo,H,0xcbcdd1);
  for(let j=-1;j<=1;j++)slot(stepWall,j*3.345,.109,11.74,2.361,2.058,j||1);
  for(let j=0;j<9;j++){
    for(const y of [6.944,11.611]){
      if(j===5)continue;
      slot(westWall,(j-4)*4.726,.132,y,2.904,2.237,-1)
    }
  }
  glass(westWall,4.726,.223,7.654,3,6.296,3,3,{mirror:.316});
  for(let i=-6;i<=6;i++)B(westEdge-5.798,-26.928+i*4.343,lo+.029,11.425,.034,.019,0x595f5f);
  for(let i=0;i<7;i++)B(-76.011+i*8.682,-1.759,lo+.024,.031,7.271,.011,0x6f7371);
  for(let i=0;i<16;i++){
    const u=-104.9+i*4.364;
    if(u<-78)slot(zone,u+61.332,.132,2.22,1.624,2.648,-1)
  }
  const bed=ret(f,-82.14,-58.813,-2.198,-1);
  const northTerrace=rear(-104.71,-26.42,-64.184);
  for(const g of [bed,northTerrace]){
    g.B(0,0,lo+.019,g.length,3.034,.336,0x85897f);
    for(const d of [-1.515,1.515])g.B(0,d,lo+.34,g.length,.173,.213,0xb0aaa2);
    for(let j=0;j<g.length*.66;j++){
      const [x,r]=g.pt(j*1.5-g.length*.5+.84,rand()-.5);
      push(soft,take([0x8a873e,0x4e6e3f,0x7e8036]),[r,lo+.704,-x],[1.039,.624,.847])
    }
  }
  for(let j=0;j<3;j++){
    const u=-93.414,b=-13.79-j*16.31;
    B(u,b,lo+.018,16.92,14.06,.101,0x656e6b);
    B(u,b,lo+.097,15.717,12.984,.066,0x455a4f);
    for(let l=-4;l<=4;l++)B(u+l*1.813,b,lo+.168,.084,13.086,.106,0xa0967e);
    for(let l=-3;l<=3;l++)B(u,b+l*2.067,lo+.176,15.74,.093,.112,0xaea697)
  }

  // Five bays of the upper reading room, divided by a wide central glass
  // light. Horizontal openings align in the two lower ranges.
  const offset=-D.reading.separation;
  for(const s of [-1,1]){
    const n=s>0?6:4;
    for(let i=0;i<n;i++){
      const u=offset+s*(6.622+i*4.497);
      if(u<westEdge+1.181||u>-w-1.617)continue;
      const x=u-(westEdge-w)*.5;
      for(const y of [6.981,11.724])slot(jog,x,.073,y,2.793,2.121,-s)
    }
  }
  const gl=offset-(westEdge-w)*.5;
  glass(jog,gl,.136,lo+.013,G.glass*2,G.glassTop-lo,10,3,{mirror:.342,c:0x737979,heavy:true});
  rim(jog,gl,.157,lo+.019,G.glass*2,G.glassTop-lo,.211,.063,0x5a6064);
  upper(-68.821,-19.306,-18.52,west-.543,21.356,6);
  upper(-68.84,-27.24,-55.191,-19.866,21.362,5,false);
  monoRoof(-78.76,-25.351,-63.77,backZ);
  // Long rear canopy and hidden link to the eastern return.
  B(-22.14,-44.962,deck,12.947,18.367,14.73,0x686c6c);
  const returnEast=ret(f,-15.669,-54.155,-35.756,1);
  glass(returnEast,0,.082,deck+.21,18.282,14.421,10,5,{mirror:.349,c:0x575f60});
  grille(south(-28.56,-15.67,-35.733),0,.117,deck+.087,12.79,14.461,2,true);
  ledge(-22.218,-44.966,19.699,15.387,21.14,0x8b9190);

  const [hx,hd]=art.hip_center,[hw,hl]=art.hip_size;
  B(hx,hd,21.71,hw-.22,hl-.17,2.347,0x656a68);
  hip(hx,hd,24.128,hw,hl,2.57,8.43,[0x656c6d,0x717574,0x7b7e7b,0x69706f],57);
  hip(hx,hd,26.777,hw-15.86,hl-15.91,1.798,2.483,[0x858883,0x9b9e9d,0x929895,0x8a8d86],43);
  for(let row=-1;row<=1;row++){
    const d=hd+row*7.071;
    B(hx,d,28.471,21.709,6.99,.36,0x464f4e);
    hip(hx,d,28.916,21.891,6.96,1.543,2.805,[0xb1b4b1,0xb9bfbb,0xc9cdca,0xa6aaa4],36)
  }

  k.sector('Guoxue - limestone gateway');
  const W=G.outer,U=G.jamb,S=G.depth,H0=G.cap,coset=G.lintel;
  const top=q.step.top+.017;
  // One plate of stone wraps the projecting header, including the short
  // inclined soffits over the jambs. There is an inset glazing slot behind.
  for(const s of [-1,1]){
    const a=(U+W)*.5*s;
    q.B(a,(S-.08)/2,top,W-U,S-.035,H0-top,0x636970);
    const bend=ret(q,a-s*(W-U)/2,.04,S-.102,-s);
    const retSide=ret(q,s*W,0,S-.102,s);
    for(const wall of [bend,retSide]){
      skin(wall,0,.02,top,wall.length,H0-top-.046,'blueGranite',wall===bend?0x92989e:0xc7cacb,4.5)
    }
    const depth=S-.102;
    skin(q,a,depth+.018,top,W-U-.002,coset-top,'blueGranite',0xf9f9fa,4.686);
    const outline=facets(),d0=coset-.844;
    const edge=x=>q.pt(x,depth,d0),tip=x=>q.pt(x,S+.082,coset);
    const a1=s*W,a2=s*U;
    outline.face([edge(a1),edge(a2),tip(a2),tip(a1)],0x838a90);
    for(const x of [a1,a2])outline.face([edge(x),tip(x),q.pt(x,depth,coset)],0x858b8f);
    mesh('Guoxue inclined jamb',outline.geometry(),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}));
    // Stone cheeks on a level landing continue past the steps.
    q.B(s*4.371,2.251,.017,3.526,4.578,.572,0xaaa6a1);
    q.B(s*4.372,2.261,.569,3.586,4.619,.059,0xd1c8bc);
    for(let i=0;i<5;i++)flat(q,s*(2.651+i*.794),4.546,.037,.017,.53,0x706d69);
    for(let i=0;i<3;i++)q.B(s*4.373,1.369+i*1.072,top+.014,3.43,.014,.004,0x867f76);
    const x=s*(G.shoulder+W)/2;
    glass(q,x,.119,top,G.shoulder-W-.055,6.065,1,4,{heavy:true,continuous:true,c:0x60666b,bar:.069,mirror:.203});
    q.B(s*G.shoulder,.106,top,.063,.278,lo-top,0x85898c);
    for(let j=0;j<(s<0?4:6);j++){
      const u=s*(6.326+j*3.218);
      if(u+offset<-74.71||u+offset>-w-1.715)continue;
      slot(q,u,.121,1.751,1.531,2.837,-s)
    }
    const [x0,r]=q.pt(4.741*s,2.941);
    rod(x0,r,top,.488,.293,0x4f4640);
    rod(x0,r,top+.413,.093,.348,0x594c40);
    rod(x0,r,top+.489,.026,.298,0x342e2a);
    for(let i=0;i<35;i++){
      const az=i*2.397,z=Math.sin(i*.956),rad=.383*Math.sqrt(1-z*z);
      push(soft,take([0x80a442,0x719038,0x627a31,0x90ad47]),[r+Math.sin(az)*rad,top+.84+z*.358,-x0+Math.cos(az)*rad],[.241,.259,.216])
    }
  }
  q.B(0,(S+.06)*.5,coset,W*2,S+.073,H0-coset,0x83888d);
  skin(q,0,S+.091,coset,2*W,H0-coset,'blueGranite',0xffffff,4.323);
  coping(q,0,S+.068,H0,2*W);
  readingBronze(k,q,'國學館',S+.134,G.name,G.spacing,.967);
  q.B(0,1.264,coset-.122,U*2,2.645,.127,0x5b351f);
  for(let j=-6;j<=6;j++){
    const x=.382*j;
    q.B(x,1.272,coset-.274,.151,2.314,.205,j%3?0x985128:0xa36232);
    flat(q,x,2.447,coset-.269,.136,.138,0xd68b52)
  }
  q.B(0,1.344,coset-.442,U*2,.382,.248,0x9a4e26);
  for(const z of [coset-.484,coset-.394,coset-.211])q.B(0,1.537,z,2*U,.105,.068,0xd18341);
  q.B(0,.084,top,2*U,.122,coset-top-.116,0x45403b);
  skin(q,0,.167,top,U*2,coset-top-.261,'blueGranite',0x92979b,4.464);
  // Three levels of timber and the much darker inner doors.
  const doorHeight=G.header-top;
  q.B(0,.202,top,G.inset*2+.223,.067,doorHeight+.06,0x1e1a18);
  glass(q,0,.243,top+.018,G.inset*2-.083,doorHeight-.028,4,1,
    {bar:.051,mirror:.068,c:0x43332a,door:false,heavy:false});
  flat(q,0,.295,top,G.inset*2-.015,doorHeight,0x18161a);
  for(let j=-2;j<=2;j++)q.B(.73*j,.304,top,.053,.031,doorHeight,0x473526);
  for(const y of [top+.071,top+1.046,G.header-.57])q.B(0,.315,y,G.inset*2,.06,.052,0x4e3b2a);
  for(const s of [-1,1])q.B(.122*s,.352,top+.813,.04,.118,.731,0xad8753);
  for(const [x,z,d,r,h,c]of [[G.frame,G.frameTop,.214,.107,.15,0x844323],
      [G.frame-.111,G.frameTop-.161,.252,.317,.447,cedar],[G.inset+.05,G.header+.072,.34,.092,.149,0xd28647]]){
    for(const s of [-1,1]){
      q.B(s*(x-r/2),d-.036,top,r,.183,z-top-h,c);
      flat(q,s*(x-r*.29),d+.061,top,.017,z-top-h,0xe19a56)
    }
    q.B(0,d-.035,z-h,2*x,.182,h,c);
    flat(q,0,d+.068,z-h+.049,2*x,.03,0xeab373)
  }
  for(const u of [-1.23,-.616,0,.616,1.23])q.B(u,1.632,top+.002,.018,2.475,.004,0x807d75);
  q.B(0,.541,top,3.01,.426,.048,0x463c32);
  k.textTile(q,'国学馆',-5.123,.182,2.471,.58,.269,'#4a3c28','#c1a67b');
  k.textTile(q,'3',5.032,.207,2.929,.328,.329,'#f7f3ea','#b73432');
  k.textTile(q,'禁止吸烟',5.032,.209,2.523,.532,.315,'#faf7ed','#b83833');
  k.flush();
  k.unit.dispose();

  // Street-level cues from both directions. S/R positions of the two
  // exposed pine trunks are from the W75–103 sequence, not a generic row.
  group('Library - thresholds and garden lanterns');
  const pineGround=art.pines,walk=art.bamboo_r;
  for(const [x,r]of pineGround){
    box(x,r,.024,1.732,1.704,.015,0x56554b);
    for(const s of [-1,1]){
      box(x+s*.875,r,.032,.051,1.79,.021,al);
      box(x,r+s*.875,.032,1.74,.051,.021,al)
    }
    for(let i=0;i<168;i++){
      const v=.797*(2*rand()-1),u=.797*(2*rand()-1),k=.026+rand()*.077;
      push(api.round,take([0x9b9889,0x7c7666,0xbcb8ac,0x71675c,0x898775]),[r+u,.043,-x+v],[k,.023+rand()*.04,k*.94])
    }
  }
  for(const [x,r]of [[260.61,266.61],[284.58,274.8],[284.29,249.11],[284.55,261.77],
                   [302.51,246.95],[302.51,257.83],[302.61,270.93]]){
    const c=0x3c3835;
    rod(x,r,.018,.332,.157,c);rod(x,r,.31,2.631,.069,c);
    rod(x,r,2.944,.282,.125,ink);
    for(let j=0;j<4;j++){
      const a=1.571*j+.785;
      pipe([x+.091*Math.sin(a),r+.091*Math.cos(a),3.189],[x+.29*Math.sin(a),r+.29*Math.cos(a),3.71],.031,c)
    }
    const lantern=new T.CylinderGeometry(.241,.117,.457,4);
    push(lantern,0xf1e8d0,[r,3.46,-x],[1,1,1],.785);lantern.dispose();
    box(x,r,3.68,.488,.486,.091,c);
    box(x,r,3.76,.381,.385,.046,c)
  }
  for(let j=0;j<=3;j++){
    const x=293.41+(j-1.5)*3.865;
    box(x,256.586,.018,.057,30.34,.012,0x868788);
    box(x-.182,256.586,.017,.309,30.396,.011,0xaaa69d)
  }
  for(let j=0;j<11;j++)box(293.637,241.653+3.117*j,.018,19.468,.032,.012,0x908f8a);
  const northR=walk+1.663;
  box(272.382,walk-1.719,.038,23.341,.297,.428,0xc0b7a9);
  box(272.382,walk-1.719,.416,23.513,.349,.057,0xd9d2c3);
  for(let j=0;j<21;j++)box(260.754+j*1.161,walk-1.721,.047,.021,.305,.422,0x87847a);
  for(const x of [260.82,283.946]){
    box(x,264.805,.036,.309,5.326,.4,0xaca79f);
    box(x,264.805,.414,.377,5.482,.057,0xdfd3c6)
  }
  // Fine wire mesh rather than a continuous green strip.
  for(const wall of [frame([271.052,northR],[-1,0],20.771),frame([260.692,northR+1.687],[0,1],3.436),
                    frame([282.047,northR],[1,0],1.223),frame([282.66,northR+.743],[0,-1],1.509),
                    frame([283.397,northR+1.455],[1,0],1.518)]){
    const n=Math.round(wall.length/1.732);
    for(let j=0;j<=n;j++)wall.post((j/n-.5)*wall.length,0,.014,.999,.038,0x267455);
    for(let j=0;j<=n*14;j++)wall.B(wall.length*(j/(n*14)-.5),0,.041,.012,.012,.913,0x287f54);
    for(let j=0;j<=8;j++)wall.B(0,0,.096+.106*j,wall.length,.017,j===8?.03:.013,0x277047)
  }
  // Only the red return and the black braced back are recorded at X239.
  // The front is a restrained autumn graphic without invented event text.
  group('Bamboo walk • temporary display');
  box(285.465,267.65,.083,.094,1.616,2.925,0x9e302d);
  box(285.404,267.65,.101,.031,1.544,2.876,0x332b2b);
  for(const z of [266.921,267.645,268.381]){
    box(285.364,z,.037,.034,.037,2.931,0x9a9694);
    box(284.894,z,.037,1.072,.044,.044,0x7a7673);
    pipe([284.369,z,.079],[285.399,z,2.88],.023,0x626366);
    box(284.55,z,.081,.29,.128,.153,0x999384)
  }
  for(const y of [.074,.841,1.59,2.32,2.933])box(285.366,267.648,y,.045,1.541,.029,0x8d8c89);
  box(285.518,267.655,.224,.019,1.318,2.616,0xdaac69);
  box(285.53,267.655,.248,.016,1.264,2.568,0x972828);
  for(let j=0;j<8;j++){
    const x=285.545+j*.0005;
    pipe([x,267.092+.052*j,.461],[x,267.646+.054*j,2.651],.0075,0xb45939);
    pipe([x,267.212+.093*j,.459],[x,267.923+.034*j,1.661],.0082,0xc97c46)
  }
  // Low raised bed and the second gap in the bamboo beyond Guoxue.
  group('Guoxue • west planting bed');
  box(302.881,257.622,.027,.354,13.745,.461,0xaca79f);
  box(302.884,257.622,.486,.408,13.806,.048,0xd1c5b6);
  box(311.189,264.459,.032,16.557,.319,.452,0xb5afa2);
  box(311.189,264.464,.478,16.619,.355,.057,0xd5cbb9);
  for(let j=1;j<12;j++)box(302.697,250.815+j*1.132,.044,.018,.021,.425,0x837c76);
  const pine=facets();
  group('Library garden • pine trunks');
  for(const [j,[x,z]]of pineGround.entries()){
    const trunk=t=>[x-t*(j?1.186:.33),z+t*(j?-.788:.05),.056+t*(j?6.499:7.765)];
    for(let i=0;i<6;i++)pipe(trunk(i/6),trunk((i+1)/6),.226-.022*i,take([0x513c31,0x574132,0x4e3d33]));
    for(let i=0;i<24;i++){
      const th=2.4*i,dr=.22*(1-i/92),dx=.222*Math.cos(th),dz=.222*Math.sin(th);
      const t=rand()*.441,h=t+.082+rand()*.159;
      const a=trunk(t),b=trunk(h);
      pipe([a[0]+dx*(1-.552*t),a[1]+dz*(1-.552*t),a[2]],[b[0]+dx*(1-.626*h),b[1]+dz*(1-.626*h),b[2]],dr*.061,0x3d3129)
    }
    if(j)for(const r of [250.79,252.68]){
      pipe([248.596,r,.046],trunk(.583),.054,0x423f39);
      rod(248.596,r,.04,.131,.088,0x63625b)
    }
    for(let b=0;b<28;b++){
      const h=.436+b*.019,az=b*2.398,reach=.53+rand()*1.47+(1-h)*1.88;
      const t=trunk(h);
      const axis=[Math.sin(az),Math.cos(az),0];
      const end=[t[0]+axis[0]*reach,t[1]+axis[1]*reach,t[2]+.323+rand()*.913];
      const knee=[t[0]*.6+end[0]*.4,t[1]*.6+end[1]*.4,t[2]+.092];
      pipe(t,knee,.069,0x4d3d33);pipe(knee,end,.045,0x56483b);
      for(let l=0;l<6;l++){
        const a=l*2.4,b=(l?.234+rand()*.568:0);
        const pt=[end[0]+Math.sin(a)*b,end[1]+Math.cos(a)*b,end[2]+rand()*.487];
        pipe(end,pt,.026,0x635240);
        const green=take([0x485a35,0x5c6d3a,0x3f5836,0x53713d,0x68753f]);
        for(let n=0;n<26;n++){
          const th=2.398*n,r=rand()*.583,dx=Math.sin(th),dz=Math.cos(th);
          const x=pt[0]+r*dx,z=pt[1]+r*dz,y=pt[2]+.125*rand()-.146*r;
          pine.face([[x-.12*dz,z+.12*dx,y],[x+.237*dx,z+.237*dz,y+.069+rand()*.228],
            [x+.119*dz,z-.119*dx,y],[x-.284*dx,z-.243*dz,y-.169]],n%3?green:0x526537)
        }
      }
    }
  }
  mesh('Library • two leaning pine crowns',pine.geometry(),new T.MeshStandardMaterial({vertexColors:true,roughness:1,side:T.DoubleSide}),true,false,true);

  // Original geometry for the leafy passage in the library garden. Each
  // cane has nodes and branching sprays. The gap is also in the walk mask.
  const leaves=facets(),canes=facets();
  for(const s of [-1,1]){
    for(let i=0;i<(s>0?219:304);i++){
      const a=261.14+19.822*rand(),b=i<174?walk+s*(1.864+rand()*2.43):
        s>0?272.5+rand()*2.52:256.54+rand()*7.25;
      const lean=.72*(rand()-.5),arc=s<0?.943+rand()*1.343:.553+rand()*1.237,ht=(s<0?4.39:2.98)+rand()*3.73;
      const pos=(t,k=0,z=0)=>[a+t*lean+k,b+z-s*arc*t*t*(.792+.318*Math.cos(a*.811)),.05+t*ht];
      const rad=.023+rand()*.035;
      for(let j=0;j<4;j++){
        const t=j*.25,q=t+.25;
        for(const x of [0,1]){
          let da=x?rad:0,db=x?0:rad;
          canes.face([pos(t,-da,-db),pos(t,da,db),pos(q,da*.72,db*.72),pos(q,-da*.72,-db*.72)],
              take([0x8e9141,0x939644,0x93934c,0x638036,0x9b984a]));
          canes.face([pos(t,-da,-db),pos(t,da,db),pos(t+.006,da,db),pos(t+.006,-da,-db)],0xc5b866)
        }
      }
      for(let j=0;j<9;j++){
        const [s0,r0,h0]=pos(.219+rand()*.755),v=rand()*Math.PI*2,
              dx=Math.cos(v),dr=Math.sin(v),height=.136+rand()*.488,range=.234+rand()*.638;
        const x=s0+dx*range,z=r0+dr*range,h=h0+height;
        canes.face([[s0,r0,h0-.031],[x,z,h],[s0,r0,h0+.013]],0x748040);
        for(let k=0;k<5;k++){
          const v2=v+rand()*2.371-1.187,reach=.164+rand()*.282,drop=.044+rand()*.297;
          const u=Math.cos(v2)*reach,w=Math.sin(v2)*reach,zz=z-w*(k%3)/4,xx=x-u*(k%3)/4;
          leaves.face([[xx,zz,h],[xx+u*.44-w*.17,zz+w*.46+u*.146,h+.063],
                      [xx+u,zz+w,h-drop],[xx+u*.43+w*.17,zz+w*.45-u*.176,h+.01]],
                      take([0x6b9b41,0xacd455,0xb5bf45,0x9abb47,0x83a93d,0xb0cb5a]))
        }
      }
    }
  }
  // The last canes arch over the low wall and frame the first sight of the gate.
  const arcR=studyRandom(6794);
  for(let j=0;j<68;j++){
    const x=279.28+4.42*arcR(),r=266.11+1.228*arcR(),h=2.608+arcR()*2.219;
    const tilt=.64+1.39*arcR(),rise=t=>[x+.356*t,r+tilt*t*t,.082+t*h];
    for(let i=0;i<5;i++){
      const [a,b,d]=rise(.2*i),[c,e,f]=rise(.2*(i+1));
      canes.face([[a,b-.021,d],[a,b+.021,d],[c,e+.019,f],[c,e-.019,f]],0x86984a)
    }
    for(let i=0;i<10;i++){
      const az=2.4*i+j,[a,b,d]=rise(.354+.627*arcR()),len=.4+.581*arcR();
      const u=Math.cos(az)*len,v=Math.sin(az)*len;
      canes.face([[a,b,d-.039],[a+u,b+v,d+.29],[a,b,d]],0x6d8731);
      for(let q=-2;q<=2;q++){
        const s=a+u*.758,t=b+v*.758,w=u*.552+v*.276*q,z=v*.552-u*.276*q;
        leaves.face([[s,t,d+.199],[s+w*.43+.13*z,t+z*.43-w*.13,d+.239],[s+w,t+z,d-.139],[s+w*.44-z*.14,t+z*.44+w*.14,d+.175]],
          [0x86a743,0xa6b537,0x899d47,0x9bb249,0x699043][Math.floor(5*arcR())])
      }
    }
  }
  for(let i=0;i<195;i++){
    const x=303.237+arcR()*6.148,z=252.077+arcR()*11.966,h=2.57+3.176*arcR();
    const sprout=[x+arcR()*1.218-.617,z+arcR()*1.021-.485,h];
    canes.face([[x-.03,z-.013,.068],[x+.033,z+.018,.067],sprout],0x8c9749);
    for(let l=0;l<9;l++){
      const az=1.895*i+l*2.4,reach=.426+arcR()*.745,t=.28+arcR()*.677;
      const a=x+(sprout[0]-x)*t,b=z+(sprout[1]-z)*t,y=h*t;
      const u=Math.cos(az)*reach,v=Math.sin(az)*reach;
      canes.face([[a,b,y],[a+u,b+v,y+.213],[a,b,y+.029]],0x859533);
      for(let j=-1;j<=1;j++){
        const X=a+u*.66,Z=b+v*.66,w=u*.691+v*.492*j,q=v*.691-u*.492*j;
        leaves.face([[X,Z,y+.071],[X+w*.423-q*.135,Z+q*.401+w*.119,y+.257],
                    [X+w,Z+q,y-.112],[X+w*.418+q*.138,Z+q*.439-w*.133,y+.215]],
                   [0x7e9636,0xabbd46,0x9cac37,0x869841,0x728f38][Math.floor(arcR()*5)])
      }
    }
  }
  // Narrow tapering leaves include the denser shoulder hedges seen beyond
  // the west end of the bamboo passage and the potted shrubs at the stair.
  for(const s of [-1,1]){
    for(let i=0;i<152;i++){
      const x=s<0?(i<45?301.461:303.23)+rand()*6.78:278.43+rand()*4.42,
            z=s<0?268.723+rand()*5.211:248.133+rand()*14.22;
      const height=2.213+rand()*2.84,tilt=.551*rand()-.27,lean=rand()*.633;
      const point=h=>[x+h*tilt,z+lean*h,h*height];
      canes.face([[x-.035,z,.05],[x+.041,z,.05],point(1)],0x7a883f);
      for(let l=0;l<7;l++){
        const a=l*2.4+i,reach=.46+rand()*.496;
        const [x0,z0,h0]=point(.185+rand()*.79);
        const dx=Math.sin(a)*reach,dz=Math.cos(a)*reach,x1=x0+dx,z1=z0+dz,h=h0+.33;
        canes.face([[x0,z0,h0],[x1,z1,h],[x0,z0,h0+.041]],0x75873b);
        for(let j=-1;j<=1;j++){
          const u=dx*.631+dz*j*.428,v=dz*.631-dx*j*.428;
          leaves.face([[x1,z1,h],[x1+.38*u-.124*v,z1+.38*v+.124*u,h+.147],
                       [x1+u,z1+v,h-.321],[x1+.38*u+.124*v,z1+.38*v-.124*u,h+.173]],
                       take([0x657b32,0x6f8439,0x768f3c,0x849b37,0x9da948]))
        }
      }
    }
    const [cx,cz]=q.pt(4.741*s,2.941);
    for(let j=0;j<388;j++){
      const a=j*2.4,t=rand()*1.892-.907,rad=(.577+.116*rand())*Math.sqrt(1-t*t);
      const dx=Math.cos(a),dz=Math.sin(a),x=cx+rad*dx,z=cz+rad*dz,h=top+.891+t*.637;
      leaves.face([[x-.08*dx,z-.08*dz,h-.077],[x-.061*dz,z+.061*dx,h+.028],
                   [x+.077*dx,z+.077*dz,h+.137],[x+.063*dz,z-.063*dx,h+.009]],
                   take(t>0?[0x9dae43,0x94ae4b,0xb6c755,0x7b9638]:[0x657c31,0x556d31,0x778942]))
    }
  }
  for(const s of [-1,1]){
    for(let i=0;i<115;i++){
      const x=s>0?301.38+3.826*rand():280.86+2.1*rand(),z=(s<0?273.49:272.53)+(s<0?3.24:4.14)*rand();
      const h=1.893+2.924*rand(),top=[x+(rand()-.44)*.949,z-.101+rand()*.49,h];
      canes.face([[x-.027,z,.051],[x+.039,z,.052],top],0x75813c);
      for(let j=0;j<11;j++){
        const az=i+j*2.4,y=h*(.288+.707*rand()),l=.372+rand()*.463;
        const dx=l*Math.sin(az),dz=l*Math.cos(az),a=x+(top[0]-x)*y/h,b=z+(top[1]-z)*y/h;
        canes.face([[a,b,y],[a+dx,b+dz,y+.18],[a,b,y+.029]],0x748343);
        for(let t=-1;t<2;t++){
          const u=dx*.812+dz*t*.764,v=dz*.752-dx*t*.697;
          leaves.face([[a+dx*.682,b+dz*.683,y+.12],[a+.983*dx-v*.097,b+.945*dz+u*.093,y+.243],
                       [a+dx*.686+u,b+dz*.744+v,y-.154],[a+dx+v*.115,b+dz-u*.13,y+.227]],
                      take([0x7c9940,0x83a647,0x85a449,0x9db34b,0x7c9738]))
        }
      }
    }
  }
  // Low shrubs flank the approach. Keep the two paved crossings clear.
  for(const [x,r,n]of [[282.33,246.08,17],[303.36,244.21,22],[303.74,268.62,7]]){
    for(let j=0;j<n;j++){
      const z=r+j*.884;
      push(soft,take([0x577230,0x879137,0x839440]),[z,.537,-x],[.821,.585+rand()*.326,.769]);
      for(let l=0;l<29;l++){
        const dx=(rand()-.5)*1.66,dz=rand()-.5,u=x+dx,v=z+dz;
        const y=.508+rand()*.789;
        leaves.face([[u-.096,v,y-.045],[u,v-.056,y+.071],[u+.176,v,y+.165],[u,v+.093,y+.046]],
          take([0x839238,0x9b993d,0x809739,0xa8983e,0x677932]))
      }
    }
  }
  for(const [name,g] of [['Bamboo passage - stalks',canes],['Bamboo passage - leaves',leaves]]){
    const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.9,side:T.DoubleSide});
    mesh(name,g.geometry(),m,true,false,true)
  }
}
// The two inscriptions have different forms of 國/圖 and share 館.
// Strokes were drawn in a 100-unit grid from the visible forms. The edge
// and the face are separate surfaces so sunlight can move over the metal.
function readingBronze(k,f,words,d,y,spacing,sz){
  const outer=[
    [19,17,6,19,53,5,20,88,7,22,92,2],
    [19,17,3,62,10,6,77,8,10,80,25,8,78,84,8,74,96,6,69,87,2],
    [21,86,7,44,83,5,74,84,7]
  ];
  const glyphs={
    '圖':[...outer,[43,16,4,44,23,5],[30,28,4,53,23,5,61,26,6,58,34,4],
      [32,29,5,35,35,4],[35,34,4,56,31,4],[45,33,4,46,44,5],
      [23,40,4,44,37,5,68,35,4],[29,46,3,36,73,6],[32,46,3,63,42,6,65,48,7,60,75,5,57,69,3],
      [36,72,5,58,69,5],[39,52,4,43,64,4],[40,52,4,55,49,5,53,62,4],[43,64,4,52,61,4]],
    '書':[[32,20,6,63,15,7,69,19,7,60,35,4],[9,32,6,47,27,5,81,25,6,90,27,3],
      [32,40,4,60,36,5],[29,48,5,60,44,5,67,45,4],[16,59,6,49,54,5,74,51,7],
      [45,4,8,48,22,8,46,54,5],[26,63,5,33,79,6,35,91,4],
      [32,65,5,63,60,7,69,63,5,63,81,7,56,96,4,53,89,2],
      [35,76,4,54,72,5],[34,88,5,57,85,5]],
    '館':[[32,5,5,27,17,7,13,30,5,1,44,2],[28,14,3,39,21,7,43,28,2],
      [27,27,6,33,34,4],[21,40,4,20,68,5,20,91,6],[22,42,4,38,39,6,36,61,4],
      [24,53,4,35,49,4],[21,65,5,37,60,5],[19,84,7,18,94,4,32,78,4,34,73,1],
      [33,65,4,40,70,5,44,78,2],[59,6,5,65,16,9,65,22,5],
      [49,19,5,45,37,6],[49,20,5,78,17,6,88,20,7,90,26,5,83,28,1],
      [56,38,4,56,76,7,59,96,4],[56,40,4,74,34,7,72,49,6],
      [57,55,5,73,49,6],[57,66,5,81,61,7,77,80,6],[58,85,5,75,79,6]],
    '國':[...outer,[22,36,5,62,27,5],[30,43,4,31,55,5],
      [30,44,3,44,39,6,42,51,4],[31,55,4,44,51,5],[23,68,6,46,57,3],
      [46,14,5,50,31,6,56,52,6,66,66,7,72,67,4,71,51,1],
      [64,36,6,52,56,5,33,76,2],[58,16,4,65,22,5]],
    '學':[[34,7,5,19,13,6,21,42,6],[22,23,5,34,20,4],[22,34,4,34,31,4],
      [40,7,4,53,18,4],[52,5,5,38,21,3],[39,24,4,52,38,4],[51,23,4,36,40,2],
      [60,12,4,77,8,6,71,42,7],[60,23,5,74,20,5],[59,34,4,72,30,5],
      [12,43,4,6,61,7],[13,46,6,50,42,5,87,39,7,93,46,6,78,51,2],
      [30,56,6,62,50,5,55,58,5,47,64,3],[46,62,4,54,73,6,52,89,8,47,96,6,35,90,2],
      [12,73,6,47,68,5,82,66,7,91,68,2]]
  };
  const geom=k.facets(),face=geom.face;
  [...words].forEach((letter,i)=>{
    const u=(i-1)*spacing;
    for(const [z,path]of glyphs[letter].entries()){
      const ts=d+z*.00052;
      const coord=(x,h,t)=>f.pt(u+(x-49)*.01*sz,t,y+(50-h)*.01*sz);
      const n=path.length/3;
      for(let j=1;j<n;j++){
        const [x,h,a,b,c,r]=path.slice(3*j-3,3*j+3),m=Math.hypot(c-h,b-x),nx=(h-c)/m,ny=(b-x)/m;
        const p=[[x+a*nx*.51,h+a*ny*.51],[b+r*nx*.51,c+r*ny*.51],[b-r*nx*.51,c-r*ny*.51],[x-a*nx*.51,h-a*ny*.51]];
        const pts=p.map(v=>coord(...v,ts)),near=p.map(v=>coord(...v,ts+.078));
        face(near,z%3===0?0xffd87b:0xf8c664);
        for(let o=0;o<4;o++){
          const l=(o+1)%4;
          face([pts[o],pts[l],near[l],near[o]],o===2?0xffedb1:0x87502a)
        }
      }
      for(let j=0;j<n;j++){
        const [x,h,r]=path.slice(3*j,3*j+3);
        const dot=(i,t)=>coord(x+r*.49*Math.cos(i*.785398),h-r*.49*Math.sin(i*.785398),t);
        for(let i=0;i<8;i++){
          face([dot(i,ts),dot(i+1,ts),dot(i+1,ts+.077),dot(i,ts+.077)],0xb68749);
          if(i%2===0)face([dot(i,ts+.079),dot(i+1,ts+.079),dot(i+2,ts+.079),coord(x,h,ts+.085)],0xfbd27d)
        }
      }
    }
  });
  const mat=new k.T.MeshStandardMaterial({vertexColors:true,side:k.T.DoubleSide,roughness:.46,metalness:.14});
  k.mesh('Cast lettering • '+words,geom.geometry(),mat,true,true)
}
