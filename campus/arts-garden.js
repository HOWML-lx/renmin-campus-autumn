function createArtsGarden(k){
  const {H,T,sector,slab,poly,box,frame,rod,pipe,side,skin,push,soft,round,rand,choice,mesh,sheet,flat,extent,cap,shadeBand}=k;
  sector('12 / Mingzhi · stone walks, street and lawn');
  const paved=slab(H.paving,.061,'paving',5.944,0xf2ede4);
  function patch(g,y,repeat,name,palette){
    const geo=poly(g,0,null,y),p=geo.attributes.position,uv=geo.attributes.uv,grass=name==='groundcover';
    for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/repeat,-p.getZ(i)/repeat);
    const a='12 • '+name;
    const mat=k.material(a,painted(a,()=>{
      const c=paper(512),rng=studyRandom(grass?12511:12601);
      c.fillStyle=palette[0];c.fillRect(0,0,512,512);
      for(let j=0;j<51432;j++){
        const w=.41+rng()*(grass?2.74:1.69);
        c.fillStyle=palette[1+Math.floor((palette.length-1)*rng())];
        c.fillRect(512*rng(),512*rng(),w*.934,w*(grass?1.67:1.029))
      }
      return c
    }));
    return mesh('12 / '+name,geo,mat,false)
  }
  const road=patch(H.asphalt,.039,4.23,'lane',['#77746f','#73706e','#727473','#767674','#88847e','#686564','#7f7b75']);
  const turf=patch(H.green,.106,4.56,'groundcover',['#84944b','#79864a','#808b42','#a4a957','#707c3e','#64733b','#a6a74c','#89964b']);
  const plaza=slab(H.plaza,.072,'paving',5.646,0xfffdfa,-.749);
  for(const row of H.curbs)for(let i=1;i<row.length;i++){
    const f=side(row[i-1],row[i]);
    if(f.length>.003)f.B(0,0,.033,f.length+.011,.157,.123,0xc0b8aa)
  }
  // One UV set for granite coursing, a second for the soft contact shadows.
  const ambient=paper(2048,2048),r=8.34;
  ambient.fillStyle='#fff';ambient.fillRect(0,0,2048,2048);
  ambient.setTransform(r,0,0,r,-291*r,-19*r);ambient.lineCap='round';ambient.lineJoin='round';
  function shade(pts,w,opacity){
    ambient.beginPath();ambient.strokeStyle='rgba(33,25,15,'+opacity+')';ambient.lineWidth=w;
    for(const [s,v]of pts)ambient.lineTo(s,v);
    ambient.stroke()
  }
  function drop(x,y,w,d,a=.384){
    const tx=w>d?w*.38:0,tz=w>d?0:d*.38;
    for(const [s,u]of [[1.975,.41],[1.018,1]])
      shade([[x-tx,y-tz],[x+tx,y+tz]],Math.min(w,d)*s,a*u)
  }
  for(const h of H.houses)for(const [w,a]of [[7,.104],[3.4,.147],[1.83,.261],[.636,.444]])shade(h.coords[0],w,a);
  for(const [x,y,rad]of H.trees){
    drop(x,y,2.85,2.76,.136);
    drop(x,y,rad*3.33,rad*3.14,.417)
  }
  for(const [x,y,n,along]of H.racks)drop(x,y,along?2:n*.707,along?.707*n:2);
  for(const [x,y]of H.seats)drop(x,y,2.105,.928,.45);
  for(const [x,y]of H.lamps)drop(x,y,.584,.61,.393);
  for(const [x,y]of H.boulders)drop(x,y,.53,.52,.38);
  for(const [x,y]of H.cars)drop(x,y,4.641,1.917,.58);
  for(const [x,y]of [H.spots.painter,H.spots.sage,H.spots.stone])drop(x,y,2.73,2.29,.53);
  for(const b of H.curbs){
    shade(b,1.024,.219);shade(b,.412,.28)
  }
  for(const t of H.steps){
    const f=k.frames[t.key],w=t.width*.5,d=t.landing+t.advance;
    for(const [m,o]of [[1.64,.14],[.542,.32]]){
      shade([f.pt(-w,0),f.pt(-w,d),f.pt(w,d),f.pt(w,0)],m,o)
    }
  }
  const B=k.frames.arc;
  const pt=(a,d)=>B.pt(d*Math.sin(a),d*Math.cos(a));
  for(const a of H.drum.piers)drop(...pt(a,16.21).slice(0,2),1.273,1.28,.57);
  shade(Array.from({length:42},(_,i)=>pt(1.101*(i/20.5-1),12.57)),7.45,.421);
  shade([k.frames.school.pt(-4,0),k.frames.school.pt(4,0)],3.74,.309);
  const map=new T.CanvasTexture(ambient.canvas);map.channel=1;
  for(const obj of [road,turf,paved,plaza]){
    const geo=obj.geometry,p=geo.attributes.position,uv=[];
    for(let i=0;i<p.count;i++)uv.push((-291-p.getZ(i))*r/2048,1-(p.getX(i)-19)*r/2048);
    geo.setAttribute('uv1',new T.Float32BufferAttribute(uv,2));geo.setAttribute('uv2',geo.attributes.uv1);
    obj.material=obj.material.clone();obj.material.aoMap=map;obj.material.aoMapIntensity=.948
  }
  // Inlays are aligned to each stair rather than to the campus axes. Stop
  // them at the planted corners and avoid drawing over Mingzhi Road.
  sector('12 / Granite bands and garden steps');
  const joint=0x918a7e;
  for(const t of H.steps){
    const f=k.frames[t.key],w=t.width/2,d=t.advance+t.landing,b=t.key==='terrace';
    const run=({concert:4.621,labDoor:1.392,linkDoor:2.852,annexDoor:5.028,activity:12.053,school:15.04,terrace:11.954})[t.key];
    const z=b?.074:.063;
    const fill=(x,d,w,l,y,c)=>sheet('trim').face([f.pt(x-w/2,d-l/2,y),f.pt(x+w/2,d-l/2,y),
        f.pt(x+w/2,d+l/2,y),f.pt(x-w/2,d+l/2,y)],c);
    const end=d+run;
    for(const q of [-1,1]){
      const offset=q*(w+.14);
      fill(offset,d+run/2,.162,run,z,joint);
      fill(offset+q*.162,d+run/2,.079,run,z,0xdcd4c1);
      fill(offset+q*.281,d+run/2,.068,run,z,joint);
      if(b)fill(offset+q*.864,d+run/2,.042,run,z+.001,0xaca799)
    }
    const bays=Math.max(1,Math.round(run/(b?2.96:3.323)));
    for(let j=0;j<=bays;j++){
      const y=d+.037+j*(run-.106)/bays;
      fill(0,y,w*2+.286,.101,z+.002,joint);
      if(b)fill(0,y+.139,w*2+.293,.048,z+.002,joint)
    }
    // Tactile warning strips at each lower nosing.
    for(const sign of [-1,1]){
      const x=sign*(w-1.01);
      for(let j=0;j<3;j++){
        const u=x+(j-1)*.293;
        f.B(u,d+.274,z+.003,.279,.294,.008,0xc7ab72);
        for(let i=-2;i<3;i++)f.B(u+.046*i,d+.274,z+.011,.019,.212,.009,0xd6c292)
      }
    }
  }
  // Stone edging to the portrait garden and the amphitheatre forecourt.
  const inner=(s,v,w,l,theta)=>Array.from({length:5},(_,j)=>{
    const u=(j===0||j>=3?-1:1)*w/2,d=(j<2||j===4?-1:1)*l/2;
    return [s+u*Math.cos(theta)-d*Math.sin(theta),v+u*Math.sin(theta)+d*Math.cos(theta)]
  });
  for(const [s,v,w,d,a]of [[477.2746,59.4957,6.286,4.736,.067],[501.137,132.76,2.24,2.113,.38]]){
    const g={type:'Polygon',coordinates:[inner(s,v,w,d,a)]};
    const grave=slab(g,.079,'porphyry',3.146,0xf4eade,a);
    const ring=g.coordinates[0];
    for(let j=0;j<4;j++){
      const f=side(ring[j],ring[j+1]);
      f.B(0,0,.051,f.length,.129,.038,0x958c7b)
    }
    drop(s,v,2.753,2.341,.58)
  }
  // The concrete balls, cycle racks, parked vehicles and lamp feet all have
  // matching collision margins. The central split is kept clear at both ends.
  for(const [x,y]of H.boulders){
    rod(x,y,.045,.095,.194,0x958f7d);
    push(soft,choice([0xbcb9ac,0xb5b2a8,0xc4bca9]),[y,.326,-x],[.248,.243,.248])
  }
  sector('12 / Parking and lanes');
  const white=0xe2dfcc;
  for(const [x,y,angle]of H.cars){
    const f=frame([x,y],[Math.cos(angle),Math.sin(angle)]);
    for(const q of [-1,1]){
      const u=q*2.573;
      f.B(u,0,.063,.068,2.544,.005,white);
      for(const j of [1,-1])f.B(j*2.263,q*1.295,.063,.678,.062,.005,white)
    }
    for(const d of [-.719,.719]){
      f.B(-1.934,d,.056,.134,.664,.087,0x484941);
      for(let j=-1;j<=1;j++)f.B(-1.934,d+j*.198,.115,.144,.083,.037,0xe2af45)
    }
  }
  for(const [x,y,n,along]of H.racks){
    const f=frame([x,y],along?[0,1]:[1,0]),w=n*.705,ad=0x567c77;
    for(const q of [-1,1]){
      f.B(q*(w/2+.072),0,.069,.059,2.13,.006,white);
      f.B(0,q*1.067,.069,w+.192,.054,.006,white)
    }
    f.B(0,.812,.098,w,.056,.06,ad);
    for(let i=0;i<n;i+=2){
      const a=(i+.5-n/2)*.704;
      for(const q of [-1,1])f.post(a+q*.169,.818,.064,.486,.023,ad);
      pipe(f.pt(a-.17,.816,.541),f.pt(a+.17,.816,.541),.026,ad)
    }
  }
  for(const [x,z]of [[462.259,125.437],[489.814,128.567],[413.336,75.818],[387.286,166.754],[404.441,189.765],
       [476.148,64.485],[411.013,149.871],[333.114,142.938],[423.733,127.852]]){
    if(!inPatch(H.paving,x,z))continue;
    rod(x,z,.058,.012,.358,0x504d42);rod(x,z,.069,.009,.311,0x7c796a);
    for(let i=-3;i<=3;i++)box(x+.073*i,z,.078,.037,.543-.049*Math.abs(i),.006,0x4a4c45,-.21)
  }
  // Black-green lanterns with turned bases and a frosted centre.
  sector('12 / Mingzhi lamps');
  for(const [s,z]of H.lamps){
    const c=0x30443d;
    for(const [y,h,r,tone]of [[.044,.189,.202,0x767971],[.226,.322,.13,c],[.531,.167,.099,c],[.697,3.874,.069,c],
        [4.526,.224,.1,c],[4.731,.211,.132,c],[4.921,.083,.235,c],[5.001,.372,.214,0xf7deb1],[5.375,.081,.281,c],[5.441,.058,.301,c]]){
      rod(s,z,y,h,r,tone)
    }
    for(const y of [.334,.639,3.831,4.467,4.846])rod(s,z,y,.038,y<1?.151:.112,0x967b50);
    const f=frame([s,z],[1,0]);
    for(let i=0;i<6;i++)f.post(.211*Math.sin(i*Math.PI/3),.211*Math.cos(i*Math.PI/3),4.99,.382,.015,c);
    push(soft,c,[z,5.5,-s],[.302,.156,.302]);rod(s,z,5.628,.116,.048,c)
  }

  // Clipped box hedges along the hall path and the three small lawns.
  // Foliage is batched separately from the masonry and the paved route.
  sector('12 / Court · boxwood and roses');
  const moss=[0x546728,0x62763a,0x78823a,0x526b36,0x707938,0x635f26],gold=[0xc57d2d,0xc99736,0xc99625,0x9a6432,0xb1472a,0xcbb03f],
        roses=[0xac4540,0xc55d5a,0xb84149,0xd37860,0xb83239];
  // The last grass patch wraps around a return wall of the science
  // building. Stagger the plants on the free edges of that L-shaped bed.
  const border=[[387.856,152.86],[387.701,156.262],[386.624,152.056],[386.713,156.628],
    [385.35,150.206],[386.887,153.38],[386.24,149.597],[387.605,154.955],
    [386.496,155.237],[386.593,154.36]];
  let tuft=0;
  function bush(x,y,h,w,rose=false){
    if(x>380&&x<388&&y>149&&y<158&&tuft<border.length){
      [x,y]=border[tuft++];w=Math.min(.572,w)
    }
    push(soft,choice(moss),[y,.153+.381*h,-x],[w,h*.523,w*.958],rand()*6.28);
    for(let i=0;i<7;i++){
      const a=i*.91,j=w*.61*(.76+.219*rand());
      const s=x+j*Math.cos(a),v=y+j*Math.sin(a);
      push(round,choice(moss),[v,.119+h*(.426+rand()*.139),-s],[w*.591,h*.383,w*.553],a);
      if(rose&&i%2===1){
        const z=h*(.78+.18*rand())+.191;
        push(round,choice(roses),[v,z,-s],[.094,.061,.089]);
        push(round,0xd79659,[v,z+.054,-s],[.031,.028,.036])
      }
    }
  }
  for(const [s,y,u,z,w,h]of H.hedges){
    const f=side([s,y],[u,z]),n=Math.ceil(f.length/(w*1.08));
    f.B(0,0,.105,f.length,w*1.54,h*.607,0x47572a);
    for(let j=0;j<n;j++){
      const [x,r]=f.pt(f.length*((j+.5)/n-.5),0);
      bush(x,r,h*(.964+rand()*.07),w*1.124,j%5===0&&r<115)
    }
  }
  for(const [x,y,w,d]of [[501.142,132.752,.907,.887],[477.275,59.495,1.43,1.41]]){
    for(let i=0;i<13;i++){
      const a=i*.472+.433;
      const u=x+w*Math.sin(a),v=y+d*Math.cos(a);
      if(y>120?v>y+.422:v<y-.393)continue;
      bush(u,v,.526+.175*rand(),.375,y<120&&i%2===0)
    }
  }
  for(const [x,z,h]of H.courtPits){
    if(x>430)for(let j=0;j<10;j++){
      const a=j*.628;
      bush(x+(h-.387)*Math.sin(a),z+(h-.387)*Math.cos(a),.606+.221*rand(),.471)
    }
  }
  for(const [a,b,c,d,count]of [[438,61,463,66,14],[442,49,463,53,28],[484,49,503,59,27],
    [430,149,452,164,30],[467,151,498,166,46],[405,125,460,135,32],[388,127,396,146,18],
    [397,49,404,90,18],[369,174,393,205,24],[317,176,360,186,22],[380,149,388,158,16]]){
    for(let i=0;i<count;i++){
      const x=a+rand()*(c-a),z=b+rand()*(d-b);
      if(inPatch(H.green,x,z))bush(x,z,.348+rand()*.526,.386+rand()*.427,rand()>.43)
    }
  }
  // Brass parking edges, narrow entry drains and muted fallen ginkgo leaves.
  sector('12 / Court · pavers and leaf litter');
  const splotch=sheet('trim');
  function leaves(x,z,base,n,radius){
    for(let i=0;i<n;i++){
      const a=rand()*Math.PI*2,j=rand()*radius,u=x+Math.sin(a)*j,v=z+Math.cos(a)*j;
      const c=Math.cos(a+.382),s=Math.sin(a+.382),w=.024+rand()*.054,y=base+rand()*.007;
      const leaf=(a,b,z=0)=>[u+w*(c*a-s*b),v+w*(s*a+c*b),y+w*z];
      const tone=choice(gold);
      splotch.face([leaf(-.889,0),leaf(.059,-.519),leaf(.781,-.364),leaf(.623,.023,.242)],tone);
      splotch.face([leaf(-.889,0),leaf(.623,.023,.242),leaf(.875,.341),leaf(.036,.623)],tone)
    }
  }
  for(const [s,r,rad,h,type]of H.trees){
    const n=type==='pine'?7:19;
    for(let j=0;j<n;j++){
      const d=1.23+rand()*4.722,u=s+d*Math.sin(j*2.4),v=r+d*Math.cos(j*2.4);
      const y=inPatch(H.green,u,v)?.112:inPatch(H.plaza,u,v)?.076:inPatch(H.paving,u,v)?.066:0;
      if(y)leaves(u,v,y,4+Math.floor(6*rand()),.167+rand()*.447)
    }
    // Grates at the feet of the compact avenue trees outside lawn panels.
    if(!inPatch(H.green,s,r)&&inPatch(H.paving,s,r)){
      rod(s,r,.059,.026,.581,0x463b2a);rod(s,r,.083,.013,.515,0x54554a);
      for(let i=0;i<16;i++){
        const angle=i*Math.PI/8;
        box(s+Math.cos(angle)*.419,r+Math.sin(angle)*.419,.096,.223,.032,.01,0x8a8579,-angle)
      }
      rod(s,r,.094,.014,.296,0x4f402b)
    }
  }
  for(const p of H.curbs)for(let j=0;j<p.length-1;j++){
    const f=side(p[j],p[j+1]),len=f.length;
    if(len>.78)for(let i=0;i<Math.floor(len/1.2);i++){
      const [s,z]=f.pt((rand()-.5)*len,(rand()-.5)*1.12);
      const y=inPatch(H.paving,s,z)?.066:inPatch(H.green,s,z)?.112:0;
      if(y)leaves(s,z,y,9,.279)
    }
  }
  // Drain along the foot of the two main staircases.
  for(const t of H.steps.filter(q=>q.key==='terrace'||q.key==='labDoor')){
    const f=k.frames[t.key],d=t.landing+t.advance+.618,z=t.key==='terrace'?.078:.071;
    f.B(0,d,z,t.width,.145,.011,0x5c5c54);
    for(let i=-52;i<=52;i++)f.B(i*t.width/106,d,z+.012,.032,.131,.006,0x97968b)
  }
}
