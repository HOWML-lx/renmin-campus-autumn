/* The west walk. Bearings, arch openings, stairs and gate piers come from
   the same metre model that generates the four navigation surfaces. */
function buildWest(api){
  const k=westFabric(api);
  buildMingde(k);
  buildHuixian(k);
  buildWesternGrounds(k);
  buildWestGate(k);
  buildHuixianDisplay(k);
  buildWestContext(k);
  jinqinReturn(k);
  northSilhouettes(k);

  k.flush()
}
// Self-standing display on the planted island facing the West Gate. Keep the
// luminous surface separate from the housing and from the louvred service side.
function buildHuixianDisplay(k){
  const {Y,frame,sector,panel,granite,metal,silver}=k;
  const {center,unit,width:w,height:h,sill:y}=Y.westScreen;
  const f=frame(center,unit),r=w/2,top=y+h,shell=0x32383c,edge=0x565b5c;
  sector('Huixian - LED cabinet and plinth');
  f.B(0,0,.008,w+.259,1.038,.244,0x666563);
  f.B(0,0,.246,w+.318,1.074,.084,granite);
  f.B(0,0,.329,w-.136,.802,y-.418,0x736968);
  for(const sign of [-1,1]){
    for(let i=0;i<9;i++){
      const x=(i-4)*(w-.131)/9;
      f.B(x,sign*.408,.396,(w-.131)/9-.016,.042,y-.588,0x8f8980)
    }
    const x=sign*(r-.432);
    f.B(x,0,.312,.247,.944,y-.326,shell);
    f.B(x,0,.32,.374,.988,.099,edge);
    f.B(x,0,y-.329,.37,.963,.223,edge);
    f.B(sign*(r+.064),0,y-.141,.154,.619,h+.268,shell)
  }
  f.B(0,0,y-.128,w+.099,.544,h+.235,shell);
  f.B(0,0,y-.162,w+.395,.74,.075,0x82847e);
  f.B(0,0,top+.116,w+.401,.716,.079,0x414747);
  f.B(0,.28,y-.049,w+.093,.067,h+.093,0x14191e);
  f.B(0,.318,y-.022,w+.039,.027,h+.042,0x070e13);
  for(let i=0;i<8;i++){
    const x=(i-3.5)*w/8;
    f.B(x,-.293,y+.022,w/8-.023,.073,h-.06,edge);
    for(const dy of [.205,h-.715]){
      f.B(x,-.337,y+dy,.562,.038,.428,0x272e31);
      for(let j=0;j<6;j++)f.B(x,-.367,y+dy+.054+j*.064,.58,.052,.029,0x737674)
    }
    f.B(x+.31,-.347,y+1.72,.043,.045,.294,silver)
  }
  // Original autumn programme card for the game, with a drawing of Mingde.
  const c=paper(2048,1152),fill=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
  const sky=c.createLinearGradient(180,20,1650,1050);
  for(const [x,color]of [[0,'#77122d'],[.46,'#ad1e32'],[.81,'#e45233'],[1,'#eb802a']])sky.addColorStop(x,color);
  fill(0,0,2048,1152,sky);
  c.fillStyle='#ffcc80';c.beginPath();c.arc(1628,578,360,0,Math.PI*2);c.fill();
  function block(x,y,width,count,front,depth){
    fill(x,y,width,1152-y,front);
    fill(x,y,width,11,'#f2ae64');
    const step=width/count;
    for(let i=0;i<count;i++){
      for(let j=0;j<12;j++)fill(x+step*i+7,y+24+j*52,step-14,32,depth);
    }
  }
  block(1028,804,1016,20,'#9e1d32','#ec975a');
  block(1168,691,775,14,'#a4262a','#f1a561');
  block(1339,530,412,8,'#8b192c','#e7914e');
  for(const side of [1,-1])block(1546+side*226-51,433,102,2,'#a52d2b','#ffd286');
  fill(1367,461,358,27,'#83202d');
  for(let i=0;i<6;i++)fill(1400+i*58,930,18,182,'#ffdc91');
  c.strokeStyle='#ffdfa0';c.lineWidth=11;c.beginPath();
  c.arc(1546,596,67,Math.PI,Math.PI*2);c.lineTo(1613,806);c.stroke();
  c.beginPath();c.moveTo(1479,595);c.lineTo(1479,804);c.stroke();
  for(const [base,color]of [[955,'#911635'],[1041,'#671529']]){
    c.fillStyle=color;c.beginPath();c.moveTo(0,base);
    c.bezierCurveTo(790,base-240,1144,base+284,2048,base-17);c.lineTo(2048,1152);c.lineTo(0,1152);c.fill()
  }
  function fan(x,z,size,angle){
    c.save();c.translate(x,z);c.rotate(angle);c.scale(size,size);
    c.strokeStyle='#ffd582';c.lineWidth=.027;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(.05,.24,.34,.48);c.stroke();
    c.fillStyle='#ffca55';c.beginPath();c.moveTo(0,0);
    c.bezierCurveTo(-.14,-.31,-.7,-.34,-.91,-.59);
    c.bezierCurveTo(-.67,-.98,-.28,-1.08,-.11,-1.14);
    c.lineTo(.007,-.927);c.lineTo(.077,-1.16);
    c.bezierCurveTo(.33,-1.12,.66,-1.03,.859,-.656);
    c.bezierCurveTo(.68,-.418,.17,-.386,0,0);c.fill();c.restore()
  }
  for(const leaf of [[1978,292,242,.31],[1902,116,231,-1.13],[1734,113,163,-.841],
      [1341,294,76,-.833],[1101,141,43,.614],[1070,750,57,-1.23],[340,1026,125,-1.87],[167,1097,181,.13]])fan(...leaf);
  // Small gaps between LED modules fade smoothly through the mip chain.
  for(let x=0;x<2048;x+=4)fill(x,0,1,1152,'rgba(22,6,11,.13)');
  for(let z=0;z<1152;z+=4)fill(0,z,2048,1,'rgba(22,6,11,.14)');
  campusType.seal(c,'#fff1cb','',117,87,143);
  c.fillStyle='#ffedcf';c.font='bold 64px "STKaiti","KaiTi",serif';
  campusType.onBoard(c,'中国人民大学',288,166);
  c.font='24px Georgia,serif';campusType.onBoard(c,'RENMIN UNIVERSITY OF CHINA',291,209);
  c.fillStyle='#fff0cb';c.font='251px "STXingkai","KaiTi",serif';
  campusType.onBoard(c,'银杏黄时',106,631,1024);
  fill(145,758,72,5,'#ffce78');
  c.font='39px "Microsoft YaHei",sans-serif';
  campusType.onBoard(c,'中 关 村 校 区    ·    秋',252,777);
  panel(f,'汇贤路西门 LED 电子屏',c,0,.349,y,w,h)
}
function buildHuixian(k){
  const {T,Y,frame,md,side,shift,rod,sector,poly,skin,rim,flat,slab,corners,panel,caption,
      glass,windowBay,door,textTile,cream,stone,granite,metal,silver,red,rand}=k;
  // On Pinyuan Road light and shaded windows alternate by half a floor.
  // The north-east curve returns onto the shop front and entrance canopy.
  for(const house of Y.houses.slice(6)){
    const {foot,top,tag}=house.volumes[0],front=tag==='hxD',sideBar=tag==='hxA';
    sector('Huixian - '+tag+' elevations');
    const southWing=tag==='hxB',cut=k.data.phase16.arcade;
    if(southWing){
      // The only ground floor cut in B is the through passage.
      // The new freestanding shop is modelled separately in the courtyard.
      poly(cut.podium,cut.head,0x8c5d4c);
      poly(foot,top-cut.head-.014,0x945045,cut.head)
    }else poly(foot,top-.014,0x945045);
    slab(foot,top+.002,'mica',6.51);
    const rows=tag==='hxB'?7:8;
    const floor=7.26,h=(top-1.09-floor)/rows;
    corners(foot,(f,i)=>{
      const w=f.length,[s,r]=f.pt(0,0);
      const arc=front&&s<895.55&&r>193.04&&w<1.3;
      const north=r>201.01&&f.u[0]>.892;
      const col=sideBar;
      const retail=front&&s<886.86&&w>2;
      const openings=[];
      if(southWing&&Math.abs(f.u[0])>.95){
        for(const ends of f.u[0]>0?[cut.north]:[cut.south]){
          openings.push(ends.map(p=>(p[0]-s)/f.u[0]).sort((a,b)=>a-b))
        }
      }
      function outsideCut(x,len){
        return openings.every(([a,b])=>x+len/2<a-.055||x-len/2>b+.055)
      }
      function facing(d,width,height,material){
        if(!openings.length)return skin(f,0,d,.008,width,height,material);
        let start=-width*.5;
        for(const [a,b] of openings){
          skin(f,(a+start)*.5,d,.008,a-start,cut.head-.008,material);
          start=b
        }
        skin(f,(start+width/2)/2,d,.008,width/2-start,cut.head-.008,material);
        skin(f,0,d,cut.head,width,height-cut.head+.008,material)
      }
      const color=col?0xe9ddcc:0x99463a;
      // Seen from the east corner of Pinyuan Store at 17:41–17:47.
      // The staggered pale windows start AFTER the corner, at block A.
      if(tag==='hxB'&&(f.u[0]<-.8||f.u[1]>.8)){
        facing(.026,w+.046,top,'oxide');
        f.B(0,.074,top-.115,w+.148,.247,.152,0x8d4636);
        f.B(0,-.028,top,w+.12,.211,.514,0x964439);
        f.B(0,.008,top+.513,w+.186,.271,.063,0xae8872);
        const dy=(top-.689)/9,south=f.u[0]<-.8;
        const tall=(x,y,wd)=>windowBay(f,x,y,wd,2.387,
          {n:1,split:.779,d:.054,depth:.163,lip:.046,c:0x373838,bar:.053,mirror:.203});
        if(south){
          // Narrow vertical slots separated by two wide, deeply framed bays.
          const pitch=(w-1.691)/17;
          for(let j=0;j<9;j++){
            const y=.677+dy*j;
            for(let i=0;i<17;i++){
              if(i===4||i===11)continue;
              if(!j&&!outsideCut((i-8)*pitch,i===3||i===10?2.394*pitch:1.622))continue;
              if(i!==3&&i!==10){tall((i-8)*pitch,y,1.293);continue}
              const x=(i-7.5)*pitch,bay=1.533*pitch;
              glass(f,x,.052,y-.346,bay,2.695,4,1,{bar:.044,mirror:.133,c:0x443634});
              rim(f,x,.063,y-.408,bay,2.815,.339,.067,0x733a30,0x9e5843);
              if(j===0)continue;
              f.B(x,.377,y+.566,bay,.084,.068,0xa09c86);
              for(let t=1;t<23;t++)flat(f,x+(t-11.5)*bay/23,.37,y-.402,.021,.979,0xb6b1a3);
              for(const z of [-.29,.501])flat(f,x,.373,y+z,bay,.034,0x9f9784)
            }
          }
          // Low gabled end of the timber shop on the return.
          const u=w*.5-.497;
          f.B(u,.657,.083,1.277,1.296,2.781,0x593e33);
          for(let j=0;j<9;j++)flat(f,u+(j-4)*.148,1.314,.09,.022,2.755,0x8f6150);
          for(let j=0;j<10;j++)f.B(u,.618,2.85+.061*j,1.898-.173*j,1.616,.071,0x783e31);
          f.B(u,1.331,1.66,.872,.055,.388,0x8d4232)
        }else{
          for(let j=1;j<9;j++){
            const y=.677+j*dy;
            tall(-2.704,y,1.433);
            for(let i=0;i<3;i++)windowBay(f,-.506+i*2.12,y+.562,1.134,1.156,
              {n:1,d:.072,depth:.114,bar:.061,split:0,mirror:.227})
          }
          const wood=0x663c29,shade=0x825332;
          // Follow the continuous low shopfront, with planters on either side.
          f.B(0,.161,.104,w-.063,.317,2.873,wood);
          glass(f,.247,.338,.517,w-1.311,2.179,13,1,{bar:.093,c:wood,mirror:.113,split:.827});
          for(let j=0;j<=13;j++)
            f.B(.247+(j-6.5)*(w-1.311)/13,.441,.118,.105,.226,2.789,shade);
          for(let j=0;j<4;j++)f.B(0,.376,.138+j*.103,w-.064,.111,.097,shade);
          f.B(.026,.772,2.648,w-.067,1.561,.186,0x7d5033);
          f.B(-1.573,1.483,2.754,5.582,.149,.822,0xc4781e);
          for(let i=0;i<31;i++)flat(f,-1.573+(i-15)*.177,1.559,2.771,.017,.776,0xb97123);
          f.B(-1.576,.767,3.591,5.684,1.648,.119,0x865431);
          f.B(4.612,.645,2.739,4.881,1.34,.569,0x6a4334);
          for(const [u,b]of [[-5.674,2.615],[-3.277,1.948],[.638,2.362],[2.953,1.984]]){
            f.B(u,1.145,.111,b,.945,.442,wood);
            for(const y of [.164,.388,.589])f.B(u,1.134,y,b+.114,1.016,.064,0x88523b);
            for(let j=0;j<7;j++){
              const [x,z]=f.pt(u+b*(j-3)/7,1.131);
              k.push(k.round,j%3?0x5f7931:0x789444,[z,.763+.055*Math.sin(j),-x],[.449,.275,.474],0)
            }
          }
        }
        // Keep the deterministic window choices on the other blocks.
        for(let j=0;j<rows*Math.round(w/(south?3.14:3.72));j++)rand();
        return
      }
      if(tag==='hxC'&&f.u[0]<-.8&&r<127&&w>15){
        skin(f,0,.046,0,w+.048,top,'oxide');
        glass(f,-2.84,.183,2.216,w*.594,top-3.211,10,18,
          {bar:.083,c:0x524a47,mirror:.291});
        for(let j=0;j<9;j++){
          f.B(-2.852,.279,2.163+j*(top-3.21)/9,w*.613,.495,.413,0x887f76);
          for(const u of [5.27,8.18])windowBay(f,u,.854+j*(top-.594)/9,1.368,2.427,
            {n:1,d:.082,depth:.151,split:.775,mirror:.201})
        }
        for(let j=0;j<11;j++)f.B(-2.84+(j-5)*w*.0594,.54,2.077,.117,.464,top-3.013,0xa39480);
        f.B(0,.014,top-.234,w+.101,.248,.257,0xa38970);
        for(let j=0;j<rows*Math.round(w/3.72);j++)rand();
        return
      }
      facing(.025,w+.022,top,col?'white':'oxide');
      if(!retail&&!col)facing(.043,w+.032,floor,tag==='hxC'&&!north?'tufa':'white');
      f.B(0,.061,top-.239,w+.092,.341,.242,col?0xf9eddc:0xba8b74);
      f.B(0,-.012,top+.021,w+.074,.173,.495,color);
      f.B(0,-.024,top+.514,w+.09,.203,.026,stone);
      f.B(0,.081,floor-.174,w+.03,.177,.177,col?0xf5ebd7:0xbdafa2);
      if((front||tag==='hxC')&&north&&w>16){
        const start=front?3.79:1.526;
        if(tag==='hxC'){
          // Red end pier, recessed glass and narrow fins, as seen from
          // outside the west gate.
          skin(f,0,.277,.011,w,top-.166,'oxide');
          glass(f,1.524,.301,start,w-7.63,top-3.77,8,17,{bar:.087,c:0x545953,mirror:.315});
          for(let j=0;j<9;j++){
            f.B(1.53,.58,1.34+j*3.966,w-7.36,1.012,.231,stone);
            f.B(1.53,.832,1.88+j*3.966,w-7.53,.064,.342,0x504942)
          }
          for(const x of [-5.62,8.689])f.B(x,.69,.03,1.566,1.31,top-.15,0x864036);
          for(let i=0;i<=8;i++)f.B(-5.04+i*1.642,.611,1.47,.093,.737,top-3.13,0x9a9c91);
          f.B(0,.521,top-.499,w+.14,1.128,.51,0x984e3b)
        }else{
          skin(f,0,.283,.019,w+.064,top-.323,'oxide');
          const bays=9,d=(w-2.683)/bays;
          for(let i=0;i<bays;i++){
            const x=(i-4)*d;
            for(let j=0;j<9;j++){
              const y=start+j*3.46;
              windowBay(f,x,y,d*.764,1.96,{n:3,d:.326,depth:.182,split:.768,mirror:.246});
              if(j%2===1)f.B(x+d*.394,.719,y+.083,.598,.52,.456,0xc5beaf)
            }
          }
          for(let j=0;j<8;j++){
            const y=3.5+j*3.47;
            f.B(0,.805,y,w-.812,1.268,.256,0xb1aa9c);
            f.B(0,1.392,y+.239,w-.823,.136,.737,0xc4bca7);
            for(let t=0;t<4;t++)flat(f,0,1.477,y+.311+.162*t,w-.867,.052,0x978d7e);
            if(j)for(let n=0;n<18;n++)f.B((n-8.5)*(w-1.3)/18,1.468,y+.248,.043,.041,.722,0x857c6c)
          }
          glass(f,0,.361,.215,w-2.113,2.896,19,1,{mirror:.176,split:.76});
          f.B(0,1.11,3.187,w-.346,2.284,.229,0xafa898)
        }
        return
      }
      if(tag==='hxC'&&s>958&&w>50){
        skin(f,0,.101,.011,w,top-.292,'oxide');
        const nx=19,dx=(w-2.973)/nx;
        for(let i=0;i<nx;i++){
          const x=(i-(nx-1)*.5)*dx;
          if(i<=1){
            glass(f,x,.184,3.121,dx-.12,top-3.976,3,16,{c:0x454343,mirror:.368});
            continue
          }
          for(let j=0;j<8;j++)windowBay(f,x,4.016+j*3.954,1.551,2.815,{n:2,d:.156,split:.53,mirror:.265});
        }
        for(let j=0;j<4;j++)f.B(0,.246,1.133+.6*j,w-.951,.622,.14,stone);
        return
      }
      if(arc){
        for(let j=0;j<rows;j++){
          const start=floor+j*h+.773;
          glass(f,0,.091,start,w+.016,1.839,1,1,{c:0x3b332f,bar:.043,mirror:.289,split:.746});
          f.B(0,.084,start-.132,w+.038,.152,.124,0xb07263)
        }
        if(s<886.89||s>893.41)for(let j=0;j<2;j++){
          glass(f,0,.117,j*3.3+.792,w-.016,2.064,1,1,{c:metal,bar:.062,split:.693})
        }
        return
      }
      if(w<3.57)return;
      const n=Math.max(2,Math.round(w/(col?3.14:north?3.38:3.72))),pitch=(w-.95)/n;
      const bay=i=>(i+.5-n/2)*pitch;
      const stripe=north&&!col;
      if(stripe)for(let j=0;j<rows;j++){
        const level=floor+h*j;
        for(const v of [-1,1])if(n>5)skin(f,v*(w/2-3.76),.084,level+.728,5.147,1.933,'kiln')
      }
      for(let i=0;i<n;i++){
        const u=bay(i);
        if(col&&i%2===0)f.B(u,.066,floor-.19,pitch+.027,.132,top-floor,0xe7e0d1);
        if(col)f.B(u,.41,.021,.463,.813,4.86,0xdcd5cb);
        if(!retail)for(let j=0;j<2;j++){
          if(!j&&!outsideCut(u,pitch-.334))continue;
          windowBay(f,u,.71+j*3.36,pitch-.671,j?2.004:2.19,{d:col?.13:.092,depth:.112,
            n:3,split:.71,ledge:north,stonework:true,mirror:.232});
        }
        for(let j=0;j<rows;j++){
          const height=h*(col?.501:.54);
          const z=floor+h*j+.718+(col&&i%2&&j<rows-1?1.46:0);
          const sash=col?pitch*.704:north&&i%6<3?pitch*.874:pitch*.55;
          windowBay(f,u,z,sash,height,{n:2+(sash>2.44),split:col?0:.746,stonework:col,
                d:col?.17:.132,depth:col?.174:.124,c:col?0x807b6d:0x463d38,lip:.069,mirror:.255,
                ledge:col&&j<2,shut:rand()<.041})
        }
      }
      if(col){
        f.B(0,.65,4.614,w+.045,1.403,.492,cream);
        f.B(0,.292,6.927,w,.682,.34,0xede7d8)
      }
      if(retail){
        glass(f,0,.15,.447,w-.72,3.021,8,1,{door:true,heavy:true});
        f.B(0,.367,3.466,w+.03,.802,.634,0xa3603c);
        for(let i=0;i<48;i++)f.B((i-23.5)*w/48,.78,3.474,.056,.094,.624,0xc8804c);
        textTile(f,'汇贤府',.1,.899,3.273,2.399,.92,'#ecd49b','#3a4036')
      }
      if(north&&w>19&&!southWing){
        const x=tag==='hxC'?-.71:w*.166;
        door(f,x,.34,.216,3.99,2.926,{depth:2.22,span:6.73});
        for(let i=0;i<2;i++)f.B(x,1.084+i*.38,.02,5.5,1.931+i*.664,.254-i*.123,stone);
        textTile(f,'汇贤大厦 '+tag.at(-1)+'座',x,.61,3.936,2.62,.834)
      }
    });
    const center=house.coords[0].reduce((a,b)=>[a[0]+b[0],a[1]+b[1]],[0,0]).map(t=>t/house.coords[0].length);
    const g=frame(center,[1,0]);
    g.B(0,0,top+.014,7.77,6.92,1.774,0xa08d77);
    g.B(0,0,top+1.786,8.02,7.17,.214,stone);
    for(let j=-2;j<=2;j++)g.B(j*1.331,0,top+2.003,1.036,1.921,.731,silver)
  }
  huixianCourt16(k);
  // Two suspended links between D and C. Keep the passage beneath them
  // genuinely open, including the view of the court between the links.
  for(const row of Y.houses.find(b=>b.key==='hxD').volumes.slice(1)){
    const {foot,top,base}=row;
    poly(foot,top-base,0x647877,base);
    corners(foot,f=>{
      const W=f.length;
      glass(f,0,.049,base+.231,W-.072,top-base-.347,7,1,{mirror:.337,split:.819,c:0x758280});
      for(const h of [base,top-.216])f.B(0,.047,h,W+.04,.262,.214,0xb5c2bc);
      f.span(-W*.484,base+.321,W*.476,top-.382,.128,.077,.125,0xdad9cb);
      f.span(-W*.484,top-.382,W*.476,base+.321,.126,.077,.125,0xdddccc)
    })
  }
  const g=frame([933.027,200.976],[1,0]);
  for(let i=0;i<8;i++)g.B(0,-i*.997,32.86,10.133,.241,.551,0xc4bb9e);
  for(let i=0;i<24;i++)k.box(948.028,132.431+2.517*i,36.429,20.29,.672,.534,0xd9d5c7);
  const east=frame([927.96,197.86],[0,-1]);
  for(let i=0;i<2;i++)east.B(-2.711+i*5.38,.758,.022,.138,.168,32.17,0xa4a099);
  for(let i=0;i<6;i++){
    east.span(-2.73,i*4.935,2.733,i*4.935+4.954,.776,.143,.132,0xa4a099);
    east.span(2.733,i*4.935,-2.73,i*4.935+4.954,.776,.143,.132,0xa4a099)
  }
  // Gold characters legible on J (19:06). They label the entrance and do
  // not replace the individual A/B/C/D labels on the map.
  const s=Y.steps.find(s=>s.key==='huixian'),f=frame(s.center,s.unit,s.width);
  sector('Huixian - north-east portico');
  f.B(0,-.154,.022,9.72,1.273,6.443,0xdfdcd0);
  glass(f,0,.677,s.top+.013,6.69,4.376,6,1,{bar:.091,c:metal,mirror:.16,door:true,heavy:true});
  for(const i of [-1,1]){
    f.B(i*4.234,2.236,s.top-.11,.803,1.219,4.574,0xece6d4);
    f.B(i*4.234,2.236,s.top+.04,.915,1.302,.37,0xb4afa5)
  }
  f.B(0,1.442,5.522,11.79,4.366,1.493,cream);
  skin(f,0,3.637,5.521,11.797,1.501,'white');
  f.B(0,1.446,7.021,11.99,4.563,.141,stone);
  f.label('賢進樓',-.1,3.729,5.848,4.519,.921,'gold',false,1.43);
  for(const x of [-2.52,0,2.52])f.B(x,2.41,5.48,.531,.559,.043,0xffebc5);
}

// Three shallow granite steps run along the southern edge of Mingde Square.
// Return the outer ends to road level. The broad apron has a very slight
// grade to join the old paving, so there is no concealed second drop.
function buildMingdeTerrace(k){
  const {left:L,right:R,start:A,end:B,count,rise,run,returnWidth:r}=k.Y.terrace;
  const panel=k.facets(),H=count*rise,F=A+count*run;
  const [a,b]=k.Y.axis;
  const uv=pts=>pts.map(([s,r])=>[(a*s+b*r)/4.864,(a*r-b*s)/4.864]);
  function plate(pts,c=0xf4f8fa){panel.face(pts,c,uv(pts))}
  plate([[L+r,F,.027+H],[L,B,.027],[R,B,.027],[R-r,F,.027]]);
  plate([[L,F,.027],[L,B,.027],[L+r,F,.027+H]]);
  plate([[R-r,F,.027+H],[R,B,.027],[R,F,.027]]);
  for(let j=0;j<count;j++){
    const z=A+j*run,hi=.027+(j+1)*rise,lo=hi-rise,back=z+run;
    const spans=[[L,L+r,0,1],[L+r,R-r,1,1],[R-r,R,1,0]];
    for(const [s,t,p,q]of spans){
      const l=.027+p*(hi-.027),r=.027+q*(hi-.027);
      const lip=[[s,z,.027+p*(lo-.027)],[s,z,l],[t,z,r],[t,z,.027+q*(lo-.027)]];
      if(!q)lip.pop();
      if(!p)lip.shift();
      plate(lip,0xafada9);
      plate([[s,z,l],[s,z+.056,l],[t,z+.056,r],[t,z,r]],0xfffaee);
      plate([[s,z+.056,l],[s,back,l],[t,back,r],[t,z+.056,r]],0xe6e6e3)
    }
  }
  const geo=panel.geometry();
  return k.mesh('Mingde - three shallow courses and inclined forecourt',geo,k.atlas('paving'),false)
}

function buildWesternGrounds(k){
  const {Y,T,md,edge,frame,side,sector,push,poly,rod,stretch,pipe,group,mesh,facets,sheet,
    material,panel,caption,skin,flat,slab,rand,take,granite,cream,stone,metal,silver}=k;
  sector('West - courts, road and pavement');
  const grounds=[slab(Y.paving,.021,'paving',5.069,0xf2ece0),
    slab(Y.square,.027,'paving',4.864,0xf4f8fa,Math.atan2(Y.axis[1],Y.axis[0])),
    slab(Y.walk,.026,'porphyry',3.222,0xe9e4d5)];
  // Use a single continuous UV system for the lawn and the gardens.
  function lawn(){
    const ctx=painted('07 • Gardens',()=>{
      const c=paper(512),rng=studyRandom(649044);
      c.fillStyle='#838742';c.fillRect(0,0,512,512);
      const tones=['#616b30','#685f2e','#9a993b','#889543','#ae9243','#908d53','#536427','#879038','#888732'];
      for(let i=0;i<54000;i++){
        const x=Math.floor(512*rng()),y=Math.floor(512*rng()),height=rng()*8;
        c.fillStyle=tones[Math.floor(rng()*tones.length)];
        c.fillRect(x,y,1.931,2.477+height)
      }
      for(let i=0;i<460;i++){
        c.fillStyle=i%2?'#c69942':'#bd853a';c.fillRect(rng()*512,rng()*512,2+7*rng(),5)
      }
      return c
    });
    const geo=poly(Y.garden,0,null,.023),uv=geo.attributes.uv;
    for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/7.142,uv.getY(i)/7.142);
    return mesh('West - landscaped beds',geo,material('07 • garden grass',ctx),false)
  }
  grounds.push(lawn(),buildMingdeTerrace(k),k.huixianFloor);
  bakeWestGround(k,grounds);
  const pathEdges=(lines,width,h,c)=>{
    for(const pts of lines)for(let j=1;j<pts.length;j++){
      const f=side(pts[j-1],pts[j]);
      if(f.length<.01)continue;
      f.B(0,0,-.006,f.length+.027,width,h,c);
      if(f.length>2.7)f.B(0,.021,h-.006,f.length,.082,.012,granite)
    }
  };
  pathEdges(Y.edges,.116,.13,0xa8a397);
  pathEdges(Y.kerbs,.175,.123,0xa59e8c);
  // Alternating joints and inspection covers, without covering the grass
  // around the stair returns or the open side passages.
  const m=frame(Y.origin,Y.axis);
  for(let x=-24;x<=24;x+=8){
    m.B(x,52.595,.029,.046,103.311,.002,0x948c80);
    for(const z of [4.01,28.11,52.21,76.31,100.41])m.B(x,z,.031,.429,.424,.005,0x918c80)
  }
  for(let i=0;i<13;i++)m.B(0,4.01+i*8.033,.032,57.08,.046,.002,0x948c80);
  for(const [x,z] of [[0,-42.18],[12.18,-86.69],[-26.7,-63.35],[-24.6,-5.31],[17.9,-29.17],[33.91,31.96],
                          [26.63,37.01],[-31.93,28.57],[47.54,34.21],[-41.5,21.87],[1.38,25.63]]){
    const [s,r]=md(x,z);
    rod(s,r,.032,.008,.404,0x827f72);rod(s,r,.04,.002,.37,0x605f55);
    rod(s,r,.042,.001,.344,0x888172);
    for(let g=-2;g<=2;g++)m.B(x+.104*g,-z,.043,.023,.409,.002,0x726d63)
  }
  // The roadside tree and red cylindrical ends are shared controls in the
  // two approaches to the Pinyuan junction. No bollard in the central slot.
  {
    const [s,r,size]=Y.forkTree,n=40;
    for(const [rad,y,top,c]of [[size,.018,.19,granite],[size+.042,.188,.254,cream],[size-.101,.24,.274,0x504637]])
      rod(s,r,y,top-y,rad,c);
    for(let i=0;i<n;i++){
      const t=(i+.5)*2*Math.PI/n,cs=Math.cos(t),sn=Math.sin(t);
      frame([s+cs*(size-.045),r+sn*(size-.045)],[-sn,cs]).B(0,0,.254,2*Math.PI*size/n-.003,.202,.089,i%3?cream:0xdbd2c4)
    }
  }
  const paint=roadInk16(T,'Mingde • Huixian paint',mesh);
  for(const [s,r,w,l,t] of Y.crossings){
    if(r>318)continue; // laid on the Jinqin street patch
    const f=frame([s,r],[Math.cos(t),Math.sin(t)]),n=Math.round(l/.879);
    for(let j=0;j<n;j++)paint.line(f,0,(j-(n-1)/2)*l/n,.01316,w,.447,0xe2dac7)
  }
  for(const {path,key} of Y.roads){
    if(!['huixian','jinqin','pinyuan'].includes(key))continue;
    for(let j=1;j<path.length;j++){
      const f=side(path[j-1],path[j]),v=f.pt(0,0);
      if(f.length<.09)continue;
      if(key==='huixian'&&v[0]<799){
        const n=Math.round(f.length/6.5);
        for(let h=0;h<n;h++)paint.line(f,((h+.5)/n-.5)*f.length,0,.013,2.469,.111,0xddc166)
      }else{
        paint.line(f,0,0,.013,f.length,.103,0xdabe5b);
        if(key==='huixian')paint.line(f,0,.199,.013,f.length,.089,0xdabe5b)
      }
    }
  }
  paint.add();
  for(const [a,b] of Y.rails){
    const f=side(a,b),n=Math.round(f.length/.411),w=f.length/n,col=0xe4e1d7;
    const line=sheet('trim').face;
    if(a[0]>800&&b[0]<962&&a[1]>212.61&&a[1]<225)
      f.B(0,a[1]>219?-.194:.194,.021,f.length,.095,.004,0xd8ab3e);
    f.B(0,0,.218,f.length,.05,.034,col);
    for(let j=0;j<=n;j++){
      const x=f.length*(j/n-.5);
      f.B(x,0,.084,.025,.026,.583,col);
      if(!(j%6)||j===n){
        f.B(x,0,.024,.239,.373,.078,0x696f6b);
        f.B(x,0,.088,.059,.07,.574,col);
        for(const y of [.347,.521])f.B(x,0,y,.063,.074,.051,0xc6a253)
      }
      if(j===n)break;
      for(let k=0;k<6;k++){
        const pt=(i,d=.023)=>f.pt(x+w/2-Math.cos(i*Math.PI/6)*(w/2-d),0,.666+Math.sin(i*Math.PI/6)*(.127-d));
        line([pt(k,0),pt(k+1,0),pt(k+1),pt(k)],col)
      }
    }
  }
  for(const [s,r] of Y.poles){
    if(r<300){
      rod(s,r,.021,.049,.129,0x635a52);rod(s,r,.064,.413,.084,0xb32b24);
      rod(s,r,.478,.044,.091,0xb5b6b3);rod(s,r,.441,.013,.085,0xf2dad4)
    }else{
      rod(s,r,.016,.628,.079,0x373b3b);
      for(const y of [.088,.48,.59])rod(s,r,y,.045,.084,0xe2ad41)
    }
  }
  // Paving discs at the garden junctions, with two courses of brick around
  // a finer centre field. Seating faces into the circle.
  sector('West - Garden porphyry and park benches');
  for(const [s,r,radius] of Y.art){
    const disk=sheet('trim').face;
    const pt=(i,z,h)=>[s+z*Math.cos(i),r+z*Math.sin(i),h];
    for(const [r1,r2,c] of [[radius-.517,radius-.48,stone],[radius-.48,radius-.242,0xebd0a8],[radius-.22,radius-.113,0x754330],[radius*.57,radius*.57+.066,0xe4c291]]){
      for(let j=0;j<72;j++){
        const a=j*Math.PI/36,b=a+Math.PI/36-.0019;
        disk([pt(a,r1,.039),pt(a,r2,.039),pt(b,r2,.039),pt(b,r1,.039)],c)
      }
    }
  }
  for(const [s,r,t] of Y.benches){
    const f=frame([s,r],[t,0]),bronze=0x3c3b33;
    for(const j of [-1,1]){
      f.B(j*.797,0,.023,.124,.523,.422,bronze);
      f.B(j*.797,0,.051,.224,.619,.071,metal);
      f.B(j*.797,-.269,.289,.088,.096,.632,bronze);
      f.B(j*.888,.223,.461,.077,.085,.201,bronze);
      f.B(j*.888,-.017,.659,.098,.589,.057,metal)
    }
    for(let i=0;i<5;i++)f.B(0,(i-2)*.116,.438,2.021,.103,.052,i%2?0x985032:0xaf6539);
    for(let i=0;i<3;i++)f.B(0,-.211-.024*i,.554+i*.13,2.022,.057,.113,i%2?0xb4764b:0x9d5837)
  }
  for(const [s,r,txt] of Y.signs){
    const f=frame([s,r],[1,0]);
    for(const v of [-.644,.644])f.B(v,0,.034,.092,.144,2.036,metal);
    f.B(0,0,.713,1.622,.16,1.531,0x4c4f47);
    f.B(0,.093,1.731,1.511,.059,.401,0x862237);
    f.B(0,.092,.799,1.516,.059,.901,0xe9e2cd);
    caption(f,txt,0,.151,1.74,1.381,.377);
    const c=paper(576,330);c.fillStyle='#e7dfc8';c.fillRect(0,0,576,330);
    c.lineCap='round';c.lineJoin='round';
    const plot=([s,r])=>[1146-s*1.084,351-r*.725];
    for(const b of [...k.data.blocks,...k.data.background]){
      c.fillStyle=b.phase07?'#9d5746':'#bca78b';c.beginPath();b.coords[0].forEach(p=>c.lineTo(...plot(p)));c.fill()
    }
    for(const key of ['through','mingde','gardens']){
      c.strokeStyle=key==='through'?'#974234':'#5f7653';
      c.lineWidth=key==='through'?5:3;c.beginPath();
      k.C.paths[key].coordinates.forEach(p=>c.lineTo(...plot(p)));c.stroke()
    }
    c.beginPath();c.arc(...plot([s,r]),10,0,2*Math.PI);c.fillStyle='#ba2828';c.fill();c.strokeStyle='#fffbed';c.stroke();
    panel(f,'园路导览图',c,0,.145,.845,1.423,.807)
  }
  const bud=new T.IcosahedronGeometry(1,0),orb=new T.IcosahedronGeometry(1,1);
  const dot=(s,r,y,radius,c,h=radius,x=radius,g=bud)=>push(g,c,[r,y,-s],[x,h,radius]);
  sector('West - green lampposts, chandeliers and sidewalks');
  for(const [s,r,t] of Y.lighting){
    const park=t==='green',classic=t==='cluster',c=park?0x2d6953:classic?0xbeb297:0x545b56;
    const h=t==='quartet'?3.74:t==='pair'?3.58:park?3.061:classic?(r>350?9.47:6.84):7.579;
    rod(s,r,.018,h,park?.054:.091,c);
    for(const [y,w,z]of [[.015,.202,.144],[.152,.119,.438],[.545,.131,.061],[h-.125,.106,.091]])
      rod(s,r,y,z,w,c);
    if(park){
      rod(s,r,h-.014,.245,.167,0xffebbc);
      rod(s,r,h+.217,.062,.239,0x235343);
      dot(s,r,h+.304,.143,c,.08);
    }else if(t==='quartet'){
      const f=frame([s,r],[0,1]);
      f.B(0,0,h-.193,2.31,.097,.091,silver);
      for(let j of [-1.5,-.5,.5,1.5]){
        const [x,z]=f.pt(j*.671,0);
        rod(x,z,h-.197,.288,.063,0xb59864);
        rod(x,z,h+.069,.067,.137,silver);
        dot(x,z,h+.294,.218,0xfff4d3,.243,.219,orb);
        rod(x,z,h+.379,.077,.202,0xd9d6c8);
        if(Math.abs(j)<1)pipe(f.pt(0,0,h-.729),f.pt(j*.672,0,h-.156),.037,silver)
      }
    }else if(t==='pair'){
      const f=frame([s,r],[0,1]);
      f.B(0,0,h-.123,1.552,.124,.099,silver);
      for(let i of [-1,1]){
        const [x,z]=f.pt(i*.454,.037);
        f.B(i*.454,0,h-.118,.14,.14,.314,silver);
        pipe(f.pt(0,0,h-.693),f.pt(i*.419,0,h-.102),.023,silver);
        dot(x,z,h+.273,.214,0xf6eaca,.209,.214,orb);
        rod(x,z,h+.069,.122,.128,0xbba781)
      }
    }else if(classic){
      rod(s,r,h-.754,.941,.149,0xd3c6aa);
      for(const [y,w,d]of [[.024,.358,.212],[.232,.283,1.027],[1.248,.241,.098],[1.328,.211,.143],[h-.541,.228,.301],[h-.326,.321,.274],[h-.145,.396,.158]]){
        rod(s,r,y,d,w,0xe2d9c8)
      }
      for(let j=0;j<7;j++)rod(s,r,h-.813+.073*j,.073,.156+.018*j,0xe4dcc8);
      for(let j=0;j<8;j++){
        const a=j*Math.PI/4,n=j%2?1.136:.704,b=Math.cos(a),d=Math.sin(a);
        const y=h+(j%2?.129:.501),x=s+b*n,z=r+d*n;
        let v=[s,r,h-.184];
        for(let t=1;t<=6;t++){
          const q=t/6,u=[s+b*n*q,r+d*n*q,h-.184+(y-h-.078)*q-.344*Math.sin(q*Math.PI)];
          pipe(v,u,.029,c);
          v=u
        }
        pipe([x,z,y-.263],[x,z,y],.044,c);
        rod(x,z,y-.025,.126,.115,0xb39973);
        dot(x,z,y+.186,.179,0xfff6d5,.207,.186,orb);
        rod(x,z,y+.298,.077,.166,0xd8c9ac)
      }
      dot(s,r,h+.606,.258,0xfff2c4,.333,.258,orb);
      rod(s,r,h,.512,.125,c)
    }else{
      const outside=r>240,axis=outside?[0,1]:[1,0],f=frame([s,r],axis);
      f.B(0,.516,h-.118,.118,1.399,.111,c);
      f.B(0,1.114,h-.137,.476,.922,.144,c);
      f.B(0,1.152,h-.173,.427,.816,.046,0xd6dbcd)
    }
  }
  sector('West - green borders and rose beds');
  // One atlas for the four leaf colours plus the flowering tips. A bottom
  // course fills in gaps at oblique angles. Individual leaves break up the
  // silhouette from foot level and the third ribbon follows the hedge top.
  const leaves=painted('07 • low box and autumn roses',()=>{
    const c=paper(1024,512),r=studyRandom(75113),mix=v=>v[Math.floor(r()*v.length)];
    const styles=[
      ['#495728','#4e732e','#688230','#708844','#88984d','#a1ae55'],
      ['#5e3428','#75352c','#9b3d2a','#a8493a','#ad4231','#b44945'],
      ['#869316','#afb527','#b2be27','#c9c726','#d5d239','#e4d864'],
      ['#193923','#2b5324','#3a6828','#54783e','#69823d','#759140']
    ];
    for(let i=0;i<8;i++){
      const offX=(i%4)*256,offY=i<4?0:256,v=styles[i%4];
      c.save();c.translate(offX,offY);c.beginPath();c.rect(0,0,256,256);c.clip();
      const sprig=(x,y,h,angle=.1)=>{
        c.save();c.translate(x,y);c.rotate(angle);
        c.lineWidth=2.2;c.strokeStyle='#594634';c.beginPath();c.moveTo(0,0);c.lineTo(0,-h);c.stroke();
        for(let j=0;j<16;j++){
          const a=(j%2?1:-1),u=r()*10+6,b=r()*5+3;
          c.save();c.translate(.006*a,-h*(j+.15)/16);c.rotate(a*(.439+r()*.995));
          const idx=Math.min(v.length-1,Math.floor(r()*3.51+j*.136));
          c.fillStyle=v[idx];c.beginPath();c.moveTo(0,0);
          c.bezierCurveTo(-b,-u*.181,-b,-u*.58,-.9,-u*1.229);
          c.bezierCurveTo(b,-u*.711,b,-u*.133,0,0);c.fill();
          c.strokeStyle='#fefdd531';c.lineWidth=.822;c.beginPath();c.moveTo(.2,0);c.lineTo(0,-u*.942);c.stroke();
          c.restore()
        }
        c.restore()
      };
      for(let j=0;j<66;j++)sprig(5+r()*246,139+r()*116,76+41*r(),(r()-.5)*1.41);
      for(let j=0;j<48;j++)sprig(9+r()*238,211+r()*75,68+48*r(),(r()-.5)*1.82);
      if(i===4)for(let j=0;j<13;j++){
        c.save();c.translate(22+r()*212,33+r()*165);c.rotate(r()*4.441);
        const scale=.62+r()*.71;c.scale(scale,scale);
        const v=mix([['#942423','#cf3e42','#ee6249'],['#7f1c2a','#aa2346','#db4951'],['#be412c','#ea755c','#f99a75']]);
        for(let p=0;p<14;p++){
          c.rotate(2.399);c.fillStyle=v[Math.floor(p/5)];
          c.beginPath();c.ellipse(0,10-.711*p,8.1-p*.314,7.2-p*.207,.3,0,Math.PI*2);c.fill()
        }
        c.fillStyle='#edb665';c.beginPath();c.arc(0,0,2.52,0,Math.PI*2);c.fill();c.restore()
      }
      c.restore()
    }
    return c
  });
  const hedgeM=material('Boxwood and roses • leaf clusters',leaves,{vertexColors:true,alphaTest:.41});
  const hedges=facets();
  function ribbonLeaf(o,dx,dy,h,v,tone,lean=.13,flat=false){
    const i=v%4*.25,j=v<4?.5:0,w=.246;
    const [s,r,y]=o;
    const m=flat?h*.903:lean;
    const px=dy*m/Math.hypot(dx,dy),py=-dx*m/Math.hypot(dx,dy);
    hedges.face([[s-dx,r-dy,y],[s+dx,r+dy,y],[s+dx+px,r+dy+py,y+(flat?.06:h)],[s-dx+px,r-dy+py,y+(flat?.059:h)]],
        tone,[[i+.002,j+.006],[i+w,j+.006],[i+w,j+.494],[i+.002,j+.494]])
  }
  for(const [p,q,tag] of Y.shrubs){
    const f=side(p,q),flower=tag==='rose',dense=['hedge','lime','wine'].includes(tag);
    const v=tag==='lime'?2:tag==='wine'?1:dense?3:0;
    const count=Math.ceil(f.length/.341),end=f.length/count;
    if(dense)f.B(0,0,.068,f.length,.731,.384,[0x394e1e,0x742824,0x94a026,0x2e471d][v]);
    for(let i=0;i<count;i++){
      const u=f.length*((i+.5)/count-.5);
      for(const lr of [-1,1]){
        const [x,z]=f.pt(u,lr*(.164+.107*rand())),h=dense?.426+.043*rand():.322+.278*rand();
        const tint=v===2?0x879421:v===1?0x7f2a29:take([0x414b21,0x4a611c,0x605f25,0x506123,0x475224]);
        dot(x,z,h*.54+.123,.226,tint,h*.429+.104,.251);
        for(let j=0;j<3;j++){
          const a=Math.atan2(f.u[1],f.u[0])+(j===1?1.61:0)+(rand()-.5)*.573;
          const [s,r]=f.pt(u+(rand()-.5)*end,lr*(j===0?.487:j===1?.202:.36),j===2?h+.051:.085);
          const width=.264+.107*rand(),tone=take([0xd0d6c7,0xf7f8ef,0xddebc8,0xf6ecdd,0xffffff]);
          ribbonLeaf([s,r,j===2?h+.112:.057],width*Math.cos(a),width*Math.sin(a),j===2?.634:h+.434,flower&&rand()>.59?4:v,tone,lr*-.04,j===2)
        }
      }
    }
  }
  // The lawn on the Law side is open above a clipped low hedge. On the
  // other side of the square the greenery hides the base of the curved wall.
  const block=(f,base,width,height,golden=false)=>{
    const count=Math.ceil(f.length/.367),n=Math.round(width/.473);
    for(let i=0;i<count;i++)for(let j=0;j<n;j++){
      const u=(i+.39+rand()*.22)*f.length/count-f.length/2;
      const offset=(j+.412+rand()*.22)*width/n-width/2;
      const [s,r]=f.pt(u,offset);
      const h=height*(.81+rand()*.244),c=take(golden?
        [0x717829,0x888330,0x67732f,0x947c37]:[0x526025,0x395424,0x535d21,0x69682c,0x566421]);
      dot(s,r,base+h*.525,.341,c,h*.47,.371);
      for(let t=0;t<3;t++){
        const a=t*1.48+rand()*.717,sz=.341+.153*rand();
        const v=golden&&rand()<.47?2:rand()>.441?0:3;
        ribbonLeaf([s,r,base+(t===2?h*.961:0)],sz*Math.cos(a),sz*Math.sin(a),t===2?.56:h+.263,v,
          take([0xf0f1e8,0xe9eac4,0xc1cdab,0xf5e7be,0xd8cfa2]),.143,t===2)
      }
    }
  };
  block(edge(41.58,-65.094,41.58,-77.34),.711,1.418,.953);
  block(side([828.84,247.216],[847.383,247.503]),.083,1.77,1.246);
  block(side([847.637,247.78],[847.504,252.122]),.083,1.568,1.389,true);
  block(side([923.13,239.361],[923.13,251.671]),.07,4.207,1.291,true);
  block(side([925.18,252.78],[925.18,260.893]),.07,5.078,1.849);
  for(let i=0;i<82;i++){
    const s=923.872+rand()*3.316,r=252.86+rand()*7.53,h=2.52+rand()*1.641;
    const a=rand()*Math.PI,d=.64+rand()*.526;
    pipe([s,r,.187],[s-.463,r+.579,h],.029,0x676234);
    for(let t=0;t<3;t++)ribbonLeaf([s-.46,r+.41,h-2.243],d*Math.cos(a+t),d*Math.sin(a+t),
      2.039+.636*rand(),i%4===2?2:0,0xf2eece,.42)
  }
  suzhouPlanting(k,ribbonLeaf);
  // The planters follow the L-shaped upper ledge. Leaf clusters originate
  // at their own stone rims, with no residual foliage at the old lawn level.
  const court=Y.b1,pl=frame(court.origin,court.unit);
  function boxwood(u,d,span,width,turn,y){
    const dx=turn?0:(span-.37)*.5,dz=turn?(span-.37)*.5:0;
    block(side(pl.pt(u-dx,d-dz),pl.pt(u+dx,d+dz)),y+.682,width-.21,.56)
  }
  for(const v of court.topBeds)boxwood(...v,.051);
  for(const [u,d,x,z]of court.beds)boxwood((u+x)/2,(d+z)/2,z-d,x-u,1,-court.depth+.039);
  mesh('West • individual leaves and autumn roses',hedges.geometry(),hedgeM,false,false,true);
  buildGardenMarker(k)
}

function buildWestGate(k){
  const {Y,T,sector,rod,frame,side,pipe,push,mesh,material,skin,panel,sheet,flat,
    glass,door,cream,stone,metal,silver,take}=k;
  sector('West gate - engraved wall and gateposts');
  const [s,r,w,h]=Y.portalWall,f=frame([s,r],[0,-1],w);
  f.B(0,0,.007,w,.86,h-.091,0xddd7c7);
  f.B(0,0,.014,w+.116,1.04,.348,stone);
  f.B(0,0,.36,w+.042,.926,.067,cream);
  // Diagonal stone facing under a shallow grey tile cap.
  const ctx=painted('07 • West gate diamond facing',()=>{
    const c=paper(768),rand=studyRandom(527098);

    c.fillStyle='#ece7da';c.fillRect(0,0,768,768);
    for(let i=0;i<=6;i++)for(let j=0;j<=6;j++){
      const x=i*128,y=j*128;
      if((i+j)%2)continue;
      c.beginPath();c.moveTo(x,y-127.1);c.lineTo(x+127.1,y);c.lineTo(x,y+127.1);c.lineTo(x-127.1,y);c.closePath();
      c.fillStyle=['#e2ded8','#e4dfd7','#e6e1d9','#e4e0d9'][Math.floor(rand()*4)];c.fill();
      c.lineWidth=1.28;c.strokeStyle='#ccc5b9';c.stroke()
    }
    const img=c.getImageData(0,0,768,768);
    for(let i=0;i<img.data.length;i+=4){
      const n=(rand()-.5)*20+Math.sin((i/4%768)*.032+Math.cos(i/3072*.077))*1.259;
      for(let j=0;j<3;j++)img.data[i+j]+=n
    }
    c.putImageData(img,0,0);
    return c
  });
  const mat=material('Diamond stonework - inside and out',ctx);mat.map.repeat.set(2.711,1.093);
  for(const v of [1,-1]){
    const view=frame([s,r],[0,-v]);
    view.panel('West gate - diamond stonework',0,.453,.488,w-.889,h-1.039,mat);
    for(const q of [-1,1]){
      view.B(q*(w/2-.738),.472,.557,.037,.048,h-1.411,0xafa99d);
      view.B(q*(w/2-.783),.484,.572,.037,.049,h-1.46,0xe5e1d3)
    }
    for(const y of [h-.873,h-.803,.579]){
      view.B(0,.481,y,w-1.446,.044,.029,0xbbb5a7);
      view.B(0,.506,y+.033,w-1.451,.043,.033,0xfff8e9)
    }
    for(const [height,z,depth,c] of [[.065,.453,.148,cream],[.049,h-.644,.146,0xc8c1b4],[.135,h-.576,.107,cream],
                  [.147,h-.331,.216,0xe6dfcd],[.043,h-.185,.278,0x988e81]]){
      view.B(0,.41+depth*.45,z,w-.38,depth,height,c)
    }
    for(let j=0;j<39;j++)view.B((j-19)*(w-.924)/39,.468,h-.443,.118,.123,.143,stone);
    for(const a of [-1,1]){
      view.B(a*(w/2-.252),.403,.428,.525,.228,h-.548,0xe3decf);
      view.B(a*(w/2-.586),.448,.437,.115,.083,h-1.017,cream)
    }
  }
  f.B(0,0,h-.16,w+.369,1.273,.164,0x918e81);
  for(let j=0;j<39;j++){
    const u=(j-19)*w/39;
    pipe(f.pt(u,-.63,h+.043),f.pt(u,-.016,h+.137),.108,0xb7b2a5);
    pipe(f.pt(u,.672,h+.043),f.pt(u,-.016,h+.137),.108,0xb4ad9e)
  }
  panel(f,'中国人民大学 · 西门',westNameWall(),-.028,.567,1.172,6.554,1.633);
  const pins=[...Y.portalPosts,[s,r-w/2-.237,h+1.248]];
  for(const [s,r,h] of pins){
    const q=frame([s,r],[0,-1]);
    for(const [y,z,w,c] of [[.015,.242,1.52,stone],[.252,.16,1.336,cream],[.402,.873,1.266,0xd6cfbe],
             [1.273,.136,1.41,cream],[1.41,.126,1.212,0xbfb5a4],[1.521,h-3.116,1.048,0xe5ded0],
             [h-1.593,.078,1.078,0x8d1e33]])q.B(0,0,y,w,w,z,c);
    for(let j=0;j<4;j++){
      const a=j*Math.PI/2,side=frame([s,r],[Math.cos(a),Math.sin(a)]);
      skin(side,0,.528,1.524,1.051,h-3.112,'white');
      skin(side,0,.635,.421,1.194,.813,'marble')
    }
    rod(s,r,h-1.516,1.477,.487,0xcac1b0);
    rod(s,r,h-.039,.066,.456,cream);
    // Raised spirals on the carved cylindrical termination.
    const face=sheet('trim').face;
    for(let j=0;j<24;j++)for(let i=0;i<11;i++){
      const p=(x,z,k)=>[s+k*Math.sin((x+z*.47)*Math.PI/12),r+k*Math.cos((x+z*.47)*Math.PI/12),h-1.509+z*.133];
      face([p(j,i,.489),p(j+.98,i,.516),p(j+.98,i+.914,.489),p(j,i+.914,.508)],(i+j)%2?0xd3cbbb:0xc4bba9);
      face([p(j,i,.489),p(j,i+.914,.508),p(j-.07,i+.914,.488)],0x9e9380)
    }
  }
  // Northern return facing the drive.
  const booth=frame([972.51,227.48],[-1,0]);
  booth.B(0,0,.026,4.14,2.08,2.813,0xb7b7ad);
  booth.B(0,0,2.834,4.505,2.403,.205,0x596162);
  for(const i of [-1,1]){
    glass(frame([972.51,227.48],[i,0]),0,1.051,.966,3.914,1.583,5,1,{bar:.065});
    glass(frame([972.51,227.48],[0,i]),0,2.081,.966,1.936,1.583,3,1,{bar:.065})
  }
  sector('West boundary - railings, sidewalk and street');
  suzhouFrontage(k);
  suzhouJunction(k);
  sector('West boundary - lane markings');
  const paint=roadInk16(T,'Wanquanhe • lane paint',mesh);
  for(let j=1;j<Y.city.length;j++){
    const f=side(Y.city[j-1],Y.city[j]);
    paint.line(f,0,0,.01889,f.length,.177,0xe3bf5c);
    paint.line(f,0,-.31,.01889,f.length,.149,0xe3bf5c);
    for(const v of [1,-1]){
      paint.line(f,0,11.599*v,.01898,f.length,.148,0xdedccb);
      const n=Math.ceil(f.length/9.91);
      for(const x of [3.912,7.629])for(let i=0;i<n;i++)paint.line(f,f.length*((i+.5)/n-.5),x*v,.01891,4.225,.15,0xe3e1d1)
    }
    f.B(0,-16.714,-.143,f.length,7.83,.223,0xb0aca3)
  }
  paint.add()
}

function buildGardenMarker(k){
  const {T,Y,push,frame,sector,slab,caption,skin}=k;
  sector('Huixian Garden - memorial relief');
  const f=frame(Y.statue,Y.statueUnit),slate=0x232a2a;
  // Diagonally coursed pale stone, with two narrow plum inlays and a
  // darker stone verge. The original apron fits inside the clearing.
  const tile=k.sheet('trim').face,rand=studyRandom(47329);
  f.B(0,2.08,.028,9.582,5.842,.009,0x8c7d73);
  for(const i of [-1,1]){
    f.B(i*4.729,2.08,.037,.111,5.842,.005,0x936c5f);
    f.B(0,2.08+i*2.881,.037,9.461,.103,.006,0x765449)
  }
  // Clip the half pavers along all four borders.
  const clip=(v,axis,d,sign)=>{
    let res=[];
    for(let j=0;j<v.length;j++){
      const a=v[j],b=v[(j+1)%v.length],x=a[axis]-d,y=b[axis]-d;
      if(x*sign<=0)res.push(a);
      if(x*y<0){const t=x/(x-y);res.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}
    }
    return res
  };
  const a=.379;
  for(let j=-8;j<=8;j++)for(let i=-7;i<=7;i++){
    const x=(i*2+(j&1))*a,z=2.08+j*a;
    let pts=[[x-.372,z],[x,z+.372],[x+.372,z],[x,z-.372]];
    for(const d of [-1,1]){
      pts=clip(pts,0,d*4.664,d);
      pts=clip(pts,1,2.08+d*2.828,d)
    }
    if(pts.length>=3){
      const tone=[0xe4dbcb,0xd7ccbc,0xded3c4,0xd2c9ba,0xe6dacc][Math.floor(rand()*5)];
      const q=pts.map(([x,y])=>f.pt(x,y,.039));
      tile(q,tone)
    }
  }
  for(const n of [-1,1]){
    const x=2.08+1.609*n;
    f.B(0,x,.039,9.359,.316,.006,0xa68f83);
    for(const p of [-1,1])f.B(0,x+.181*p,.039,9.36,.074,.008,0x714e49)
  }
  f.B(0,0,.04,4.402,1.185,.075,0x454443);
  for(const z of [-.528,.528])for(const x of [-1.47,0,1.47])f.B(x,z,.125,.011,.009,.42,0x4e4c46);
  f.B(0,0,.041,4.226,1.046,.521,slate);
  f.B(0,0,.564,4.304,1.081,.031,0x363837);
  f.B(-.342,0,.589,1.652,.388,2.627,0x242928);
  f.B(1.084,0,.589,.921,.342,2.597,0x232827);
  // The original is an immobile, dark cast relief let into polished stone.
  // Build a single shallow surface with a collar, relief folds and a bevel.
  // No characters or video textures are used for the monument.
  const relief=new T.BufferGeometry(),pts=[],colors=[],idx=[];
  const gauss=(x,w)=>Math.exp(-Math.pow(x/w,2)),m=T.MathUtils;
  const width=[.006,.134,.206,.251,.291,.322,.333,.352,.374,.382,.369,.359,.356,.357,.349,.334,.288,.206,.011];
  const x0=-.344,lo=1.924;
  const bronze=new T.Color(0x5c615e),light=new T.Color(0x8a908b),low=new T.Color(0x2e3637);
  const V=103,U=97;
  for(let i=0;i<=V;i++){
    const v=i/V,y=v*2-1,age=v*(width.length-1),n=Math.min(width.length-2,Math.floor(age));
    const w=m.lerp(width[n],width[n+1],age-n);
    for(let j=0;j<=U;j++){
      const u=2*j/U-1,x=w*u/.374,a=Math.abs(x),b=(a-.472);
      const mid=gauss(b,.276),edge=Math.sqrt(Math.max(0,1-u*u));
      const eye=.064+.024*gauss(b,.114)-.068*b*b,upper=.167+.136*gauss(b,.218);
      const shape=.203+.171*edge*Math.pow(Math.max(1-y*y,0),.273);
      const nose=.086*gauss(x,.162)*gauss(y+.089,.33)+.102*gauss(x,.192)*gauss(y+.233,.106);
      const nostril=gauss(a-.18,.05)*gauss(y+.319,.025),brow=gauss(y-upper,.043)*mid;
      const socket=mid*gauss(y-.104,.139),line=mid*gauss(y-eye,.02);
      const glint=gauss(y-eye-.034,.027)*mid;
      const cheek=gauss(a-.545,.313)*gauss(y+.19,.221);
      const crease=gauss(a-.325-.267*Math.sqrt(Math.abs(y+.27)),.035)*gauss(y+.461,.257);
      const groove=gauss(y+.529-.157*x*x,.018)*gauss(a,.38);
      const hair=Math.min(1,gauss(y-.791,.195)*Math.pow(a,2)*14);
      let d=shape+nose+.024*brow-.033*socket+.015*glint-.023*line+.035*cheek;
      d+=gauss(a-.221,.08)*gauss(y+.271,.069)*.047-.023*nostril;
      d-=.014*crease+.017*groove+.009*gauss(a,.03)*gauss(y+.42,.071);
      d+=.025*gauss(y+.547,.065)*gauss(x,.334)+.039*gauss(y+.797,.144)*gauss(x,.41);
      d-=gauss(y+.648,.027)*gauss(x,.244)*.014;
      d+=.0014*gauss(y-.596,.183)*Math.sin(58*y+x*x*1.668);
      d+=.007*hair*Math.cos(111*y+x*x*15);
      for(let t=0;t<2;t++)d-=.009*gauss(y+.038-.186*b*b+.042*t,.016)*mid;
      const [s,r]=f.pt(x0+.374*x,d,lo+1.016*v);
      pts.push(r,lo+1.016*v,-s);
      const g=bronze.clone().lerp(light,.174+.394*hair+.089*cheek+.068*(1+y));
      g.lerp(low,Math.min(1,1.37*line+groove+nostril+brow*.714+.591*crease+.47*socket));
      colors.push(g.r,g.g,g.b);
      const vtx=i*(U+1)+j;
      if(j<U&&i<V)idx.push(vtx,vtx+1,vtx+U+1,vtx+1,vtx+U+2,vtx+U+1)
    }
  }
  relief.setIndex(idx);relief.setAttribute('position',new T.Float32BufferAttribute(pts,3));
  relief.setAttribute('color',new T.Float32BufferAttribute(colors,3));relief.computeVertexNormals();
  const mat=new T.MeshStandardMaterial({vertexColors:true,metalness:.23,roughness:.61,side:T.DoubleSide});
  k.mesh('Huixian • static bronze bas-relief',relief,mat);
  const fold=k.sheet('trim').face;
  for(const a of [-1,1]){
    const p=(x,y,d)=>f.pt(x0+a*x,d,y);
    fold([p(0,1.563,.255),p(.33,1.755,.198),p(.231,2.13,.2),p(0,2.115,.22)],0x41494b);
    fold([p(.012,1.735,.332),p(.268,1.933,.253),p(.241,2.152,.214),p(0,1.902,.286)],0x353b3c);
    fold([p(.035,1.554,.298),p(.296,1.791,.204),p(.265,1.999,.235),p(0,1.729,.333)],0x686e6d);
    fold([p(0,1.572,.309),p(.074,1.56,.282),p(.041,1.711,.325),p(0,1.728,.331)],0x313738)
  }
  for(let j=0;j<3;j++){
    const h=.566+j*.897;
    f.B(-.342,.193,h,1.65,.011,.008,0x484845);
    f.B(1.084,.171,h,.922,.011,.01,0x424341)
  }
  f.label('吴玉章',-.628,.205,1.027,.562,.211,'gold',false,1.081);
  caption(f,'1878  —  1966',.002,.213,1.05,.687,.124,'#cdb075','Georgia');
  // The much smaller inscription is left as shallow gold incisions.
  const rng=studyRandom(144);
  for(let j=0;j<2;j++)for(let i=0;i<10;i++){
    const x=.774+i*.066,y=1.947-.069*j+(i-5)*.0026;
    for(let k=0;k<4;k++)f.B(x+.011*k,.179,y+.022*rng(),.006,.009,.012+.025*rng(),0xbe9b69)
  }
  for(let j=0;j<12;j++)f.B(-.881+j*.09,.528,.372,.059,.013,.043,0x978160)
}

/* The end of the playable pavement is on the campus side of Suzhou
   Street. Low-detail structures beyond it keep street and aerial views
   consistent. These surfaces are excluded from the pedestrian graph. */
function buildWestContext(k){
  const {T,Y,side,sector,pipe,rod,push,box,sheet,frame,md,rand,take,silver,metal,cream,stone}=k;
  sector('Suzhou Street - skyline and Wanquanhe Road');
  const slug=0x817c78,paint=0xc5bfb3;
  function ribbon(coords,h0,h1,wide){
    let length=0;
    const legs=[];
    for(let i=1;i<coords.length;i++){
      const f=side(coords[i-1],coords[i]);
      if(f.length<.018)continue;
      legs.push(f);length+=f.length
    }
    let offset=0;
    for(const [i,f] of legs.entries()){
      const a=offset/length,b=(offset+f.length)/length;
      const v0=h0*(1-a)+h1*a,v1=h0*(1-b)+h1*b;
      const half=f.length/2;
      const p=(i,d,j=0)=>f.pt(i*half,d,(i===-1?v0:v1)+j);
      const face=sheet('trim').face;
      face([p(-1,-wide),p(1,-wide),p(1,wide),p(-1,wide)],0x5b6165);
      face([p(-1,-wide,-1.096),p(-1,wide,-1.096),p(1,wide,-1.096),p(1,-wide,-1.096)],0x847f77);
      for(const n of [-wide,wide]){
        face([p(-1,n,-1.11),p(1,n,-1.11),p(1,n,.497),p(-1,n,.497)],0xb3aaa0);
        pipe(p(-1,n,.484),p(1,n,.484),.156,paint);
        pipe(p(-1,n,.752),p(1,n,.752),.079,paint);
        if(h0===h1&&i)f.B(-half,n,(v0+v1)/2-.24,.779,.587,.868,0xbab5a6)
      }
      if(h0===h1){
        f.B(0,0,v0-.51,f.length+1.73,2*wide-.035,.492,0x575f64);
        for(let j=0;j<Math.ceil(f.length/16);j++)if(i%2||f.length>20){
          const d=f.length*j/Math.ceil(f.length/16)-half;
          f.B(d,0,.008,1.581,3.945,v0-1.018,0xababa2);
          f.B(d,0,v0-1.875,2.107,8.492,.915,0xbdb7ae)
        }
      }
      offset+=f.length
    }
  }
  for(const [i,path]of Y.overpass.entries()){
    const pts=i===0?path:path.slice().reverse();
    ribbon(pts,6.437,6.437,6.34);
    const a=pts.at(-1),b=Y.avenues.find(t=>t.id==='way/'+(i?136512034:136512033)).coords;
    ribbon(Math.hypot(b[0][0]-a[0],b[0][1]-a[1])<1?b:b.slice().reverse(),6.437,.128,6.31)
  }
  const medians=[[[987.74,156.14],[991.3,221.19],[991.42,289.82],[993.33,422.14]],
    [[1014.65,188.71],[1013.42,276.29],[1011.91,382.84],[1011.13,452.29]]];
  for(const list of medians)for(let j=1;j<list.length;j++){
    const f=side(list[j-1],list[j]);
    for(let i=0;i<f.length;i+=.615){
      const d=i-f.length/2;
      f.B(d,0,.071,.028,.031,.816,metal);
      if(i%.997<.13)f.B(d,0,.021,.198,.246,.137,slug)
    }
    for(const y of [.227,.769,.9])f.B(0,0,y,f.length,.066,.061,silver)
  }
  for(let j=0;j<16;j++){
    const r=127.43+j*20.44,lr=j%2?1:-1,s=1001.37+(r-214)*.0129+lr*11.57;
    if(r<236&&r>201)continue;
    rod(s,r,.018,9.7,.103,0x7c837e);
    pipe([s,r,9.48],[s-lr*3.21,r,10.29],.081,silver);
    box(s-lr*3.13,r,10.21,1.17,.409,.119,0x656a69);
    box(s-lr*3.15,r,10.186,1.032,.357,.094,0xe6d8b7)
  }
  for(let j=-8;j<=8;j++)box(1001.02+j*1.294,231.86,.018,.563,4.78,.012,0xdfd9cd);
  // The north-east end of the public junction and residential street.
  for(let i=1;i<Y.outerFront.street.length;i++){
    const back=side(...Y.outerFront.street.slice(i-1,i+1)),count=Math.ceil(back.length/7.52);
    for(let j=0;j<count;j++)back.B(back.length*((j+.5)/count-.5),0,.016,3.973,.145,.002,0xd3ba7b)
  }
  for(const x of [976.71,1086.73,1194.68]){
    box(x,501.58,-.021,8.86,93.148,.03,0x656762)
  }
  box(1085,532,-.018,230.594,8.481,.032,0x666960);
  // A low-volume background around the fork, aligned to the raised roadway.
  const near=side([1042.46,209.68],[1209.64,376.85]);
  near.B(0,0,-.017,near.length,8.49,.039,0x646764);
  for(let j=0;j<31;j++){
    const s=1025.9+rand()*52,r=213.3+rand()*77;
    if(r<s-786)continue;
    box(s,r,.025,1.184+rand()*1.173,.682+rand(),.407+rand()*.327,take([0x778745,0x934635,0x557339,0xb4813e]))
  }
}
function bakeWestGround(k,ground){
  const {Y,T,md,side,rand,frame}=k;
  const n=1536,x0=653,z0=96,size=365.714;
  const ao=paper(n);ao.fillStyle='#fff';ao.fillRect(0,0,n,n);
  const scale=n/size;ao.setTransform(scale,0,0,scale,-x0*scale,-z0*scale);
  function radial(s,r,radius,dim){
    const g=ao.createRadialGradient(s,r,.007,s,r,radius);
    g.addColorStop(0,'rgba(0,0,0,'+dim+')');g.addColorStop(.36,'rgba(0,0,0,'+dim*.408+')');g.addColorStop(1,'#0000');
    ao.fillStyle=g;ao.fillRect(s-radius,r-radius,radius*2,radius*2)
  }
  function outline(points,width,shade){
    ao.strokeStyle='rgba(0,0,0,'+shade+')';ao.lineWidth=width;ao.lineJoin='round';ao.lineCap='round';
    ao.beginPath();for(const [x,y]of points)ao.lineTo(x,y);ao.stroke()
  }
  for(const b of Y.houses)for(const v of b.volumes){
    const loop=v.foot.coordinates[0];
    for(const [w,d]of [[7.3,.074],[4.31,.144],[2.095,.174],[1.126,.307],[.513,.451]])outline(loop,w,v.base?d*.175:d)
  }
  for(const {grid}of Y.supports)for(const [x,z]of grid){
    const [s,r]=md(x,z);radial(s,r,3.771,.849);radial(s,r,2.229,.75)
  }
  for(const t of Y.steps){
    const f=frame(t.center,t.unit);
    outline([[-1,0],[-1,1],[1,1],[1,0]].map(([a,b])=>f.pt(a*t.width/2,b*(t.advance+t.landing))),1.279,.387)
  }
  for(const line of [...Y.edges,...Y.kerbs]){
    outline(line,.596,.223);outline(line,.236,.219)
  }
  for(const [x,y,r]of k.data.phase16.arcade.garden)radial(x,y,r+1.024,.786);
  for(const x of [920.18,926.24])outline([[x,125.85],[x,141.27]],1.08,.36);
  for(const [p,q]of Y.shrubs)outline([p,q],1.659,.469);
  for(const [s,r]of [...Y.benches,...Y.lighting,...Y.furniture,...Y.portalPosts,...Y.signs])radial(s,r,1.785,.814);
  for(const [s,r]of k.data.planting.slice(Y.trees_at)){
    radial(s,r,2.621,.481);radial(s,r,.947,.948)
  }
  for(const [s,r,t]of Y.bays){
    const f=frame([s,r],[Math.cos(t),Math.sin(t)]);
    for(const [w,d]of [[2.34,.254],[1.72,.498]])outline([f.pt(-1.65,0),f.pt(1.65,0)],w,d)
  }
  const map=paintMap(T,ao,false,true);
  map.channel=1;
  for(const m of ground){
    const p=m.geometry.attributes.position,uv=[];
    for(let j=0;j<p.count;j++)uv.push((-p.getZ(j)-x0)/size,1-(p.getX(j)-z0)/size);
    m.geometry.setAttribute('uv1',new T.Float32BufferAttribute(uv,2));
    // The paving material on the roof has no occlusion map.
    m.material=m.material.clone();m.material.aoMap=map;m.material.aoMapIntensity=.956
  }
}
