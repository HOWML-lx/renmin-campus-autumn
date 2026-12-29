/* East approach finish study. All surface maps are drawn here from scratch.
   Distances are local metres. Keep the OSM walls and collision envelopes in place. */
function buildFinishes({T,scene,data,group,push,box,limb,rod,round,soft,E,glass:reflection},paving,greenery,asphalt,brick){
  let state=29183;
  const random=()=>((state=state*16807%2147483647)/2147483647);
  const choose=list=>list[Math.floor(random()*list.length)];
  const decorated=[],L=data.layers,d=data.dims;
  function surface(name,geometry,w,h,paint,shadow=true){
    const ctx=painted(name,()=>{
      const old=state;state=37189+name.length*117;
      const ctx=paper(w,h);paint(ctx,w,h);state=old;return ctx
    });
    const map=paintTexture16(T,ctx);map.colorSpace=T.SRGBColorSpace;
    map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4;
    const colored=new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.91});
    const m=new T.Mesh(geometry,colored);
    m.name=name;m.receiveShadow=true;m.castShadow=shadow;
    scene.add(m);decorated.push({m,colored});
    return m
  }
  function grain(ctx,w,h,n,alpha=.12){
    ctx.save();ctx.globalAlpha=alpha;
    for(let i=0;i<n;i++){
      ctx.fillStyle=random()<.49?'#312c35':'#fff9e7';
      ctx.fillRect(random()*w,random()*h,1+random()*2.2,.55+random()*1.2)
    }
    ctx.restore()
  }
  function planUV(geo,scale){
    const positions=geo.getAttribute('position'),uv=[];
    for(let i=0;i<positions.count;i++)uv.push(positions.getX(i)/scale,-positions.getZ(i)/scale);
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));return geo
  }
  // Warm and cool granite rectangles. The pattern repeats in world coordinates,
  // avoiding any stretch at the curves or at the roundabout by the rock.
  const walk=surface('Granite approach - provisional joints',planUV(paving,5.76),768,768,(ctx,w,h)=>{
    ctx.fillStyle='#827e82';ctx.fillRect(0,0,w,h);
    for(let row=0;row<12;row++)for(let col=-1;col<8;col++){
      const x=96*col+48*(row%2),y=64*row;
      ctx.fillStyle=choose(['#d6cdc8','#d7c7c2','#c7c5ce','#c6bcc2','#d6ccd0','#d3c1bd','#d9cdc5']);
      ctx.fillRect(x+1.05,y+1.1,94.7,62.5);ctx.fillStyle='rgba(255,249,232,.65)';
      ctx.fillRect(x+1.1,y+1.1,94.7,1.15);ctx.fillRect(x+1.1,y+1.1,1.2,62.5)
    }
    grain(ctx,w,h,58600,.119)
  },false);
  const grass=surface('Lawn grass',planUV(greenery,7),512,512,(ctx,w,h)=>{
    ctx.fillStyle='#859f42';ctx.fillRect(0,0,w,h);
    for(let i=0;i<30000;i++){
      ctx.fillStyle=choose(['#b7bc6380','#677f4188','#dda54f60','#dccc6366','#46624865']);
      ctx.fillRect(random()*w,random()*h,1+random()*2,1+random()*5)
    }
  },false);
  // Grey masonry. Only the thin east skin is added. The hall footprint is unchanged.
  const front=x=>E+x*.0038067;
  const facade=new T.PlaneGeometry(64.13,d.hall);
  const uv=facade.getAttribute('uv');
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*12,uv.getY(i)*4);
  const wall=surface('Grey brick east wall',facade,768,604,(ctx,w,h)=>{
    ctx.fillStyle='#978d83';ctx.fillRect(0,0,w,h);
    const sx=w/20,sy=h/48;
    for(let r=0;r<48;r++)for(let j=-1;j<20;j++){
      const x=(j+(r%2)*.5)*sx,y=r*sy;
      ctx.fillStyle=choose(['#938c86','#888484','#89827e','#988b86','#9c9389','#828082','#96918c']);
      ctx.fillRect(x,y,sx-1.2,sy-1.4);ctx.fillStyle='#d6c8b530';ctx.fillRect(x,y,sx-1.3,1.2);
    }
    grain(ctx,w,h,67000,.15)
  },false);
  wall.position.set(.89,d.hall/2,-front(.89)+.034);wall.rotation.y=.0038067;
  group('Qiushi entrance and grouped bays - estimate');
  const sill=0xded7ca;
  for(const [y,h,depth,color]of [[.02,.92,.28,0x736b68],[.94,.13,.42,0xb4a99c],
    [12.1,.1,.24,0x978e87],[15.94,.19,.21,0xb1a69c],[16.18,.21,.34,0xaea59c],
    [16.52,.34,.74,0xddd4c7],[16.86,.17,.8,0x625b57]]){
      box(E-.115,.89,y,depth,64.32,h,color,.0038067)
  }
  const columns=qiushiColumns17();
  const glass=[0x50667c,0x627185,0x40596a,0x354751,0x455765,0x4f5f6b];
  for(const x of columns){
    const s=front(x);
    for(let j=0;j<4;j++){
      if(j===0&&Math.abs(x)<5.5)continue;
      const y=1.32+3.79*j,top=y+2.19;
      box(s-.10,x,y-.1,.16,1.65,2.45,0x453e39);
      box(s-.188,x,y,.057,1.46,2.19,choose(glass));
      box(s-.219,x,top-.52,.015,1.42,.51,0x7f96ae);
      if(random()>.68)box(s-.22,x+.34,y,.019,.65,1.55,0x958d82);
      reflection.hall(s-.232,x,y,1.423,2.18);
      for(const t of [-.72,0,.72])box(s-.24,x+t,y,.056,.064,2.19,sill);
      for(const t of [0,1.59,2.16])box(s-.242,x,y+t,.056,1.52,.072,sill);
      box(s-.207,x,y-.12,.45,1.82,.125,0xb8b1a4);
      box(s-.108,x,top+.095,.23,1.82,.1,0x7f766c);
      if(j===0||Math.abs(x)<5.5||random()<.61)continue;
      const xc=x+.36;
      box(s-.33,xc,y-.68,.44,.89,.55,0xb8b4a4);
      for(let n=1;n<6;n++)box(s-.565,xc+.118,y-.68+n*.089,.028,.5,.031,0x797873);
      box(s-.26,xc,y-.746,.68,.97,.055,0x564f48);
    }
  }
  // Entry piers, bronze fascia, soffit lights, glazed doors and upper transom.
  box(E-.18,0,.44,.42,8.39,3.85,0x473932);
  for(const x of [-3,-1,1,3]){
    box(E-.414,x,.59,.094,1.88,3.4,0x223338);
    box(E-.469,x,3.26,.055,1.88,.69,0x4e5e61);
    for(const u of [-.95,0,.95])box(E-.49,x+u,.61,.071,.063,3.39,0xa18d73);
    for(const y of [.69,3.16,3.95])box(E-.49,x,y,.065,1.93,.075,0xb09b7d);
    for(const u of [-.13,.13])rod(E-.6,x+u,1.52,.58,.022,0xefd397)
    for(const dir of [-1,1]){
      const u=x+dir*.465;
      reflection.hall(E-.478,u,.712,.883,2.5,0,true);
      reflection.hall(E-.501,u,3.231,.88,.738);
      box(E-.53,u,.724,.06,.903,.149,0x706058);
      box(E-.534,u,1.32,.014,.886,.061,0xe1d8bf);
      for(const h of [1.53,2.079])box(E-.553,x+dir*.13,h,.122,.031,.031,0xba9052)
    }
  }
  for(const x of [-4.28,4.28]){
    box(E-3.55,x,.03,.53,.56,4.2,0x7a5748);
    box(E-3.55,x,.05,.62,.66,1.05,0x63514b);
    for(const y of [1.1,3.95])box(E-3.55,x,y,.62,.63,.13,0xb18466);
    for(const y of [1.22,1.94,2.62,3.31,3.94])box(E-3.55,x,y,.539,.57,.013,0x493228);
    for(const dir of [-1,1]){
      box(E-3.814,x+dir*.279,1.23,.017,.021,2.714,0xb09373);
      box(E-3.282,x+dir*.279,1.23,.017,.021,2.714,0xab755a)
    }
  }
  box(E-2.2,0,4.23,5.1,11.3,.48,0x754837);
  box(E-2.2,0,4.193,5,11.21,.066,0xe3d8c7);
  box(E-2.2,0,4.69,5.18,11.4,.071,0xa27a5c);
  for(const x of [-4.51,-3.38,-2.25,-1.13,0,1.13,2.25,3.38,4.51]){
    box(E-4.75,x,4.244,.007,.013,.448,0x46291e)
  }
  for(let j=0;j<7;j++)box(E-4.33+j*.661,0,4.189,.014,11.18,.008,0x8b7964);
  for(let j=-3;j<=3;j++)box(E-2.3,j*1.38,4.19,4.88,.012,.008,0x8b7964);
  box(E-4.73,0,4.194,.08,11.33,.04,0xa38863);
  for(const x of [-3.8,-1.25,1.25,3.8])for(const s of [E-3.95,E-1.62]){
    box(s,x,4.154,.59,.59,.041,0x564845);box(s,x,4.14,.5,.5,.031,0xfff4d7)
  }
  for(const x of [-1.43,0,1.43]){
    box(E-4.37,x,4.71,.042,.043,.68,0x523d35);
    limb([x,4.719,-E+3.93],[x,5.278,-E+4.36],.021,0x5d493d)
  }
  for(const x of [-5.97,5.97,-14.26,14.26,-22.94,22.94]){
    rod(front(x)-.212,x,.35,15.97,.071,0x887768);
    for(let j=0;j<5;j++)rod(front(x)-.212,x,.726+j*3.68,.079,.092,0x615751)
  }
  for(const x of [-5.37,5.37]){
    box(E-.24,x,1.53,.136,.776,1.069,0x59453b);
    box(E-.31,x,1.553,.063,.738,1.021,0xc7ac73);
    for(const off of [-.297,.297])for(const h of [1.64,2.49]){
      push(soft,0xf1ce88,[x+off,h,-E+.345],[.021,.021,.018])
    }
  }
  group('extra');
  for(let i=0;i<d.step_count;i++){
    const s=E-5.4+i*d.step_run,y=.012+(i+1)*d.step_rise;
    box(s+.067,0,y-.052,.176,9.64,.053,0xb8aba1);
    for(const shift of [.02,.046,.072])box(s+shift,0,y,.01,9.39,.0021,0x887c72)
  }
  // Irregular cross-sections define the whole boulder, including the reverse face.
  // Keep within the recorded plan envelope. The far side remains conjectural.
  group('Motto stone - planted island');
  const shape=[[0,.06],[.029,.114],[.079,.195],[.127,.266],[.192,.433],[.244,.494],[.281,.556],
    [.334,.604],[.392,.661],[.449,.694],[.502,.727],[.553,.757],[.598,.86],[.656,.891],
    [.679,.959],[.715,.979],[.783,1],[.814,.992],[.827,.931],[.841,.862],[.854,.816],
    [.856,.72],[.868,.684],[.858,.607],[.874,.513],[.873,.411],[.901,.305],[.909,.218],
    [.945,.203],[.979,.09],[1,.032]];
  const [rs,rr]=d.stone_center;
  const xyz=[],uvs=[],indices=[],rows=[0,.18,.41,.7,.9,1];
  for(let i=0;i<shape.length;i++){
    const [u,h]=shape[i],x=rr+(u-.5)*d.stone_width;
    const depth=Math.min(1,Math.min(u+.05,1.06-u)*5);
    for(const [k,t]of rows.entries()){
      const yy=h*(t+(t>0&&t<1?.092*(random()-.5):0));
      const side=u<.355||u>.835?1:.42;
      const z=-rs+depth*([.42,.738,.816,.637,.52,.14][k]-.296*random()*side);
      xyz.push(x,.759+yy*d.stone_visible-(k===0?.48:0),z);uvs.push(u,Math.max(yy,.002));
    }
    const top=.739+h*d.stone_visible;
    xyz.push(x,top-.07,-rs-.36*depth,x,top*.73,-rs-depth*(.68+.18*random()),x,.22,-rs-.5*depth);
    uvs.push(u,h*.98,u,h*.66,u,.012);
    if(i)for(let j=0;j<9;j++){
      const k=(i-1)*9+j,f=(i-1)*9+(j+1)%9;
      indices.push(k,k+9,f+9,k,f+9,f)
    }
  }
  for(let i=1;i<8;i++){
    const last=(shape.length-1)*9;
    indices.push(0,i+1,i,last,last+i,last+i+1)
  }
  const {geometry:facets,lettering}=rockShell(T,xyz,uvs,indices,9);
  const monolith=surface('Motto stone - mineral facets',facets,1536,768,(ctx,w,h)=>{
    ctx.fillStyle='#b99878';ctx.fillRect(0,0,w,h);
    function ridge(x0,y0,x1,y1,scale,iter){
      if(!iter){ctx.lineTo(x1,y1);return}
      const x=(x0+x1)*.5+scale*(random()-.5),y=(y0+y1)*.5+scale*(random()-.5);
      ridge(x0,y0,x,y,scale*.6,iter-1);ridge(x,y,x1,y1,scale*.6,iter-1)
    }
    function slab(col,poly){
      ctx.beginPath();ctx.moveTo(...poly[0]);
      poly.forEach(([x,y],i)=>{const [a,b]=poly[(i+1)%poly.length];ridge(x,y,a,b,36,5)});
      ctx.fillStyle=col;ctx.fill();
      ctx.strokeStyle='#4b342697';ctx.lineWidth=6.3;ctx.stroke();
      ctx.save();ctx.translate(-1.2,-3.1);ctx.strokeStyle='#f6ebcc9a';ctx.lineWidth=3.8;ctx.stroke();ctx.restore()
    }
    // Hand placed light flake above the left edge, middle mineral vein,
    // and folded dark upper-right face. No photo texture is used.
    slab('#856752',[[35,735],[291,459],[481,412],[554,673],[418,774]]);
    slab('#664f3a',[[239,731],[389,684],[441,470],[499,623],[555,697],[509,746]]);
    slab('#a9805d',[[393,430],[690,253],[731,527],[668,630],[580,648],[521,535]]);
    slab('#795e49',[[671,96],[941,116],[1045,386],[948,479],[868,488],[786,417],[699,398]]);
    slab('#6a4937',[[914,92],[1208,1],[1386,151],[1297,467],[1191,407],[1136,372]]);
    slab('#634535',[[710,292],[962,140],[1101,338],[1211,456],[1090,528],[859,448]]);
    slab('#856344',[[1007,238],[1222,213],[1254,420],[1194,454],[1092,370]]);
    slab('#775233',[[1287,394],[1370,559],[1326,546],[1208,491],[1212,431]]);
    slab('#c49d75',[[649,303],[704,297],[768,389],[872,553],[864,632],[669,584],[691,479]]);
    slab('#d0bd9e',[[555,710],[471,509],[630,612],[744,555],[896,458],[1027,461],[1112,489],[1190,452],
      [1296,521],[1146,641],[944,627],[849,685],[699,663]]);
    slab('#937156',[[615,737],[805,686],[912,639],[1097,632],[1219,581],[1310,622],[1408,772],[670,804]]);
    slab('#674d37',[[1152,745],[1226,658],[1323,595],[1482,677],[1550,768],[1246,788]]);
    for(let i=0;i<3860;i++){
      const x=random()*w,y=random()*h,l=random()**3*78+2;
      ctx.fillStyle=choose(['#ffefc437','#422a2422','#fff6c826','#68483824','#62432f18']);
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+l*(random()-.5),y-.65*l);ctx.lineTo(x+l*.34,y-l);ctx.closePath();ctx.fill()
    }
    for(let i=0;i<73;i++){
      const x=random()*w,y=random()*h;
      ctx.beginPath();ctx.moveTo(x,y);ridge(x,y,x+random()*260-130,y+40+random()*180,32,5);
      ctx.lineWidth=random()*4+.8;ctx.strokeStyle=i%3?'#fff7d251':'#473a3541';ctx.stroke()
    }
    paintStoneRelief(ctx,random)
  });
  monolith.material.map.wrapS=monolith.material.map.wrapT=T.ClampToEdgeWrapping;
  monolith.material.bumpMap=monolith.material.map;monolith.material.bumpScale=.011;
  monolith.material.emissiveMap=monolith.material.map;
  monolith.material.emissive.set(0x947349);
  const label=carvedMotto(T,lettering,d);scene.add(label);
  // Shrub colours and
  // height order are visible in the walk-through. The curb encloses both bands.
  const edge=L.hedge.coordinates[0];
  for(let i=1;i<edge.length;i++){
    const [a,b]=edge[i-1],[s,x]=edge[i];
    box((s+a)/2,(b+x)/2,.012,Math.hypot(s-a,x-b)+.012,.116,.105,0xdbd7c8,-Math.atan2(x-b,s-a))
  }
  // The opaque hedge body stays inside the rounded bed. The fine shoots
  // are added to the same footprint by the garden planting pass.
  const [hs,hr]=d.hedge_center;
  for(const [inset,y,shade] of [[.34,.297,0x371f2b],[.83,.538,0x45601c]]){
    box(hs,hr,.095,d.hedge_depth-2*inset,d.hedge_width-2*inset,y-.095,shade)
  }
  const road=surface('Linyuan Road and gate lane - assumed asphalt',planUV(asphalt,4.96),1536,1536,(ctx,w,h)=>{
    roadGrit16(ctx,w,h)
  },false);
  const lane=surface('Brick path - estimate',planUV(brick,3.84),768,768,(ctx,w,h)=>{
    ctx.fillStyle='#8e8580';ctx.fillRect(0,0,w,h);
    for(let i=0;i<24;i++)for(let j=-1;j<12;j++){
      const x=64*j+32*(i%2),y=32*i;
      ctx.fillStyle=choose(['#cc8f72','#d3997a','#c3886c','#c58f7e','#d69c79','#c18877']);
      ctx.fillRect(x+1,y+1,62.6,30.35);ctx.fillStyle='#fedca896';
      ctx.fillRect(x+1,y+1,62,1.2);ctx.fillRect(x+1,y+1,1.18,30)
    }
    grain(ctx,w,h,142000,.156)
  },false);
  for(const m of [walk,road,lane]){
    m.material.bumpMap=m.material.map;m.material.bumpScale=m===road?.003:.009;
    m.material.roughness=m===walk?.72:.9
  }
  group('Linyuan Road edging - estimate');
  // Reference the actual edges of this road crossing in the study frame.
  // Low flush strips at the path. No pedestrian barrier or assumed markings.
  for(const sign of [-1,1])for(let i=-36;i<36;i++){
    const x=(i+.5)*.78,s=133.112-.009*x+sign*4.50;
    box(s,x,.019,.31,.774,Math.abs(x)<6.3?.004:.09,choose([0xb7b5b2,0xc5bfba,0xaaa7a4]),-.009);
    box(s-sign*.23,x,.019,.14,.775,.003,0x686a71,-.009)
  }
  return {columns,floors:[walk,grass,road,lane],setStyle(color,neutral,extra){
    for(const {m,colored}of decorated)m.material=color?colored:neutral;
    lane.visible=extra;label.visible=color
  }}
}
