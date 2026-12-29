/* North dining complex • the south portal under the long fascia is
   independent of the east staircase and the glazed west wall. */
function buildNorthDining(k){
  const {T,Z,sector,slab,poly,box,pipe,frame,side,corners,normal,coordinate,flat,cover,
       sash,skin,glass,rim,caption,textTile,panel,random,sheet}=k;
  const b=Z.houses.find(a=>a.key==='northFood'),g={type:'Polygon',coordinates:b.coords};
  const apricot=0xda916e,marl=0xbc765b,red=0x914f3e,cream=0xe8dbc3,grout=0xe0d3bb,
        grey=0x9a9990,iron=0x47514f,dark=0x493835,stone=0x998f7d;
  sector('09 / north hall staggered roof');
  const h=b.height;
  poly(b.attic,b.crown-h,0xc07b5b,h);
  slab(g,h+.332,'mica',5.36);
  slab(b.attic,b.crown+.018,'pearl',5.64);
  function faced(f,u,z,w,H,d=.05){
    skin(f,u,d,z,w,H,'white',apricot,2.963);
    for(let a=z+.17;a<z+H-.1;a+=3.22)flat(f,u,d+.021,a,w,.111,0xae6d53)
  }
  function grille(f,u,d,y,w,H,l=8){
    flat(f,u,d,y,w,H,0x434845);
    for(let a=0;a<l;a++)flat(f,u,d+.029,y+H*a/l,w,H/l*.37,0x99998b);
    for(const x of [-w/2,0,w/2])flat(f,u+x,d+.041,y,.056,H,0x858a82)
  }
  function quarry(f,x,d,y,w,H){
    skin(f,x,d,y,w,H,'slate',0xb9b0a4,3.36);
    const rows=Math.round(H/.341),cols=Math.ceil(w/1.42),l=w/cols;
    for(let j=0;j<rows;j++){
      const z=y+H*j/rows+.018;
      for(let i=0;i<=cols;i++){
        const lo=Math.max(0,(i-(j%2?.44:0))*l);
        const hi=Math.min(w,(i+1-(j%2?.44:0))*l);
        if(lo>hi-.077)continue;
        const tone=[0x8e8982,0x9c968c,0x968f84,0xa6a096,0x918b82][Math.floor(random()*5)];
        cover(f,x-w*.5+(lo+hi)/2,d+.002,z,hi-lo-.024,H/rows-.031,.036+random()*.042,tone,0x776f65,0xb9b1a3)
      }
    }
  }
  function glazing(f,x,d,y,w,H,n,m){
    glass(f,x,d,y,w,H,n,m,{bar:.091,c:0xa39f97,continuous:true,mirror:.514});
    for(let j=0;j<=m;j++)f.B(x,d+.099,y+j*H/m,w+.074,.195,.084,0xadada8);
    for(let i=0;i<=n;i+=2)f.B(x-w/2+i*w/n,d+.101,y,.098,.206,H,0x979185)
  }
  function logo(f,x,d,y,size){
    const p=paper(220);
    p.strokeStyle='#fffef0cf';p.lineWidth=6;
    for(const r of [101,88]){
      p.beginPath();p.arc(110,110,r,0,Math.PI*2);p.stroke()
    }
    for(const u of [75,110,145]){
      p.lineWidth=7;p.beginPath();p.moveTo(u-10,69);
      p.bezierCurveTo(u-4,45,u+19,61,u+12,79);
      p.bezierCurveTo(u+7,94,u-9,92,u-12,164);p.stroke()
    }
    panel(f,'餐厅玻璃圆标',p,x,d,y,size,size)
  }
  function gate(f,x,w,level,d,claret){
    const color=claret?0x6a3d33:0x56433c;
    glass(f,x,d,level,w,3.055,6,1,{c:color,bar:.096,heavy:true,split:.771,mirror:.243});
    for(const sign of [-1,1]){
      for(const i of [.12,.36]){
        const z=x+sign*i*w;
        f.B(z,d+.203,level+.632,.042,.047,1.111,0xbb9f7c);
        for(const h of [.674,1.704])f.B(z,d+.142,level+h,.049,.166,.044,0x785e4c)
      }
      logo(f,x+sign*.42*w-.174,d+.162,level+1.239,.382)
    }
    flat(f,x,d+.148,level+.842,w,.132,0xb0b8ae);
    for(let i=0;i<7;i++)flat(f,x-.414*w+i*w*.137,d+.151,level+.909,.227,.031,0x7f2d29)
  }
  // Set-back upper volume over the three dining floors. The pale panel
  // atop each projecting bay is a screen, not another storey.
  corners(b.attic,f=>{
    const w=f.length;
    faced(f,0,h+.332,w,b.crown-h-.314,.055);
    const n=Math.max(1,Math.floor(w/4.37));
    for(let j=0;j<2;j++)for(let i=0;i<n;i++){
      const x=w*((i+.5)/n-.5),z=h+2.31+j*3.36;
      sash(f,x,.099,z,w/n*.591,1.133,3,0x745446,.554);
      if(i%3!==0){
        for(const a of [0,.63,1.22])f.B(x,.371,z+a,w/n*.63,.52,.087,0x804f3d)
      }
    }
    f.B(0,.031,b.crown-.368,w+.292,.491,.278,0xbb775b);
    f.B(0,.047,b.crown-.059,w+.344,.639,.098,cream)
  });
  for(const [x,r,l,d,t]of [[777.07,371.25,8.15,16.01,21.96],[775.99,424.18,10.03,20.04,22.95],
     [760.79,421.01,9.22,19.58,22.39]]){
    box(x,r,h+.319,l,d,t-h-.321,0xc18469);
    box(x,r,t,l+.414,d+.337,.213,0xe3ba92);
    for(const sign of [-1,1]){
      const f=frame([x+sign*l/2,r],[0,-sign]);
      for(const v of [h+1.35,h+4.45]){
        sash(f,0,.083,v,d*.664,1.144,6,0x806053,.663);
        f.B(0,.396,v+1.153,d*.696,.696,.133,0x9c5d49)
      }
    }
  }
  for(let j=0;j<5;j++){
    const r=383.19+j*5.12;
    box(767.31,r,22.062,6.03,3.91,1.021,0x9f9f92);
    for(let i=-3;i<=3;i++)box(767.31+i*.773,r,23.088,.547,3.61,.093,0x696f6a);
    box(761.89,r,22.294,1.563,4.17,.531,0xb6aea0)
  }
  for(let i=0;i<3;i++){
    pipe([763.18+i*.863,409.89,22.06],[763.18+i*.863,409.89,24.041],.293,0xa09a87);
    box(763.18+i*.863,409.89,24.062,.703,.707,.211,0xaba99c)
  }
  corners(g,(f,e)=>{
    const n=normal(f),w=f.length;
    sector('09 / North dining '+n+' '+e);
    faced(f,0,.037,w,h-.066);
    f.B(0,.127,.078,w,.276,.42,0x7b6e61);
    f.B(0,.016,h-.334,w+.397,.564,.39,0xd99c76);
    for(const y of [.45,.703,.965])flat(f,0,.081,h+y,w,.043,0xd0c5ac);
    const npost=Math.floor(w/2.85);
    for(let i=0;i<=npost;i++)f.B(w*(i/npost-.5),.074,h+.023,.047,.081,1.04,cream);
    if(n==='S'){
      // Seen looking back from the junction. Glass turns the corner above
      // the small west pier, with an offset canopy and stone to its east.
      const x=coordinate(f,764.61);
      const unit=coordinate(f,778.14);
      faced(f,unit,13.24,7.78,8.72,.08);
      glazing(f,unit,.147,.092,7.503,19.627,5,11);
      f.B(unit,.098,23.188,7.82,.378,.329,0xc78366);
      for(let i=-2;i<=2;i++)f.B(unit+1.862*i,.097,21.941,.226,.374,1.462,0xba7152);
      glazing(f,x-5.57,.162,.217,4.33,13.15,3,8);
      const end=w/2;
      const left=x-2.28,span=end-left-.235;
      quarry(f,left+span*.5,.129,.524,span,10.32);
      flat(f,left+span*.5,.164,10.853,span,.967,0x69665b);
      glazing(f,left+span*.5,.183,10.9,span,.716,7,1);
      for(let j=0;j<2;j++)for(let a=0;a<2;a++){
        const u=x+5.23+a*2.152,z=1.2+j*3.278;
        for(let r=0;r<2;r++)sash(f,u,.243,z+r*.962,1.342,.648,2,grout,.774);
        f.B(u,.322,z-.192,1.614,.34,.179,0xc9c3b2)
      }
      const cap=x-3.384;
      f.B(cap,1.209,3.556,16.67,2.566,.192,0xb17d60);
      f.B(cap,1.187,4.856,16.61,2.566,.16,apricot);
      f.B(cap,2.423,3.729,16.462,.185,1.127,0x48453f);
      for(let i=0;i<5;i++){
        f.B(cap-6.64+i*3.28,1.845,3.517,.353,.357,.047,0xf3dfb1)
      }
      const dots=paper(1210,90);dots.fillStyle='#383733';dots.fillRect(0,0,1210,90);
      dots.fillStyle='#c35b42';dots.font='bold 46px SimHei';dots.textAlign='center';
      campusType.film(dots,'北区食堂     ·     文明用餐    节约粮食',605,60);
      dots.fillStyle='#27262352';for(let j=0;j<90;j+=4)dots.fillRect(0,j,1210,1);
      for(let i=0;i<1210;i+=4)dots.fillRect(i,0,1,90);
      panel(f,'南侧电子屏',dots,cap,2.532,3.781,16.146,1.028);
      for(const u of [757.8,761.16,768.24,771.91,775.53]){
        const p=coordinate(f,u);
        f.B(p,1.912,.061,.457,.51,3.602,apricot)
      }
      gate(f,x,5.157,.213,.277,false);
      for(const y of [6.213,9.512,12.721]){
        f.B(x-10.151,.581,y,2.41,1.16,.152,0x9f654f)
      }
    }else if(n==='E'&&e===1){
      const x=coordinate(f,390.25);
      const total=coordinate(f,394.32);
      // The outdoor stair slopes toward the double-height red-framed bay.
      // The serving hatch underneath has a sill, counter and green awning.
      glazing(f,x,.088,.27,7.71,8.436,6,4);
      for(let i=-2;i<=2;i++)f.B(x+i*1.91,.298,2.887,.144,.31,5.73,0x734637);
      for(let i=0;i<=3;i++)f.B(x,.296,3.107+i*1.828,7.827,.296,.135,0x774832);
      for(let l of [-1,1])f.B(x+l*3.873,.308,.09,.465,.621,8.819,0xdbc6a8);
      f.B(x,.464,3.325,8.185,.916,.851,grout);
      caption(f,'北 区 食 堂',x,.937,3.412,3.479,.579,'#fff4db','"KaiTi","STKaiti",serif');
      gate(f,x,6.014,.222,.312,true);
      quarry(f,x+8.51,.134,.259,8.821,8.843);
      glazing(f,x+8.55,.247,5.033,6.523,3.669,4,2);
      f.B(x+8.772,.782,.139,8.56,1.409,2.772,0xaba796);
      for(let i=0;i<23;i++){
        const v=x+11.651-i*.342,y=2.847+i*.176;
        f.B(v,1.566,y,.362,2.08,.185,0xc9c4b9);
        f.B(v,2.613,y,.354,.084,.111,0xa6a498);
        if(i%3===0)for(const d of [.61,2.51])f.post(v,d,y+.136,1.114,.034,0xc7cbc6)
      }
      for(const d of [.62,2.549]){
        f.span(x+11.86,2.86,x+3.77,6.911,d,.317,.22,0x9c9c8d);
        for(const h of [.515,.856,1.238])pipe(f.pt(x+11.79,d,2.88+h),f.pt(x+3.96,d,6.921+h),.034,0xe1dfd6)
      }
      f.B(x+5.987,1.35,6.636,3.814,2.66,.272,0xb8b5a7);
      f.B(x+4.624,1.32,6.813,1.82,2.68,.106,0xbab9ae);
      for(const v of [3.811,5.129]){
        f.post(x+v,2.55,6.887,1.19,.038,0xadaea6)
      }
      for(const h of [.391,.772,1.164]){
        pipe(f.pt(x+3.831,.297,6.89+h),f.pt(x+3.831,2.55,6.89+h),.03,0xc4c6b9)
      }
      f.B(x+4.371,.419,.094,.244,.583,6.666,0xcfb499);
      f.B(x+4.86,.413,6.907,1.835,.639,2.823,0xb39573);
      glass(f,x+4.86,.784,6.934,1.64,2.394,2,1,{bar:.079,c:0x6a4c3f,mirror:.126,split:.833});
      f.B(x+12.341,1.421,.111,2.08,2.73,2.813,0xb6afa0);
      for(let i=0;i<15;i++){
        const p=x+13.04+i*.264;
        f.B(p,1.528,.097,.268,1.94,2.82-i*.18,0xb0aa9c)
      }
      f.span(x+12.899,3.812,x+16.811,1.111,2.554,.081,.08,0xcfccc0);
      const hatch=x+7.81;
      glazing(f,hatch,1.487,1.069,5.782,1.127,5,1);
      f.B(hatch,1.717,.961,5.93,.678,.141,0xb6b2a5);
      f.B(hatch,1.894,2.334,6.244,.924,.171,0x406b50);
      textTile(f,'北区便利店',hatch,2.387,2.037,2.447,.437,'#fff1d6','#346b53');
      for(let i=-2;i<=2;i++){
        const v=hatch+i*1.084;
        f.B(v,1.772,1.103,.417,.274,.087,i%2?0xd89b48:0xf9e5bb)
      }
      for(let i=0;i<12;i++){
        const p=-w/2+2.34+i*4.376;
        for(let j=0;j<3;j++){
          if(j<2&&p>x-6.1&&p<x+19.14)continue;
          sash(f,p,.116,1.76+j*4.54,2.649,j===2?1.19:1.658,3,0xb19677,.65)
        }
      }
    }else if(n==='W'){
      const x=coordinate(f,388.74);
      // The glazed stair behind Jinqin Road is not a pedestrian doorway.
      glazing(f,x,1.667,.419,18.31,9.52,9,5);
      for(let j of [-1,1]){
        const u=x+9.173*j;
        glazing(side(f.pt(u,.059),f.pt(u,1.721)),0,0,.422,1.684,9.511,1,5);
        f.B(u,.878,.129,.188,1.776,9.989,0x787e79)
      }
      for(let h of [1.011,4.965,8.62]){
        f.span(x-8.71,h,x+8.87,h+1.25,1.785,.127,.176,0xb5b9b2)
      }
      const u=coordinate(f,367.35);
      faced(f,u,12.95,9.152,9.04,.058);
      glazing(f,u+.514,.159,.083,7.625,19.71,5,11);
      // Continue the raised parapet round the return at the south-west
      // corner. Look across the walk from Mingde at the two lit ribbons.
      f.B(u+4.368,.141,.08,.333,.538,21.856,0x9b5f46);
      for(let n=0;n<3;n++)f.B(u-4.91,.097,14.67+n*2.341,1.22,.179,.287,cream);
      for(let a=0;a<=4;a++)f.B(u-4.314+2.214*a,.097,21.971,.27,.366,1.424,0xbf7854);
      f.B(u,.098,23.188,9.15,.378,.329,0xc78366);
      for(let i=0;i<16;i++){
        const p=w*((i+.5)/16-.5);
        // On a west elevation the local axis is southbound.
        if(f.pt(p,0)[1]<373.19)continue;
        for(let j=0;j<3;j++){
          if(j<2&&Math.abs(p-x)<10.55)continue;
          if(j===0&&i%3===0)grille(f,p,.114,1.011,2.63,1.16);
          else{
            const z=1.642+4.449*j;
            sash(f,p,.135,z,j===2?3.287:2.831,j===2?1.021:1.286,j===2?4:3,0x976e56,.68);
            f.B(p,.216,z-.105,3.54,.47,.126,0x9f6959);
            if(j===2&&i%4===0)f.B(p,.173,z+1.18,3.491,.465,.091,0xd8a07c)
          }
        }
      }
      for(const r of [375.47,399.34,415.42,427.74])f.post(coordinate(f,r),.202,.068,13.372,.094,0x84715f)
    }else if(n==='E'&&e===2){
      // The lower eastern return is the party wall with Zhixing No. 5.
    }else{
      const cols=Math.round(w/4.11);
      for(let i=0;i<cols;i++){
        const x=w*((i+.5)/cols-.5);
        if(e===2)continue; // party wall with Zhixing 5
        for(let j=0;j<3;j++){
          if(j===0)grille(f,x,.149,.657,2.24,1.21);
          else sash(f,x,.097,1.758+j*4.36,2.308,1.36,3,0xb3a081,.55)
        }
        if(i%2===0)f.post(x-1.56,.18,.21,13.482,.09,0x9b8474)
      }
    }
  });
  k.flush();
  northNeighbourhood(k)
}

function northNeighbourhood(k){
  const {T,Z,frame,sector,side,slab,poly,skin,box,pipe,corners,normal,coordinate,sash,glass,cover,
        flat,caption,textTile,panel,sheet,random,pick,rod}=k;
  const milk=0xf0e3ca,red=0x99253e,metal=0x878d81,ink=0x353839,sand=0xd4b48e;
  const cards=(f,u,d,y,w,h,words,background='#902a41',color='#f8e7b7',font='bold 76px Microsoft YaHei')=>{
    const ctx=paper(Math.ceil(110*w/h),111);
    ctx.fillStyle=background;ctx.fillRect(0,0,ctx.canvas.width,111);
    ctx.font=font;ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle';
    campusType.onBoard(ctx,words,ctx.canvas.width/2,55,ctx.canvas.width-23);
    panel(f,words,ctx,u,d,y,w,h)
  };
  function streetRisers(f,u,w,top=.318){
    const c=3;
    for(let i=0;i<c;i++){
      const d=.24+(c-i)*.269;
      f.B(u,d/2,.043,w,d,(top-.043)*(i+1)/c,0xb0a391);
      f.B(u,d,.018+.023+(top-.043)*(i+1)/c,w+.018,.119,.026,0xe3d7bf)
    }
  }
  function quest(f,u,d,z,w){
    const c=paper(420,483);
    c.fillStyle='#a32049';c.fillRect(0,0,420,483);
    const txt=['ZX QUEST BLOCK','知行 Q街区','QUEST FOR SELF'];
    for(let j=0;j<3;j++){
      c.fillStyle='#5d2034';c.beginPath();c.roundRect(26,26+151*j,376,130,58);c.fill();
      c.fillStyle='#f6f1e4';c.beginPath();c.roundRect(22,19+151*j,375,126,58);c.fill();
      c.fillStyle='#407c50';c.textAlign='center';c.textBaseline='middle';
      c.font=j===1?'bold 61px Microsoft YaHei':'bold 31px Georgia';
      campusType.onBoard(c,txt[j],209,86+151*j,335)
    }
    panel(f,'知行 Q街区',c,u,d,z,w,w*483/420)
  }
  // Capsule outlines on the return form a second red wall, with the
  // large title plaques confined to the face next to the entrance.
  function relief(f,x,d,z,width,side=false){
    const c=paper(side?560:230,483),W=c.canvas.width;
    c.fillStyle=side?'#8d2039':'#9c2043';c.fillRect(0,0,W,483);
    function shape(x,y,w){
      c.save();c.lineWidth=6;
      c.shadowColor='#361026';c.shadowBlur=6;c.shadowOffsetX=6;c.shadowOffsetY=8;
      c.strokeStyle='#e1c7b8';c.beginPath();c.roundRect(x,y,w,119,51);c.stroke();
      c.restore()
    }
    for(let j=0;j<3;j++){
      const n=side?j+1:1;
      for(let i=0;i<n;i++)shape(17+i*(W-20)/n,24+j*153,(W-20)/n-17)
    }
    panel(f,'Q 街区折角灯箱',c,x,d,z,width,1.811)
  }
  function fruitSign(f,w,h){
    // The storefront photograph reads 静园鲜果. The citrus halves, the fruit
    // to the left of 羊 and the leaf on 果 all have their own solid outlines.
    // Use one drawing coordinate system for the relief, without a decal.
    const c=paper(1440,342),ink=paper(1440,342),ivory='#fffaf0';
    ink.scale(3,3);ink.lineCap='round';ink.lineJoin='round';ink.strokeStyle=ink.fillStyle='white';
    const line=(path,d=6)=>{ink.lineWidth=d;ink.stroke(new Path2D(path))};
    const leaf=path=>ink.fill(new Path2D(path));
    function cast(col,key){
      campusType.script(c,col,ink,'jing-fruit-'+key);
      ink.clearRect(0,0,480,114)
    }
    line('M13 39 Q3 18 18 16 L53 16 Q71 16 60 32 L20 91 Q-2 69 23 57 Q40 46 54 61 C77 84 47 111 26 97 L64 41',5);
    line('M14 37 Q13 24 22 24 H52 L37 46 M38 86 L54 91 M41 84 L43 96',3.3);
    leaf('M39 50 Q21 44 24 30 Q37 32 39 50 M39 77 L52 64 Q61 75 55 84Z');
    // Two traditional serif characters and two rounded, hand-cut ones.
    ink.font='bold 98px SimSun, "Songti SC", serif';ink.textBaseline='middle';ink.textAlign='center';
    ink.fillText('静',137,63,98);ink.fillText('园',237,63,97);
    line('M312 16 V23 H334 L323 40 M306 95 H341 M354 16 L357 26 M379 16 L376 26 M348 34 H385 M351 55 H382 M346 76 H387 M367 36 V97',7);
    line('M399 22 H462 V55 H399 Z M400 38 H462 M430 24 V97 M394 68 H468 M418 69 Q409 86 394 95',7);
    leaf('M444 73 Q465 73 468 101 Q445 95 444 73');
    cast(ivory,'ivory-v1');
    ink.beginPath();ink.ellipse(318.5,60,23,22,-.3,0,2*Math.PI);ink.fill();
    cast('#ffe88e','citrus-v1');
    const sign=panel(f,'静园鲜果',c,-.055,1.283,h-.373,4.025,.956);
    sign.userData.inscription='静园鲜果'
  }
  function fruit(f,w,h){
    const S=0x8c2838;
    f.B(0,.112,.031,w,.296,h,0x6e1f2b);
    f.B(0,.292,.716,w-.35,.205,2.04,0x363e3b);
    for(let j=0;j<12;j++)flat(f,(j-5.5)*.43,.409,1.742,.046,.917,0x615f57);
    const bands=[0x697345,0x294a36,0x493925];
    for(let j=0;j<3;j++)for(let l=0;l<11;l++){
      const x=.264+l*.197;
      f.B(x,.484,1.969+j*.19,.184,.119,.174,bands[(l*j+2*l+j)%3])
    }
    for(const s of [-1,1]){
      f.B(s*(w*.5-.176),.249,.043,.371,.667,h,S);
      f.B(s*(w*.5-.051),1.226,.041,.068,.069,h+.185,S);
      f.B(s*(w*.5-.054),.711,h-.086,.069,1.173,.082,S);
      pipe(f.pt(s*(w*.5-.048),.518,h-.742),f.pt(s*(w*.5-.051),1.134,h-.264),.028,S)
    }
    f.B(0,.687,h-.387,w+.09,1.104,.126,0xb7bdb2);
    f.B(0,1.18,h-.368,w,.166,.952,0x9e3048);
    f.B(0,1.18,h+.715,w+.176,.085,.092,0xa62c46);
    for(const i of [-1,1]){
      f.B(i*(w/2-.051),1.226,h+.182,.068,.069,.536,S);
      f.B(i*(w/2-.27),.773,.042,.432,.797,.34,0x80522e);
      for(let j=0;j<6;j++)f.B(i*(w/2-.27)+.064*(j-2.5),1.178,.056,.049,.034,.325,0xb17b45);
      for(let j=0;j<7;j++){
        const p=f.pt(i*(w/2-.27)+.09*Math.sin(j*2.27),.49+j*.091,.41+.034*Math.cos(j*2.3));
        k.push(k.round,j%2?0x42653a:0x557d39,[p[1],p[2],-p[0]],[.121,.114,.13])
      }
    }
    fruitSign(f,w,h);
    // Narrow mullions and a strip light above the clear vinyl curtain.
    for(let i=-4;i<=4;i++){
      f.B(i*(w-.06)/8,.741,h-.428,.043,1.09,.079,0x6f6971);
      if(i<4)f.B((i+.5)*(w-.06)/8,1.203,h-.476,(w-.1)/8,.05,.033,0xb99b8b)
    }
    const u=-.866;
    // Translucent strips hang from a single lintel across the opening.
    // Separate floor, shelves and overhead lights are just visible behind.
    const passage=paper(350,526),p=passage;
    const wall=p.createLinearGradient(0,0,0,510);
    wall.addColorStop(0,'#575e59');wall.addColorStop(.35,'#7d9489');
    wall.addColorStop(.52,'#485c5d');wall.addColorStop(1,'#cdc4b1');
    p.fillStyle=wall;p.fillRect(0,0,350,526);
    for(let j=0;j<9;j++){
      const t=1/(1+j*.397),h=246-221*t;
      p.fillStyle=j%2?'#e5e5d8':'#fff4cc';p.fillRect(171-116*t,h,215*t,6.8*t);
      for(const d of [-1,1]){
        const x=169+d*154*t,b=h+11*t;
        p.fillStyle='#454b42';p.fillRect(x,b,9*t,425*t);
        for(let a=0;a<6;a++){
          p.fillStyle=['#7a7526','#885537','#7b8938','#6c8639','#405b37','#868177'][(a+j)%6];
          p.fillRect(x-11*t,b+56*t*a,53*t,40*t);
          p.fillStyle='#bdcaad';p.fillRect(x-12*t,b+(a*56+40)*t,56*t,4*t)
        }
      }
    }
    panel(f,'静园·软帘后',passage,u,.421,.119,1.538,2.508);
    for(let i=0;i<10;i++){
      const x=u+(i-4.5)*.154;
      // Stagger the outside flaps to leave a small opening at the centre.
      const dz=.104+.054*Math.cos(i*2.11);
      f.pane(x,.523,dz,.152,2.62-dz,false,0,.115);
      flat(f,x+.07,.541,dz,.009,2.62-dz,0xb6bfbb)
    }
    flat(f,u,.549,2.61,1.597,.089,metal);
    // Displays behind the canopy, grouped by crate.
    for(const [x,W] of [[1.366,2.76],[-2.23,1.10]]){
      for(let j=0;j<3;j++){
        const y=.766+j*.467;
        f.B(x,.558,y,W,.248,.075,0x6f9141);
        for(let i=0;i<Math.floor(W/.15);i++){
          const c=[[0xcad452,0x86a43c,0xa6c148],[0xe99428,0xfac359,0xf3b329],[0xc03e2b,0xd74636,0xe37327]][j][(i+2*j)%3],s=x-W/2+.102+.149*i;
          const a=f.pt(s,.532,y+.178+random()*.043);
          k.push(k.round,c,[a[1],a[2],-a[0]],[.085,.11,.077]);
          if(i%4===0){
            f.B(s,.719,y+.041,.289,.039,.186,0xf1e7b0);
            flat(f,s,.741,y+.122,.212,.048,0xb33e20);
            flat(f,s,.742,y+.181,.111,.022,0xbd9540)
          }
        }
      }
      for(let i=0;i<=Math.round(W/.61);i++)f.B(x+W*(i/Math.round(W/.61)-.5),.722,.728,.04,.05,2.071,metal)
    }
    f.B(0,.668,2.646,w-.2,.137,.173,ink);
    for(let i=0;i<4;i++)f.B((i-1.5)*1.24,.883,2.719,.946,.097,.058,0xfff4b9)
  }
  function qHall(f,w,h,east){
    const left=east?-1:1;
    f.B(0,.168,.061,w,.422,h,0xc7b698);
    for(let j=0;j<4;j++)flat(f,0,.386,.772+.686*j,w,.024,0x917d6c);
    glass(f,left*1.634,.493,.313,1.918,2.517,2,1,{c:ink,bar:.073,mirror:.168,heavy:true,split:.811});
    streetRisers(f,left*1.56,2.22);
    const x=-left*.865;
    f.B(x,.485,.893,2.812,.341,1.889,0x972443);
    f.B(x,.464,.288,2.814,.366,.62,0xddd2bd);
    quest(f,x-left*.458,.681,.934,1.59);
    for(let j=0;j<3;j++){
      f.B(x+left*.389,.686,.923+j*.613,.091,.042,.632,0xbda58b)
    }
    relief(f,x+left*.863,.701,.934,.851);
    for(let i=-2;i<=2;i++)f.B(x+.544*i,.651,.333,.017,.039,.535,0xcabca3);
    f.B(0,.629,h-.674,w+.345,1.244,.803,milk);
    f.B(0,1.284,h-.57,w+.053,.124,.456,0x812234);
    cards(f,0,1.359,h-.535,w-.252,.394,'学生生活服务区   Students’ Service Counter','#822234','#e8b976','bold 61px Microsoft YaHei');
    f.B(0,.768,h+.126,w+.562,1.528,.148,0xf4e4c5);
    for(let j=-3;j<=3;j++)f.B(.669*j,1.013,h-.697,.086,.089,.031,0xffefd3)
  }
  for(const o of Z.low){
    const {key,xy:[x,y],size:[w,d,h],face}=o,central=key.startsWith('q');
    sector('09 / '+key);
    const tone=central?0xceab80:key==='hot'?0xb58870:red;
    box(x,y,.041,w,d,h-.041,tone);
    box(x,y,h,w+.249,d+.281,.141,0xd3c8b7);
    for(const [a,b,W] of [[[x+w/2,y],[0,-1],d],[[x-w/2,y],[0,1],d],[[x,y+d/2],[1,0],w],[[x,y-d/2],[-1,0],w]]){
      const f={...frame(a,b,W),u:b},front=normal(f)===face;
      if(front&&key==='fruit')fruit(f,W,h);
      else if(front&&central)qHall(f,W,h,key==='qEast');
      else if(front){
        skin(f,0,.071,.1,W,h-.1,'kiln',0xf9edd4,3.11);
        for(const x of [-4.92,-3.1,3.14,4.94])sash(f,x,.14,.983,1.713,1.346,3,0xe8e2d8);
        glass(f,0,.132,.119,3.23,2.518,4,1,{c:0xc0c4b9,heavy:true,door:true,bar:.084,split:.79});
        f.B(0,.414,2.573,W+.137,.847,.529,0xeeeadc);
        textTile(f,'知行区开水房',0,.871,2.561,2.839,.555,'#f6f6e9','#8d2824');
        for(let i=0;i<4;i++){
          const x=2.697+i*.273;
          f.post(x,.57,.113,.46,.115,[0x9c3857,0x637e93,0xc18b45,0xb7593e][i]);
          f.post(x,.57,.559,.091,.073,metal)
        }
      }else{
        skin(f,0,.083,.065,W,h-.067,central?'tufa':key==='hot'?'kiln':'mica',key==='fruit'?0x953f48:0xffffff,3.11);
        if(central&&normal(f)===(key==='qWest'?'W':'E')){
          f.B(0,.111,2.951,W+.029,.481,.635,milk);
          f.B(0,.153,.924,W-.53,.416,1.794,0x9e2242);
          relief(f,0,.385,.914,W-.603,true);
          f.B(0,.201,.333,W-.519,.373,.576,0xdac9ad);
          f.B(0,.339,3.112,W,.155,.414,0x7b2233);
          f.B(0,.312,h+.121,W+.609,.706,.148,0xf4e4c5)
        }else if(key==='fruit'&&W>8.1){
          glass(f,0,.159,.94,W-1.27,1.801,10,1,{c:metal,bar:.079,mirror:.242});
          f.B(0,.148,2.653,W+.08,.253,.302,red)
        }
      }
    }
  }
  const shed=Z.houses.find(a=>a.key==='parcels');
  const booth=Z.houses.find(a=>a.key==='service');
  for(const b of [shed,booth]){
    const g={type:'Polygon',coordinates:b.coords},sf=b===shed;
    sector('09 / '+b.key);
    slab(g,b.height+.325,'pearl',4.91);
    corners(g,(f,e)=>{
      const w=f.length,s=normal(f);
      skin(f,0,.034,.072,w,b.height-.068,'mica',sf?0x978f8c:0xfff3dd);
      f.B(0,.17,.086,w+.12,.434,.323,0xbab2a4);
      f.B(0,.274,b.height-.297,w+.082,.703,.219,0xe2dad0);
      if(!sf){
        if(s==='S'||s==='E')for(let i=0;i<3;i++)sash(f,(i-1)*w/3.5,.079,1.227,1.616,1.438);
        return
      }
      if(s!=='S')return;
      const x=coordinate(f,718.62);
      f.B(x,.368,3.36,17.891,.386,.902,0x44433d);
      for(let j=0;j<6;j++)f.B(x,.602,3.407+j*.147,17.921,.047,.047,0x747368);
      f.B(x,.598,3.381,17.92,.055,.081,0xc22c2b);
      caption(f,'中国人民大学快递服务中心',x+2.18,.662,3.496,8.152,.527,'#f9efdb');
      caption(f,'SF   顺丰',x-6.04,.664,3.437,3.16,.685);
      for(let i=0;i<23;i++){
        const a=(i-11)*3.351;
        if(Math.abs(x-a)<8.23||i===1||i===20){
          f.B(a,.193,.073,2.03,.235,.181,0xd4c6ad);
          flat(f,a,.147,.236,1.693,2.36,0x7e684b);
          flat(f,a,.163,1.297,1.69,1.069,0xad997d);
          flat(f,a,.173,2.263,1.648,.105,0xf9eabd);
          for(let l=0;l<3;l++){
            flat(f,a,.183,1.21+l*.342,1.63,.042,0x464f58);
            for(let u=0;u<5;u++){
              const p=a-.617+u*.314;
              const z=1.254+l*.342;
              flat(f,p,.191,z,.281,.137+random()*.145,pick([0xae773c,0x806a45,0xbe8440,0xd4aa7b,0xd1c5b5]));
              flat(f,p+.057,.201,z+.055,.105,.067,0xdcd4b8)
            }
          }
          for(let m of [-1,1])f.B(a+m*.857,.144,.235,.064,.348,2.511,0xd9d2c0);
          glass(f,a,.187,2.462,1.705,.404,1,1,{c:0xb5b7b2,bar:.058});
          f.B(a,.211,.229,1.565,.179,.683,0xbb9362);
          for(let j=-1;j<=1;j++){
            f.B(a+.498*j,.18,.931,.448,.264,.24,0xc49c66);
            flat(f,a+.498*j,.322,.992,.198,.11,0xd4d3c4)
          }
          // Open leaves stop at the threshold. Keep the lane free.
          for(const sign of [-1,1]){
            const q=side(f.pt(a+.885*sign,.154),f.pt(a+sign*1.253,.564));
            glass(q,0,.01,.256,q.length,2.132,1,1,{bar:.045,c:0xc0c1b7,mirror:.385});
            flat(q,0,.097,1.27,q.length,.051,0x43a2c1)
          }
        }else{
          const tint=i%4===0?0xb9944a:i%3===0?0x546a85:0x667b6c;
          f.B(a,.134,.224,3.242,.359,2.641,tint);
          for(let j=0;j<5;j++)for(let l=0;l<6;l++){
            const u=a+(l-2.5)*.509,z=.318+j*.445;
            flat(f,u,.334,z,.484,.423,0xd3d4c8);
            flat(f,u+.154,.343,z+.18,.075,.044,0x5f6466)
          }
          f.B(a,.318,2.597,3.28,.318,.292,tint)
        }
      }
    })
  }
  k.flush()
}
