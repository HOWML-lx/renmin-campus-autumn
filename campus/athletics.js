/* Outdoor sport. The paint follows the same centre, radius and tangents as
   the automatic 400 m run. Court openings are gaps in mesh AND collision. */
function buildAthletics({D,T,frame,side,mesh,material,facets,group,box,rod,pipe,push,poly,stretch,rand,take}){
  const sport=D.sport,[x,z]=sport.center,{leg,inside,outside,lanes,lane_m,finish}=sport;
  const turf=facets(),rubber=facets(),paint=facets(),enamel=facets(),white=0xf6f2df,lime=0xd1d055;
  const f=frame(sport.center,[1,0]),scale=5.81;
  const surface=(q,c,g=turf)=>g.face(q,c,g===turf||g===rubber?q.map(([s,r])=>[s/scale,r/scale]):null);
  function rect(g,u,v,w,d,c,y=.046,batch=paint){
    const l=u-w/2,r=u+w/2,b=v-d/2,t=v+d/2;
    surface([g.pt(l,b,y),g.pt(r,b,y),g.pt(r,t,y),g.pt(l,t,y)],c,batch)
  }
  function band(g,a,b,c,d,w,col=white,h=.047){
    const len=Math.hypot(c-a,d-b),dx=(a-c)*w*.5/len,dz=(b-d)*w*.5/len;
    surface([g.pt(a+dz,b-dx,h),g.pt(c+dz,d-dx,h),g.pt(c-dz,d+dx,h),g.pt(a-dz,b+dx,h)],col,paint)
  }
  function outline(g,u,v,w,h,t,col=white,y=.049){
    for(const sign of [-1,1]){
      rect(g,u+w*sign/2,v,t,h+t,col,y);
      rect(g,u,v+sign*h/2,w-t,t,col,y)
    }
  }
  function arc(g,u,v,r,t,c=white,a=0,b=Math.PI*2,y=.05,n=60,batch=paint){
    const p=(i,r)=>g.pt(u+Math.cos(a+(b-a)*i/n)*r,v+Math.sin(a+(b-a)*i/n)*r,y);
    for(let i=0;i<n;i++){
      surface([p(i,r+t*.5),p(i+1,r+t*.5),p(i+1,r-t*.5),p(i,r-t*.5)],c,batch)
    }
  }
  function disc(g,u,d,r,c,y=.05){
    const outer=i=>g.pt(u+Math.cos(i*Math.PI/12)*r,d+Math.sin(i*Math.PI/12)*r,y);
    for(let j=0;j<24;j++)paint.face([g.pt(u,d,y),outer(j),outer(j+1)],c)
  }
  function stadiumRing(r,width,c,y,batch){
    for(const s of [-1,1])rect(f,s*r,0,width,leg+.002,c,y,batch);
    for(let i=0;i<2;i++)arc(f,0,(i?-.5:.5)*leg,r,width,c,Math.PI*i,Math.PI*(i+1),y,154,batch)
  }
  function groundLayer(name,c,y,kind){
    const g=poly(D.park[name],0,null,y),p=g.attributes.position,uv=[];
    for(let i=0;i<p.count;i++)uv.push(-p.getZ(i)/scale,p.getX(i)/scale);
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    const m=material('Track composite - '+name,texture(kind),{color:c});
    m.bumpMap=m.map;m.bumpScale=.003;
    // The surface is above the lawn and below paint. Slope-scaled depth
    // bias here would bury entire fields when viewed from the air.
    mesh('Surface - '+name,g,m,false)
  }
  function texture(kind){
    return painted('Sport grain - '+kind,()=>{
      const w=512,c=paper(w),im=c.createImageData(w,w),rnd=studyRandom(5937015);
      const noise=terrainNoise(397551);
      for(let j=0;j<w;j++)for(let i=0;i<w;i++){
        const k=4*(j*w+i),v=kind==='grass';
        const a=230+(rnd()-.5)*(v?43:30)+(rnd()<.031?(v?-34:-47):0)+noise((i+136)*.046,j*.061)*(v?26:12);
        im.data[k]=a;im.data[k+1]=a+(v?3:0);im.data[k+2]=a+(v?-11:0);im.data[k+3]=255
      }
      c.putImageData(im,0,0);
      if(kind==='grass'){
        for(let j=0;j<18531;j++){
          const a=rnd()*w,b=rnd()*w;
          c.fillStyle=rnd()>.49?'#eff4a840':'#554a182b';c.fillRect(a,b,.73+rnd(),1.1+rnd()*3.73)
        }
      }
      return c
    })
  }
  groundLayer('track',0xbf5647,.02,'rubber');
  groundLayer('apron',0x628e72,.021,'rubber');
  group('Athletics - track and play field');
  // Leave a narrow strip of turf outside both football goal lines.
  for(let j=0;j<16;j++){
    const v=(j-7.5)*108.92/16;
    rect(f,0,v,71.66,108.92/16+.005,j%2?0x6a953e:0x739f43,.034,turf)
  }
  const red=0xd65e4b;
  // The two green sectors are at the south end, separated by the run-up.
  for(const sign of [1,-1]){
    surface([[3.25,-58.42],[24.66,-58.43],[25.02,-58.96],[10.12,-73.77],
      [9.48,-73.94],[8.92,-73.38]].map(([u,v])=>f.pt(sign*u,v,.035)),0x678f4d)
  }
  stadiumRing((outside+inside)/2,lanes*lane_m,red,.038,rubber);
  for(let i=0;i<=lanes;i++){
    const r=inside+i*lane_m;
    stadiumRing(r,i===0||i===lanes?.079:.051,white,.047,paint)
  }
  stadiumRing(inside-.074,.085,0xb9bab3,.052,paint);
  for(const side of [1,-1]){
    // The back of the starting apron is farther north on the grandstand side.
    const h=sport.north_sprint_r_m[side===1?0:1]-z-leg/2;
    const middle=side*(outside+inside)/2;
    rect(f,middle,leg/2+h/2,outside-inside,h,red,.036,rubber);
    for(let i=0;i<=lanes;i++){
      const r=inside+i*lane_m;
      rect(f,side*r,leg/2+h/2,.051,h,white,.048)
    }
    for(const d of (side===1?[0,100,110]:[0,100]))
      rect(f,middle,finish-z+d,outside-inside,.079,white,.051);
    for(let i=0;i<lanes;i++){
      const r=inside+(i+.5)*lane_m,t=leg/2+6.1+i*1.37;
      rect(f,side*r,t,.222,.074,0xf0cb47,.054);
      rect(f,side*(r+.382),leg/2-13-i*.781,.421,.058,0xf0cd54,.053);
      // Staggered starts on the southern bend use each lane's running line.
      if(side===1&&i){
        const delta=i*lane_m-.10,theta=Math.PI*2*delta/(sport.radius_m+delta);
        const p=m=>[m*Math.cos(theta),finish-z-m*Math.sin(theta)];
        band(f,...p(r-lane_m/2),...p(r+lane_m/2),.068,white,.056)
      }
    }
  }
  // Lane numerals form an in-world surface, including in the offline GLB.
  const numerals=paper(1024,178);
  numerals.textAlign='center';numerals.textBaseline='middle';numerals.fillStyle='#fff6e8';
  numerals.font='bold 148px "Arial",sans-serif';
  for(let j=0;j<8;j++)campusType.film(numerals,String(j+1),64+128*j,94,88);
  {
    const v=finish-z+1.043;
    campusType.mounted(T,mesh,numerals,[f.pt(inside,v+.94,.065),f.pt(outside,v+.94,.065),
      f.pt(outside,v-.94,.065),f.pt(inside,v-.94,.065)],'Eight finish numbers 1')
  }
  // Match the 68 by 105 m football rectangle and mark both penalty areas.
  const [pw,pl]=sport.pitch_m;
  outline(f,0,0,pw,pl,.116);
  rect(f,0,0,pw,.122,white,.055);
  arc(f,0,0,9.15,.121);disc(f,0,0,.171,white,.058);
  const nets=facets(),meshFabric=facets(),fenceBands=facets();
  function fabric(g,from,to,v0,v1,a,b,cell=.107,tint=0xffffff){
    const distance=(u,v)=>Math.hypot(u[0]-v[0],u[1]-v[1],u[2]-v[2]);
    const n=distance(from,to)/cell,m=distance(from,v0)/cell;
    g.face([from,to,v1,v0],tint,[[0,0],[n,0],[n,m],[0,m]])
  }
  for(const s of [1,-1]){
    const g=frame(sport.center,[s,0]),base=pl/2;
    for(const [w,d] of [[40.32,16.5],[18.32,5.5]]){
      for(const u of [-w/2,w/2])rect(g,u,base-d/2,.109,d,white,.051);
      rect(g,0,base-d,w,.105,white,.053)
    }
    disc(g,0,base-11,.18,white);
    arc(g,0,base-11,9.15,.11,white,Math.PI+Math.asin(5.5/9.15),2*Math.PI-Math.asin(5.5/9.15));
    for(let j=0;j<2;j++){
      const r=(j?1:-1)*pw/2;
      arc(g,r,base,1,.074,white,Math.PI*(1+j*.5),Math.PI*(1.5+j*.5),.048,21);
      g.post(r,base,.023,1.581,.019,0xe3e3d8);
      enamel.face([g.pt(r,base,1.651),g.pt(r,base,1.337),g.pt(r+.329,.136+base,1.483)],0xd75537)
    }
    for(const a of [-3.66,3.66]){
      pipe(g.pt(a,base,.012),g.pt(a,base,2.493),.062,white);
      pipe(g.pt(a,base,.084),g.pt(a,base+1.722,.084),.048,white);
      pipe(g.pt(a,base+1.722,.058),g.pt(a,base+1.029,2.489),.033,white);
      pipe(g.pt(a,base,2.475),g.pt(a,base+1.03,2.475),.034,white);
      fabric(nets,g.pt(a,base,.053),g.pt(a,base+1.721,.053),g.pt(a,base,2.467),g.pt(a,base+1.027,2.467))
    }
    pipe(g.pt(-3.72,base,2.48),g.pt(3.72,base,2.48),.064,white);
    for(const [u,y] of [[1.029,2.469],[1.722,.058]])pipe(g.pt(-3.662,base+u,y),g.pt(3.662,base+u,y),.034,white);
    for(const [d,y,h,b] of [[1.721,.049,2.48,1.031],[1.031,2.48,2.475,0]])
      fabric(nets,g.pt(-3.66,base+d,y),g.pt(3.66,base+d,y),g.pt(-3.66,base+b,h),g.pt(3.66,base+b,h))
  }
  for(const [s,r,w,d]of sport.mats){
    box(s,r,.026,w,d,.518,0x30648a);
    box(s,r,.545,w+.08,d+.079,.201,0x5286bb);
    for(const i of [-1,1]){
      rod(s+i*(w/2+.139),r-.466,.05,2.23,.043,0xe6d9be);
      box(s+i*(w/2+.139),r-.466,.037,.264,.424,.127,0x425e6e)
    }
    box(s,r-.446,1.602,w+.424,.069,.062,0xeadc8c)
  }
  // The terrace at the foot of Century Hall. The window slots belong
  // to the raised concrete base, independent of the playing surface.
  const {center:[sx,rz],rows,tread,bottom,rise,dais,profile,step}=D.terrace;
  const rail=0x8e9691,granite=0xc0bdb5,foot=sx-2.564,back=sx+2.256;
  group('Stadium - ventilated podium');
  box(sx,rz,.027,5.176,117.728,1.268,granite);
  box(sx-.069,rz,1.217,5.228,117.753,.149,0xdcdad1);
  box(foot-.084,rz,1.031,.079,117.712,.154,0xaca9a3);
  for(const side of [-1,1]){
    const grille=(r,w)=>{
      box(foot-.031,r,.282,.074,w,.641,0x434e49);
      box(foot-.07,r,.322,.033,w-.112,.553,0x264440);
      for(let l=-1;l<=1;l++)box(foot-.138,r,.596+l*.318,.064,w,.035,rail);
      const n=Math.round(w/.281);
      for(let k=0;k<=n;k++)box(foot-.127,r+w*(k/n-.5),.282,.04,k%5?.025:.063,.651,0x878e85)
    };
    for(let i=0;i<2;i++)grille(rz+side*(2.14+4.413*i),3.794);
    for(let i=0;i<10;i++)grille(rz+side*(14.98+4.398*i),3.904)
  }
  function terraceRail(s,r,w,y,h=.91){
    const n=Math.ceil(w/1.91);
    for(let i=0;i<=n;i++)rod(s,r+(i/n-.5)*w,y,h,.031,rail);
    for(const a of [.44,.73,1])box(s,r,y+a*h,.045,w,.044,rail)
  }
  const cloth=new Map();
  function pennant(r,w,y,h,label,brackets){
    const f=frame([back,r],[0,1]);
    if(!cloth.has(label)){
      const c=paper(1536,128);
      c.fillStyle='#aa3342';c.fillRect(0,0,1536,128);
      for(let u=0;u<19;u++){
        c.fillStyle='rgba(255,210,200,.033)';c.fillRect(u*83+7,0,7,128)
      }
      c.strokeStyle='#d28872';c.lineWidth=1.4;
      for(let i=0;i<4;i++){
        c.beginPath();c.moveTo(0,24+i*14);c.bezierCurveTo(166,17+i*12,157,97+i*6,356,85+i*8);c.stroke();
        c.beginPath();c.moveTo(1536,96-i*14);c.bezierCurveTo(1370,115-i*12,1379,31-i*6,1180,43-i*8);c.stroke()
      }
      c.fillStyle='#fff4db';c.font='bold 70px Microsoft YaHei, SimHei, sans-serif';c.textAlign='center';c.textBaseline='middle';
      Array.from(label).forEach((v,i)=>campusType.film(c,v,768+(i-(label.length-1)/2)*(label.length>7?83:105),65));
      cloth.set(label,new T.MeshStandardMaterial({map:paintMap(T,c),roughness:.95}))
    }
    f.B(0,0,y,w,.087,h,0x8f343d);
    f.panel('Stadium - red pennant',0,.049,y+.019,w-.061,h-.035,cloth.get(label));
    // Uprights behind the cloth, tied into the lower rail and upper wall.
    // Each bracket is [height above the board bottom, reach from its centre].
    const bays=Math.ceil(w/2.6);
    for(let i=0;i<=bays;i++){
      const u=(i/bays-.5)*(w-.48);
      f.B(u,-.078,y+.09,.078,.076,h-.18,rail);
      for(const [lift,reach] of brackets)
        f.B(u,-(reach+.11)/2,y+lift,.064,reach-.11,.056,rail)
    }
  }
  // No event artwork is copied. Simple school colours and names stand in
  // for the temporary banners visible in the 2023 and 2026 field images.
  const slogans=['实事求是','中国人民大学','强健体魄'];
  group('Stadium - terrace');
  for(const [i,[s,r,len]] of D.stands.entries()){
    const n=Math.floor((len-.687)/step);
    for(let j=0;j<rows;j++){
      const a=s-2.137+j*tread,h=bottom+j*rise;
      box(a,r,1.247,tread+.013,len,h-1.246,0xb8b8b6);
      box(a,r,h,tread+.027,len,.073,0xdbdcd8);
      box(a-.376,r,h-.022,.082,len,.071,0x8e918d);
      for(let k=0;k<n;k++){
        const z=r+(k-(n-1)*.5)*step;
        const tone=take([0x228abf,0x1b89c2,0x278ac3,0x2190bd,0x258bc3]);
        const y=h+profile;
        // Shallow scalloped mouldings with a rolled leading edge, low
        // backs and round corners visible at seated eye height.
        const profilePts=[[-.268,-.132,.173],[-.271,-.037,.224],[-.219,.008,.238],
          [-.132,.009,.238],[.012,-.018,.237],[.112,-.028,.237],[.184,.006,.231],
          [.213,.102,.213],[.245,.137,.178],[.264,.097,.189],[.261,-.132,.221]];
        const points=profilePts.map(([u,v,b])=>[[a+u,z-b,y+v],[a+u,z+b,y+v]]);
        for(let l=1;l<points.length;l++){
          const [al,ar]=points[l-1],[bl,br]=points[l];
          enamel.face([al,ar,br,bl],l===8||l===3?0x61b0d1:l===10?0x205f86:tone)
        }
        for(let u=0;u<2;u++){
          const p=points.map(q=>q[u]),edge=[a+.087,z+(u?1:-1)*.225,y-.126];
          for(let j=0;j<p.length-1;j++)enamel.face([p[j],p[j+1],edge],j===7?0x389ac1:0x216b93)
        }
      }
    }
    for(const v of [-1,1]){
      const edge=r+v*len/2;
      for(let j=0;j<4;j++)rod(s-2.314+j*1.437,edge,bottom+j*.602,.933,.029,rail);
      for(const h of [.413,.932])pipe([s-2.335,edge,bottom+h],[s+2.053,edge,bottom+h+1.832],.034,rail);
      // Shared aisles run from the front rail up to the rear landings.
      if(i%3!==2&&v===(i<3?-1:1))for(let j=0;j<12;j++){
        box(foot+tread*(j+.5)*.5,edge+v*.49,1.216,tread*.51,.982,bottom-1.344+j*rise*.5,granite)
      }
    }
    terraceRail(foot-.041,r,len+.04,1.315,.969);
    pennant(r,len-.114,3.724,1.148,slogans[i<3?i:5-i],[[.245,.19],[.716,.56]])
  }
  group('Stadium - presentation dais');
  const deckWidth=dais-1.14;
  for(let i=0;i<3;i++){
    box(sx-1.741+i*1.627,rz,1.214,1.65,deckWidth,.33+.397*i,0xb7b5b1);
    box(sx-1.741+i*1.627,rz,1.518+.397*i,1.673,deckWidth,.073,0xdddad4);
    for(let j=-4;j<=4;j++)box(sx-1.741+i*1.627,rz+j*2.266,1.592+.397*i,1.651,.023,.005,0x8f908b)
  }
  terraceRail(foot-.083,rz,deckWidth,1.584,.912);
  pennant(rz,deckWidth-.247,2.354,2.052,'中国人民大学',[[.335,.455],[1.686,.18]]);
  for(const t of [-1,1]){
    for(let i=0;i<11;i++)box(sx-2.353+i*.453,rz+t*11.997,1.24,.468,1.434,.202+i*.182,granite);
    // The two end flights meet the narrow green apron beside the lane.
    for(let j=0;j<10;j++){
      const h=.14+j*.134;
      box(sx-.003,rz+t*(61.874-j*.32),.022,5.279,.331,h,0xc8c5bc);
      box(sx-.012,rz+t*(62.008-j*.32),h+.017,5.349,.054,.015,0xe5e1d7)
    }
    for(const dir of [-1,1]){
      const s=sx+dir*2.562;
      const a=[s,rz+t*61.985,1.064],b=[s,rz+t*58.97,2.319];
      pipe(a,b,.04,rail);
      for(let j=0;j<4;j++)rod(s,rz+t*(61.952-j),.166+j*.414,.917,.036,rail)
    }
  }

  // Outdoor courts. Each one has its own rotation and ID. The air gap
  // around a net is long enough to change ends without clipping the net.
  groundLayer('tennis',0x749157,.021,'rubber');
  groundLayer('westBasket',0xce7557,.022,'rubber');
  groundLayer('mixed',0x528889,.021,'rubber');
  groundLayer('flood',0xb5705b,.021,'rubber');
  const boards=facets(),baskets=facets();
  function court(typ,s,r,a,w,d,key){
    const g=frame([s,r],[Math.cos(a),Math.sin(a)]);
    const darkBlue=0x206ab4,basket=typ==='basket',multi=typ==='mixed';
    const col=typ==='tennis'?0x426e66:multi?0xbf7152:basket?0x488762:0x7c915b;
    rect(g,0,0,w+.116,d+.116,col,.038,rubber);
    outline(g,0,0,w,d,.076);
    if(typ==='tennis'){
      for(const sign of [-1,1]){
        rect(g,sign*4.115,0,.068,23.78,white);
        rect(g,0,sign*6.4,8.23,.067,white);
        rect(g,0,sign*(11.89-.057),.067,.176,white);
        const u=sign*6.342;
        g.post(u,0,.037,1.139,.063,0x3c4f4b);
        g.post(u,0,.043,.272,.093,0x77887b);
        g.post(u,0,1.139,.074,.079,0xdcdabf)
      }
      rect(g,0,0,.069,12.84,white,.054);
      for(let j=0;j<8;j++){
        const x0=12.682*(j/8-.5),x1=x0+12.682/8,h=u=>.981+.183*(u/6.341)**2;
        const A=g.pt(x0,0,h(x0)),B=g.pt(x1,0,h(x1));
        fabric(meshFabric,g.pt(x0,0,.112),g.pt(x1,0,.112),A,B,null,null,.061,0x272f2d);
        stretch(A,B,.055,.078,0xe8e1c5)
      }
      g.B(0,0,.085,.049,.082,.901,white);
      return
    }
    // Half court, circles, key, free throw line and curved three point line.
    const tint=multi?0x9c573e:basket?0xd78765:0xda8b6b;
    const field=multi?2.06:2.45,goal=d/2-1.575,arcR=multi?5.706:6.75;
    if(!multi)disc(g,0,0,1.81,tint,.044);
    rect(g,0,0,w,.068,white,.059);arc(g,0,0,1.81,.066,white);
    for(const sign of [-1,1]){
      const b=frame([s,r],[sign*Math.cos(a),sign*Math.sin(a)]);
      const m=d/2,depth=multi?4.973:5.79,v=m-depth;
      rect(b,0,m-depth/2,field*2,depth,tint,.042,rubber);
      outline(b,0,m-depth/2,field*2,depth,.069,white,.056);
      arc(b,0,v,1.803,.063,white,0,Math.PI*2,.057);
      const theta=.193;
      for(const u of [-1,1]){
        const edge=m-goal+Math.sin(theta)*arcR,xx=arcR*Math.cos(theta);
        rect(b,u*xx,m-edge/2,.067,edge,white,.054);
        for(let k=0;k<5;k++)rect(b,u*(field+.127),v+.505+k*.762,.256,.068,white,.056)
      }
      arc(b,0,goal,arcR,.073,white,Math.PI+theta,Math.PI*2-theta,.055,48);
      arc(b,0,goal,1.235,.063,white,Math.PI,Math.PI*2,.054,32);
      const steel=multi?0x22514d:basket?0x24655b:0x35608a;
      // Painted steel with a cantilever, glass board, orange hoop and a
      // tapered string net. The collision box stops at the upright.
      b.B(0,m+.817,.035,.889,1.291,.294,steel);
      b.B(0,m+.957,.281,.472,.483,3.209,steel);
      b.B(0,m+.96,.32,.553,.577,1.733,0x245466);
      for(const k of [-1,1]){
        const p=k*.146;
        stretch(b.pt(p,m+.953,2.305),b.pt(p,m-.865,3.427),.116,.145,steel);
        stretch(b.pt(p,m+.953,3.441),b.pt(p,m-1.114,3.452),.086,.118,steel);
        pipe(b.pt(k*.157,m-.337,3.371),b.pt(k*.623,m-1.135,3.168),.031,0x727b77)
      }
      const z=m-1.153;
      boards.face([b.pt(-.897,z,2.953),b.pt(.897,z,2.953),b.pt(.897,z,4.009),b.pt(-.897,z,4.009)],0xd9e7df);
      for(const [x,y,t,color] of [[.901,.534,.047,0xc2dcd3],[.297,.221,.024,white]]){
        const c=x<.3?3.284:3.484;
        for(const k of [-1,1]){
          b.B(k*x,z-.035,c-y,t,.055,y*2,color);
          b.B(0,z-.039,c+k*y,x*2,.054,t,color)
        }
      }
      b.B(0,z-.153,3.056,.187,.328,.059,0xd55824);
      for(let j=0;j<20;j++){
        const p=(n,R,h)=>b.pt(R*Math.cos(n*Math.PI/10),goal+R*Math.sin(n*Math.PI/10),h);
        const va=p(j,.231,3.092),vb=p(j+1,.231,3.092);
        const o=p(j,.139,2.704),k=p(j+1,.139,2.704);
        stretch(va,vb,.035,.035,0xef6938);
        fabric(baskets,va,vb,o,k,null,null,.075)
      }
    }
    if(multi){
      // The four combination courts carry a second set of volleyball lines.
      outline(g,0,0,9,18,.069,lime,.061);
      for(const h of [-3,3])rect(g,0,h,9,.062,lime,.063)
    }
  }
  for(const q of D.courts){
    group('Court hardware '+q[0]+' '+Math.floor(q[1]/39)+' '+Math.floor(q[2]/37));
    court(...q)
  }
  // Mesh fences use one shared repeating wire texture. Perpendicular kick
  // boards, extra end posts and cap rails still read well from across the street.
  const posts=new Set();
  for(const [a,b,h,style]of D.fences){
    const g=side(a,b),l=g.length,oval=style==='edge',count=Math.max(1,Math.ceil(l/(oval?3.26:3.831))),w=l/count;
    const c=style==='jade'||oval?0x17634d:0x2e6273,sill=oval?.442:.229;
    group('Court fence '+Math.floor(a[0]/88)+' '+Math.floor(a[1]/93));
    for(let j=0;j<=count;j++){
      const u=j*w-l/2,edge=j===0||j===count;
      const key=g.pt(u,0).slice(0,2).map(v=>v.toFixed(3)).join(',');
      if(!posts.has(key)){
        posts.add(key);
        if(oval){
          g.B(u,0,.013,.077,.085,h+.09,c);
          g.B(u,0,.419,.132,.137,.124,0x316a51);
          g.B(u,0,h+.072,.131,.112,.047,0x3c715e)
        }else{
          g.post(u,0,.013,h+.041,edge?.077:.05,c);
          g.post(u,0,.034,.169,edge?.102:.084,0x5d7a70);
          if(edge)g.post(u,0,h,.102,.083,0x456657)
        }
      }
      if(oval&&j<count){
        for(const x of [u+.089,u+w-.089])g.B(x,0,sill,.039,.057,h-sill,0x397f57);
        g.B(u+w*.5,0,.006,w-.004,.259,.387,0xa6a295);
        g.B(u+w*.5,0,.39,w-.004,.281,.069,0xb6b3a7);
        for(const v of [-1,1])for(const x of [u+.693,u+w-.753])
          g.B(x,v*.13,.147,.053,.011,.052,0x6b675f)
      }
    }
    for(const z of [h,sill+.076,(sill+h)*.5])g.B(0,0,z-.05,l-.029,.094,z===h?.104:.072,c);
    fabric(fenceBands,g.pt(-l/2,0,sill),g.pt(l/2,0,sill),g.pt(-l/2,0,h),g.pt(l/2,0,h),null,null,oval?.094:.109,c)
  }
  // Splayed banks of stadium floodlights. Four large masts over the oval,
  // smaller double lamps for tennis and the three groups of basketball courts.
  for(const [s,r,h,a] of D.lamps){
    const tall=h>15,w=tall?6.192:1.954;
    group('Athletic lighting '+Math.floor(s/90)+' '+Math.floor(r/83));
    const g=frame([s,r],[Math.sin(a),-Math.cos(a)]);
    g.post(0,0,.016,.537,tall?.36:.238,0x939992);
    g.post(0,0,.038,h,tall?.17:.108,0x99a29e);
    g.post(0,0,.017,tall?6.233:2.7,tall?.23:.149,0xa2a7a0);
    const n=tall?10:3,rows=tall?4:1;
    for(let j=0;j<rows;j++){
      const y=h+j*.48-(tall?.815:0);
      g.B(0,-.181,y,w+.223,.201,.138,0x556261);
      for(let k=0;k<n;k++){
        const u=w*((k+.5)/n-.5);
        g.B(u,.103,y-.082,w/n-.026,.517,.435,0x636d6a);
        g.B(u,.373,y-.056,w/n-.147,.047,.34,0xf3eeda);
        g.B(u,.385,y+.108,w/n-.055,.064,.057,0x9a9e91)
      }
    }
    for(const k of [-1,1])pipe(g.pt(0,-.065,h-2.15),g.pt(k*w*.415,-.038,h-(tall?.781:0)),.054,0x737c7a);
    if(tall)for(let j=1;j<61;j++)g.B(0,-.199,j*.417,.61,.059,.032,0x939b94)
  }
  function grid(name,g,diamond,bold,opacity){
    const c=paper(112);
    c.strokeStyle='#fff';c.lineWidth=bold;c.beginPath();
    if(diamond){
      c.moveTo(0,56);c.lineTo(56,0);c.lineTo(112,56);c.lineTo(56,112);c.closePath()
    }else{
      c.moveTo(0,56);c.lineTo(112,56);c.moveTo(56,0);c.lineTo(56,112)
    }
    c.stroke();
    const m=material(name,c,{vertexColors:true,transparent:true,depthWrite:false,opacity,alphaTest:.017,roughness:.917});
    m.map.anisotropy=8;netCoverage16(T,m);
    const ob=mesh(name,g.geometry(),m,false,true);ob.renderOrder=1
  }
  grid('Court netting - perimeter',fenceBands,true,4.731,.937);
  grid('Court netting - tennis',meshFabric,false,8.38,.975);
  grid('Football netting',nets,false,6.95,.92);
  grid('Basket nets',baskets,true,9.46,1);
  mesh('Acrylic backboards',boards.geometry(),new T.MeshStandardMaterial({vertexColors:true,transparent:true,depthWrite:false,opacity:.664,side:T.DoubleSide}),false,true);
  for(const [name,src,kind] of [['Track grass and colour',turf,'grass'],['Rubber - oval and courts',rubber,'rubber']]){
    const m=material(name,texture(kind),{vertexColors:true,roughness:.89});m.bumpMap=m.map;m.bumpScale=.003;
    mesh(name,src.geometry(),m,false)
  }
  for(const [name,src] of [['Stadium seats',enamel],['Regulation paint',paint]]){
    mesh(name,src.geometry(),new T.MeshStandardMaterial({vertexColors:true,roughness:.849,side:T.DoubleSide}),false)
  }
}
