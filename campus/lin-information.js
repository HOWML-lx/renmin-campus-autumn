/* The south elevation was read twice. The PE view fixes the positions
   and rhythm of the halls; the close-up from the DBMS group fixes the
   granite, guardrails, grille boxes, three door bays and raised gold type. */
function informationSchool(k,b){
  const {sector,name,frames,school,flat,skin,cap,glass,rim,side,shift,sheet,choice,rand}=k;
  const f=frames.infoAxis,half=f.length*.5,W=b.west,E=b.east,B=b.divide,h=b.height,
        red=0x84392e,cream=0xefebe4,stone=0xd1cfc3,slate=0x595652,
        trim=0xadb3b4,maroon=0x472f2d,grid='chinaWhite',salmon='chinaRose';
  const west=shift(f,W,2.934,16.514),east=shift(f,E,1.079,6.51);
  k.shell(b);
  k.poly(b.highPart,b.upper-h,b.tone,h);
  k.poly(k.geom(b),.074,0x898980,h);
  k.poly(b.highPart,.081,0x87867f,b.upper);
  function balcony(face,x,d,y,width,ac=true){
    // The metal cage sits in front of the window and projects far enough
    // for the return bars and brackets to read in a grazing view.
    const v=d+.513,t=y-.388;
    if(ac&&rand()>.314){
      const a=x+choice([-1,1])*Math.max(.127,width*.5-.59);
      cap(face,a,d+.035,t+.03,.921,.61,.346,0xe3e2dc,0xa9a699);
      flat(face,a-.073,d+.391,t+.102,.602,.47,0x5d6261);
      for(let j=0;j<6;j++)flat(face,a-.073,d+.407,t+.13+j*.076,.577,.026,trim);
      flat(face,a+.319,d+.408,t+.484,.147,.041,0x992d28)
    }
    for(const sign of [-1,1]){
      const p=x+sign*(width*.5-.087);
      face.B(p,v,t-.063,.044,.046,.781,0x808886);
      face.B(p,v-.238,t-.04,.053,.512,.063,0x9fa4a4);
      face.B(p,v-.24,t+.658,.045,.472,.054,trim);
      face.span(p-sign*.141,t-.182,p+sign*.123,t+.014,d+.109,.04,.244,0x8b9492)
    }
    for(let j=0;j<6;j++)flat(face,x,v+.027,t+.123*j,width+.042,.074,j%2?trim:0xc5c9c5);
    face.B(x,v+.023,t+.678,width+.102,.089,.062,0xc7cac8)
  }
  function picture(face,x,y,w,t,cols=3){
    const d=.123;
    k.sash(face,x,d,y,w,t,cols,{c:maroon,bar:.063,lip:.124,mirror:.296+rand()*.085,
         light:0xbcbcad,trim:slate,split:.786,open:rand()>.93?.136:0})
  }
  function rose(face,x,y,w,t,arch=true){
    if(!arch){skin(face,x,.051,y,w,t,salmon,0xfff8fe,2.367);return}
    const rise=Math.min(1.016,t*.342),top=y+t-rise;
    skin(face,x,.051,y,w,t-rise+.005,salmon,0xfff8fe,2.367);
    const layer=sheet(salmon),v=.053;
    for(let i=0;i<18;i++){
      const a=i/9-1,b=(i+1)/9-1;
      const l=x+a*w*.5,r=x+b*w*.5,lt=top+rise*(1-a*a),rt=top+rise*(1-b*b);
      layer.face([face.pt(l,v,top-.005),face.pt(r,v,top-.005),face.pt(r,v,rt),face.pt(l,v,lt)],
          0xfff8fe,[[l/2.367,top/2.367],[r/2.367,top/2.367],[r/2.367,rt/2.367],[l/2.367,lt/2.367]])
    }
  }
  function mainWindow(face,x,y,l,t,arch,n=3,guards=true){
    rose(face,x,y+.146,l-.911,t-.319,arch);
    for(let j=0;j<n;j++){
      const u=x+(j-(n-1)/2)*(l-.501)/n;
      const w=Math.min(l/n*.61,1.966);
      picture(face,u,y+.589,w,t-1.48,w>1.575?3:2);
      if(guards)balcony(face,u,.122,y+.587,w+.129);
      else flat(face,u,.21,y+.464,w+.114,.113,stone)
    }
  }
  function cornice(face,height){
    const l=face.length;
    face.B(0,.041,height-.456,l+.046,.17,.317,0xd2b4ac);
    face.B(0,.052,height-.159,l+.207,.269,.127,cream);
    face.B(0,-.044,height-.043,l+.176,.24,.208,0xb7a19b);
    face.B(0,-.031,height+.154,l+.196,.296,.084,0xd9c9bb)
  }
  function returnWall(p,x,z,d,t){
    const g=side(p.pt(x,z),p.pt(x,d));
    skin(g,0,.026,.071,g.length,t-.083,grid,0xffffff,2.375);
    cornice(g,t);
    for(const y of [4.23,7.927,11.544])flat(g,0,.063,y,g.length,.123,stone)
  }
  function ordinary(x0,x1,n,bayCount,upper=false){
    const face=shift(f,(x0+x1)*.5,0,x1-x0),L=face.length,delta=L/n,
          height=upper?b.upper:h;
    skin(face,0,.026,.047,L,height-.102,grid,0xffffff,2.375);
    skin(face,0,.052,.075,L,.529,'mica',0xbcb2a7,3.661);
    cornice(face,height);
    if(!upper){
      for(let i=0;i<n;i++){
        const u=delta*(i+.5-n*.5);
        for(let j=0;j<4;j++){
          const y=.273+j*3.633;
          mainWindow(face,u,y,delta,3.689,j===3,bayCount,false);
          if(j>0){
            face.B(u,.076,y-.172,delta+.033,.17,.089,0xc2bdb7);
            balcony(face,u,.131,y+.589,delta-.26,false);
            for(let m=0;m<bayCount;m++){
              const a=u+delta*((m+.5)/bayCount-.5);
              face.B(a,.392,y+.186,.043,.558,.043,0x767875);
              face.B(a,.624,y+.21,.037,.046,.652,0x7b8585);
              if(rand()>.452){
                face.B(a,.348,y+.218,.861,.376,.522,0xd7d6ce);
                flat(face,a,.54,y+.309,.577,.357,0x575955)
              }
            }
          }
        }
        if(i)k.down(face,u-delta*.5,h-.441,.149)
      }
    }else{
      // Two rows of arched window groups, a recessed dark band below,
      // then the ground-level bays with lighter piers.
      for(let j=0;j<n;j++){
        const u=delta*(j+.5-n*.5);
        for(let i=0;i<2;i++)mainWindow(face,u,10.262+3.552*i,delta,3.687,true,bayCount);
        skin(face,u,.057,1.28,delta-.613,3.542,'pearl',0xe0dace);
        glass(face,u,.123,1.52,delta-.981,2.981,Math.max(4,bayCount*2),1,
              {c:0x535458,split:.714,mirror:.265,bar:.118});
        glass(face,u,.103,6.1,delta-.373,2.962,Math.max(4,bayCount*2),1,
              {c:0x2c3437,split:.809,mirror:.447,bar:.087});
        for(const y of [1.393,6.003,9.093])face.B(u,.075,y,delta-.318,.349,.184,0x84847c);
        face.B(u-delta*.5+.03,.159,.156,.412,.38,9.372,0xd9d7ca);
        if(j%2)k.down(face,u-delta*.5,b.upper-.261,.282)
      }
      k.shadeBand(face,0,.421,5.093,L,1.08,.396,'pearl',0xccd1cf);
      k.shadeBand(face,0,.647,9.433,L,.738,.632,'slate',0xfdf4e4);
      face.B(0,.417,10.164,L+.011,.521,.156,cream);
      for(let i=1;i<Math.ceil(L/2.43);i++)flat(face,-L/2+2.43*i,.663,9.448,.024,.692,0x47433d)
    }
  }
  sector(name('Information / west school'));
  ordinary(-half,W-8.257,6,3);
  ordinary(W+8.257,B,2,3);
  returnWall(f,W-8.257,0,2.934,h+.26);
  returnWall(f,W+8.257,2.934,0,h+.26);
  for(let j=0;j<4;j++){
    const x=(j-1.5)*4.074;
    skin(west,x,.034,3.543,4.098,h-3.341,grid,0xffffff,2.375);
    for(let m=1;m<4;m++){
      const y=.29+m*3.646;
      if(m===3)rose(west,x,y,4.079,3.769,false);
      else skin(west,x,.051,y+.069,3.133,3.064,salmon,0xfff5ed,2.367);
      picture(west,x,y+.567,2.737,2.384);
      balcony(west,x,.118,y+.54,2.698)
    }
  }
  for(let j=-2;j<=2;j++){
    const x=j*4.064;
    west.B(x,.168,3.411,.39,.579,h-2.844,cream);
    skin(west,x,.464,3.458,.409,h-3.144,grid,0xffffff,2.377);
    flat(west,x,.468,3.453,.079,h-3.199,0xd3cbc5)
  }
  cornice(west,h+.349);
  k.streetWall(west,b,3.569,grid,0xffffff,.024,.077,2.375);
  const {f:door,t,e}=school('infoWest'),pearl=0xcac9c4;
  k.tread(door,t,e.inset);
  glass(west,-6.141,.084,.259,3.914,3.21,3,1,{c:maroon,heavy:true,split:.728,mirror:.321});
  rim(door,0,-e.inset+.029,t.top,e.opening-.032,e.head-t.top,.697,.086,red);
  for(let i=-1;i<=1;i++){
    const x=i*3.983,v=-e.inset+.067;
    for(const s of [-1,1]){
      const u=x+s*1.365;
      glass(door,u,v,t.top,.927,3.22,1,1,{heavy:true,c:maroon,split:.737,mirror:.234});
      flat(door,u,v+.148,t.top+1.161,.931,.129,0xd2d5cb)
    }
    k.doorSet(door,x,v,t.top,1.873,3.245,2,maroon,.288,{beam:2.378,handle:0xcec3aa});
    flat(door,x,v+.157,t.top+1.15,1.83,.123,0xd9d9ce);
    k.canopyLight(door,x,.667,3.464,.102)
  }
  for(let j=-1.5;j<=1.5;j+=1){
    const u=3.983*j;
    door.B(u,-.336,.112,.406,.61,3.626,red);
    skin(door,u,-.02,.238,.412,3.421,'smoke',0xf2967c,3.649);
    flat(door,u-.194,-.011,.227,.031,3.251,0xb8725e)
  }
  // Full fascia, two returns, soffit and individual recessed lights.
  west.B(0,.919,3.545,16.992,2.072,1.209,red);
  west.B(0,1.062,3.493,16.841,1.811,.054,0xeee9dd);
  skin(west,0,1.969,3.554,16.916,1.167,'smoke',0xe18671,5.424);
  for(const y of [3.609,4.174,4.697])west.B(0,1.991,y,17.05,.109,.067,0x713231);
  west.B(0,.87,4.737,17.126,2.316,.081,0xa05d4d);
  for(let i=-2;i<=2;i++){
    west.B(i*3.119,.878,3.466,1.219,.622,.05,0x676762);
    for(let j=-2;j<=2;j++)west.B(i*3.119+.18*j,.88,3.451,.129,.564,.026,0xfffadb)
  }
  for(let i=-3;i<=3;i++)west.B(i*.728,1.808,4.769,.043,.094,.95,0x68605a);
  for(let v of [5.08,5.457])west.B(0,1.837,v,4.878,.046,.042,0x5a5553);
  k.raised(west,'信息学院',0,1.909,4.904,4.93,.981,'#f6ca65','brush');
  // Small west-side ramp and paired stainless rails tied to the stair datum.
  const edge=-t.width*.5,length=k.H.ramps.find(s=>s.key===e.key).length,start=edge-length;
  door.hole([[start,.019],[edge,.019],[edge,t.top],[start,.078]],.085,1.367,pearl);
  for(const d of [.116,1.444]){
    k.rail(door,start,.085,edge,t.top,d,0xc4cccd,1.333);
    for(const x of [start,edge])door.post(x,d,(x===edge?t.top:.072)+.573,.372,.028,trim)
  }
  sector(name('Information / eastern glass bay'));
  ordinary(B,E-3.255,2,3,true);
  ordinary(E+3.255,half,6,3,true);
  returnWall(f,E-3.255,0,1.079,b.upper);
  returnWall(f,E+3.255,1.079,0,b.upper);
  k.streetWall(east,b,b.upper,grid,0xffffff,.021,.05,2.375);
  glass(east,0,.129,3.724,5.387,b.upper-4.813,5,6,{c:0x34484e,bar:.128,mirror:.438,heavy:true,continuous:true});
  for(const s of [-1,1])east.B(s*2.879,.21,.05,.403,.479,b.upper-.06,cream);
  for(let i=0;i<4;i++)east.B(0,.187,3.763+3.41*i,5.431,.193,.237,0x364c56);
  cornice(east,b.upper+.029);
  k.laneDoor(k.entry('infoEast'),{leaves:4,shade:false,band:true,color:0x364549,stone:0xb6b5a9});
  east.B(0,.793,3.73,7.363,2.176,.248,0x797767);
  east.B(0,.799,3.914,7.4,2.214,.488,0x443c33);
  k.raised(east,'信息资源管理学院',0,1.928,3.946,4.331,.426,'#e6bd77','brush');
  for(let j=-2;j<=2;j++)k.canopyLight(east,j*1.238,.857,3.729,.095);
  k.flush();
  sector(name('Information / north returns'));
  for(let i=0;i<b.edges;i++){
    if(i===1)continue;
    const a=frames['infoSide'+i],L=a.length;
    const upper=a.pt(0,0)[0]<218.12,y=upper?b.upper:h;
    const n=Math.max(1,Math.round(L/3.386));
    skin(a,0,.019,.041,L,y-.059,grid,0xffffff,2.37);
    skin(a,0,.046,.096,L,.564,'mica',0xc5b9af);
    cornice(a,y);
    const short=L<6,story=(y-.612)/4;
    for(let j=0;j<n;j++){
      const z=L*((j+.5)/n-.5);
      if(short&&i%3)continue;
      for(let m=0;m<4;m++){
        const w=short?1.066:i===2||!i?1.687:2.021;
        const base=.449+story*m;
        const stair=Math.abs(z)<1.17&&![2,0,4,10].includes(i);
        if(stair)flat(a,z,.048,base-.08,w+.471,story+.05,0xcea6a0);
        if(!short&&m===3)rose(a,z,base+.003,L/n-.148,story-.183);
        picture(a,z,base+(stair?.252:.711),w,stair?story-1.01:story-1.609,short?2:3);
        if(!stair&&j%3!==2)balcony(a,z,.121,base+.72,w+.102,!!m);
        if(!m&&!stair&&rand()>.591)k.plantPot(a,z,.703,base+.338,.811,true)
      }
    }
    if(!short)k.down(a,-L*.5+.237,y-.116,.161)
  }
  // Party wall and the four distinct service-room clusters on the roofs.
  const back=shift(f,B,-7.911);
  const wall=side(back.pt(0,7.93),back.pt(0,-8.119));
  skin(wall,0,.026,h-.012,wall.length,b.upper-h+.122,grid,0xffffff,2.375);
  for(const [u,d,w,l,height]of [[-68,-7,5.1,3.8,.632],[-3.847,-9.634,5.726,4.1,1.07],
        [6,-8.661,4.722,3.531,2.231],[18.996,-7.666,3.38,3.97,2.718],[30.212,-8.312,3.694,4.21,2.622],
        [55.337,-5.717,6.313,3.803,2.106]]){
    const yy=u>B?b.upper+.078:h+.072;
    k.roofUnit(f,u,d,yy,w,l,height,Math.ceil(w/2),0xd8d1c3)
  }
  k.chill(f,45.53,-7.231,b.upper+.087,8.134,2.47,4);
  for(let j=0;j<5;j++)k.chill(f,-2.644,-1.915-j*2.491,h+.074,1.38,1.338,1)
}
