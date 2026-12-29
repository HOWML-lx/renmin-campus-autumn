/* Four-sided street blocks, from the Youth Apartments to the pool.
   The high-rise buildings have their own window grids, returns, railings and
   roofs. Entrances are cut only on the edges present in the ground plan. */
function buildYouyiHalls(k){
  const {H,block,sector,normal,entries,stepFor,edgeOf,geom,corners,stucco,skin,flat,glass,slab,pipe,
    rim,side,shift,sash,cap,condenser,down,frame,faceOf,rand,choice,caption,plaque,
    steel,charcoal,alum,black,cream}=k;
  const white=0xe0ded0,pearl=0xb6b7af,zinc=0x768180,clay=0xa15a42,claret=0x743b30;
  const accent=0x88362a;
  const line=(f,u,y,w,c=white,d=.187,b=.083,h=.117)=>cap(f,u,d-b,y,w,h,b,c,0x8a867b,c);
  const shades=[0xb6b8b2,0xe3dfd0,0xb7bdc0,0x74817f,0x9ea7a1];
  const wall=(h,f,j,style,c,repeat=4.2,start=0)=>{
    stucco(h,f,j,.036,start,h.height-start,c,style,repeat);
    if(start===0)stucco(h,f,j,.078,.059,.516,0xceccc5,'mica',3.47)
  };
  const clear=(h,f,i,x,w,y)=>y>h.lintel||!entries(h.key).some(e=>e.edge===i&&Math.abs(x-e.offset)<(w+e.opening)*.5+.46);
  function roof(h,axis=0,skin='pearl',cfg={}){
    const {mark=0,vent=true,lantern=false,recess=1}=cfg,g=geom(h);
    sector('11 / '+h.key+' / parapets');
    slab(g,h.height+.019,skin,5.67,0xcdcbc4);
    corners(g,f=>{
      f.B(0,.016,h.height-.176,f.length+.086,.259,.369,0xa29a8a);
      f.B(0,.049,h.height+.193,f.length+.234,.354,.081,0xd1ccbc)
    });
    const front=edgeOf(h,axis),p=front.length,z=h.height;
    const width=Math.min(9.34,p*.27),room=h.crown-z;
    if(room>.82){
      const m=shift(front,mark,-5.76*recess);
      m.B(0,0,z,width,4.43,room-.126,h.tone);
      m.B(0,0,h.crown-.147,width+.331,4.68,.147,0xdad8c9);
      m.B(0,0,h.crown-.061,width-.36,4.11,.063,0xb1aea2);
      for(let j=-1;j<=1;j++)flat(m,j*width*.312,2.254,z+.34,width*.192,room-.651,0x575b58);
      if(lantern)for(let j=0;j<=5;j++)m.B(width*(j/5-.5),0,h.crown,.035,.043,.538,steel)
    }
    if(vent){
      const n=Math.floor(p/4.37);
      for(let j=0;j<n;j++){
        const u=p*((j+.5)/n-.5);
        if(Math.abs(u-mark)<width*.5+1.1||rand()<.26)continue;
        const d=-2.4-rand()*1.51;
        front.B(u,d,z,1.33,1.6,.496,0x97958b);
        front.B(u,d,z+.464,1.455,1.73,.094,0xccc5b8);
        front.B(u,d,z+.558,1.267,1.554,.024,0x505a5b);
        for(let a=-3;a<=3;a++)front.B(u+a*.16,d,z+.587,.046,1.554,.033,steel)
      }
    }
  }
  // White bands, shallow floor plates, a warm stripe and separate
  // air-conditioner racks along the long north and south walls.
  const Y=block.youth;
  sector('11 / youth / balconies and stairwells');
  corners(geom(Y),(f,j)=>{
    const N=normal(f),long=f.length>60,step=3.053;
    wall(Y,f,j,'white',0xeddfcd,4.24);
    if(f.length<3.93)return;
    const n=long?N==='N'?28:27:2,p=(f.length-.722)/n;
    if(long){
      for(let i=0;i<=n;i+=7)f.B((i-n/2)*p,.103,.63,.327,.291,Y.height-.812,white);
      for(let t=0;t<8;t++){
        const y=3.71+step*t;
        line(f,0,y-.36,f.length,0xcc907b,.335,.224,.361);
        line(f,0,y+.1,f.length,0xe3d5bc,.411,.288,.128)
      }
      line(f,0,Y.height-.533,f.length+.32,0xc5846c,.38,.481,.32)
    }else{
      f.B(0,.042,.529,.412,.167,Y.height-.537,0xc09987);
      down(f,f.length/2-.351,Y.height-.31,.347)
    }
    for(let i=0;i<n;i++){
      const u=p*(i-(n-1)/2),open=long&&i%7===4;
      for(let t=0;t<9;t++){
        const z=t===0?1.096:4.354+(t-1)*step,w=open?1.28:Math.min(2.24,p*.627);
        if(!clear(Y,f,j,u,w,z))continue;
        sash(f,u,.116,z,w,t===0?1.86:1.754,open?2:3,{c:t<3?0x616f72:pearl,lip:.102,trim:0x8a7664,
             split:.744,grate:!t&&i%3===0,open:t>0&&rand()<.093?.14:0});
        if(open&&t>0){
          for(let a=-3;a<=3;a++)flat(f,u+a*.162,.361,z-.36,.047,2.26,0xf3ead4)
        }else if(long&&t>0&&i%2===0&&rand()>.19){
          condenser(f,u+1.354,.181,z-.491,t>3)
        }
      }
      if(i%7===2)down(f,u-p/2,Y.height,.411)
    }
  });
  const yf=faceOf(entries(Y.key)[0]);
  for(const q of [-1,1]){
    yf.B(2.579*q,.201,.093,.39,.473,3.423,0xab7862);
    yf.B(2.583*q,.263,.081,.449,.554,.597,0x716562);
    yf.B(3.412*q,.14,1.13,.992,.167,1.51,0x344e4a);
    flat(yf,3.412*q,.23,1.23,.862,1.27,0xe5e1cf);
    for(let i=0;i<11;i++)flat(yf,3.412*q,.25,1.38+i*.076,.56+rand()*.209,.022,zinc)
  }
  yf.B(0,2.676,3.159,6.827,.142,.647,accent);
  caption(yf,'青 年 公 寓',0,2.767,3.213,2.71,.522,'#f6e4bc','KaiTi,serif');
  roof(Y,0,'pearl',{lantern:true});
  // The exchange centre sits back from its corner block. Keep the eastern
  // windows away from the internal corner rather than spanning the notch.
  const I=block.icc;
  sector('11 / icc / corner wing');
  corners(geom(I),(f,j)=>{
    const N=normal(f),end=N==='E'||N==='W';
    wall(I,f,j,'pearl',0xfffbea,5.127);
    if(f.length<3)return;
    const n=end?f.length>24?7:3:Math.round(f.length/3.69),p=(f.length-1.26)/n;
    for(let i=0;i<n;i++){
      const x=p*(i-(n-1)/2),stair=end&&Math.abs(i-(n-1)/2)<.53;
      if(stair){
        cap(f,x,.067,3.872,1.822,I.height-4.71,.218,0x798585);
        glass(f,x,.328,4.131,1.42,I.height-5.46,2,11,{c:alum,mirror:.349});
        for(let a=1;a<11;a++)flat(f,x,.436,4.06+a*3.105,1.709,.532,0x9faaaa)
      }
      for(let j0=0;j0<12;j0++){
        const base=j0===0?1.02:5.263+(j0-1)*3.113;
        const w=end?1.312:p*.677;
        if(j0&&stair||!clear(I,f,j,x,w,base))continue;
        if(j0===0&&j<=2)glass(f,x,.116,.696,p-.476,2.954,3,1,{bar:.086,c:0x465258,split:.695,mirror:.338});
        else{
          sash(f,x,.103,base,w,j0?1.66:2.223,end?1:3,{c:0x646f70,split:.65,lip:.116,trim:0x817e72});
          if(j0&&j===4&&rand()<.49)condenser(f,x+.81,.153,base-.568,true)
        }
      }
      if(!end&&i%5===0)f.B(x-p*.5,.16,4.539,.176,.252,34.623,0xe4ded1)
    }
    if(!end)for(let i=1;i<12;i++)line(f,0,4.183+(i-1)*3.113,f.length+.01,i%3?0xadaca2:0xd8d7cc,.22,.199,.11);
    line(f,0,I.height-.894,f.length,0xa8a698,.278,.274,.266)
  });
  const ic=faceOf(entries(I.key)[0]);
  for(const q of [-1,1]){
    ic.B(q*3.83,1.861,.052,.618,.666,4.282,0xaaa18e);
    ic.B(q*3.83,1.861,.046,.761,.817,.573,0x827b6d)
  }
  ic.B(0,3.213,3.879,10.49,.127,.651,charcoal);
  caption(ic,'国 际 文 化 交 流 中 心',0,3.297,4.059,6.74,.444,'#f1dfba');
  caption(ic,'INTERNATIONAL  CULTURAL  EXCHANGE  CENTER',0,3.298,3.922,5.94,.161,'#dccca8','Georgia');
  roof(I,0,'pearl',{lantern:true});
  // Dongfeng 1. Dark horizontal balcony recesses between pale stone
  // end piers, large screens at the stairwells, a setback above the lobby.
  const A=block.df1;
  sector('11 / df1 / dormitory balconies');
  corners(geom(A),(f,j)=>{
    const axial=j%2===0,L=f.length,n=axial?10:6,N=normal(f);
    wall(A,f,j,'marble',0xf6eada,4.11);
    const width=L-(axial?2.25:4.728),p=width/n;
    for(const q of [-1,1]){
      const x=q*(L/2-(axial?.553:1.16));
      f.B(x,.154,.228,axial?1.09:2.312,.334,A.height-.248,0xcfc2a8);
      if(!axial){
        for(let i=0;i<59;i++)flat(f,x,.339,4.696+i*.604,1.066,.247,0x857d6f);
        for(let i=-2;i<=2;i++)f.B(x+i*.26,.359,4.571,.079,.129,35.473,0xe4ddcb)
      }
    }
    for(let t=0;t<13;t++){
      const y=t?4.811+(t-1)*3.038:.751,bay=t>1&&axial;
      if(bay)flat(f,0,.114,y-.367,width,2.991,0x4b5150);
      for(let i=0;i<n;i++){
        const x=p*(i-(n-1)/2);
        if(!clear(A,f,j,x,p*.658,y))continue;
        if(t===0&&j===0&&(Math.abs(x)>12.6))continue;
        if(bay){
          const tint=choice([0x7f8782,0xa6aaa0,0x727b77]);
          glass(f,x,.137,y+.014,p-.339,2.371,3,1,{split:.716,mirror:.317,c:alum,bar:.062});
          flat(f,x,.234,y-.273,p-.177,.636,tint);
          if(t<6&&i%4===1)condenser(f,x+.6,.17,y+.061,true)
        }else sash(f,x,.141,y+.31,p*.666,1.817,3,{c:alum,lip:.13,mirror:.282,split:.623})
      }
      if(bay){
        f.B(0,.442,y-.522,width+.455,.763,.178,0xafa798);
        line(f,0,y-.533,width+.46,0x656560,.846,.103,.156);
        for(const z of [.068,.542])f.B(0,.765,y+z,width+.162,.058,.058,steel);
        for(let j0=0;j0<72;j0++)flat(f,width*(j0/72-.5),.788,y-.299,.027,.842,zinc)
      }else line(f,0,y+2.447,L,0xd2c5ab,.272,.248,.17)
    }
    line(f,0,A.height-.59,L+.35,0xd7caae,.42,.474,.601)
  });
  const df=faceOf(entries('df1')[0]);
  df.B(0,.25,3.898,12.273,.469,.945,0xd2c4ae);
  for(const q of [-1,1]){
    df.B(q*3.119,.247,.137,.468,.477,3.86,0xa14937);
    df.B(q*2.988,.351,.079,.566,.524,.816,0x777468)
  }
  roof(A,0,'marble',{recess:1.78});
  // East door on the low return, four brick storeys along Youyi Road.
  const B=block.df2,high=H.df2.top,low=H.df2.rear;
  sector('11 / df2 / two-storey entrance');
  const east=faceOf(entries(B.key)[0]);
  stucco(B,edgeOf(B,1),1,.046,.016,H.df2.sideHeight,0xfff1ee,'kiln');
  stucco(B,edgeOf(B,1),1,.09,.046,.438,0xceccc7,'pearl');
  for(const q of [-1,1]){
    const u=q*2.6;
    sash(east,u,.136,1.13,1.249,1.943,q===-1?1:2,{lip:.089,trim:0x6a6052,c:zinc,split:0});
    east.B(q*1.036,.128,.106,.371,.393,3.128,0xd8d6c9);
    east.B(q*.994,.203,.077,.408,.441,.217,0xc4c4ba)
  }
  for(const x of [-2.643,-.873,.873,2.644])
    sash(east,x,.111,4.482,1.196,1.529,2,{split:0,trim:zinc,lip:.049,c:charcoal});
  line(east,0,4.386,6.935,0xe2dfce,.282,.178,.132);
  for(const v of [1.968,2.912])condenser(east,4.161,.116,v);
  condenser(east,1.63,.08,3.598);
  for(const [a,b]of [[-4.99,-2.14],[-2.14,1.58],[1.58,4.91]])
    pipe(east.pt(a,.221,3.469),east.pt(b,.223,3.468+a*.009),.039,0x3c3531);
  for(const x of [-1.057,-.416,.416,1.057])east.B(x,1.116,3.044,.054,.037,.819,black);
  east.B(0,1.101,3.094,2.907,.044,.067,black);
  // Freestanding bronze lettering, supported on the concrete canopy.
  caption(east,'东 风 二 楼',0,1.181,3.138,2.818,.778,'#60462b','KaiTi,serif');
  caption(east,'东 风 二 楼',-.013,1.196,3.165,2.818,.778,'#bf9453','KaiTi,serif');
  east.B(-1.698,.119,1.639,.718,.071,.365,white);
  for(let i=0;i<4;i++)flat(east,-1.698,.162,1.714+i*.049,.417,.012,zinc);
  flat(east,-2.61,.336,1.211,.428,1.741,0x675835);
  [...'图文快印'].forEach((s,i)=>caption(east,s,-2.61,.356,2.512-i*.384,.387,.407,'#e5c751'));
  for(const [g,h]of [[low,H.df2.sideHeight],[high,B.height]]){
    slab(g,h+.027,'pearl',4.69);
    corners(g,(f,i)=>{
      const lowPart=g===low,n=normal(f),L=f.length;
      f.B(0,.081,h-.127,L+.162,.456,.311,0xe0dfd5);
      f.B(0,.105,h+.138,L+.378,.569,.088,0x665a4f);
      if(lowPart&&(i===0||i===2)||L<.316)return;
      const base=!lowPart&&i===6?H.df2.sideHeight:0;
      skin(f,0,.053,base,L,h-base,'kiln',0xffefec,3.16);
      if(!base)line(f,0,.053,L,0xbdb7ab,.11,.088,.462);
      const count=Math.round((L-.46)/(n==='N'?3.295:3.613)),pitch=(L-.737)/count;
      for(let t=base?2:0;t<(lowPart?2:4);t++){
        const y=1.151+t*3.314;
        if(t)line(f,0,y-1.157,L+.142,0xb5b8b5,.258,.201,.186);
        for(let i=0;i<count;i++){
          const x=(i-(count-1)/2)*pitch;
          // The white box windows at the end of this street belong
          // to Minyuan across the lane. Continue brickwork to the corner.
          sash(f,x,.115,y,Math.min(1.624,pitch*.59),1.824,2,{split:0,lip:.101,trim:0x805d51,
            c:choice([0x656e6e,0x515c61,0x929791]),mirror:.273,open:t>0&&rand()<.22?.113:0});
          if(i%3!==0&&t)condenser(f,x+1.09,.153,y-.912,false);
          if(!t&&i%4===1)condenser(f,x+1.13,.169,y+1.06,false);
          if(i%4===1&&t===0)down(f,x-pitch*.5,h,.319)
        }
      }
      if(!lowPart&&n==='N'){
        for(let j=0;j<4;j++)f.B((j/3-.5)*L,.223,.043,.282,.249,h-.149,0xbabbb2);
      }
    })
  }
  // The courtyard rooms use shorter windows than the residence towers.
  // Return walls, rising service pipes and air conditioners are staggered.
  for(const name of ['df3','expert']){
    const h=block[name],df=name==='df3',classic=name==='expert';
    const style=df?'kiln':'marble';
    const tint=df?0xffeee8:0xfffaef;
    const step=(h.height-.62)/h.floors;
    sector('11 / '+name+' / courtyard elevations');
    corners(geom(h),(f,j)=>{
      const N=normal(f),L=f.length,front=N==='N',end=N==='W'||N==='E';
      wall(h,f,j,style,tint,df?3.97:3.84);
      const n=Math.max(2,Math.round((L-.689)/(end?5.82:3.282)));
      const p=(L-(end?2.114:1.261))/n;
      for(let i=0;i<n;i++){
        const x=(i-(n-1)*.5)*p,core=end&&i===0;
        if(i>0&&(i%5===0||classic&&i===2))down(f,x-p/2,h.height-.11,.311);
        for(let j0=0;j0<h.floors;j0++){
          const y=step*j0+.901+(core?.138:0),w=core?1.012:end?1.449:
            classic?1.939:Math.min(p*.527,1.714);
          if(!clear(h,f,j,x,w,y))continue;
          sash(f,x,.126,y,w,1.694,core?1:classic?3:2,{
            c:choice(shades),lip:classic?.139:.105,trim:df?0x845e54:0x866d59,
            grate:j0===0&&!front,split:df?.678:.731,open:rand()<.102?.141:0});
          if(classic&&front&&j0>0){
            f.B(x,.31,y-.476,w+.47,.65,.173,0xcfc6b2);
            for(const z of [y-.314,y+.383])f.B(x,.602,z,w+.237,.042,.051,zinc);
            for(let m=-6;m<=6;m++)flat(f,x+m*.164,.622,y-.386,.025,.813,zinc)
          }else if(i%3&&j0>0&&!end&&rand()<.791)
            condenser(f,x+w*.477,.174,y-.703,j0>3)
        }
      }
      for(let j0=1;j0<h.floors;j0++){
        if(j0===1||j0===h.floors-1||!classic)line(f,0,j0*step-.078,L+.195,classic?white:0xb9b3a8,.252,.187,.144)
      }
      line(f,0,h.height-.496,L+.241,white,.336,.268,.319);
      down(f,L/2-.37,h.height,.346)
    });
    const e=entries(name)[0],f=faceOf(e);
    const [label,english]=df?['东风三楼','DONGFENG 3']:['专家楼','EXPERTS RESIDENCE'];
    // Mount on the narrow masonry strip before the first window.
    plaque(f,df?2.394:2.516,df?1.632:1.575,label,english,df?.435:.634,.188);
    for(const q of [-1,1]){
      const x=q*(e.opening/2+.187);
      f.B(x,.247,.11,.337,.497,h.lintel-.138,0xcecabd);
      f.B(x,.288,.048,.434,.587,.453,zinc)
    }
    if(df){
      f.B(0,2.017,3.119,3.415,.119,.706,0x694131);
      caption(f,'东 风 三 楼',0,2.098,3.212,2.611,.553,'#f8dfaa','KaiTi,serif')
    }
    roof(h,e.edge,'pearl',{mark:df?-9.546:0,recess:1.069})
  }
  // Quiet service yard. No public entrances have been inferred here.
  for(const name of ['service','power','heat']){
    const h=block[name],tall=name==='heat';
    sector('11 / '+name+' / services');
    corners(geom(h),(f,j)=>{
      const L=f.length,n=Math.max(2,Math.round(L/4.05)),p=(L-.316)/n;
      wall(h,f,j,tall?'kiln':'mica',0xf0dfd1,3.6);
      for(let i=0;i<n;i++){
        const u=(i-(n-1)/2)*p;
        if(i%6===0)down(f,u-p*.43,h.height,.404);
        const v=i%4===1||name==='power',w=p*.589;
        if(v){
          const y=tall?8.152:2.269;
          flat(f,u,.12,y,w,2.364,0x3c4345);
          for(let row=0;row<17;row++)flat(f,u,.152,y+row*.141,w,.076,0x85897f);
          rim(f,u,.16,y,w,2.36,.118,.071,0xb8b2a1)
        }else if(tall){
          glass(f,u,.11,2.321,w,9.543,3,5,{c:alum,mirror:.214});
          f.B(u-p*.448,.162,.065,.315,.39,13.915,0xb28b74)
        }else for(let t=0;t<h.floors;t++)sash(f,u,.12,1.311+t*3.148,1.842,1.413,3,{grate:t===0})
      }
    });
    roof(h,0,'slate')
  }
}
