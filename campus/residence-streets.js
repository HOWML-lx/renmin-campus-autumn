/* Public spaces around the Pinyuan blocks. Rows of parking, garden boundaries
   and lamp posts share their coordinates with the walking mask. */
function residenceStreets(k,P){
  const {T,box,rod,push,soft,round,skin,flat,frame,side,textTile,caption,panel,slab,pipe,
    sector,cream,granite,metal,stone,silver,glass,poly,mesh,material}=k;
  const rnd=studyRandom(81127),pick=a=>a[Math.floor(rnd()*a.length)];
  const ink=0x414340,yellow=0xe5ac36,white=0xe7e3d6,oxide=0xa53132;
  sector('08 / ground');
  const paint=roadInk16(T,'08 / Pinyuan crossings and bays',mesh);
  const pave=slab(P.paving,.033,'paving',4.17,0xfff4e4);
  const g=poly(P.green,0,null,.046),uv=g.attributes.uv;
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/7.2,uv.getY(i)/7.2);
  const green=mesh('Pinyuan / autumn lawn',g,material('Pinyuan grass',painted('07 • garden grass',()=>{
    const c=paper(512);c.fillStyle='#829345';c.fillRect(0,0,512,512);
    for(let j=0;j<24000;j++){
      c.fillStyle=pick(['#757a3f','#506034','#989140','#bd9143','#a3ae50']);
      c.fillRect(rnd()*512,rnd()*512,2,1+rnd()*6)
    }
    return c
  })),false);
  // Soft contact at the feet of masonry, trees, bicycle tyres and stone kerbs.
  const tex=paper(1536),m=1536/324;
  tex.fillStyle='#fff';tex.fillRect(0,0,1536,1536);
  tex.setTransform(m,0,0,m,-683*m,86*m);
  tex.lineCap='round';tex.lineJoin='round';
  function shade(p,w,op){
    tex.beginPath();for(const [s,r] of p)tex.lineTo(s,r);
    tex.lineWidth=w;tex.strokeStyle='rgba(53,36,22,'+op+')';tex.stroke()
  }
  for(const b of P.houses)for(const [w,a]of [[8,.13],[4,.2],[2,.31],[.6,.59]])shade(b.coords[0],w,a);
  for(const p of P.beds){
    shade(p,1.62,.28);
    for(let j=1;j<p.length;j++){
      const f=side(p[j-1],p[j]);
      if(f.length>.023)f.B(0,0,.021,f.length+.024,.169,.146,0xb7ad96)
    }
  }
  for(const [s,r] of P.trees)for(const [w,a]of [[4,.13],[2.17,.2],[1.08,.36]])shade([[s,r],[s+.05,r]],w,a);
  for(const [s,r,n,l] of P.racks){
    const a=l?0:n*.36,b=l?n*.36:0;
    for(const [w,c]of [[2.32,.23],[1.62,.25]])shade([[s-a,r-b],[s+a,r+b]],w,c)
  }
  for(const [s,r]of P.vergeCycles)shade([[s,r-.637],[s,r+.637]],.826,.344);
  for(const [s,r,a]of k.data.district.sceneryCars){
    if(s<703||r>157)continue;
    const x=1.34*Math.cos(a),z=1.34*Math.sin(a);
    for(const [w,c]of [[2.56,.15],[2.04,.35],[1.58,.58]])shade([[s-x,r-z],[s+x,r+z]],w,c)
  }
  const ao=new T.CanvasTexture(tex.canvas);
  ao.channel=1;
  function groundShadow(obj){
    const p=obj.geometry.attributes.position,attr=[];
    for(let i=0;i<p.count;i++)attr.push((-p.getZ(i)-683)/324,1-(p.getX(i)+86)/324);
    obj.geometry.setAttribute('uv1',new T.Float32BufferAttribute(attr,2));
    obj.geometry.setAttribute('uv2',obj.geometry.attributes.uv1);
    obj.material=obj.material.clone();obj.material.aoMap=ao;obj.material.aoMapIntensity=.93
  }
  groundShadow(pave);groundShadow(green);
  // Pavers and parking lines viewed from the two ends of Jinqin Road.
  // The two ground materials share a single indexed set of quads each.
  const bricks=k.facets(),roadbed=k.facets();
  function strip(g,f,u,d,y,w,dep,repeat,color=0xffffff){
    const a=u-w*.5,b=u+w*.5,m=d-dep*.5,n=d+dep*.5;
    g.face([f.pt(a,m,y),f.pt(b,m,y),f.pt(b,n,y),f.pt(a,n,y)],color,
      [[0,0],[w/repeat,0],[w/repeat,dep/repeat],[0,dep/repeat]])
  }
  const paver=paper(768),asphalt=paper(512),noise=studyRandom(116387);
  paver.fillStyle='#a39175';paver.fillRect(0,0,768,768);
  for(let y=0;y<18;y++)for(let x=-1;x<9;x++){
    const u=x*85.333+y%2*42.66,v=y*42.666;
    paver.fillStyle=['#d6bb91','#c8b795','#c7af86','#cdba98','#cbb996'][Math.floor(noise()*5)];
    paver.fillRect(u+1.25,v+.68,83.8,41.19);paver.fillStyle='#eee1c8';
    paver.fillRect(u+1.25,v+.68,82.6,1.61)
  }
  asphalt.fillStyle='#84827f';asphalt.fillRect(0,0,512,512);
  for(let i=0;i<41000;i++){
    asphalt.fillStyle=noise()<.5?'#dccead30':'#251c1934';
    asphalt.fillRect(noise()*512,noise()*512,.87+noise()*1.76,.92+noise()*1.95)
  }
  const walk=frame([837.4,107.52],[1,.0056]);
  // Concrete joints and a border cap along the planted strip by the shop.
  for(let i=0;i<70;i++)walk.B(i-34,.25,.052,.012,5.41,.008,0x91887c);
  walk.B(.45,1.929,.058,70.17,.105,.025,0xf0e9d5);
  walk.B(-2.17,4.568,.054,64.61,.237,.302,0x908b79);
  walk.B(-2.17,4.568,.351,64.65,.288,.059,0xbcb6a5);
  for(let i=0;i<10;i++)paint.line(walk,-23.56+i*5.47,3.148,.053,.074,2.302,0xf4f1df);
  // The parking strip on the south side of the pitches is paved.
  const lot=frame([734.02,9.68],[1,-.008]);
  strip(roadbed,lot,0,0,.074,49,13.425,5.5);
  for(const side of [-1,1]){
    for(let j=-8;j<=8;j++)paint.line(lot,j*2.96,side*3.492,.075,.079,5.284,white);
    paint.line(lot,0,side*.855,.075,47.49,.094,white);
    for(let j=-8;j<8;j++)lot.B((j+.46)*2.959,side*5.339,.086,1.627,.164,.094,0x4e4a42)
  }
  for(const v of [-6.33,6.23])paint.line(lot,0,v,.075,49.18,.147,yellow);
  for(const x of [759.31,764.41,764.73])paint.stripe(x,9.118,.075,.109,14.98,yellow);
  for(const t of [-1,1])paint.stripe(735.4,t*2.51-.547,.075,54.31,.123,yellow);
  for(const z of [5.624,14.8])paint.stripe(761.77,z,.075,5.35,.171,white);
  // The bike row sits between the curb and the mesh fence. Keep two breaks
  // in the curb at the cross streets. A one-way edge line replaces the median.
  for(const [a,b,x0,x1] of [[22.6,60.94,792.189,791.939],[69.6,106,791.979,791.72],[117.89,151.7,791.52,791.31]]){
    const f=side([x0,a],[x1,b]),L=f.length;
    strip(roadbed,f,0,0,.076,L,5.396,4.12);
    for(const sign of [-1,1]){
      const depth=sign<0?1.79:2.71,gap=sign===1&&a===22.6?2.63:0;
      strip(bricks,f,gap/2,sign*(2.714+depth*.5),.138,L-gap,depth,2.17);
      paint.line(f,gap/2,sign*2.639,.075,L-gap,.104,0xffb134);
      f.B(gap/2,sign*2.728,.035,L-gap,.134,.126,0xe6a031);
      for(let j=gap+.66;j<L;j+=1.4)f.B(j-L*.5,sign*2.731,.155,.017,.124,.01,0x947538);
      if(sign===1)f.B(gap/2,4.456,.145,L-gap,.044,.009,0xeee2d1)
    }
  }
  // Rectangular flagstone aprons at the two southern portals, brick paths
  // through the canteen grove, and an unbroken walk in front of the store.
  for(const [id,l,w] of [['d1',15.39,9.88],['d2',15.65,8.546]]){
    const t=P.entries.find(t=>t.key===id),f=frame(t.center,t.unit);
    strip(bricks,f,0,w/2+.127,.066,l,w,2.906,0xf8f1e7);
    for(let j=-3;j<=3;j++)f.B(j*2.18,w/2+.105,.064,.091,w,.012,0x8f8b80);
    for(let j=1;j<=4;j++)f.B(0,j*2.047,.064,l,.079,.012,0x8f8b80);
    if(id==='d2'){
      for(const x of [-2.23,4.489]){
        const [s,r]=f.pt(x,6.86);
        rod(s,r,.081,.025,.344,0x55524a);
        rod(s,r,.104,.009,.305,0x77746a);
        for(let j=-4;j<=4;j++)f.B(x+.058*j,6.86,.113,.021,.567-.017*j*j,.008,0x4d4c44)
      }
      // The kerbs meet Chunhua Road tangentially outside the crossing.
      // The template's original centre lay in the middle of the bike lane.
      const arc=(dir,i)=>[793.774+dir*(6.846-3.81*Math.cos(i*Math.PI/24)),
                          -33.087-3.81*Math.sin(i*Math.PI/24)];
      for(let i=0;i<12;i++){
        for(const dir of [-1,1]){
          const q=side(arc(dir,i),arc(dir,i+1));
          q.B(0,0,.023,q.length+.006,.183,.116,0xbcb8af);
          q.B(0,-dir*.139,.078,q.length+.013,.092,.012,0xe1b358)
        }
        const pts=[arc(-1,i),arc(1,i),arc(1,i+1),arc(-1,i+1)];
        roadbed.face(pts.map(([a,b])=>[a,b,.071]),0xffffff,
          pts.map(([a,b])=>[a/4.59,b/4.59]))
      }
    }
  }
  // From the north windows of No. 1 the parking bays end at the hedge.
  // Keep the gap in line with the path through the grove. The west end of
  // this apron remains an open pedestrian space in front of Xuezi.
  const yard=frame([0,0],[1,0]);
  strip(bricks,yard,924.505,1.13,.068,78.29,16.18,2.595,0xe8aaa1);
  strip(bricks,yard,924.505,-8.03,.068,78.29,2.14,2.49,0xf8f0e0);
  strip(bricks,yard,902.77,11.947,.068,36.14,5.454,2.595,0xe4a098);
  strip(bricks,yard,923.75,11.947,.068,5.82,5.454,2.595,0xe8aaa1);
  for(const [x,w] of [[924.505,78.29],[902.76,36.14]]){
    const r=w>40?-6.96:9.14;
    yard.B(x,r,.07,w,.148,.009,0xa16d5d);
    yard.B(x,r+.12,.07,w,.043,.009,0xceb499)
  }
  for(const [x,n] of [[885.72,6],[905.91,5]]){
    const width=n*2.561,mid=x+width/2;
    yard.B(mid,14.477,.061,width+.42,.192,.089,0x978776);
    for(let i=0;i<=n;i++){
      yard.B(x+i*2.561,11.894,.073,.073,4.94,.01,0xe0d9c6);
      yard.B(x+i*2.561,9.421,.073,.492,.074,.011,0xe0d9c6)
    }
  }
  // Narrow stone edging and flush iron grates along the rainwater run.
  for(let i=0;i<47;i++)yard.B(886.197+i*1.665,-8.922,.069,.014,.341,.01,0x706c60);
  yard.B(924.505,-8.93,.068,78.29,.337,.007,0xaaa492);
  for(const x of [889.11,904.22,919.33,934.44,949.55,960.24]){
    yard.B(x,-8.93,.076,.796,.344,.008,0x544f48);
    for(let i=-5;i<=5;i++)yard.B(x+i*.069,-8.93,.082,.034,.302,.007,0x8d867b)
  }
  const counter=frame([882.19,98.74],[.01048,.99994]);
  strip(bricks,counter,0,1.223,.068,21.147,2.576,1.869);
  for(let j=0;j<6;j++)counter.B(-10.155+3.99*j,1.263,.074,.091,2.412,.012,0x686457);
  counter.B(0,2.584,.026,20.353,.181,.085,0xbbac95);
  // Leave room for scooters and a flush crossing opposite the shop.
  const shopBack=side([885.622,126.818],[937.209,126.166]);
  strip(bricks,shopBack,0,-.764,.076,51.585,1.611,2.283);
  strip(roadbed,shopBack,0,-3.306,.075,51.585,3.493,4.18);
  shopBack.B(0,-1.558,.066,51.594,.133,.116,0xbdafa2);
  const tea=side([885.638,126.764],[885.774,141.123]);
  strip(bricks,tea,-.88,2.287,.082,13.697,4.806,2.56,0xf6eadb);
  strip(bricks,tea,-7.46,2.287,.083,2.52,4.806,2.56,0xf6eadb);
  for(let j=0;j<4;j++)tea.B(-1.883,.796+.206*j,.079,1.728,.224,.218-j*.054,0xc1a689);
  const path=side([877.324,44.935],[925.03,45.47]);
  strip(bricks,path,0,0,.074,40.891,4.317,2.183,0xe6c6b6);
  for(const d of [-2.115,2.115])path.B(0,d,.078,40.88,.074,.017,0xaaa18e);
  const west=side([877.522,112.446],[877.853,152.748]);
  // Pinyuan 5 is on the east side. Keep the brick sidewalk there and
  // the perpendicular parking strip along the annex to the west.
  strip(bricks,west,0,5.392,.074,39.897,3.864,2.642,0xffefe0);
  strip(roadbed,west,12.188,-5.861,.068,11.152,5.257,4.144);
  for(let j=0;j<5;j++)paint.line(west,6.621+j*2.78,-5.836,.069,.081,4.928,0xd3cfb9);
  west.B(0,3.411,.062,40.29,.172,.074,0xbab3a7);
  for(let i=0;i<28;i++)west.B(-19.747+i*1.421,3.411,.133,.018,.177,.006,0x767567);
  strip(roadbed,west,0,0,.067,40.065,6.52,4.84);
  paint.line(west,0,3.26,.068,40.065,.084,0xf1eddf);
  // A continuous road opening at the alley. No white stripe across it.
  paint.line(west,4.952,-3.26,.068,30.164,.084,0xf1eddf);
  paint.line(west,-17.867,-3.26,.068,4.348,.084,0xf1eddf);
  // Short street between the end wall of No. 6 and the south court fence.
  // The raised kerb is ochre on the dorm side. The double stripe follows
  // the fence, not the middle of the carriageway (walk at 15:20–15:31).
  const courtEnd=side([764.745,18.32],[789.698,18.545]);
  const L=courtEnd.length;
  strip(roadbed,courtEnd,1.713,2.685,.069,L+3.426,5.369,4.32);
  // Carry the street through both pre-existing paving layers at the bend.
  // Neither an old apron nor the opposite kerb should bisect the junction.
  const join=side([792.856,10.941],[792.472,22.61]);
  strip(roadbed,join,0,0,.068,join.length,5.91,4.59);
  const n1=side(...P.roads.find(q=>q.key==='n1').points);
  strip(roadbed,n1,0,0,.062,n1.length,4.443,4.42);
  courtEnd.B(0,.01,.021,L,.175,.127,0xdfa131);
  for(let i=.53;i<L;i+=1.376)courtEnd.B(i-L/2,.01,.146,.012,.177,.007,0x896d45);
  for(const y of [5.01,5.246]){
    paint.line(courtEnd,-.754,y,.07,L-1.508,.116,0xefaf30);
    const arc=i=>courtEnd.pt(L/2-1.508+(6.694-y)*Math.sin(i*Math.PI/20),
                              6.694-(6.694-y)*Math.cos(i*Math.PI/20));
    for(let j=0;j<10;j++){
      const q=side(arc(j),arc(j+1));
      paint.line(q,0,0,.07,q.length+.016,.115,0xefaf30)
    }
  }
  for(let j=0;j<12;j++){
    const d=.303+.426*j,c=j%2?0xebad32:0x343838;
    courtEnd.B(1.352,d,.073,.382,.424,.056,c);
    courtEnd.B(1.352,d,.128,.271,.424,.029,c)
  }
  const alley=side([793.57,-30.63],[792.86,10.983]);
  strip(roadbed,alley,-1.279,0,.069,44.181,5.861,4.59);
  for(const dir of [-1,1]){
    const f=side([793.774+dir*3.036,-33.087],[792.86+dir*3.036,10.983]);
    f.B(0,0,.027,f.length,.168,.119,0xbab2a5);
    f.B(0,dir*.131,.073,f.length,.094,.011,0xe3af50)
  }
  for(const d of [-4.178,4.169])strip(bricks,alley,0,d,.072,41.71,2.385,2.369,0xf9efdf);
  groundShadow(mesh('08 / paver bonds',bricks.geometry(),material('08 • ochre bricks',paver,{side:T.DoubleSide}),false));
  mesh('08 / Jinqin road',roadbed.geometry(),material('08 • worn asphalt',asphalt,{side:T.DoubleSide}),false);
  for(const [x,z] of [[791.63,48.54],[792.22,83.16],[790.8,103.11],[856.04,107.22]]){
    rod(x,z,.079,.012,.351,0x4b4a47);rod(x,z,.091,.009,.331,0x78736b);
    for(let j=-4;j<=4;j++)box(x,z+j*.065,.102,.565-.014*j*j,.016,.007,0x5a5552)
  }
  for(const [a,b,,kind] of k.data.district.fences){
    if(kind!=='jade'||a[0]<785||b[0]<785)continue;
    const f=side(a,b);
    for(const y of [.169,2.011,2.119,4.295])f.B(0,0,y,f.length,.075,.069,0x26705c);
    f.B(0,0,.018,f.length,.238,.155,0x89867c)
  }
  // The small kick scooter beside the two bicycles in the south view.
  const footbike=frame(P.kickScooter,[0,1]);
  for(const u of [-.467,.467]){
    const [s,r]=footbike.pt(u,0);
    for(const [size,c]of [[.118,ink],[.079,silver],[.041,metal]])
      pipe([s-size*.16-.032,r,.259],[s+size*.16+.032,r,.259],size,c)
  }
  footbike.B(0,0,.221,.861,.147,.056,ink);
  footbike.B(-.02,0,.278,.751,.137,.016,0x77756a);
  pipe(footbike.pt(-.467,0,.241),footbike.pt(-.319,0,1.284),.027,0x313339);
  footbike.B(-.317,0,1.264,.048,.464,.046,ink);
  footbike.B(-.462,0,.832,.197,.251,.314,0x3b3e42);
  footbike.B(-.467,0,1.126,.211,.272,.043,0x2c3034);
  pipe(footbike.pt(.215,0,.245),footbike.pt(.147,.112,.142),.013,ink);
  // Scooter parking opposite the south bank of balconies of No. 5.
  const wheel=new T.TorusGeometry(.216,.06,5,14);
  for(let j=0;j<9;j++){
    const s=797.72+j*.852,z=115.72+.193*noise(),rad=.067+noise()*.344;
    const f=frame([s,z],[Math.sin(rad),Math.cos(rad)]);
    const c=[0x4b575d,0xede4d2,0x393f42,0x963d3a][j%4];
    for(const t of [-.587,.571]){
      const [x,r]=f.pt(t,0);
      push(wheel,0x292c2b,[r,.307,-x],[1,1,1],f.angle)
    }
    f.B(-.042,0,.217,1.18,.364,.122,c);
    f.B(-.351,0,.328,.731,.402,.391,c);f.B(-.38,0,.711,.729,.367,.102,0x302e2d);
    f.B(-.685,0,.534,.107,.369,.121,0xae3725);
    f.B(-.823,0,.653,.27,.313,.042,0x555651);
    f.B(-.836,0,.399,.025,.20,.12,0x95caaa);
    f.B(.454,0,.349,.191,.392,.539,c);
    f.post(.423,0,.866,.23,.041,silver);
    f.B(.391,0,1.081,.071,.591,.053,0x404343);
    for(const h of [-1,1]){
      pipe(f.pt(.39,.19*h,1.09),f.pt(.396,.276*h,1.313),.013,ink);
      f.B(.39,.296*h,1.298,.07,.143,.086,0x3d403f)
    }
  }
  for(const {key,points,width} of P.roads){
    const major=key==='chun'||key==='pin',city=key==='city';
    sector('08 streets / '+key);
    for(let i=1;i<points.length;i++){
      const f=side(points[i-1],points[i]),len=f.length;
      if(len<.11)continue;
      if(city){
        for(const t of [-10.33,-5,-.23,.23,5,10.33])paint.line(f,0,t,.019,len,.139,Math.abs(t)<1?yellow:white);
        continue
      }
      const cuts=key==='pin'?[[5,4],[16,4],[45,4],[85,4],[114,7]]:[[877,5]];
      if(major){
        for(let x=-len/2;x<len/2;x+=2.85){
          const l=Math.min(len/2-x,2.85),u=x+l/2;
          if(cuts.some(([z,d])=>Math.abs(f.pt(u,0)[key==='chun'?0:1]-z)<d))continue;
          for(const t of [-1,1]){
            let mid=u,run=l;
            if(key==='chun'&&t<0){
              const s=f.pt(u,0)[0],sign=s>793.774?1:-1;
              run=Math.min(l,Math.abs(s-793.774)+l*.5-6.832);
              if(run<=.001)continue;
              mid-=sign*(l-run)/2
            }
            f.B(mid,t*width*.5,.012,run,.142,.115,0xb9afa1);
            paint.line(f,mid,t*(width*.5-.094),.013,run,.104,yellow)
          }
        }
        if(key==='chun')for(let j=0;j<Math.floor(len/6.32);j++)
          paint.line(f,-len/2+3.16+j*6.32,0,.013,2.974,.103,0xe4be60)
      }
    }
  }
  for(const [s,r,a,w]of [[877,-34,0,6.65],[794,-34,0,6.1],[791.64,112.74,0,5.91],
         [877,39.51,0,6.6],[783.61,-41.54,1,8.8]]){
    const f=frame([s,r],a?[0,1]:[1,0]);
    for(let x=.49;x<w;x+=.81)paint.line(f,x-w/2,0,.013,.421,3.82,white)
  }
  for(const [s,r]of [[793.74,-31.696],[792.33,26.79],[791.14,108.96],[877.45,77.18]]){
    for(let i=-6;i<=6;i++)box(s+i*.455,r,.078,.45,.436,.063,i%2?yellow:0x46453e)
  }
  sector('08 / street lights');
  for(const [s,r]of P.lights){
    const flip=s<800||s>900?-1:1;
    rod(s,r,.021,6.319,.077,ink);
    rod(s,r,.021,.465,.135,ink);
    box(s+flip*.61,r,6.099,1.39,.104,.127,ink);
    box(s+flip*1.216,r,6.055,.832,.284,.163,0x4b5250);
    box(s+flip*1.266,r,6.023,.663,.235,.058,0xffebba)
  }
  sector('08 / public notices');
  for(const [s,r]of P.panels){
    const f=frame([s,r],[0,1]);
    for(let i=0;i<5;i++)f.B((i-2)*2.637,0,.037,.087,.143,2.467,oxide);
    for(let i=0;i<4;i++){
      const u=(i-1.5)*2.637;
      f.B(u,0,.57,2.57,.174,1.889,0xbbb8aa);
      f.B(u,.123,1.82,2.653,.417,.089,oxide);
      f.B(u,.048,2.44,2.66,.188,.072,oxide);
      const c=paper(540,386);
      c.fillStyle='#f7f4eb';c.fillRect(0,0,540,386);
      c.font='bold 48px Microsoft YaHei';c.textAlign='center';c.fillStyle='#aa2c32';
      campusType.film(c,['欢迎新同学','我的新家','品园社区','校园生活'][i],270,68);
      c.fillStyle='#aa2443';c.fillRect(0,94,540,14);c.fillRect(0,363,540,23);
      c.fillStyle='#de8490';c.beginPath();c.moveTo(0,97);c.lineTo(535,76);c.lineTo(540,103);c.fill();
      c.fillStyle='#962234';c.beginPath();c.moveTo(106,106);c.lineTo(540,63);c.lineTo(540,105);c.fill();
      c.fillStyle='#99888b';c.fillRect(9,111,522,245);
      for(let j=0;j<3;j++){
        c.fillStyle=pick(['#dfddd6','#e3e8df','#dbdcdf']);c.fillRect(16+j*174,117,159,231);
        if(j===1){c.fillStyle='#afa69a';c.fillRect(22+j*174,217,139,81)}
        c.fillStyle='#84332f';c.fillRect(36+j*174,143,112,9);
        for(let h=0;h<15;h++){c.fillStyle='#7f7973';c.fillRect(22+j*174,172+h*11,94+rnd()*44,1.8)}
      }
      panel(f,'品园宣传栏',c,u,.105,.581,2.565,1.862)
    }
  }
  // The blue cycle-parking marker and low steel rails just west of the
  // first dorm entrance in the early housing photograph.
  const sign=frame([898.23,-30.56],[0,1]);
  sign.B(0,0,.04,.644,.192,1.953,0x383d3b);
  sign.B(0,0,1.996,.652,.203,.434,0x2f5069);
  for(const z of [-1,1]){
    const face=frame([898.23,-30.56],[0,z]);
    textTile(face,'P',0,.118,1.731,.584,.638,'#f7f7e9','#285678');
    textTile(face,'自行车',0,.115,1.463,.614,.216,'#e4e4d8','#395265');
    flat(face,0,.119,.757,.541,.643,0x49727d)
  }
  const bikes=side([899.05,-29.977],[913.58,-29.95]);
  for(let i=0;i<=7;i++)bikes.post((i/7-.5)*bikes.length,0,.047,.635,.024,silver);
  for(const h of [.287,.658])bikes.B(0,0,h,bikes.length,.049,.049,0x858882);
  for(const [s,r]of [[797.63,-23.61],[788.9,103.16],[789,36.29],[920.85,73.13],[882.03,21]]){
    const f=frame([s,r],[1,0]);
    f.B(0,0,.031,.622,.17,2.197,0x88767a);
    for(const dx of [-.322,.322])f.B(dx,0,.035,.044,.188,2.232,0xb6b3af);
    for(const dir of [-1,1]){
      const wall=frame([s,r],[dir,0]);
      const notice=paper(268,392);
      notice.fillStyle='#ab1f43';notice.fillRect(0,0,268,392);
      notice.lineWidth=6;notice.strokeStyle='#fff5eb';notice.strokeRect(42,22,184,207);
      notice.fillStyle='#fff5eb';notice.textAlign='center';
      notice.font='bold 172px Arial';campusType.onBoard(notice,'P',134,175);
      for(const t of [-1,1]){
        notice.beginPath();notice.arc(133+t*29,205,15,0,Math.PI*2);notice.stroke()
      }
      notice.font='bold 31px Microsoft YaHei';campusType.onBoard(notice,'自行车停车场',134,303);
      notice.font='bold 23px Arial';campusType.onBoard(notice,'BICYCLE PARKING',134,344);
      panel(wall,'停车场',notice,0,.096,1.174,.614,1.032)
    }
  }
  // Autumn understorey, topiary at the stair cheeks and painted poplar trunks.
  sector('08 / planted edges');
  function bush(x,r,y,w,h,d,c){
    // The east side of Pinyuan 5 recedes slightly towards the south.
    if(x>799.6&&x<801.53&&r>119.93&&r<151.33){
      const facade=801.465-(r-120.1091)*.0062283;
      x=Math.min(x,facade-.076-1.49*Math.max(w,d))
    }
    push(round,c,[r,y,-x],[d,h,w],rnd()*3)
  }
  for(const [s,r,h]of [[798,44.02,7.8],[798.15,46.55,6.51],[798.15,84.32,6.26],[798.31,82.0,5.72]]){
    for(let i=0;i<19;i++){
      const a=i*2.396,t=i/19,R=1.217*Math.pow(1-t,.61);
      const leaf=[0x485f38,0x324f36,0x496239,0x5b713e];
      bush(s,r,.77+h*t,R*.797,.85,R*.82,leaf[i%4]);
      for(let j=0;j<5;j++){
        const az=a+j*1.257;
        bush(s+R*.626*Math.cos(az),r+R*.626*Math.sin(az),.786+h*t,R*.433,.53+.21*(1-t),R*.432,leaf[(i+j)%4])
      }
    }
  }
  for(const [s,r]of [[797.68,43.36],[797.75,49.41],[798.48,80.42],[798.67,85.36],[799,128.2]]){
    rod(s,r,.036,1.352,.081,0x75604b);
    for(let j=0;j<29;j++){
      const h=2*j/29-1,a=j*2.399,t=Math.sqrt(1-h*h);
      bush(s+.676*t*Math.cos(a),r+.676*t*Math.sin(a),1.674+.644*h,.411,.404,.411,
        [0x57763d,0x557832,0x6a883d,0x75903d][j%4])
    }
  }
  for(const p of P.beds){
    for(let j=1;j<p.length;j++){
      const f=side(p[j-1],p[j]);
      const [x,r]=p[j];if(f.length<4.5||r<0||rnd()>.644)continue;
      for(let i=-f.length/2+.36;i<f.length/2;i+=.38){
        const [u,v]=f.pt(i,0);bush(u,v,.381,.384,.239+.114*rnd(),.378,pick([0x617332,0x737e32,0x758636,0x52602b]));
        for(let j=0;j<3;j++)bush(u+.342*(rnd()-.5),v+.328*(rnd()-.5),.531+rnd()*.121,
           .224,.179,.211,pick([0x647738,0x818c46,0x8e954a,0x738138]))
      }
    }
  }
  for(const [s,r,R,h,type]of k.data.planting){
    if(s<700||s>991||r< -49||r>150||!['ginkgo','deciduous','poplar'].includes(type))continue;
    rod(s,r,.037,1.146,R*1.112,0xddd6c3);
    rod(s,r,1.173,.089,R*1.139,0xc3833a)
  }
  sector('08 / southwest exit before relocation');
  for(const line of P.walls)for(let i=1;i<line.length;i++){
    const f=side(line[i-1],line[i]),w=f.length;
    f.B(0,0,.034,w,.381,.488,0x948578);
    for(let j=-w/2;j<w/2;j+=3.39){
      f.B(j,0,.025,.407,.492,2.33,0xada18e);
      f.B(j,0,2.362,.56,.571,.109,cream)
    }
    for(let j=-w/2;j<w/2;j+=.218)f.B(j,0,.526,.034,.049,1.716,metal);
    for(let y of [.678,2.021,2.189])f.B(0,0,y,w,.062,.06,metal)
  }
  // South corner of No. 2 and the modest building in the court behind No. 4.
  sector('08 / Pinyuan cycle shelter');
  const [sx,sy,sw,sl]=P.shelter,shed=frame([sx,sy],[0,1]);
  for(let i=0;i<10;i++){
    const u=(i-4.5)*sl/10;
    shed.B(u,0,2.302,sl/10-.011,sw,.064,0x4b5d5c);
    shed.B(u,.063,2.246,.099,sw+.204,.083,0x344548);
    if(i%2===0)for(const d of [-1,1])shed.post(u,d*1.086,.022,2.253,.056,0x3c4b49)
  }
  for(const v of [-1.206,1.206])shed.B(0,v,2.219,sl,.091,.151,0x384846);
  const sh=frame([sx,-22.21],[0,1]);
  sh.B(0,0,.047,2.096,2.125,2.418,0x505359);
  glass(sh,0,1.076,.943,1.783,1.183,3,1,{bar:.046,c:0x62625c,mirror:.223});
  sh.B(0,.015,2.443,2.211,2.265,.146,0x343c41);
    // South end of the shelter in the 2020 view along Jinqin Road.
  const kiosk=frame([sx,-23.259],[-1,0]);
  kiosk.B(0,.027,.073,1.87,.051,2.195,0x33474b);
  glass(kiosk,.42,.064,.095,.982,2.087,1,1,{bar:.056,c:0xdddccd,mirror:.151,split:.88});
  glass(kiosk,-.547,.074,.898,.889,1.306,1,1,{bar:.044,c:0xdad9cd,mirror:.126});
  kiosk.B(-.621,.121,.124,.744,.184,.767,0xc4bdab);
  kiosk.B(-.594,.198,.864,1.048,.384,.081,0xe1d8cc);
  for(let i=0;i<3;i++){
    const v=.319+i*.218;
    kiosk.B(v,.142,1.266,.166,.046,.264,[0xcb4536,0xe3cfaa,0x9eb8c4][i])
  }
  kiosk.B(.131,.131,.948,.037,.079,.424,0xd8d4c9);
  const [sx1,sy1]=[800.93,-24.98];
  rod(sx1,sy1,.019,2.764,.029,0xa9aaa9);
  rod(sx1,sy1,.04,.191,.332,0x6f7675);
  const dome=k.sheet('trim'),edge=(q,d,y)=>[sx1+Math.sin(q)*d,sy1+Math.cos(q)*d,y];
  for(let i=0;i<12;i++){
    const angle=i*Math.PI/6,next=angle+Math.PI/6;
    const blue=i%2?0x355797:0x425fac;
    for(const [a,b,lo,hi]of [[.034,.694,2.77,2.65],[.694,1.352,2.65,2.342],[1.352,1.374,2.342,2.181]]){
      dome.face([edge(angle,a,lo),edge(angle,b,hi),edge(next,b,hi),edge(next,a,lo)],blue)
    }
    pipe(edge(angle,.047,2.736),edge(angle,.697,2.622),.014,0xa0abae);
    pipe(edge(angle,.697,2.622),edge(angle,1.352,2.327),.012,0xc2cbd2);
    pipe(edge(angle,1.358,2.184),edge(next,1.358,2.184),.012,0x9facd9);
    if(i%2===0)pipe(edge(angle+.128,1.382,2.267),edge(next-.128,1.382,2.267),.024,0xe1dfe3)
  }
  rod(sx1,sy1,2.732,.11,.086,0x313943);
  const boothTable=frame([800.45,-24.09],[-1,0]);
  boothTable.B(0,0,.076,1.421,.551,.816,0xded4bd);
  boothTable.B(0,.031,.887,1.454,.623,.058,0xece3d6);
  for(let j=-3;j<=3;j++){
    const x=j*.186;
    boothTable.B(x,0,.95,.142,.197,.24+Math.abs(j%3)*.057,
      [0xc8493d,0xf0d8a4,0xd7e0c3,0x688f75][(j+3)%4])
  }
  for(let j=0;j<5;j++)flat(boothTable,0,.282,.214+j*.094,.778,.018,0xb89474);
  const [hx,hy,hw,hd]=P.hut;
  box(hx,hy,.02,hw,hd,3.421,0xdad4c6);
  box(hx,hy,3.407,hw+.361,hd+.372,.196,0xc9c5bd);
  box(hx,hy,3.612,hw+.179,hd+.164,.092,0x8e8980);
  for(const d of [-1,1]){
    for(const [x,r,a,b,n] of [[hx,hy+d*hd/2,d,0,3],[hx-d*hw/2,hy,0,d,2]]){
      const f=frame([x,r],[a,b]);
      for(let j=0;j<n;j++){
        const u=(j-(n-1)/2)*3.008;
        glass(f,u,.09,.931,2.037,1.579,3,1,{split:.718,c:cream,mirror:.19});
        f.B(u,.236,2.579,2.322,.472,.074,0xc3bfb0);
        f.B(u,.127,.822,2.216,.265,.092,0xb5ab96)
      }
    }
  }
  sector('08 / food court shrubs');
  // Under the tree crowns, the food court path is bordered by two shorter
  // layers of foliage. Stop the hedge before each of the cross walks.
  for(const d of [-1,1])for(let j=0;j<51;j++){
    const x=885.1+j*.678;
    if(Math.abs(x-903)<2.4)continue;
    const y=45.025+(x-883)*.011+d*2.887;
    for(let i=0;i<3;i++)bush(x+(i-1)*.176,y,.452+rnd()*.205,.511,.38,.541,
       pick([0x63782e,0x748337,0x64722c,0x738a3a]))
  }
  // Drooping crowns and hedge tips are generated in avenue.js.
  sector('08 / north hedge');
  for(let j=0;j<25;j++){
    const x=826.75+1.627*j;
    for(let i=0;i<11;i++){
      const rr=1.144-i*.074;
      bush(x+.271*Math.cos(i*1.83),153.586,.771+i*.293,rr,.699,rr*.787,
        pick([0x455939,0x2c5032,0x526842,0x32503b]))
    }
  }
  const {x:gx,piers,gates}=P.oldExit;
  const pi=0x9c503d,iron=0x303233;
  // Southwest prior to the move. South-to-north: road boom, low divider,
  // two narrow turnstile lanes within the open wrought-iron pedestrian gate.
  for(const r of piers){
    const p=frame([gx,r],[0,1]);
    p.B(0,0,.028,.779,.794,2.989,pi);
    p.B(0,0,.032,.836,.866,.207,0x655c54);
    p.B(0,0,2.969,.84,.862,.079,0x877f72);
    p.B(0,0,3.048,.94,.956,.144,0xb7ae9e);
    for(const axis of [[0,1],[0,-1],[1,0],[-1,0]]){
      const f=frame([gx,r],axis);
      for(let i=-2;i<=2;i++)flat(f,i*.154,.405,.238,.012,2.72,0xba8d72);
      for(let y=.31;y<2.98;y+=.485)flat(f,0,.407,y,.786,.012,0xb78b70)
    }
    if(r<=piers[0])continue;
    p.B(0,.467,1.828,.079,.241,.448,iron);
    p.B(0,.621,2.018,.183,.19,.21,0xd0bd90);
    for(const h of [1.976,2.214])p.B(0,.621,h,.252,.253,.041,iron);
    for(let j=0;j<4;j++)p.B(0,.622,2.253+.044*j,.221-j*.043,.226-j*.045,.047,iron);
    for(const u of [-.093,.093])p.B(u,.718,2.01,.016,.018,.223,iron)
  }
  for(const rr of [piers[1]+.436,piers[2]-.436]){
    const p=frame([gx-.908,rr],[1,0]);
    for(let i=-6;i<=6;i++){
      const h=2.391+Math.abs(i)*.018;
      p.B(i*.133,0,.174,.033,.049,h,iron);
      p.B(i*.133,0,h+.17,.057,.066,.078,iron);
      p.post(i*.133,0,h+.238,.132,.013,iron)
    }
    for(const y of [.219,2.103,2.389])p.B(0,0,y,1.662,.064,.067,iron)
  }
  // The space inside the iron gate is laid with the same small pavers
  // as the footway outside. Keep it separate from the vehicle arm.
  const pad=frame([980.327,-37.294],[0,1]);
  pad.B(0,0,.043,3.929,4.119,.047,0xb3afa2);
  for(let i=0;i<12;i++)pad.B(-1.949+.35*i,0,.091,.014,4.111,.003,0x928f84);
  for(let i=0;i<10;i++)pad.B(0,-1.962+.427*i,.091,3.922,.013,.003,0x898a82);
  for(const [i,r]of gates.entries()){
    const p=frame([gx-.982,r],[0,1]);
    p.B(0,0,.049,.351,1.752,.922,0x929a9a);
    p.B(0,0,.935,.321,1.702,.084,0x4c585a);
    p.B(0,0,.067,.403,1.807,.094,0x7e827e);
    for(const dir of [-1,1]){
      p.B(dir*.172,0,.177,.018,1.635,.729,0x9fa9a6);
      p.B(dir*.144,0,.913,.055,1.751,.082,0xabb3b1);
      p.B(dir*.156,.878,.154,.025,.028,.783,0xbac0bd)
    }
    for(const side of [-1,1]){
      const f=frame([gx-.982,r],[0,side]);
      f.B(0,.689,1.009,.211,.373,.039,0x262b2b);
      if(i){
        const u=i===1,band=u?0x924b43:0x375b79;
        flat(f,0,.881,.684,.234,.213,0xcbccc6);
        flat(f,0,.887,.814,.221,.077,band);
        for(let j=0;j<2;j++)flat(f,0,.889,.779-j*.054,.158-j*.03,.018,0x7e7977);
        f.B(0,.891,.962,.151,.086,.025,band)
      }
    }
    p.post(0,.185,1,.342,.033,silver);
    p.B(0,.186,1.281,.247,.085,.342,0x3a4042);
    flat(p,0,.232,1.298,.214,.296,0x262d31);
    flat(p,.012,.238,1.567,.044,.014,0x72aaa2);
    if(i!==0){
      const side=i===1?1:-1;
      p.B(side*.207,0,.283,.042,.854,.531,0x9baaaa);
      p.B(side*.207,0,.797,.077,.862,.033,0xb5c1c0)
    }
  }
  // In the old photograph the northern passage is open and the adjacent
  // pair of flaps shows two small red disks. Tie the hinge angle to approach
  // distance so walking in reverse, jumping to a stop and replaying a route
  // all reproduce the same clearance, including on a low frame rate.
  const leaves=[],pinS=gx-.916,passR=(gates[0]+gates[1])*.5;
  const brushed=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,metalness:.14,roughness:.42});
  for(const dir of [1,-1]){
    const queue=k.facets(),end=dir*.469;
    for(const side of [1,-1]){
      const z=side*.024;
      const patch=(left,right,y1,y2,depth,col)=>queue.face([
        [depth,left,y1],[depth,right,y1],[depth,right,y2],[depth,left,y2]],col,null,dir*side>0);
      patch(0,end,.351,.798,z,0x768181);
      patch(0,end*.969,.372,.778,1.077*z,0xb3bdbe);
      patch(end*.316,end*.816,.499,.701,z*1.112,0xbc3f32);
      patch(end*.388,end*.749,.594,.621,z*1.159,0xfff9e6)
    }
    for(const y of [.351,.798])
      queue.face([[.024,0,y],[.024,end,y],[-.024,end,y],[-.024,0,y]],silver);
    for(const x of [end,0])
      queue.face([[.024,x,.351],[-.024,x,.351],[-.024,x,.798],[.024,x,.798]],0x737d7b);
    const wing=mesh('Pinyuan / southwest hinged leaf '+(dir>0?'A':'B'),queue.geometry(),brushed);
    wing.position.set(gates[dir>0?0:1]+dir*.217,0,-pinS);
    leaves.push([dir,wing])
  }
  function approach(s,r,h){
    const d=Math.max(Math.abs(s-pinS),Math.abs(r-passR)*1.65,h>3.2?7:0);
    const a=Math.min(1,Math.max(0,(5.34-d)/3.86));
    const angle=1.563*a*a*(3-2*a);
    for(const [dir,wing]of leaves)wing.rotation.y=angle*dir
  }
  for(let j=0;j<18;j++)box(979.07,-39.19+.21*j,.087,.298,.213,.049,j%2?0x373a39:0xcf8a31);
  for(const x of [979.57,982.31]){
    box(x,-35.229,.065,.355,.264,.063,0x5d615c);
    box(x,-35.229,.119,.093,.102,.859,white);
    box(x,-35.229,.975,.143,.129,.044,cream)
  }
  for(let j=0;j<15;j++)box(979.57+.19*j,-35.229,.091,.034,.042,.811,white);
  for(const y of [.221,.864])box(980.94,-35.229,y,2.791,.048,.048,white);
  const bar=frame([gx-1.011,-42.494],[0,1]);
  bar.B(-2.233,0,.042,.37,.546,1.126,0x596565);
  bar.B(-2.233,0,1.154,.422,.579,.075,metal);
  bar.B(-2.233,.284,.928,.289,.041,.067,0xc43e30);
  bar.B(.227,0,.851,4.941,.093,.117,0xf0ebe2);
  for(let j=0;j<9;j++)bar.B(-2.008+.532*j,0,.883,.222,.096,.059,0xb6604b);
  for(const side of [-1,1])bar.B(side*2.249,.682,.043,.111,8.551,.025,yellow);
  for(let j=0;j<10;j++){
    const x=-2.497+j*.166;
    bar.post(x,-.813,.097,.863,.023,silver);
    for(const d of [-1,1])
      pipe(bar.pt(x,-.813,.106),bar.pt(x+d*.151,-.813,.906),.021,silver)
  }
  for(let j=0;j<39;j++)box(976.85+j*.163,-39.286,.052,.031,.044,.749,white);
  for(const y of [.21,.806])box(979.91,-39.286,y,6.24,.061,.047,white);
  for(const x of [976.83,979.85,982.99]){
    box(x,-39.286,.04,.089,.111,.826,white);
    box(x,-39.286,.861,.116,.139,.061,cream)
  }
  const booth=frame([978.69,-43.619],[0,1]);
  booth.B(0,0,.107,2.002,1.499,2.373,0x595856);
  for(const a of [[0,1],[0,-1],[1,0],[-1,0]]){
    const f=frame([978.69,-43.619],a);
    glass(f,0,a[0]?1.011:.761,.996,a[0]?1.259:1.744,1.287,3,1,{bar:.045,c:iron,mirror:.118})
  }
  booth.B(0,0,2.47,2.166,1.716,.144,0x4d4945);
  const streetSign=frame([984.85,-35.58],[0,1]);
  streetSign.post(0,0,.021,3.261,.056,0x838781);
  const enamel=paper(888,240);
  enamel.fillStyle='#f4efdc';enamel.fillRect(0,0,888,240);enamel.fillStyle='#186658';enamel.fillRect(9,9,870,222);
  enamel.fillStyle='#f8f5e0';enamel.textAlign='center';enamel.font='bold 105px Microsoft YaHei';campusType.onBoard(enamel,'万 泉 河 路',444,132,594);
  enamel.font='bold 41px Arial';campusType.onBoard(enamel,'WANQUANHE LU',444,202,479);
  for(const [x,dir,ch] of [[69,-1,'南'],[819,1,'北']]){
    enamel.beginPath();
    for(const [i,[u,v]]of [[45,0],[0,-82],[-29,-82],[-29,82],[0,82]].entries())
      enamel[i?'lineTo':'moveTo'](x+u*dir,120+v);
    enamel.closePath();enamel.fillStyle='#e6e3ce';enamel.fill();
    enamel.font='bold 42px Microsoft YaHei';enamel.fillStyle='#165a51';campusType.onBoard(enamel,ch,x,136)
  }
  panel(streetSign,'万泉河路',enamel,0,.092,2.528,2.568,.696);
  streetSign.B(0,.021,2.513,2.593,.093,.732,0x757672);
  // The raised road behind the narrow frontage lane occludes the far blocks.
  const bridge=frame([1003.7,-50],[0,1]);
  bridge.B(0,-.82,.013,212,12,4.111,0xa29d91);
  bridge.B(0,-.85,4.126,212,12.64,.371,0x788080);
  for(let i=-28;i<28;i++){
    const x=i*3.766;
    bridge.B(x,5.16,.059,3.654,.333,3.841,0xaaa496);
    bridge.B(x,5.197,3.686,3.688,.616,.651,0xc1bcac);
    bridge.B(x,5.617,3.731,.314,.294,.54,0xb7b2a8);
    for(const d of [-5.794,5.288])bridge.B(x,d,4.489,3.729,.354,.823,0xaaa699)
  }
  for(let i=0;i<34;i++)bridge.B(0,5.336,.137+.105*i,211,.038,.018,i%4?0x98968d:0x888780);
  bridge.B(0,5.418,.094,211.94,.348,.286,0x827f71);
  for(let j=-26;j<27;j++){
    const u=j*3.766;
    bridge.B(u,5.38,4.943,.622,.181,.247,0xb9b4a8);
    bridge.B(u,5.492,5.069,.219,.061,.071,0xcf9856);
    bridge.B(u+1.883,5.382,.286,.097,.133,3.365,0x8a8a83);
    bridge.B(u+1.883,5.416,3.474,.572,.219,.139,0x87887f)
  }
  for(let i=-4;i<=4;i++){
    const x=i*23.107;
    bridge.post(x,4.957,5.237,5.631,.073,0x767878);
    pipe(bridge.pt(x,4.957,10.677),bridge.pt(x,2.36,11.461),.065,0x777c7b);
    bridge.B(x,2.193,11.382,.344,1.538,.211,0x5c5f59)
  }
  // Across Chunhua Road: boundary, long low roof and red residential returns.
  sector('08 / Chunhua south frontage');
  for(const [s,w]of [[743,77],[839,89],[901,33],[952,42]]){
    box(s,-54.39,0,w,11,5.47,0xa18e80);
    const f=frame([s,-48.86],[1,0]);
    skin(f,0,.072,.056,w,5.371,'kiln');
    f.B(0,-5.53,5.36,w+.36,11.563,.29,0xa69e8f);
    f.B(0,0,2.79,w,.636,.212,0xb6ab93);
    for(let x=2;x<w-2;x+=4.91)windowBaySafe(f,x-w/2)
  }
  for(const [s,h]of [[743,77],[839,89],[901,33],[952,42]]){
    for(const sign of [-1,1]){
      const f=frame([s+sign*h/2,-54.39],[0,-sign]);
      skin(f,0,.048,.014,11,5.307,'oxide');
      for(const x of [-2.84,.014,2.84])windowBaySafe(f,x);
      f.B(0,.081,.015,11,.238,.514,0x97918a);
      f.B(-.69,.12,.035,2.31,.212,2.388,0x665954);
      for(let j=0;j<12;j++)flat(f,-.69,.244,.169+j*.18,2.173,.067,0x87786b)
    }
  }
  // The graffiti wall on the southern verge is a continuous street element.
  // Paint original autumn panels on the model, without importing any photos.
  sector('08 / south mural wall');
  const murals=[];
  for(let j=0;j<5;j++){
    const c=paper(1408,288);
    const palettes=[['#afc1be','#4e777b','#36616e','#d7c396'],['#d3c8ac','#c28a65','#824833','#a45637'],
      ['#bfc9b3','#779d83','#426c63','#c8b470'],['#b8c4cb','#889db3','#516379','#d8ab84'],
      ['#dcc0ac','#c68c6a','#904137','#716450']];
    const [sky,middle,dark,accent]=palettes[j];
    c.fillStyle=sky;c.fillRect(0,0,1408,288);
    c.fillStyle='#ece0b3';c.beginPath();c.arc(164+229*j,89,61,0,Math.PI*2);c.fill();
    for(let i=0;i<24;i++){
      const x=i*64-22,y=103+rnd()*87;
      c.fillStyle=i%4?middle:accent;
      c.fillRect(x,y,62,282-y);
      for(let n=0;n<5;n++){
        c.fillStyle=sky;
        c.fillRect(x+6+n*11,y+9,7,26+rnd()*21)
      }
    }
    c.beginPath();c.moveTo(0,281);
    for(let i=0;i<16;i++)c.lineTo(i*96,217+30*Math.sin(i*.79+j));
    c.lineTo(1408,300);c.lineTo(0,300);c.fillStyle=dark;c.fill();
    c.lineWidth=3.1;c.strokeStyle='#f5e6c2';
    for(let i=0;i<6;i++){
      c.beginPath();c.moveTo(0,231+i*9);c.bezierCurveTo(260,41+i*19,856,386-i*7,1408,117+i*12);c.stroke()
    }
    c.font='bold 84px KaiTi,serif';c.fillStyle='#fff1cd';c.shadowBlur=4;c.shadowColor=dark;
    campusType.film(c,['金秋','春华秋实','人大','实事求是','品园'][j],322+(j%3)*203,122,530);
    murals.push(c)
  }
  for(let i=0;i<18;i++){
    const f=frame([709.4+14.687*i,-48.102],[1,0]);
    f.B(0,0,.066,14.699,.231,2.483,0xcbc5b5);
    f.B(0,0,2.532,14.684,.384,.123,0xaaa596);
    f.B(0,.09,.034,14.67,.138,.297,0x8b877d);
    f.B(-7.301,.082,.081,.201,.288,2.579,0xbab2a0);
    panel(f,'涂鸦墙 '+(i+1),murals[(i*3)%5],0,.127,.36,14.4,2.102)
  }
  sector('08 / Wanquanhe Road');
  for(const [x,z,h,w]of [[951,-124,19,55],[1029,-88,27,61],[1050,-11,32,80],[1027,-154,46,38]]){
    const f=frame([x,z],x>990?[0,1]:[0,-1]);
    f.B(0,-12,.018,w,24,h,x===1050?0x8c8684:0xaba198);
    f.B(0,-12,h,w+.38,24.38,.341,0x756e61);
    for(let y=1.1;y<h-2;y+=3.325){
      // The far side of Wanquanhe Road is only context. Break up the
      // window bands with the shaded recesses visible over the parapet.
      if(x===1050){
        const level=Math.floor(y/3.325);
        for(let i=0;i<13;i++){
          const u=(i-6)*5.985;
          if(i%3===1){
            flat(f,u,.081,y-.424,5.357,2.749,0x353e44);
            for(let v=0;v<6;v++){
              const t=u+(v-2.5)*.844;
              flat(f,t,.114,y-.146,.778,2.224,v%5?0x44586a:0x536775);
              flat(f,t,.133,y+1.549,.754,.061,0xaaa39b)
            }
            f.B(u,.228,y-.548,5.855,.491,.32,0xb1a698);
            f.B(u,.428,y+.587,5.422,.061,.059,0xada195);
            for(let v=0;v<19;v++)flat(f,u+(v-9)*.291,.444,y-.231,.022,.832,0x928a85)
          }else{
            const tx=u+(i%3?.872:-.872);
            flat(f,tx,.092,y-.207,2.986,2.287,0x46464a);
            for(let j=-1;j<=1;j++){
              flat(f,tx+.963*j,.109,y-.092,.87,2.056,level%3?0x4f5e66:0x53606a);
              flat(f,tx+.963*j,.115,y+1.46,.87,.057,0x958f86)
            }
            f.B(tx,.226,y-.376,3.182,.46,.187,0xafa294);
            if((i+level)%4){
              const px=u+(i%3?-1.817:1.817);
              f.B(px,.145,y+.17,.898,.318,.608,0xc1baac);
              for(let n=0;n<4;n++)flat(f,px,.308,y+.254+.124*n,.76,.045,0x8b887c)
            }
          }
        }
        continue
      }
      f.B(0,.07,y-.192,w+.08,.203,.112,0xd2c2ad);
      for(let j=-w/2+1.82;j<w/2-1;j+=3.62){
        flat(f,j,.164,y,2.62,2,0xe3dcc9);
        flat(f,j,.189,y+.065,2.45,1.87,pick([0x535e5f,0x494f54,0x67777b]));
        flat(f,j,.213,y+.073,.074,1.87,silver)
      }
    }
  }
  // Foliage for both streets is batched with the other crowns in avenue.js.
  for(let i=0;i<6;i++){
    const f=frame([988.68,-64+28*i],[0,1]);
    f.post(0,0,.016,9.63,.094,0x757775);
    pipe(f.pt(0,0,9.592),f.pt(0,-3.76,10.81),.067,0x74767a);
    f.B(0,-4.08,10.696,.422,1.22,.207,metal)
  }
  box(985,-98.5,.019,6.48,77,.034,0xb59d86);
  box(1017.44,-7.13,.006,7.71,353,.043,0xb9afa0);
  for(let j=0;j<=9;j++)paint.stripe(992.07,-40.48+(j-4.5)*.731,.019,7.47,.398,white);
  sector('08 / parking and service');
  {
    const [s,r,w,dep]=P.recycling,bin=frame([s,r],[1,.0133]);
    const step=(w-.062)/8,body=0x555956;
    for(let j=0;j<8;j++){
      const u=(j-3.5)*step,color=j===0||j===4?0x39779a:0xdca524;
      bin.B(u,-.016,.062,step-.014,dep-.2,1.129,color);
      bin.B(u,.49,.098,step-.056,.091,1.032,color);
      bin.B(u,.516,1.069,.218,.059,.048,body);
      // The charcoal hoods rise towards the wall like a single lean-to.
      for(let k=0;k<=6;k++)bin.B(u,.478-k*.164,1.194+.083*k,step-.017,.189,.108,body);
      bin.B(u,-.423,1.174,step-.019,.324,.552,body);
      bin.B(u,.52,1.153,step-.012,.077,.059,0x54564e)
    }
    for(const a of [-1,1])bin.B(a*(w/2-.047),-.072,.065,.063,dep-.059,1.225,0x494b47)
  }
  for(const [s,r,angle]of k.data.district.sceneryCars){
    if(s<706||r>98||(s>885&&s<921&&Math.abs(r-11.95)<.01))continue;
    const f=frame([s,r],[Math.cos(angle),Math.sin(angle)]);
    for(const x of [-1.297,1.297])paint.line(f,0,x,.034,4.85,.061,white)
  }
  paint.add();
  for(const [s,r] of [[711,1.97],[731,1.98],[753,1.98],[763.4,17.49]]){
    rod(s,r,.015,2.42,.054,ink);
    const f=frame([s,r],[0,1]);
    textTile(f,'P',0,.092,1.91,.738,.719,'#f4f0dc','#236597')
  }
  function windowBaySafe(f,x){k.windowBay(f,x,2.965,2.691,1.802,{n:3,d:.115,depth:.09,c:cream})}
  for(const [x,w]of [[740,68],[822,62],[916,78]]){
    const f=frame([x,-81.28],[1,0]);
    f.B(0,-7.6,-.38,w,15.2,17.81,0x9f5948);
    for(const s of [-1,1]){
      const a=frame([x,-88.88+s*7.6],[s,0]);
      skin(a,0,.027,.04,w,17.24,'oxide');
      for(let y=1;y<17;y+=3.34)for(let i=1.8;i<w-1;i+=3.82){
        flat(a,i-w/2,.11,y,1.98,1.9,0xddddcf);flat(a,i-w/2,.12,y+.076,1.782,1.715,0x565556)
      }
    }
    f.B(0,-7.6,17.396,w+.24,15.62,.316,granite)
  }
  return approach
}
