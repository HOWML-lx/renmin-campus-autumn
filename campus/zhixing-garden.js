/* Phase 09 • paving, understory and the twin roofs. All patterns are
   drawn for this scene. Textures are shared between close and aerial views. */
function buildNorthGround(k){
  const {T,Z,sector,slab,poly,box,rod,side,frame,pipe,mesh,material,random,pick}=k;
  sector('09 / north court');
  const pavers=slab(Z.paving,.047,'paving',4.36,0xeee3d2);
  const asphalt=slab(Z.asphalt,.041,'slate',5.19,0xe8e1da);
  function surface(g,z,repeat,mat,title){
    const o=poly(g,0,null,z),uv=o.attributes.uv;
    for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/repeat,uv.getY(i)/repeat);
    return mesh(title,o,mat,false)
  }
  const grass=surface(Z.green,.071,8.246,material('09 • green',painted('09 • lawn',()=>{
    const c=paper(512); c.fillStyle='#768143';c.fillRect(0,0,512,512);
    for(let i=0;i<23000;i++){
      c.fillStyle=pick(['#63713b','#878a41','#967b37','#9c9640','#617436','#708345','#7d793e']);
      c.fillRect(512*random(),512*random(),1+random()*3,1+random()*5)
    }
    return c
  })),'09 / lawns');
  const walk=slab(Z.paths,.059,'porphyry',3.079,0xf8e6d5);
  const t=paper(2048),m=2048/256;
  t.fillStyle='#fff';t.fillRect(0,0,2048,2048);
  t.setTransform(m,0,0,m,-579*m,-214*m);
  t.lineCap='round';t.lineJoin='round';
  function shade(list,w,op,tone='52,34,18'){
    t.strokeStyle='rgba('+tone+','+op+')';t.lineWidth=w;
    t.beginPath();for(const [x,y] of list)t.lineTo(x,y);t.stroke()
  }
  for(const b of Z.houses){
    for(const [w,a] of [[9,.087],[4.3,.161],[2.2,.211],[.66,.54]])shade(b.coords[0],w,a)
  }
  for(const {xy:[x,y],size:[w,h]}of Z.low)for(const [l,a]of [[3.2,.21],[1.19,.36]]){
    const s=w/2,r=h/2;
    shade([[x-s,y-r],[x+s,y-r],[x+s,y+r],[x-s,y+r],[x-s,y-r]],l,a)
  }
  for(const [x,y]of k.data.planting)if(x>600&&x<795&&y>230&&y<462){
    for(const [w,a]of [[4.47,.167],[2.514,.27],[1.19,.41]])shade([[x,y],[x+.02,y]],w,a)
  }
  for(const [x,y,n,l]of Z.racks){
    const a=l?0:.337*n,b=l?.337*n:0;
    for(const [w,o]of [[2.74,.234],[1.61,.273]])shade([[x-a,y-b],[x+a,y+b]],w,o);
    for(let j=0;j<n;j++){
      const u=(j-(n-1)/2)*.704;
      for(const dir of [-1,1])if(j%4===0){
        const x0=x+(l?dir*.95:u),y0=y+(l?u:dir*.95);
        box(x0,y0,.046,l?.057:1.12,l?1.12:.057,.012,0xf3e8c5)
      }
    }
  }
  for(const [s,r,b]of k.data.district.sceneryCars)if(s>607&&s<797&&r>229){
    const x=Math.cos(b)*1.391,y=Math.sin(b)*1.391;
    for(const [w,a]of [[2.817,.237],[2.057,.37],[1.656,.51]])shade([[s-x,r-y],[s+x,r+y]],w,a)
  }
  for(const g of Z.curb){
    shade(g,1.96,.18);shade(g,.57,.275);
    for(let i=1;i<g.length;i++){
      const f=side(g[i-1],g[i]);
      if(f.length<.039)continue;
      const park=f.pt(0,0)[0]<694&&f.pt(0,0)[1]<332;
      f.B(0,0,.031,f.length+.026,park?.115:.167,park?.088:.165,park?0xbaaa8f:0xb5aea2);
      if(f.length>3.81){
        const n=Math.floor(f.length/1.056);
        for(let j=1;j<n;j++)f.B(f.length*(j/n-.5),0,.062,.018,.169,park?.059:.136,0x8e8574)
      }
    }
  }
  for(const p of Z.seats)shade([[p[0]-1,p[1]],[p[0]+1,p[1]]],.91,.353);
  for(const [x,y]of Z.twin.centres){
    shade([[x-.7,y],[x+.7,y]],6.66,.15);shade([[x-.87,y],[x+.87,y]],4.76,.34)
  }
  const ao=new T.CanvasTexture(t.canvas);ao.channel=1;
  for(const o of [pavers,asphalt,grass,walk]){
    const p=o.geometry.attributes.position,uv=[];
    for(let i=0;i<p.count;i++)uv.push((-p.getZ(i)-579)/256,1-(p.getX(i)-214)/256);
    o.geometry.setAttribute('uv1',new T.Float32BufferAttribute(uv,2));
    o.geometry.setAttribute('uv2',o.geometry.attributes.uv1);
    o.material=o.material.clone();o.material.aoMap=ao;o.material.aoMapIntensity=.93
  }

  sector('09 / Street markings');
  const paint=roadInk16(T,'09 / Zhixing painted lines',mesh);
  const grey=0x484c49,white=0xede5d4,orange=0xe5ac39;
  for(const r of [343.96,348.75])paint.stripe(768.22,r,.04812,32.37,.063,white);
  for(let i=0;i<13;i++)paint.stripe(752.11+2.676*i,346.39,.04817,.077,4.83,white);
  for(const [r,n]of [[329.78,6],[283.53,5]]){
    for(let i=0;i<n;i++)paint.stripe(786.08+i*1.141,r,.04824,.068,4.178,0xe1b853,.658)
  }
  for(const [x,r]of Z.cross){
    rod(x,r,.041,.281,.32,0x97988e);
    k.push(k.soft,0xb9b5a6,[r,.338,-x],[.319,.306,.319])
  }
  // Stop lines, yellow curb, parking marks and grates. Leave the existing
  // painted crossings in front of Mingde visible.
  for(const [x0,x1]of [[705.44,738.92],[740.47,781.46],[783.77,789.06]]){
    paint.stripe((x0+x1)*.5,240.756,.0422,x1-x0,.092,orange,-.001)
  }
  for(const [x,y,w,north] of [[709,237.74,6.1,0],[783.66,237.56,6.05,0],[698.83,254.49,6.7,1],
        [698.43,285.23,6.3,1],[697.62,337.5,6.7,1],[698.73,366.24,4.83,1],[750.53,354.51,5.65,0]]){
    for(let j=-2;j<=2;j++)paint.stripe(x+(north?0:j*.806),y+(north?j*.806:0),.04215,north?w:.398,north?.398:w,0xddd7c8)
  }
  for(const road of Z.roads){
    for(let j=1;j<road.points.length;j++){
      const f=side(road.points[j-1],road.points[j]),L=f.length;
      if(L<18)continue;
      for(const a of [-1,1]){
        if(L>31)paint.line(f,0,a*(road.width*.5-.093),.04202,L-12.4,.079,0xbdb6a4);
        for(let u=6.34;u<L-6.1;u+=19.37){
          const x=u-L/2,d=a*(road.width/2-.38);
          f.B(x,d,.059,.817,.448,.012,grey);
          for(let b=-5;b<=5;b++)f.B(x+.068*b,d,.071,.026,.402,.014,0x8c8b7d)
        }
      }
    }
  }
  // The wooden palisade is kept below eye height outside Yiyuan.
  for(const [a,b,style] of Z.rails)if(style==='picket'){
    const f=side(a,b),n=Math.ceil(f.length/.177);
    for(const h of [.26,.691])f.B(0,0,h,f.length,.082,.099,0x65432f);
    for(let i=0;i<n;i++){
      const x=f.length*((i+.5)/n-.5);
      f.B(x,.061,.064,.143,.067,.766,i%4?0x985939:0x865332);
      f.post(x,.061,.824,.051,.072,0xb37d52)
    }
  }
  for(const [s,r]of Z.lamps){
    const small=s<693&&r<334,h=small?3.43:6.416;
    rod(s,r,.035,h,.065,0x3c3835);rod(s,r,.056,.434,.137,0x383733);
    if(r>390&&r<394&&s>690&&s<736){
      // A pair of low white lanterns in front of the blank brick end.
      for(const a of [-1,1]){
        pipe([s,r,h-.731],[s+a*.542,r,h-.437],.048,0x807d76);
        box(s+a*.548,r,h-.479,.303,.33,.095,0x747268);
        box(s+a*.548,r,h-.391,.264,.274,.251,0xfff4db);
        box(s+a*.548,r,h-.142,.38,.357,.088,0x747268)
      }
    }else if(small){
      box(s,r,h-.222,.33,.33,.083,0x573f30);
      box(s,r,h-.166,.247,.247,.359,0xe4d09d);
      box(s,r,h+.169,.414,.414,.082,0x564738);
      for(const u of [-1,1])for(const z of [-1,1])box(s+u*.131,r+z*.131,h-.174,.028,.028,.417,grey)
    }else{
      const a=r>404||s>740?1:-1;
      pipe([s,r,h-.636],[s+a*1.19,r,h+.012],.049,0x444340);
      box(s+a*1.182,r,h-.069,.876,.28,.169,0x3d403c);
      box(s+a*1.198,r,h-.094,.767,.242,.071,0xfff4cd)
    }
  }
  for(const [s,r]of Z.streetFurniture){
    box(s,r,.063,1.37,.619,.876,0x5b625e);
    box(s,r,.859,1.438,.693,.114,0x77746b);
    for(const sign of [-1,1]){
      box(s+.338*sign,r,.184,.621,.677,.663,sign<0?0x49675f:0x4e6174);
      box(s+.338*sign,r,.651,.39,.686,.113,0x373834)
    }
  }
  // The existing zebra crossings sit under new paving only at the two
  // Jinqin junctions. Carry their exact footprints up to the new surface.
  for(const [x,y,w,len,t] of k.data.west.crossings)if(y>318){
    const f=frame([x,y],[Math.cos(t),Math.sin(t)]),n=Math.round(len/.879);
    for(let j=0;j<n;j++)paint.line(f,0,(j-(n-1)/2)*len/n,.04816,w,.447,white)
  }
  paint.add();
  sector('09 / Zhixing lane shelters');
  const cloth=k.facets(),shadeTone=[0xb73f4d,0xaa3549,0xc54a56,0xa8364b];
  for(const [x,y,w]of Z.shades){
    const f=frame([x,y],[1,0]);
    for(const h of [-1,1]){
      f.B(0,h*1.39,2.119,w,.061,.216,0x97293b);
      f.B(h*(w/2-.031),0,2.119,.062,2.81,.216,0x9a2c3a);
      f.B(0,h*1.414,2.141,w,.023,.023,0xdb9788);
      for(const g of [-1,1]){
        const a=h*(w/2-.164),v=g*1.25;
        f.post(a,v,.058,2.247,.032,0xe2d4b8);
        pipe(f.pt(a,v,2.22),f.pt(.32*h,0,2.946),.029,0x9d9785);
        f.B(a,v,.047,.228,.264,.119,0x595654)
      }
      const t=.271*h;
      cloth.face([f.pt(-w*.5,h*1.411,2.317),f.pt(w*.5,h*1.411,2.317),
        f.pt(.347,0,2.997),f.pt(-.347,0,2.997)],shadeTone[h+1]);
      cloth.face([f.pt(w*.5*h,-1.411,2.317),f.pt(w*.5*h,1.411,2.317),
        f.pt(t,.027,2.996),f.pt(t,-.027,2.996)],shadeTone[h+2]);
      for(const v of [-.44,.14])f.B(h*.882,v,.044,.045,.045,.739,0x797269)
    }
    f.B(0,-.15,.766,2.162,.839,.078,0xc69869);
    f.B(-.566,.044,.849,.57,.237,.316,0xbaa37e);
    f.B(.453,-.066,.877,.491,.429,.061,0xe2d5b8)
  }
  mesh('09 / folding canopy fabric',cloth.geometry(),
       new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.9}),true,true,true);
  northUnderstory(k);
  northBoundary(k);
  twinRoof(k)
}

function northUnderstory(k){
  const {T,Z,box,frame,sector,mesh,facets,push,soft,round,random:r,pick}=k;
  const twigs=facets(),borders=facets(),dry=facets();
  const greens=[0x4a6835,0x567030,0x829044,0x818a32,0x62703b,0x798b37,0xa0923c];
  const leaves=[0xa56627,0xc78033,0xc99b3b,0xdab748,0xc39b48,0x8c5624,0xa58442];
  function blade(s,z,y,h,g){
    const a=r()*6.283,x=Math.cos(a),v=Math.sin(a),u=(.08+r()*.58)*h;
    const w=.009+r()*.029;
    g.face([[s+w*v,z-w*x,y],[s-w*v,z+w*x,y],[s+x*u,z+v*u,y+h]],pick(greens))
  }
  function petals(s,z,y,radius,n){
    for(let j=0;j<n;j++){
      const a=r()*6.283,x=Math.cos(a),v=Math.sin(a),q=radius*Math.sqrt(r());
      const u=s+x*q,w=z+v*q;
      const t=.028+r()*.041,h=y+r()*.007;
      dry.face([[u-t*x,w-t*v,h],[u-.6*t*v,w+.6*t*x,h+.013],[u+t*x,w+t*v,h+.01],[u+.49*t*v,w-.49*t*x,h]],pick(leaves))
    }
  }
  sector('09 / Garden edging');
  function mound(x,y,w,d,h,a=1){
    const tone=pick(greens);
    push(round,tone,[y,h*.367+.092,-x],[d,h*.727,w],a);
    for(let j=0;j<14;j++){
      const t=2.39996*j,v=r()**.5,xx=x+Math.sin(t)*v*w,yy=y+Math.cos(t)*v*d,z=.094+h*(.917-.235*v*v+r()*.163);
      const q=.042+r()*.147;
      borders.face([[xx+q,yy,z-q*.571],[xx,yy+q,z+q*.44],[xx-q,yy,z+q],[xx,yy-q,z-q*.271]],pick(greens))
    }
  }
  // Build the shrub layer only inside mapped green areas. Detached leaves
  // can fall onto the paving, but posts, tyres and tree trunks stay clear.
  for(const [s,z,radius,h,kind] of Z.trees){
    if(inPatch(Z.green,s,z)){
      for(let j=0;j<37;j++){
        const q=Math.sqrt(r())*2.231,a=j*2.3999,x=s+Math.cos(a)*q,y=z+Math.sin(a)*q;
        if(!inPatch(Z.green,x,y))continue;
        for(let i=0;i<4;i++)blade(x,y,.079,.106+r()*.264,twigs);
        if(j%13===0&&q>1&&inPatch(Z.green,x-.41,y-.41)&&inPatch(Z.green,x+.41,y+.41))
          mound(x,y,.397,.368,.273+r()*.399)
      }
      petals(s,z,.079,2.16,15)
    }else{
      box(s,z,.041,1.081,1.081,.033,0x775940);
      for(const j of [-1,1]){
        box(s+j*.549,z,.034,.075,1.181,.103,0xa59d87);
        box(s,z+j*.549,.034,1.036,.075,.103,0x928c7d)
      }
      petals(s,z,.056,1.36,14)
    }
  }
  for(const g of Z.curb){
    for(let i=1;i<g.length;i++){
      const [x,z]=g[i-1],[ds,dr]=[g[i][0]-x,g[i][1]-z],n=Math.floor(Math.hypot(ds,dr)/.359);
      for(let j=0;j<n;j++){
        const u=(j+r())/n,s=x+ds*u,y=z+dr*u;
        const d=.363+r()*.853,X=s+d*Math.cos(j*2.399),Y=y+d*Math.sin(j*2.399);
        if(inPatch(Z.green,X,Y)){
          for(let a=0;a<6;a++)blade(X,Y,.077,.154+r()*.18,twigs);
          if(j%6===1&&inPatch(Z.green,X+.42,Y+.42)&&y>330)mound(X,Y,.439,.417,.331+r()*.268)
        }else if(inPatch(Z.paving,X,Y))petals(X,Y,.055,.44,5);
        if(inPatch(Z.paths,X,Y))petals(X,Y,.067,.362,4)
      }
    }
  }
  for(const [x0,x1,z,h] of [[752,783.22,342.51,.946],[782.47,782.8,338.14,1.351],[703.21,738.45,332.98,.86],
      [703.21,712.86,356.74,.83],[716.63,738.74,356.69,.737],[710.45,724.03,246.07,.694],
      [768.14,785.66,245.56,1.29],[709.1,726.01,278.37,.71],[747.65,757.12,269.62,.76]]){
    for(let x=x0;x<x1;x+=.593)if(inPatch(Z.green,x,z)){
      mound(x,z,.828,.72,h*(.77+r()*.54),r()*1.243);
      mound(x,z+.354,.578,.619,h*.607,r())
    }
  }
  for(let z=333.6;z<343;z+=.489)mound(782.63,z,.761,.691,.912+r()*.573,r());
  for(const [x,y]of [[691.66,365.38],[664.48,415.36],[664.12,413.75],[638.54,306.16],[629.32,310.55],
                     [738.62,335.41],[710.08,351.58],[725.11,411.66],[678.71,398.46]]){
    for(let j=0;j<5;j++)if(inPatch(Z.green,x+.314*j,y))mound(x+.314*j,y,.483,.441,.511+r()*.362,r())
  }
  // The low bamboo screen by the tower. Draw each node, side branch
  // and curved blade in 3D. The same ten buds per stem are retained
  // when the scene is exported, with a separate seed for the new growth.
  const cane=cane16(T),tip=studyRandom(49392);
  const roots=k.data.planting.filter(([x,z])=>x>772&&x<788&&z>242&&z<270);
  for(let j=0;j<79;j++){
    const x=774.32+r()*11.45,z=243.67+r()*24;
    if(!inPatch(Z.green,x,z))continue;
    const h=1.78+r()*2.106,a=x+.49*(r()-.5),b=z+.64*(r()-.5);
    const planted=!roots.some(([s,t,radius])=>Math.hypot(x-s,z-t)<radius+.58);
    const at=v=>[x+(a-x)*v,z+(b-z)*v,.05+(h-.05)*v];
    const col=j%3===1?0x727441:0x61672e,rad=.012+.007*tip();
    if(planted){
      k.pipe(at(0),at(1),rad,col);
      for(let y=.119+.129*tip();y<h-.08;y+=.186+.106*tip()){
        k.pipe(at(y/h),at((y+.017)/h),rad+.0037,0x969155);
        k.pipe(at((y+.016)/h),at((y+.021)/h),rad+.0027,0x535b2a)
      }
    }
    for(let i=0;i<10;i++){
      const v=Math.min(.998,.382+r()*.623),ink=pick(greens);
      if(!planted)continue;
      const base=at(v),u=i*2.399+j*1.14+tip()*.29;
      const l=.205+.21*tip(),up=.056+tip()*.135;
      const end=[base[0]+l*Math.cos(u),base[1]+l*Math.sin(u),base[2]+up];
      k.pipe(base,end,.0048,col);
      for(let q=0;q<8;q++){
        const t=(q+2.6)/9.6,side=q%2?1:-1;
        const origin=base.map((v,k)=>v+(end[k]-v)*t);
        cane.spray(origin,u+side*(.936+.41*tip()-.644*t),q<6?ink:q===6?0x899a4b:0x819442,
            .157+tip()*.174,.0121+tip()*.0113,tip)
      }
    }
  }
  mesh('09 / Bamboo leaves',cane.geometry(),
    new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.857}),true,false,true);
  // Autumn lilacs between the towers and the dining hall. The flower
  // heads have dried by this time of year. Keep the central walk clear.
  const lilac=studyRandom(9157),tones=[0x9b8e43,0xb69c3f,0x727934,0x626731,0x8a8639,0xad6a39];
  for(let i=0;i<161;i++){
    const s=702.5+36*lilac(),z=332.4+24.73*lilac();
    if(![[s-.771,z],[s+.771,z],[s,z-.821],[s,z+.821],[s,z]].every(([x,y])=>inPatch(Z.green,x,y)))continue;
    const h=.72+lilac()*.68;
    for(let j=0;j<7;j++){
      const a=j*2.4+lilac(),u=Math.cos(a),v=Math.sin(a);
      const d=.178+lilac()*.588,l=h*(1.047-d*.507),x=s+u*d,y=z+v*d;
      k.pipe([s,z,.053],[x,y,l],.014,0x64432a);
      push(soft,tones[(j+i)%5],[y,l*.76,-x],[.259,.288,.254]);
      for(let b=0;b<19;b++){
        const t=2.4*b,p=x+.267*Math.cos(t),q=y+.257*Math.sin(t),m=l-.319+.507*lilac();
        const dx=.13*Math.cos(t+.826),dy=.12*Math.sin(t+.826);
        borders.face([[p-dx,q-dy,m-.052],[p-dy*.501,q+.501*dx,m],
          [p+dx,q+dy,m+.108],[p+dy*.581,q-dx*.581,m+.033]],tones[Math.floor(lilac()*6)])
      }
    }
    petals(s,z,.081,1.37,7)
  }
  for(const [name,geom]of [['ground cover',twigs],['hedges',borders],['fallen ginkgo leaves',dry]]){
    mesh('09 / '+name,geom.geometry(),new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.92}),false,false,true)
  }
}


function northBoundary(k){
  const {Z,frame,sector,box,rod,glass,caption,side,skin,pipe,flat,poly,sash}=k;
  const iron=0x3b3c39,red=0x984534,marble=0xb8b4a6;
  sector('09 / north wall');
  for(const list of Z.wall)for(let i=1;i<list.length;i++){
    const f=side(list[i-1],list[i]),w=f.length,n=Math.ceil(w/3.78);
    const solid=list[i-1][0]<745;
    if(solid){
      f.B(0,0,.048,w,.344,2.19,red);
      f.B(0,0,.048,w,.422,.277,0x726b66);
      for(const [a,b]of [[list[i-1],list[i]],[list[i],list[i-1]]]){
        const face=side(a,b);
        skin(face,0,.176,.304,w,1.926,'kiln',0xf1dddd,3.264)
      }
      f.B(0,0,2.17,w,.443,.096,0x706961);
      f.B(0,0,2.251,w,.566,.102,marble);
      f.B(0,0,2.346,w,.419,.046,0x918b7f);
      for(let j=0;j<n;j++){
        const u=w*((j+.5)/n-.5);
        f.B(u,0,.135,.406,.45,2.16,0x904233);
        f.B(u,0,2.27,.473,.573,.13,0xb9afa1)
      }
      continue
    }
    f.B(0,0,.047,w,.346,.476,red);
    f.B(0,0,.508,w,.479,.104,marble);
    for(let j=0;j<=n;j++){
      const x=w*(j/n-.5);
      f.B(x,0,.051,.463,.521,2.165,red);
      f.B(x,0,2.19,.572,.622,.141,marble)
    }
    for(const y of [.756,1.832,1.981])f.B(0,0,y,w,.058,.043,iron);
    const l=Math.ceil(w/.158);
    for(let j=0;j<l;j++)f.B((j/l-.5)*w,0,.614,.026,.033,1.527,iron)
  }
  // The gate street photos show dressed jambs, pale split-face courses
  // and scrolled wrought iron. No overhead school-name fascia is visible.
  const stone=studyRandom(98297);
  function pier(a,y){
    const tint=[0xb7b4ac,0xbcbdb2,0xabaeaa,0xadada1,0xccc9bc,0xa5a9a5];
    box(a,y,.042,.991,1.124,3.144,0x777671);
    for(let j=0;j<10;j++){
      const z=.178+j*.287;
      for(const [q,b]of [[1,0],[0,1],[-1,0],[0,-1]]){
        const f=frame([a+b*.502,y-q*.566],[-q,-b]),L=q?1.021:1.154;
        const lengths=j%2?[.43,.57]:[1];let u=-L/2;
        for(const v of lengths){
          const len=v*L,depth=.031+.023*stone(),c=tint[Math.floor(stone()*tint.length)];
          f.B(u+len/2,0,z,len-.012,depth*1.56,.278,c);
          skin(f,u+len/2,depth,z+.02,len-.049,.238,'pearl',0xeceeea,.957);
          // A narrow bevel catches the light above the rusticated face.
          f.B(u+len/2,.008,z+.242,len-.047,.063,.024,0xc6c3b6);
          u+=len
        }
      }
    }
    for(const [z,W,h,c]of [[.059,1.187,.151,0x92918a],[.203,1.126,.062,0xb5b4ad],
       [.993,1.097,.061,0x898c83],[1.052,1.141,.073,0xc6c5bc],[1.119,1.083,.041,0x9e9f94],
       [2.984,1.084,.096,0x95958d],[3.075,1.188,.083,0xc7c6bc],[3.154,1.244,.124,0xa8a79d],
       [3.276,1.082,.067,0xb4b3a8]])box(a,y,z,W,W+.103,h,c)
  }
  function railLeaf(x,y,s){
    const start=[x+s*2.199,y-.18],end=[x+s*1.895,y-2.294],f=side(start,end),w=f.length;
    for(const u of [-w/2,w/2]){
      f.B(u,0,.068,.073,.079,2.407,iron);
      f.post(u,0,2.471,.082,.051,iron)
    }
    for(const z of [.131,.593,1.934,2.331])f.B(0,0,z,w,.073,.062,iron);
    const count=14;
    for(let i=1;i<count;i++){
      const u=(i/count-.5)*w;
      f.B(u,0,.118,.027,.036,2.352,0x282a27);
      f.B(u,0,2.421,.052,.054,.064,0x3d423e);
      f.post(u,0,2.48,.094,.016,iron)
    }
    // Mirrored ogees in the two horizontal bands of each open leaf.
    for(let i=0;i<count;i++)for(const z of [.191,1.99]){
      const u=(i/count-.5)*w;
      for(const sign of [-1,1]){
        let last=null;
        for(let j=0;j<=6;j++){
          const t=j/6,dx=(.5+.43*sign*Math.cos(2*Math.PI*t))*w/count;
          const pt=f.pt(u+dx,0,z+t*.357);
          if(last)pipe(last,pt,.009,iron);
          last=pt
        }
      }
    }
  }
  for(const [name,x,y,w]of Z.gates){
    sector('09 / '+name);
    const small=name==='小北门';
    if(!small){
      // The western opening and the old street are located on the map;
      // the lightweight shelter is an estimate, without a made-up lintel.
      box(x,y,3.127,w+.54,3.488,.188,0x756f69);
      box(x,y,3.296,w+.69,3.632,.137,0xadaea7);
      for(let i=-3;i<=3;i++)box(x+i*.951,y,3.067,.059,3.274,.093,0x64645e)
    }
    for(const s of [-1,1]){
      const a=x+s*(w/2-.29);
      if(small){
        pier(a,y);railLeaf(x,y,s)
      }else{
        box(a,y,.083,1.018,1.14,3.113,0x925044);
        box(a,y,.053,1.121,1.259,.612,marble);
        box(a,y,2.918,1.17,1.304,.245,0xc6b8a7);
        for(const d of [-1,1]){
          const f=frame([a,y+d*.572],[d,0]);
          skin(f,0,.017,.662,1.021,2.258,'oxide',0xfff8f4,2.9)
        }
        box(x+s*1.33,y-.27,.063,.861,.117,.046,0xf1c258);
        box(x+s*1.12,y-.941,3.05,.925,.225,.066,0xffebbf)
      }
      // Brushed steel pedestrian lanes. The central path remains open.
      box(x+s*1.12,y-.27,.064,.272,1.345,.891,0xadada8);
      box(x+s*1.12,y-.27,.059,.291,1.37,.104,0x736e68);
      box(x+s*1.12,y-.27,.943,.299,1.359,.108,0x4d514f);
      box(x+s*1.12,y-.789,1.046,.223,.272,.031,0x253335);
      box(x+s*1.12,y-.951,.795,.093,.016,.026,0xa9d5c0)
    }
    const a=x+w/2+2.09;
    box(a,y-2.38,.059,3.633,3.901,3.035,small?0xbcb8ad:0xb8a78d);
    box(a,y-2.38,3.015,3.972,4.232,.173,0x716e67);
    box(a,y-2.38,3.175,4.05,4.359,.135,0xaca897);
    const front=frame([a,y-4.34],[-1,0]),flank=frame([a-1.83,y-2.38],[0,1]);
    for(const f of [front,flank]){
      skin(f,0,.033,.04,3.631,1.106,'kiln');
      glass(f,0,.149,1.108,3.135,1.481,4,1,{bar:.067,split:.752,mirror:.391});
      f.B(0,.04,1.061,3.69,.591,.137,marble);
      f.B(0,.103,2.603,3.46,.397,.112,0x9c998e)
    }
  }
  // A thin outer edge behind the gate, with no continuation into the
  // northern campus. Extend past the sightline without adding a second map.
  sector('09 / street beyond the gates');
  const f=side([451.65,481.54],[986.55,446.52]);
  f.B(0,0,-.011,f.length,10.42,.033,0x80817d);
  const outside=roadInk16(k.T,'09 / North kerb markings',k.mesh);
  for(let i=-44;i<=44;i++)outside.line(f,i*5.96,0,.023,3.31,.124,0xe5d396);
  outside.add();
  for(const s of [-1,1])f.B(0,5.64*s,.015,f.length,1.542,.065,0xb6ab98);
  // Terminate the view with a planted pavement beyond the far kerb.
  // There is no accessible ground or destination on that side of the road.
  f.B(0,11.78,.012,f.length,3.43,.178,0xaba58e);
  f.B(0,12.67,.166,f.length,.547,1.829,0x776c61);
  f.B(0,12.67,1.947,f.length,.773,.162,0xb6afa0);
  for(let x=-266;x<265;x+=6.21){
    f.B(x,12.21,.133,.539,.54,2.056,0x9f8b77);
    f.B(x,12.21,2.144,.677,.678,.142,0xc1b49e);
    for(let i=0;i<4;i++){
      const a=f.pt(x+1.557*i,10.986,.975);
      k.push(k.soft,[0x4e633a,0x5d7338,0x657434,0x52602e][i],[a[1],a[2],-a[0]],[1.071,.757+.327*k.random(),.863])
    }
  }
  for(const [x,y]of Z.outerLamps){
    rod(x,y,.01,6.74,.073,iron);box(x,y-.627,6.541,.202,1.52,.156,iron)
  }
}


function twinRoof(k){
  const {T,Z,sector,slab,poly,box,rod,frame,side,pipe,facets,mesh,panel,random,soft,push,flat}=k;
  const t=Z.twin;
  const charcoal=0x33271f,cedar=0x63372a,worn=0x7a4836,ink=0x363734,beige=0xd1c4ab;
  const panels=facets(),roof=facets(),rafters=facets(),wood=facets();
  const y0=t.top+.049;
  sector('09 / Shuangqu stone platform');
  poly(t.foot,t.top,0x998d7a,.042);
  slab(t.foot,y0,'tufa',2.216,0xe4decf);
  for(let i=0;i<2;i++){
    const [x,y]=t.centres[i],j=i*2-1;
    const f=frame([x,y+j*t.half],[j,0]);
    for(let b=0;b<t.count;b++){
      const len=(t.count-b)*t.run,H=t.top*(b+1)/t.count;
      f.B(0,len/2,.042,1.817+.132*(t.count-b-1),len,H,0xbab1a4);
      f.B(0,len-.041,H+.021,1.859+.132*(t.count-b-1),.114,.037,0xd9d2ba)
    }
    for(const p of [-1,1])f.B(p*1.493,.163,.071,.722,.397,.292,0x998d78)
  }
  for(const [a,b,style]of Z.rails){
    if(style!=='wood')continue;
    const f=side(a,b),L=f.length,slats=Math.ceil(L/.121);
    for(const h of [.117,.378,.843]){
      f.B(0,0,y0+h,L+.091,.081,h===.843?.099:.052,cedar)
    }
    for(let j=0;j<=slats;j++){
      const w=j===0||j===slats?.063:.021;
      f.B(L*(j/slats-.5),0,y0+.106,w,.048,j%4?.746:.856,j%3===0?worn:cedar)
    }
  }
  for(const [x,y,a,style]of Z.seats){
    if(style!=='gallery')continue;
    const f=frame([x,y],[Math.sin(a),-Math.cos(a)]);
    for(let j=-2;j<=2;j++)f.B(0,j*.108,y0+.408,2.781,.099,.064,j%2?worn:cedar);
    for(let u of [-1.29,0,1.29]){
      f.B(u,0,y0,.132,.171,.434,charcoal);
      f.B(u,0,y0+.333,.09,.601,.081,cedar)
    }
  }
  // Latticework on the four sides. Kept open above the seat backs.
  function fret(f,w,y,depth=0){
    const n=Math.round(w/.714),l=w/n;
    for(let j=0;j<n;j++){
      const u=(j+.5)*l-w*.5;
      for(const s of [-1,1]){
        f.B(u+s*l*.41,depth,y+.054,.031,.071,.226,worn);
        f.B(u+s*l*.306,depth+.01,y+.103,.026,.055,.128,cedar)
      }
      for(const z of [.056,.245])f.B(u,depth,y+z,.82*l,.057,.035,worn);
      for(const z of [.104,.204])f.B(u,depth+.01,y+z,.62*l,.051,.025,cedar)
    }
    for(let z of [.014,.299])f.B(0,depth,y+z,w+.058,.119,.055,charcoal)
  }
  // Hand-drawn contour of the green-on-dark fascia in the winter reference.
  // The reverse face remains plain because it isn't visible in that view.
  function sign(f){
    const c=paper(704,267);
    c.fillStyle='#1e211f';c.fillRect(0,0,704,267);
    c.strokeStyle='#5b4833';c.lineWidth=7;c.strokeRect(8,8,688,251);
    c.strokeStyle='#322f23';c.lineWidth=2;c.strokeRect(18,18,668,231);
    c.translate(74,4);c.scale(.99,.992);
    c.lineCap='round';c.lineJoin='round';
    const paths=[
      'M68 62 Q77 67 82 75 M62 118 Q81 135 90 98',
      'M112 68 Q134 64 142 59 Q132 73 108 94 L145 94 Q126 111 105 108 M138 87 L123 124 L145 131 L126 133 Q116 159 86 180 Q64 204 86 206 Q109 205 120 155 Q127 144 94 151 M88 169 Q124 168 137 200 L129 199',
      'M221 120 Q245 121 266 111 M243 89 Q260 124 234 174 Q233 196 252 167 M237 118 L258 150 M277 107 Q301 106 308 99 L276 163 M277 153 Q301 125 331 132 Q325 150 324 184 L303 171 M289 169 L290 153 L312 152 L306 168 Q288 165 284 161',
      'M445 69 L461 84 L425 95 L483 92 M441 103 L444 131 M447 103 L469 98 L465 125 L444 128 M411 139 Q481 135 493 139 L504 151 L491 154 M431 158 L471 156 M457 154 Q466 207 452 208 L440 200'
    ];
    for(const [i,p]of paths.entries()){
      c.strokeStyle=i%2?'#5b9281':'#4b8171';c.lineWidth=i?8.21:11;
      c.stroke(new Path2D(p))
    }
    panel(f,'双趣亭 · 匾额摹形',c,0,.235,3.187,1.784,.643)
  }
  const centre=t.centres;
  for(const [i,[x,y]]of centre.entries()){
    const j=i*2-1,h=4.07-(i?.081:0),peak=h+2.252;
    sector('09 / Shuangqu '+(i+1)+' joinery');
    for(const a of [-1,1])for(const b of [-1,1]){
      if(a===j&&b===-j)continue;
      const s=x+a*1.794,r=y+b*1.794;
      rod(s,r,y0,.089,.211,0xa09583);
      rod(s,r,y0+.093,.226,.176,0xe2d9c5);
      rod(s,r,y0+.308,h-y0-.294,.135,charcoal);
      rod(s,r,y0+.293,.077,.154,0xbcb29e);
      for(let u=0;u<4;u++){
        const extent=.304+.099*u;
        box(s,r,h-.632+.148*u,extent,u%2?extent:.318,.149,u%2?cedar:charcoal);
        box(s,r,h-.543+.148*u,.237,extent+.214,.098,worn)
      }
      if(a===-j&&b===j){
        const f=frame([s,r],[j,0]);
        f.B(0,.155,y0+1.033,.199,.08,1.681,0x262523);
        // Fine faded strokes at reading distance, no fabricated inscription.
        for(let q=0;q<11;q++)for(let c=0;c<3;c++){
          flat(f,(random()-.5)*.069,.198,1.625+.133*q+.028*c,.047+random()*.053,.014,0xbba97d)
        }
      }
    }
    for(const [p,q,u,v]of [[1,0,0,-1],[0,1,1,0],[-1,0,0,1],[0,-1,-1,0]]){
      const f=frame([x+p*1.792,y+q*1.792],[u,v]);
      f.B(0,0,h-.248,3.899,.242,.256,charcoal);
      f.B(0,-.109,h-.041,4.198,.371,.168,cedar);
      f.B(0,.011,h-.516,3.711,.191,.272,cedar);
      if(q!==-j)fret(f,3.46,h-.837);
      if(q===-1&&i===0)sign(f);
      for(const a of [-1,1]){
        f.span(a*1.606,h-.858,a*1.074,h-.324,.024,.091,.174,worn);
        f.B(a*1.496,.069,h-.764,.194,.112,.241,cedar)
      }
    }
    // Curved tile strips. Each row sags at the centre and climbs toward
    // the hips. The eave, soffit, ridge caps and finials have real depth.
    for(let q=0;q<4;q++){
      const a=q*Math.PI/2,ux=Math.cos(a),uz=Math.sin(a),rx=-uz,rz=ux;
      function roofPoint(u,v,dy=0){
        const ext=v*(2.651+.134*Math.abs(u)**2.6);
        const sag=1.884*Math.pow(Math.max(0,1-v),2.52)+.293*(1-v);
        const up=.703*Math.pow(Math.abs(u),2.85)*v**2.071;
        return [x+ext*(ux+rx*u),y+ext*(uz+rz*u),h+sag+up+dy]
      }
      const count=29;
      for(let g=0;g<count;g++){
        const l=2*g/count-1,r=2*(g+1)/count-1;
        for(let m=0;m<9;m++){
          const b=Math.max(.022,m/9),d=(m+1)/9;
          const tone=[0x424645,0x474e4a,0x485049,0x49514d][(m+g*3)%4];
          roof.face([roofPoint(l,b),roofPoint(l,d),roofPoint(r,d),roofPoint(r,b)],tone);
          if(m>=2){
            const mid=(l+r)*.5,w=.0084;
            roof.face([roofPoint(mid-w,b,.012),roofPoint(mid-w,d,.012),roofPoint(mid,d,.052),roofPoint(mid,b,.047)],0x62706a);
            roof.face([roofPoint(mid,b,.047),roofPoint(mid,d,.052),roofPoint(mid+w,d,.012),roofPoint(mid+w,b,.012)],0x333e39)
          }
          if(g%3===0&&m>=3){
            const half=.0111;
            rafters.face([roofPoint(l-half,b,-.086),roofPoint(l+half,b,-.086),
              roofPoint(l+half,d,-.086),roofPoint(l-half,d,-.086)],0x312b24)
          }
        }
        roof.face([roofPoint(l,1,-.166),roofPoint(r,1,-.166),roofPoint(r,1,.021),roofPoint(l,1,.021)],0x343935);
        const end=roofPoint((l+r)*.5,1.008,-.021);
        push(k.round,0x555951,[end[1],end[2],-end[0]],[.091,.074,.091]);
        pipe(roofPoint(l,.99,-.138),roofPoint(r,.99,-.138),.046,0x302e29);
        pipe(roofPoint(l,1.002,.024),roofPoint(r,1.002,.024),.018,0x909589)
      }
      for(let i=0;i<14;i++){
        const a=i/14,b=(i+1)/14;
        pipe(roofPoint(1,a,.102),roofPoint(1,b,.102),.099,0x333b37)
      }
      pipe(roofPoint(1,.979,.069),roofPoint(1,1.036,.385),.067,ink)
    }
    rod(x,y,peak-.193,.199,.246,0x535951);
    rod(x,y,peak-.012,.371,.129,0x3e4741);
    push(soft,0x5f6a63,[y,peak+.361,-x],[.139,.156,.139]);
    for(let z=0;z<3;z++)rod(x,y,peak+.025+z*.116,.046,.156,0x69716b)
  }
  for(const [name,g]of [['twin tile roofs',roof],['under eaves',rafters]]){
    mesh('09 / '+name,g.geometry(),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.816}),true)
  }
}
