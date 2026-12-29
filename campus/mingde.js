/* Mingde. Three through passages, overlapping stone and brick storeys, two
   different courtyards. Each outer facade uses the plan used for collision.
   See west-evidence.json for the observation angles and limitations. */
function buildMingde(k){
  const {T,Y,frame,side,edge,md,shift,box,rod,poly,sector,pipe,push,stretch,mesh,facets,group,
    panel,caption,textTile,placard,skin,flat,glass,windowBay,door,slab,corners,rand,take,unit,
    granite,cream,stone,grout,claret,red,biscuit,copper,metal,silver,shadow}=k;
  const bronze=0x70583a,dark=0x4a3731,warm=0xc8b79c,louver=0xadb2ad;
  const emblems={light:westSeal('#e9e6d8','',true),dark:westSeal('#b21430')};
  const m=frame(Y.origin,Y.axis),solid=(x,z,y,w,d,h,c)=>m.B(x,-z,y,w,d,h,c);
  const pt=(x,z,y)=>m.pt(x,-z,y);
  const facade=(f,start,end)=>shift(f,(start+end)/2,0,end-start);
  const edges=(g,t,n)=>corners(g,f=>{
    if(f.length<.085)return;
    skin(f,0,.009,n,f.length,t-n,'kiln');
    f.B(0,.032,t-.139,f.length+.032,.221,.146,0xa7745f)
  });
  // Actual solids with separate ceilings over each of the cuts.
  for(const house of Y.houses){
    if(house.key.startsWith('hx'))continue;
    sector('Mingde - '+house.key+' mass and coping');
    for(const {foot,top,base,tag} of house.volumes){
      const c=tag==='hallSoffit'?0x988772:0x793e34;
      // Expose the open courses above the top inhabited floor. The outer
      // brick posts stand clear of the spanning slats in the roof view.
      const cap=tag==='round'?top-1.923:tag==='mediapass'||tag==='newsInner'?top-4.016:tag==='pergola'?top-2.724:tag==='southScreen'?40.376:top;
      poly(foot,cap-base,c,base);
      slab(foot,cap+.016,'smoke',6.71);
      edges(foot,cap,base);
      if(base>1)slab(foot,base-.027,'marble',5.47,0xa29e92)
    }
  }
  function parapet(f,y,w=f.length,d=.16){
    f.B(0,d,y-.134,w+.11,.441,.14,0xbb8c73);
    f.B(0,d-.06,y-.89,w+.059,.34,.753,red);
    skin(f,0,d+.116,y-.898,w,.761,'oxide');
    flat(f,0,d+.112,y-.949,w,.064,dark)
  }
  function stoneBase(f,bays,height=13.18,spec={}){
    const {lo=0,skip=[],base=0,doors=[],n=3,heavy=false,brow=false,scale=1}=spec;
    const L=f.length,w=L/bays,H=(height-base)/n;
    skin(f,0,.048,Math.max(lo,base),L,height-Math.max(lo,base),'marble');
    for(let i=0;i<bays;i++){
      const x=-L/2+w*(i+.5);
      if(skip.includes(i))continue;
      for(let j=0;j<n;j++){
        const y=base+j*H;
        if(y+.1<lo)continue;
        if(j===0&&doors.includes(i)){
          door(f,x,.09,y+.03,w*.84,H*.864,{columns:6,depth:2.62});
          continue
        }
        if(j===n-1&&n>2){
          for(const a of [-1,1])windowBay(f,x+a*w*.227,y+H*.183,w*.354,H*.558,
             {d:.122,depth:.17,lip:.061,n:3,ledge:true,stonework:true,mirror:.2})
        }else{
          windowBay(f,x,y+H*.153,w*.799,H*.671,{d:.145,depth:.186,n:Math.max(3,Math.round(w/1.235)),
            stonework:true,ledge:true,shelf:true,split:.52,mirror:.176})
        }
      }
    }
    for(let i=0;i<=bays;i++){
      const x=i*w-L/2,start=Math.max(lo,base),d=heavy?.7:.388;
      f.B(x,d/2,start,.555*scale,d,height-start-.08,0xcfc6b7);
      skin(f,x,d+.018,start,.556*scale,height-start-.075,'marble');
      if(heavy)f.B(x,d/2,start,.707,d+.081,.448,0xa69e91)
    }
    for(let i=1;i<=n;i++){
      const y=i*H+base;
      if(y<=lo)continue;
      f.B(0,.209,y-.2,L,.456,.213,0xb8afa1);
      if(i===n||brow)f.B(0,.299,y-.11,L+.146,.699,.157,cream)
    }
    if(!lo)f.B(0,.193,base,L,.374,.262,0x9c9387)
  }
  function openRail(f,u,d,y,w,n=8,bright=0x99948a){
    for(let j=0;j<=n;j++)f.B(u-w/2+j*w/n,d,y,.041,.056,.83,metal);
    for(let j of [.105,.407,.84])f.B(u,d,y+j,w+.043,.051,j===.84?.069:.036,bright)
  }
  function balcony(f,u,y,w,h,n,style={}){
    const {out=.587,wide=false,light=0xac9e86,rail=true}=style;
    windowBay(f,u,y+.47,w-.294,h-.915,{d:.099,n,depth:.169,split:.669,mirror:wide?.346:.279});
    f.B(u,out/2,y+.218,w,out,.157,0x7d574a);
    f.B(u,out/2,y+.295,w+.04,out+.103,.175,light);
    if(rail)openRail(f,u,out-.044,y+.47,w-.114,Math.max(4,Math.round(w/.97)),light)
  }
  function upper(f,count,start,top,levels,opts={}){
    const {end=false,pergola=false,small=3,split=3,ribs=.92,continuous=false,
       pitch=0,grid=false,blind=[],doors=[],air=false}=opts;
    const l=f.length,w=l/count,h=pitch||(top-start-(pergola?2.64:.93))/levels;
    const crown=start+h*levels;
    skin(f,0,.022,start,l,Math.max(0,Math.min(top,crown)-start),'kiln');
    for(let j=0;j<count;j++){
      const x=(j+.5)*w-l/2,free=w-ribs*.87;
      if(blind.includes(j))continue;
      const tall=grid&&j===Math.floor(count/2);
      if(tall){
        glass(f,x,.106,start+.08,free-.24,crown-start-.15,4,levels*2,{c:metal,bar:.09,mirror:.39});
        for(let z=1;z<levels;z++)f.B(x,.27,start+z*h-.14,free,.377,.31,red);
        continue
      }
      for(let i=0;i<levels;i++){
        const y=start+h*i;
        if(i===0&&doors.includes(j)){
          door(f,x,.11,y+.015,free*.9,h*.816,{columns:5,depth:2.3});
        }else if(i>=levels-split&&!end){
          balcony(f,x,y,free,h,Math.max(3,Math.round(free/1.2)),{wide:true,rail:i<levels-1||!pergola})
        }else if(continuous||w<4.69){
          windowBay(f,x,y+h*.215,free*.842,h*(i===0?.635:.588),
                 {n:Math.max(2,Math.round(free/1.32)),ledge:!i,depth:.131,mirror:i>2?.318:.232})
        }else{
          const two=(free>.1&&free<5.59)||small===2,sub=two?2:small;
          for(let j=0;j<sub;j++){
            const wx=x+((j+.5)/sub-.5)*free,ww=free/sub*(two?.811:.754);
            windowBay(f,wx,y+h*.238,ww,h*(i===0?.602:.559),
              {d:.078,n:two?3:2,lip:.056,split:.733,ledge:i<1,mirror:i>1?.311:.219,shut:rand()<.036});
            if(air&&i>=1&&rand()<.25){
              f.B(wx,.432,y+.299,.976,.524,.517,0xb6aba0);
              for(let k=0;k<3;k++)flat(f,wx,.706,y+.417+.105*k,.861,.041,0x615e56)
            }
          }
          f.B(x,.179,y+h*.843,free,.264,.124,0x884131)
        }
      }
    }
    if(ribs>0)for(let i=0;i<=count;i++){
      const u=i*w-l/2,y=start-.021;
      const t=top-y-.1;
      f.B(u,.237,y,ribs,.794,t,red);
      skin(f,u,.646,y,ribs+.001,t,'kiln',i%3?0xfff6ef:0xf9eeed);
      if(w>5.04){
        flat(f,u-ribs*.44,.654,y,ribs*.045,t,0xba715b);
        flat(f,u+ribs*.441,.654,y,ribs*.052,t,0x8e4834)
      }
    }
    if(pergola){
      // Open-air return above the last storey. The masonry behind it stops
      // below this level. Short cross slats cast individual shadows.
      for(let i=0;i<count;i++){
        const x=(i+.5)*w-l/2;
        for(let j=1;j<9;j++)f.B(x-w/2+j*w/9,-.98,top-.564,.181,3.28,.176,0x834834)
      }
    }
    parapet(f,top,l,.279)
  }
  function bayEnd(f,n,h,levels,opts={}){
    upper(f,n,.137,h,levels,{end:true,continuous:true,ribs:.71,...opts});
    f.B(0,.139,.01,f.length,.36,.27,grout)
  }
  function glassBlade(f,width,base,top,n,rows,ribs=0,tint=0xa86551){
    glass(f,0,.129,base,width,top-base,n,rows,{c:0x463e3d,bar:.075,mirror:.371});
    for(let i=0;i<=n;i++)if(i===0||i===n||(ribs&&!(i%ribs))){
      f.B(-width/2+width*i/n,.264,base,.327,.451,top-base+.12,tint)
    }
  }

  // Dimensions use the foreground columns and the two facade meeting lines.
  // The centre of the arch is east of the centre of the open court.
  const {center:ax,half:gap,under,cornice,spacing,tiers,tower}=Y.mainFront;
  const entryWall=gap+10;
  sector('Mingde - colonnade and twin stair towers');
  for(const rear of [false,true]){
    const dir=rear?-1:1,z=rear?18.74:0;
    const f=edge(ax-gap*dir,z,ax+gap*dir,z);
    skin(f,0,.035,under+.012,2*gap,61.05-under,'kiln');
    f.B(0,.187,under,2*gap+.1,.772,.395,cream);
    f.B(0,.243,under+.395,2*gap+.07,.495,.454,0xc9c6bc);
    f.B(0,.241,cornice-.173,2*gap+.04,.676,.161,0xe4e0cf);
    for(const sign of [-1,1]){
      const x=ax+sign*(gap+5),u=sign*dir;
      const t=edge(x-5*dir,z,x+5*dir,z);
      skin(t,0,.043,.011,t.length,tower-.043,'kiln');
      // The two slender bays just outside the arch have a deep brick
      // mullion. It changes into the metal mast above the eighth floor.
      const offset=u*16.185;
      for(let j=0;j<12;j++){
        const yy=cornice+3.924*j;
        for(let q of [-1,1]){
          const w=j===11?2.658:2.735;
          glass(f,offset+q*1.701,.081,yy+.437,w,j===11?2.781:2.558,3,1,{bar:.069,split:.726,mirror:.241})
        }
        if(j>2){
          f.B(offset,.247,yy+.224,6.224,.573,.212,0x793f32);
          openRail(f,offset,.524,yy+.437,6.096,8,0xb6b6ad);
          for(let t of [0,1])flat(f,offset,.571,yy+.633+t*.39,6.091,.043,silver)
        }
        if(j!==11)f.B(offset,.163,yy+2.981,6.267,.443,.187,0x864032)
      }
      f.B(offset,.444,cornice,.704,.886,40.491,claret);
      skin(f,offset,.893,cornice,.707,40.497,'oxide');
      f.B(offset,.551,56.019,.576,.55,10.315,0xa2a4a6);
      f.B(offset,.492,66.319,.426,.434,4.936,0xb7b8b7);
      f.B(offset,.504,70.84,.227,.258,1.941,0xa5a6a5);
      pipe(f.pt(offset,.552,72.334),f.pt(offset,.552,79.071),.05,0xb3b5b3);
      for(const j of [56.19,61.091,64.73,68.341,70.692])f.B(offset,.574,j,.58,.594,.084,0x786d64);
      for(let i of [-1,1])f.B(offset+i*1.667,.322,64.059,2.694,.674,.163,0x928f88);
      for(let j=0;j<12;j++){
        const yy=16.548+j*3.96;
        windowBay(t,0,yy,4.04,j>7?1.834:2.43,{d:.093,n:3,split:j>7?0:.667,depth:.187,lip:.102,ledge:j%3===0,mirror:.194})
      }
      glass(t,0,.111,5.646,4.287,8.328,3,3,{c:0x453534,mirror:.245,bar:.085});
      for(const a of [-1,1])t.B(a*2.23,.183,5.58,.171,.481,8.4,claret);
      t.B(0,.271,5.515,4.726,.48,.129,stone);
      t.B(0,.249,13.97,4.826,.451,.232,red);
      const entry=rear?(sign<0?'A3':'A4'):(sign<0?'A1':'A2');
      door(t,0,.105,.677,4.81,3.71,{columns:4,depth:3.151,style:'red',span:6.977});
      t.B(0,1.52,.013,6.04,3.08,.716,0xb4afa4);
      for(let j=0;j<5;j++)t.B(0,3.168+j*.277,.012,6.12,.298,.699-j*.141,0xc6bfb1);
      for(const i of [-1,1]){
        t.B(i*3.27,2.577,.015,.568,3.986,.871,stone);
        t.B(i*3.27,2.58,.88,.621,4.037,.052,cream)
      }
      t.B(0,1.845,4.725,7.232,3.441,.707,0xc7c7c1);
      skin(t,0,3.582,4.714,7.242,.755,'pearl');
      for(let j=-2;j<=2;j++)for(let i=0;i<2;i++)t.B(j*1.206,2.261+1.003*i,4.627,.68,.627,.109,0xdedace);
      caption(t,entry,2.958,3.61,4.761,1.05,.612,'#514c45');
      textTile(t,entry,3.248,.18,2.456,.79,.349,'#f8e5d1','#4f4944');
      caption(t,'明德主楼',-3.35,.13,3.41,2.036,.529,'#d6bf9d');
      caption(t,'MINGDE MAIN BUILDING',-3.35,.129,3.189,2.14,.204,'#e4d1af');
      parapet(t,tower+.014,9.99,.044);
      for(const [sgn,i,j,h] of tiers){
        if(sgn!==sign||i===gap)continue;
        const max=sign<0?(rear?58.42:58.67):(rear?55.44:57.02);
        const end=Math.min(j,max-sign*ax);
        if(i>end-.643)continue;
        const mid=ax+sign*(i+end)/2,w=end-i,q=edge(mid-dir*w/2,z,mid+dir*w/2,z);
        const bays=Math.max(1,Math.round(w/7.948)),rows=Math.round((h-cornice-.741)/3.94);
        stoneBase(q,bays,cornice,{n:3});
        upper(q,bays,cornice,h,rows,{split:rear?3:rows-3,small:2,ribs:.89})
      }

    }
    for(let i=-1;i<=1;i++){
      const mid=i*spacing;
      for(let j=0;j<9;j++){
        const h=cornice+.17+3.883*j;
        if(j<3){
          for(const x of [-1,1])windowBay(f,mid+x*1.931,h+.468,3.019,2.617,
             {d:.116,n:3,split:.744,lip:.073,ledge:j===0,mirror:.227})
        }else{
          glass(f,mid,.131,h+.343,7.009,2.901,6,1,{c:0x3d383a,bar:.078,split:.615,mirror:.307});
          f.B(mid,.31,h+.168,7.032,.345,.182,0x924836);
          openRail(f,mid,.477,h+.421,7.033,7,0xb9ac95);
          for(let t of [0,1])flat(f,mid,.51,h+.677+t*.406,7.024,.043,silver)
        }
      }
      glass(f,mid,.154,50.763,7.099,7.816,6,4,{c:metal,bar:.085,mirror:.376});
      f.B(mid,.207,54.55,7.125,.193,.148,0x616260)
    }
    // Renmin University, Graduate School, September 2025. The head is open to the
    // sky above the double-height windows. No glass spans the arch.
    for(const i of [-1.5,-.5,.5,1.5]){
      const outer=Math.abs(i)>1,x=outer?Math.sign(i)*12.151:i*spacing;
      const high=outer?65.68:58.816;
      const d=outer?.97:1.396,w=outer?1.361:1.33;
      f.B(x,d/2-.026,cornice,w,d+.049,high-cornice,claret);
      skin(f,x,d+.006,cornice,w+.001,high-cornice,'oxide');
      flat(f,x-w*.49,d+.012,cornice,.036,high-cornice,0xa34c38)
    }
    f.B(0,.227,58.526,24.375,.522,2.518,red);
    skin(f,0,.498,58.532,23.947,2.49,'kiln');
    for(let j=0;j<4;j++){
      const x=spacing*(j-1.5);
      if(!rear){
        f.B(x,.69,14.932,.256,.839,.293,0xbab09d);
        f.B(x,1.034,15.018,.528,.225,.357,0xd7cbb7);
        flat(f,x,1.15,15.071,.457,.254,0xf6ede2)
      }
    }
    if(!rear){
      const arc=new T.Shape();
      arc.moveTo(-4.655,0);arc.absarc(0,0,4.655,Math.PI,0,true);
      arc.lineTo(3.325,0);arc.absarc(0,0,3.325,0,Math.PI,false);arc.lineTo(-4.655,0);
      const geom=new T.ExtrudeGeometry(arc,{depth:1.396,bevelEnabled:false,curveSegments:54});
      const [s,r]=f.pt(0,.013);
      push(geom,0x8e4436,[r,58.802,-s],[1,1,1],f.angle);geom.dispose();
      for(let i=0;i<=50;i++){
        const t=i*Math.PI/50;
        pipe(f.pt(3.331*Math.cos(t),1.413,58.802+3.331*Math.sin(t)),
             f.pt(4.649*Math.cos(t),1.412,58.802+4.649*Math.sin(t)),.012,0x75382c)
      }
    }
    f.B(0,0,65.441,39.478,1.225,1.159,0xb9b9b4);
    skin(f,0,.619,65.456,39.449,1.129,'pearl',0xf4f3ee,8.117);
    for(let j=-10;j<=10;j++)flat(f,j*1.872,.628,65.461,.029,1.106,0x70685e);
  }
  // The end facades are visible from the two outer roads, including the
  // vertical slit windows in the service cores and the bridges into the wings.
  sector('Mingde - main returns and recessed doors');
  for(const sign of [-1,1]){
    const x=sign<0?-78.02:81.79,ext=edge(x,9.37-sign*9.37,x,9.37+sign*9.37);
    if(sign<0){
      stoneBase(ext,3,cornice,{doors:[1]});
      upper(ext,3,cornice,51.22,9,{continuous:true,split:0,air:true})
    }else{
      // Turning south after the news passage, the gable BEHIND the pines
      // is red down to the plinth. The cream screen starts at Law.
      skin(ext,0,.024,.085,18.74,51.04,'oxide');
      ext.B(0,.09,.017,18.77,.314,.467,granite);
      ext.B(0,.122,.482,18.79,.338,.099,0xcec3af);
      for(let i=0;i<12;i++){
        const h=1.036+4.036*i;
        for(const x of [-6.679,0,6.679]){
          const width=x?3.652:2.39;
          if(!i&&x>0){
            glass(ext,x,.097,.136,2.084,2.884,2,1,{door:true,bar:.103});
            ext.B(x,.471,3.07,2.809,1.087,.182,0x988e7d)
          }else if(i<2){
            flat(ext,x,.068,h,width,2.476,0x484944);
            for(let n=0;n<=22;n++)flat(ext,x,.095,h+n*.112,width,.053,n%2?0x777872:0x6a6f69);
            for(let t of [-1,1])ext.B(x+t*width*.501,.104,h,.077,.132,2.447,red)
          }else{
            windowBay(ext,x,h,width,2.219,{n:x?3:2,mirror:.27,depth:.073});
            flat(ext,x,.122,h+2.364,width+.132,.267,0x96453a)
          }
        }
        for(let x of [-3.26,3.26])ext.B(x,.126,4.022*i,.849,.266,3.99,red)
      }
      parapet(ext,51.22)
    }
    const dx=ax+gap*sign,f=edge(dx,9.37+sign*9.37,dx,9.37-sign*9.37);
    skin(f,0,.037,.01,18.74,under-.013,'oxide');
    const eastWing=sign===1,entry=eastWing?-.79:0;
    glass(f,entry,.087,.722,2.066,2.947,2,1,{heavy:true,door:true,mirror:.117});
    f.B(entry,.16,3.019,2.205,.237,.092,metal);
    // Recesses, grilles and the A4 plaque are visible under the main span.
    for(const side of [-1,1]){
      f.B(entry+side*1.068,.094,.722,.146,.227,2.992,0x5d3930);
      for(const j of [-1,1])f.B(entry+side*.116,.307,1.513+j*.35,.034,.126,.041,silver);
      f.B(entry+side*.116,.372,1.158,.027,.045,.754,silver)
    }
    f.B(entry,.067,3.655,2.318,.213,.107,0x69352c);
    f.B(entry,.161,3.817,.317,.419,.079,0xdbd7c8);
    f.B(entry,.173,3.868,.665,.465,.115,metal);
    const grate=6.877*sign;
    flat(f,grate,.129,.53,2.631,3.43,0x493634);
    for(let j=0;j<31;j++)flat(f,grate,.152,.546+j*.111,2.559,.047,0x815142);
    f.B(0,.085,.021,18.729,.204,.431,stone);
    if(eastWing){
      const tag=entry-2.09;
      f.B(tag,.134,2.335,.873,.128,.551,metal);
      caption(f,'A4',tag,.207,2.385,.583,.365,'#dad9d0','Georgia');
      f.B(entry+1.614,.091,2.321,.54,.085,.766,0xe0dbd2);
      flat(f,entry+1.614,.139,2.703,.393,.153,0x993236);
      for(let j=0;j<3;j++)flat(f,entry+1.614,.141,2.467+j*.049,.338,.022,0x7b726b)
    }
    f.B(0,1.183,.029,10.01,2.26,.657,stone);
    f.B(0,1.152,.685,10.087,2.296,.064,cream);
    for(let j=0;j<5;j++)f.B((5.247+j*.34)*sign,1.11,.014,.355,2.14,.703-.141*j,granite);
    const ramp=facets();
    ramp.face([f.pt(-9.1*sign,.04,.042),f.pt(-9.1*sign,2.29,.042),f.pt(-5*sign,2.29,.75),f.pt(-5*sign,.04,.75)]);
    push(ramp.geometry(),stone);
    for(let j=0;j<=11;j++){
      const x=-8.87+j*1.27,y=.755*Math.min(1,(x+9.08)/4.1);
      pipe(f.pt(sign*x,2.27,y),f.pt(sign*x,2.27,y+.994),.038,silver)
    }
    for(const q of [[-8.87,.08,-5,.748],[-5,.748,5,.748],[5,.748,6.63,.08]])
      pipe(f.pt(sign*q[0],2.27,1+q[1]),f.pt(sign*q[2],2.27,1+q[3]),.046,0xd4d8d2);
    for(let j=0;j<2;j++)windowBay(f,-4.28+j*8.56,9.3,1.1,1.72,{n:1,split:0,mirror:.136});
    const end=ax+sign*entryWall,ret=edge(end,9.37-sign*9.37,end,9.37+sign*9.37);
    for(let j=0;j<2;j++)for(let a of [-1,1])windowBay(ret,a*5.81,60.19+j*3.876,2.74,1.93,{n:2});
    for(const [e,y] of [[47.52,54.46],[55.55,51.22]]){
      const x=ax+sign*e,q=edge(x,9.37-9.37*sign,x,9.37+9.37*sign);
      for(let i=-2;i<=2;i++)windowBay(q,i*3.54,y+.682,2.582,2.53,{n:2,split:.7})
    }
    if(sign>0){
      for(const [r,z,w] of [[0,78.955,5.67],[18.74,78.265,7.05]]){
        const dir=r===0?1:-1,t=edge(z-w/2*dir,r,z+w/2*dir,r);
        stoneBase(t,1,cornice);upper(t,1,cornice,51.22,9,{continuous:true,split:1})
      }
    }
  }

  sector('Mingde - open coffered passages');
  for(const {key,width,grid,base,top}of Y.supports){
    if(key==='hall')continue;
    const main=key==='central',span=main?2.69:2.75;
    for(const [x,z] of grid){
      solid(x,z,0,base,base,.358,stone);
      solid(x,z,.358,base-.112,base-.112,1.16,granite);
      solid(x,z,1.518,base+.018,base+.018,.146,cream);
      solid(x,z,1.664,width,width,top-1.671,granite);
      for(const [dx,dz]of [[1,0],[0,1],[-1,0],[0,-1]]){
        const X=x+dz*width*.5,Z=z-dx*width*.5;
        const f=edge(X-dx*width/2,Z-dz*width/2,X+dx*width/2,Z+dz*width/2);
        skin(f,0,.012,1.66,width,top-1.666,'marble',0xfffefa,6.39);
        for(let j of [-1,1]){
          f.B(j*width*.385,.048,1.69,width*.136,.11,top-1.74,0xc4bbaa);
          flat(f,j*.152*width,.021,1.68,.0168,top-1.75,0x827968)
        }
        for(let j=2;j<top-.1;j+=1.497)flat(f,0,.115,j,width-.022,.014,0x928778)
      }
      solid(x,z,top-.72,width+.122,width+.122,.41,0xc6bfb2);
      solid(x,z,top-.32,base+.069,base+.069,.307,0xded5c5)
    }
    const [x0,x1,z0,z1]=main?[ax-gap,ax+gap,0,18.74]:
       key==='media'?[55.44,74.74,18.74,35.883]:[-77.24,-58.42,18.74,36.57];
    const l=x1-x0,h=z1-z0,mx=(x1+x0)/2,mz=(z1+z0)/2,divX=main?10:6,divZ=main?6:5;
    for(let j=0;j<=divX;j++)solid(x0+l*j/divX,mz,top-.665,.381,h+.051,.662,0xbcb5a8);
    for(let j=0;j<=divZ;j++)solid(mx,z0+h*j/divZ,top-.645,l+.04,.388,.642,0xc2bbae);
    for(let j=0;j<divZ;j++)for(let i=0;i<divX;i++){
      const x=x0+(i+.5)*l/divX,z=z0+(j+.5)*h/divZ;
      solid(x,z,top-.066,l/divX-.416,h/divZ-.428,.033,0x837e70);
      if((i+j)%2===0){
        const [s,r]=md(x,z);rod(s,r,top-.126,.058,.179,0x615c50);
        rod(s,r,top-.137,.021,.119,0xecd7af)
      }
    }
    if(main)for(const dir of [-1,1]){
      const z=dir>0?0:18.74,f=edge(ax-gap*dir,z,ax+gap*dir,z);
      for(const c of [-1.5,-.5,.5,1.5]){
        const xx=c*spacing;
        f.B(xx,.118,.029,2.07,.431,1.57,0xd4caba);
        f.B(xx,.06,1.613,1.82,.388,under-1.614,0xd6cec1);
        skin(f,xx,.266,1.668,1.76,under-1.674,'marble');
        for(const j of [-1,1])f.B(xx+.371*j,.261,1.638,.043,.039,under-1.659,0x988e80)
      }
    }
  }

  // West wing. The rounded, glazed corner is built on a twenty-segment
  // circular plan. The tall name pier faces into the square.
  sector('Mingde - Business School and rounded corner');
  const shop=edge(-58.67,-50.73,-58.67,0);
  // Six spaces between the seven pilasters visible on both walks.
  upper(shop,6,cornice,47.91,7,{split:4,small:2,ribs:1.121,pergola:true});
  stoneBase(shop,6,cornice,{n:3,skip:[2,3]});
  const reveal=edge(-58.67,-54.77,-58.67,-50.73);
  glassBlade(reveal,3.39,.917,42.72,3,21);
  for(let i=0;i<10;i++)reveal.B(0,.272,4.167+i*4.198,3.573,.461,.497,claret);
  parapet(reveal,47.91);
  // The main door is between the wells, one bay south of the inscription.
  const businessDoor=edge(-58.67,-34.265,-58.67,-26.035);
  const fascia=edge(-58.67,-25.365,-58.67,-16.91);
  for(const f of [businessDoor,fascia]){
    windowBay(f,0,5.937,7.132,2.941,{d:.14,n:6,depth:.163,split:.5,shelf:true,ledge:true,stonework:true});
    for(const i of [-1,1])windowBay(f,i*1.917,11.233,2.989,2.713,{d:.144,n:3,split:.696,ledge:true,stonework:true})
  }
  door(businessDoor,0,.264,.033,7.146,3.477,{columns:6,depth:0});
  businessDoor.B(0,2.301,3.844,10.157,4.514,1.261,stone);
  businessDoor.B(0,2.406,5.105,10.261,4.633,.138,cream);
  businessDoor.B(0,2.485,3.776,10.22,4.372,.106,granite);
  skin(businessDoor,0,4.573,3.853,10.136,1.248,'marble');
  for(const i of [-1,1]){
    businessDoor.B(i*4.115,2.262,.016,.626,4.492,3.889,stone);
    skin(businessDoor,i*4.115,4.517,.028,.617,3.788,'marble');
    businessDoor.B(i*4.115,2.247,.029,.672,4.525,.319,granite)
  }
  for(let i=-2;i<=2;i++)businessDoor.B(i*1.514,3.684,3.737,.402,.376,.061,0xede7d7);
  fascia.B(0,.307,.016,7.961,.552,4.998,stone);
  skin(fascia,0,.594,.025,7.967,5.003,'marble');
  caption(fascia,'明德商学楼',-.99,.633,2.321,3.535,.701,'#413733');
  caption(fascia,'School of Business',-.99,.633,1.917,3.437,.377,'#493d35','Georgia');
  windowBay(fascia,2.421,.839,2.596,3.173,{d:.667,n:3,shelf:true,split:.582,stonework:true});
  // One shared descent beside the bridge. The deck and the passage east
  // of the light well are walkable at two different heights.
  function businessCourt(){
    const court=Y.b1,t=Y.steps.find(o=>o.key==='mingdeLab');
    const {width:w,run,rise,mid,landing,count}=t;
    const {axis,upper,depth,unit:[a,b],passage:[lo,front,hi,end],jambs:[left,right],
      outer,setback,baseU,southU,northU,returnU:turn}=court;
    const f=frame(court.origin,court.unit),ramp=frame(t.center,t.unit,w);
    const y=-depth+.034,linen=0xd3cbbe,cap=0x999891,alloy=0xb8bbb5;
    const north=(u,d)=>frame(f.pt(u,d),[b,-a]);
    const south=(u,d)=>frame(f.pt(u,d),[-b,a]);
    const west=(u,d)=>frame(f.pt(u,d),[-a,-b]);
    // Credit the slab thickness below the paving. No sheet of ground
    // spans either opening. The part under the bridge remains open.
    const floor=(u,d,x,z)=>{
      const path=[[u,d],[u,z],[x,z],[x,d],[u,d]].map(([v,p])=>f.pt(v,p).slice(0,2));
      slab({type:'Polygon',coordinates:[path]},y,'paving',4.28,0xc6c4bf);
      f.B((u+x)/2,(d+z)/2,y-.22,x-u,z-d,.209,0x86817a)
    };
    floor(baseU,0,left,outer);
    floor(southU,setback,baseU,outer);
    floor(left,0,northU,upper);
    floor(lo,front,hi,end);
    const pause=landing+mid.after*run;
    const flatY=-depth+mid.after*rise;
    ramp.B(0,pause+mid.length*.5,-depth-.035,w,mid.length,flatY+depth+.066,0xb7b3aa);
    for(let j=0;j<count;j++){
      const d=landing+(j+.5)*run+(j>=mid.after?mid.length:0);
      const h=-depth+(j+1)*rise;
      ramp.B(0,d,-depth-.047,w-.008,run,h+depth+.057,0x928f88);
      ramp.B(0,d,h-.029,w,run+.024,.061,0xc4beb2);
      for(const off of [.045,.078])ramp.B(0,d-run/2+off,h+.032,w-.22,.016,.004,0x686e6c);
      if(j===0||j===mid.after)ramp.B(0,d-run/2-.013,h-.036,w-.17,.009,.038,0xcfac66)
    }
    // Panelled limestone parapets with a dark coping, a single round tube
    // and short uprights. Leave the two side exits at the foot unobstructed.
    function parapet(face,x1,x2){
      const n=Math.ceil((x2-x1)/1.27),len=x2-x1,x=(x1+x2)/2;
      face.B(x,0,-.108,len,.306,.828,0x988f81);
      face.B(x,0,.706,len+.021,.388,.087,cap);
      face.B(x,0,.792,len+.012,.37,.023,0xb5b3a9);
      for(let i=0;i<n;i++){
        const u=x1+(i+.5)*len/n;
        face.B(u,0,.102,len/n-.016,.334,.589,linen);
        face.B(u,0,.008,len/n-.012,.349,.094,0xb5aea1)
      }
      for(let i=0;i<=n;i++){
        const u=x1+.092+i*(len-.184)/n;
        face.post(u,0,.813,.313,.03,silver);
        face.post(u,0,.812,.043,.063,metal)
      }
      pipe(face.pt(x1+.026,0,1.12),face.pt(x2-.026,0,1.12),.042,alloy)
    }
    function facingEast(d){return frame(f.pt(0,d),court.unit)}
    // No strip of paving between the south jamb and the opening. The
    // planted return begins at the *plaza* end of the bridge.
    for(const u of [left,right])parapet(north(u,0),-upper,-.18);
    parapet(facingEast(upper),turn,left-.18);
    parapet(north(turn,0),-outer,-upper-.18);
    parapet(facingEast(outer),southU+.18,turn-.18);
    parapet(north(southU,0),-outer,-setback-.13);
    parapet(facingEast(setback),southU,baseU);
    parapet(north(baseU,0),-setback+.17,-.14);
    parapet(north(northU,0),-upper,-.19);
    const sideWall=w/2+.16;
    parapet(facingEast(upper),axis+sideWall+.18,northU-.18);
    // The bridge retains its level edge. Across the stairs, the stone string
    // follows the nosing line and turns level for the whole intermediate landing.
    const span=upper-landing+.19,back=axis-sideWall;
    f.B(back,upper-span*.5,y,.352,span,-y+.004,0xb8b4aa);
    skin(north(back,0),-(upper-span*.5),.181,y,span,-y,'marble');
    const grade=[[landing-.19,-depth],[landing,-depth],[pause,flatY],
                 [pause+mid.length,flatY],[upper,0]];
    const face=south(axis+sideWall,0),base=y-.081;
    const line=h=>grade.map(([d,z])=>[d,z+h]);
    // One extrusion per course gives mitred ends at both changes of slope.
    face.hole([[grade[0][0],base],[upper,base],...line(.708).reverse()],-.174,.348,0xb8b4aa);
    face.hole([...line(.706),...line(.792).reverse()],-.194,.388,cap);
    face.hole([...line(.792),...line(.815).reverse()],-.185,.37,0xb5b3a9);
    const blocks=k.sheet('marble');
    for(let i=1;i<grade.length;i++){
      const [p,h]=grade[i-1],[q,z]=grade[i];
      // Continuous, unstretched joints on both faces, cut off at the coping.
      for(const sign of [-1,1]){
        const side=sideWall+sign*.176;
        const verts=[[p,base],[q,base],[q,z+.707],[p,h+.707]];
        if(sign>0)verts.reverse();
        blocks.face(verts.map(([d,v])=>ramp.pt(side,d,v)),0xffffff,
                    verts.map(([d,v])=>[d/5.87,v/5.87]))
      }
      pipe(ramp.pt(sideWall,p,h+1.12),ramp.pt(sideWall,q,z+1.12),.042,alloy);
      if(i===1)continue;
      const n=Math.ceil((q-p)/1.27);
      for(let j=i===2?0:1;j<=n;j++){
        const a=(j-(i===grade.length-1&&j===n ? .11 : 0))/n;
        const d=p+(q-p)*a,v=h+(z-h)*a;
        ramp.post(sideWall,d,v+.813,.313,.03,silver);
        ramp.post(sideWall,d,v+.801,.057,.061,metal)
      }
    }
    pipe(ramp.pt(sideWall,upper,1.12),ramp.pt(sideWall+.22,upper,1.12),.042,alloy);
    for(const sign of [-1,1]){
      const v=sign*(w/2-.173);
      const hand=[[landing-.39,y],[landing,y],[pause,flatY+.034],
                  [pause+mid.length,flatY+.034],[upper,.034],[upper+.28,.034]];
      for(let i=1;i<hand.length;i++){
        const [p,h]=hand[i-1],[q,z]=hand[i];
        pipe(ramp.pt(v,p,h+.896),ramp.pt(v,q,z+.896),.036,alloy);
        if(i===1||i===hand.length-1)continue;
        const n=Math.ceil((q-p)/1.36);
        for(let j=0;j<=n;j++){
          if(j===0&&i>2)continue;
          const d=p+(q-p)*j/n,m=h+(z-h)*j/n;
          ramp.post(v,d,m+.712,.188,.026,metal);
          pipe(ramp.pt(v,d,m+.717),ramp.pt(sign*w/2,d,m+.717),.026,silver)
        }
      }
    }
    // Slot drain and the two level changes read clearly even from above.
    ramp.B(0,landing-.389,y+.001,w-.03,.18,.014,0x4e5654);
    for(let i=0;i<49;i++)ramp.B((i-24)*.112,landing-.389,y+.015,.032,.178,.008,0x9a9c95);
    // The walkway stays the width of the porch for its entire span.
    // A separate cantilever at the far corner casts a shadow below it.
    const centre=(left+right)/2,width=right-left;
    f.B(centre,upper/2,-.456,width,upper,.39,0xc3bcb2);
    for(const u of [left+.809,right-.809])f.B(u,upper/2,-.62,.784,upper,.208,0xa79d8f);
    const rim=south(left,0);
    for(const [side,dir] of [[rim,1],[north(right,0),-1]]){
      skin(side,dir*upper/2,.017,-.453,upper,.398,'marble');
      side.B(dir*upper/2,.054,-.405,upper,.146,.066,grout)
    }
    const shelfDepth=outer-upper;
    f.B((left+turn)/2,upper+shelfDepth/2,-.634,left-turn,shelfDepth,.562,linen);
    f.B(turn+.57,upper+shelfDepth/2,-.782,.892,shelfDepth,.177,stone);
    for(const [side,start,n]of [[south(turn,0),upper,shelfDepth],[west(0,upper),-left,left-turn]]){
      skin(side,start+n/2,.017,-.629,n,.611,'marble');
      side.B(start+n/2,.052,-.557,n,.141,.091,0xaaa49a)
    }
    for(const [u,d]of court.piers){
      const top=d>upper?-.687:-.62;
      f.post(u,d,y,top-y+.028,.391,linen);
      f.post(u,d,y,.268,.46,grout);
      f.post(u,d,y+.268,.086,.445,granite);
      f.post(u,d,top-.155,.229,.49,cream)
    }
    const light=(u,d,h)=>{
      f.B(u,d,h-.096,1.48,.203,.109,metal);
      f.B(u,d,h-.103,1.393,.152,.026,0xffedc8)
    };
    for(const d of [2.61,8.36,14.37,20.11])light(centre,d,-.456);
    // Set-back bays below the main storeys. At the foot of the stair
    // keep the continuous window wall clear of signs and doors.
    function revet(face,u,d,width,top=0){
      face.B(u,d-.112,y-.055,width,.246,top-y+.055,0xa39f96);
      skin(face,u,d+.019,y,width,top-y,'pearl');
      face.B(u,d+.058,y,width,.138,.23,0x86837d)
    }
    const facadeWidth=northU-baseU;
    revet(f,(baseU+northU)/2,0,facadeWidth);
    // Keep the lower glazing, doors and handrails at pedestrian scale. A
    // separate band of clerestories admits light above the bridge soffits.
    const belt=y+3.214;
    function lightwell(side,start,len,rows,width){
      side.B(start+len/2,.087,belt,len,.228,.177,granite);
      side.B(start+len/2,.153,belt+.171,len,.146,.083,cream);
      for(let i=0;i<rows;i++){
        const u=start+(i+.5)*len/rows;
        windowBay(side,u,y+.495,width,2.282,{d:.132,depth:.129,n:4,split:.728,stonework:true,ledge:true,mirror:.12});
        windowBay(side,u,belt+.591,width,2.096,{d:.126,depth:.131,n:4,split:.64,stonework:true,ledge:true,mirror:.147});
        if(i<rows-1)side.B(u+len/rows/2,.108,y+.23,.301,.206,-y-.255,0xbeb5a6)
      }
    }
    lightwell(f,baseU,facadeWidth,9,4.82);
    const lowerNorth=south(northU,0);
    revet(lowerNorth,upper/2,0,upper);
    lightwell(lowerNorth,0,upper,4,4.88);
    revet(west(0,outer),-(left+southU)/2,0,left-southU);
    revet(north(southU,0),-(outer+setback)/2,0,outer-setback);
    revet(facingEast(setback),(southU+baseU)/2,0,baseU-southU);
    revet(south(left,0),(upper+outer)/2,0,outer-upper);
    // East gallery extends underneath the square beyond the light well.
    const midU=(hi+lo)/2,l=end-front;
    const inner=west(0,front);
    revet(inner,-(left+lo)/2,0,lo-left);
    revet(inner,-(northU+hi)/2,0,northU-hi);
    const lid=y+3.858;
    f.B(midU,front+l*.5,lid,hi-lo,l,-lid-.069,0xbdb8ad);
    const head=west(midU,front);
    skin(head,0,.037,lid,hi-lo,-lid,'pearl');
    head.B(0,.103,lid-.051,hi-lo,.246,.21,granite);
    head.B(0,.245,lid+.146,hi-lo,.096,.042,cream);
    head.B(0,.071,belt+.675,hi-lo,.137,.041,grout);
    for(const [wall,dir] of [[north(lo,front),-1],[south(hi,front),1]]){
      revet(wall,dir*l/2,0,l,lid+.095);
      wall.B(dir*l/2,.054,y+.958,l,.098,.086,0x914335);
      wall.B(dir*l/2,.052,y+.824,l,.097,.018,0xb08a5b);
      for(let i=0;i<4;i++)wall.B(dir*(.24+i*(l-.48)/3),.118,y,.37,.238,lid-y+.014,granite)
    }
    for(let j=0;j<5;j++){
      const d=front+.46+j*(l-.92)/4;
      f.B(midU,d,lid-.158,hi-lo,.315,.178,0x9c9992);
      light(midU,d,lid-.158)
    }
    // The dining area is indoors. Model only its outside door and reveals.
    function threshold(face,label,width,tone){
      glass(face,0,.133,y+.017,width,2.347,4,1,{bar:.083,c:0x394042,mirror:.131,door:true,heavy:true});
      for(const i of [-1,1]){
        face.B(i*(width/2+.145),.161,y,.213,.42,2.831,granite);
        face.B(i*.135,.296,y+.733,.036,.083,.693,alloy)
      }
      face.B(0,.163,y+2.35,width+.152,.291,.466,tone);
      face.B(0,.19,y+2.816,width+.53,.458,.051,granite);
      caption(face,label,0,.327,y+2.397,label.length*.354,.355,'#fff3d7');
      face.B(0,.45,y+.004,width+.14,.55,.023,0x969087)
    }
    const dining=north(baseU,6.65);
    revet(dining,6.65-setback/2,0,setback);
    threshold(dining,'B1 餐区',4.72,0x734536);
    dining.B(6.65-setback/2,.092,belt,setback,.244,.169,granite);
    dining.B(0,.64,belt-.149,5.97,1.39,.185,0x938978);
    dining.B(0,1.31,belt-.144,6.03,.105,.185,0x665950);
    for(let i=0;i<4;i++){
      const x=6.65-(i+.5)*setback/4;
      windowBay(dining,x,belt+.74,4.22,1.733,{n:4,d:.128,depth:.157,mirror:.16,split:.6,ledge:true,stonework:true})
    }
    const labs=west(midU,end);
    revet(labs,0,0,hi-lo,lid+.038);
    threshold(labs,'明德地下机房',4.16,0x59383a);
    function hedge(u,d,w,len,h,bed=f){
      bed.B(u,d,h,w,len,.538,0x918f82);
      bed.B(u,d,h+.522,w+.075,len+.076,.097,granite);
      bed.B(u,d,h+.615,w-.122,len-.144,.087,0x4a4230);
      bed.B(u,d,h+.65,w-.147,len-.151,.416,0x46552b);
    }
    for(const [u,d,v,p]of court.beds)hedge((u+v)/2,(d+p)/2,v-u,p-d,y+.005);
    for(const [u,d,span,wide,turn]of court.topBeds){
      if(turn)hedge(u,d,wide,span,.051);
      else hedge(0,0,wide,span,.051,south(u,d))
    }
  }
  businessCourt();
  const name=edge(-36.15,-64.91,-36.15,-54.77);
  skin(name,0,.065,.014,name.length,43.221,'kiln');
  panel(name,'明德楼 · 院内校徽',emblems.light,0,.133,34.226,4.087,4.087);
  mingdeScript(k,name);
  const towerEnd=edge(-44.42,-64.91,-36.15,-64.91);
  skin(towerEnd,0,.086,.03,towerEnd.length,43.176);
  for(let i=0;i<9;i++)windowBay(towerEnd,-.513,2.19+i*4.12,3.015,2.63,{d:.123,n:3,mirror:.317});
  const {lawTop,lawGlazing,returnTop,businessRound,businessName}=Y.corners;
  const signSide=edge(-36.15,-54.77,-58.67,-54.77);
  stoneBase(signSide,4,cornice,{n:3,skip:[0]});
  upper(signSide,4,cornice,businessName,6,{ribs:.724,small:2,continuous:false,split:1});
  glassBlade(edge(-36.35,-54.77,-41.28,-54.77),3.012,.641,40.97,3,20);
  const bow=Y.houses.find(h=>h.key==='business').volumes.find(v=>v.tag==='round');
  const arc=bow.foot.coordinates[0].slice(0,21);
  for(let i=0;i<20;i++){
    const f=side(arc[i],arc[i+1]);
    for(let j=0;j<8;j++){
      const h=1.32+j*4.48;
      glass(f,0,.079,h,f.length+.008,j?2.578:2.968,1,1,{c:dark,bar:.06,mirror:.344,split:.727});
      if(i%4===0)f.B(-f.length/2,.148,h-.02,.168,.243,j?2.791:3.075,red);
      f.B(0,.136,h-.153,f.length+.068,.23,.135,0xb47155);
      if(j<7){
        if(i%4===3)f.B(f.length/2,.126,h+2.684,.089,.139,1.486,copper);
        f.B(0,.277,h+3.136,f.length+.043,.307,.197,0xab5740);
        if(i%4===0)f.B(0,.089,h+3.058,.75,.298,.639,0x8a4b39)
      }
    }
    // Open metal rail over the last band of glazing. The solid coping is
    // one storey below the square sign pier, not level with the west wing.
    const height=businessRound-1.923;
    f.B(0,.018,height-.139,f.length+.174,1.09,.189,cream);
    pipe(f.pt(-f.length*.51,0,height+.893),f.pt(f.length*.51,0,height+.893),.054,0xdee1d9);
    if(i%2===0)f.post(0,0,height+.045,1.538,.083,louver);
    f.B(0,0,businessRound-.517,f.length+.14,.872,.518,0xd3d3ce);
    f.B(0,0,businessRound-.524,f.length+.135,.913,.133,0x65584f)
  }
  // The glazed bay and the stone slabs are visibly in front of the return.
  // Eight silver bands bridge seven office floors over a shorter base.
  const {H,top:topGlass,bx,tip,y0,lowSill}=Object.fromEntries(Y.gateFit.axes.map((v,i)=>[v,Y.gateFit.model[i]]));
  const westEnd=edge(-77.07,-77.24,bx,-77.24);
  skin(westEnd,0,.091,.057,westEnd.length,H-.169,'oxide');
  panel(westEnd,'西南山墙 · 校徽',emblems.light,.256,.177,H-6.731,4.012,4.012);
  westEnd.B(0,.096,.099,westEnd.length,.405,.624,granite);
  westEnd.B(0,.095,.713,westEnd.length,.243,.075,stone);
  westEnd.B(-1.039,.131,1.771,.673,.099,.358,0x947336);
  const display=edge(bx,-77.24,-58.67,-77.24);
  const dw=display.length-.674;
  glass(display,0,.167,1.255,dw,lowSill-1.338,7,1,{bar:.083,c:0x3e4038,mirror:.187,heavy:true,continuous:true});
  display.B(0,.137,.046,11.23,.423,.517,granite);
  display.B(0,.145,1.173,dw+.31,.51,.109,0x7b3627);
  const floor=(topGlass-.77-lowSill)/7;
  for(let j=0;j<=7;j++){
    const h=lowSill+floor*j;
    if(j<7){
      glass(display,0,.149,h+.45,dw,floor-.477,8,1,{bar:.074,c:0x504f4b,mirror:.274,split:.752,heavy:true});
      display.B(0,.362,h+1.431,dw,.338,.113,0x948d7e);
      display.B(0,.367,h+3.676,dw,.336,.083,0xa6aba9)
    }
    display.B(0,.321,h-.084,dw+.793,1.293,.503,0xcfcabb);
    display.B(0,.883,h+.208,dw+.996,.183,.244,0xebe8df);
    skin(display,0,1.001,h-.106,dw+.791,.506,'white');
    flat(display,0,1.012,h-.119,dw+.884,.066,0x736e61);
    if(j===7)openRail(display,0,.634,h+.456,dw,12,0xa7adac)
  }
  for(let j=0;j<=8;j++){
    const u=(j-4)*dw/8;
    display.B(u,.511,lowSill+.121,.169,.761,topGlass-lowSill-.972,0xbebcad);
    display.B(u,.876,lowSill+.124,.138,.109,topGlass-lowSill-.953,0xe0ddcd);
    for(let i=0;i<7;i++)display.B(u,.642,lowSill+.405+i*floor,.236,.477,.249,0x989890)
  }
  for(const sign of [-1,1]){
    const x=sign<0?bx:-58.67;
    const ret=edge(x,-77.711-.498*sign,x,-77.711+.498*sign);
    for(let j=0;j<7;j++){
      const h=lowSill+floor*j;
      glass(ret,0,.051,h+.302,.978,floor-.237,1,1,{bar:.071,c:0x3a3c36,mirror:.321,split:.752});
      ret.B(0,.153,h-.116,.987,.577,.537,granite);
      ret.B(0,.21,h+.353,2.717,.571,.044,cream)
    }
    display.B(sign*5.338,-3.419,topGlass,.686,7.226,H-topGlass,claret);
    skin(display,sign*5.338,.213,topGlass,.694,H-topGlass,'oxide')
  }
  for(let i=-2;i<=2;i++)display.B(i*1.809,-3.521,H-tip+.321,.477,7.323,.66,0x8f4936);
  display.B(0,-.341,H-tip,11.37,1.039,tip,claret);
  skin(display,0,.199,H-tip,11.392,tip,'oxide');
  display.B(0,-.31,H-.086,11.513,1.118,.114,0xc0836d);
  openRail(display,0,-.291,H,display.length,9,metal);
  const setBack=edge(bx,-70.38,-58.67,-70.38);
  glass(setBack,0,.153,40.49,10.89,4.394,8,2,{mirror:.22,split:.83});
  parapet(setBack,H);
  openRail(westEnd,0,-.09,H,westEnd.length,7,metal);
  // Red return fins between the straight bay and the rounded bay. Darker
  // recesses for condensers repeat behind the low balcony rails.
  const mdCorner=edge(-58.6,-77.24,-53.944,-77.24);
  for(let j=0;j<8;j++){
    const y=.352+j*4.878;
    balcony(mdCorner,0,y,3.952,4.729,3,{out:.839,light:0x903a30,rail:j!==3});
    if(j%3!==0){
      mdCorner.B(-.789,.73,y+.754,1.374,.469,.796,0xb1aba1);
      for(let t=0;t<6;t++)mdCorner.B(-.855,.988,y+.875+t*.108,.979,.087,.032,0x79746b)
    }
  }
  mdCorner.B(2.198,.073,.04,.78,2.112,41.897,red);
  skin(mdCorner,2.198,1.138,.048,.765,41.852,'oxide');
  // A glazed set-back above the arc. It terminates at the upright lettering.
  const upperRound=edge(-58.63,-64.886,-44.42,-64.886);
  upperRound.B(0,-3.194,businessRound-.269,upperRound.length,6.723,businessName-businessRound+.251,red);
  for(let j=0;j<2;j++){
    const y=businessRound+.137+j*2.985;
    glass(upperRound,0,.225,y,upperRound.length-.37,2.916,10,1,{mirror:.338,split:.47,bar:.095});
    for(const i of [-3,0,3])upperRound.B(i*1.417,.267,y+1.43,1.301,.347,1.483,claret);
    upperRound.B(0,.322,y+2.798,14.366,.487,.213,0xb8ab9c)
  }
  upperRound.B(0,.139,businessName-.694,14.446,.481,.689,claret);
  upperRound.B(0,.161,businessName-.106,14.51,.61,.116,0xb0806d);
  const hidden=edge(-58.67,-70.31,-58.67,-54.77);
  for(let j=0;j<2;j++)windowBay(hidden,0,37.866+j*4.208,14.179,2.658,{n:11,split:.572,ledge:true});
  const westStreet=edge(-77.07,0,-77.07,-77.24);
  stoneBase(westStreet,10,y0,{doors:[2,7],n:2});
  upper(westStreet,10,y0,H,9,{split:4,air:true,small:2,ribs:1.078,pergola:true});
  for(let i=0;i<=10;i++)westStreet.B(-38.62+i*7.724,.309,y0-.22,.81,1.09,H-y0+.215,0x914031);

  // The east wing is different: full-height return fins, a deep entrance
  // canopy and three high flights of office windows above the podium.
  sector('Mingde - Law School and east street elevation');
  const law=edge(57.02,0,57.02,-50.94);
  upper(law,6,cornice,46.58,7,{small:2,ribs:1.041,split:4,pergola:true});
  // Two levels of windows over the lower vehicle entrances and a high
  // glazed stair core at the south end. Leave the shadow gap below it.
  const arch=edge(57.02,-2.29,57.02,-10.56);
  stoneBase(arch,1,cornice,{lo:4.38,n:3});
  const bw=edge(57.02,-10.56,57.02,-51.18);
  stoneBase(bw,5,cornice,{n:3,skip:[1,2,3,4]});
  stoneBase(edge(57.02,0,57.02,-2.29),1,cornice,{n:3});
  const entry=edge(57.02,-15.64,57.02,-50.84);
  const vertical=edge(57.02,-51.18,57.02,-61.82);
  glassBlade(vertical,10.344,4.906,42.94,5,22,3,0x995040);
  for(let j=0;j<9;j++)vertical.B(0,.399,4.459+j*4.677,10.478,.919,.812,red);
  for(let i of [-1,1])vertical.B(i*5.261,.239,4.417,.628,.736,42.121,red);
  skin(vertical,0,.532,42.966,10.664,3.603,'kiln');
  parapet(vertical,46.58,10.7,.443);
  entry.B(0,.425,4.064,35.23,1.12,11.19,granite);
  skin(entry,0,1.009,4.085,35.23,11.312,'marble');
  for(let j=-1.5;j<2;j++){
    const x=j*8.204+.562;
    if(j===-1.5){
      for(let t=-2;t<=2;t++)entry.B(x+t*1.351,1.162,4.112,1.333,.327,5.673,t%2?0x857659:0x9b8861);
      for(let t=-1;t<=1;t++)entry.B(x+t*2.57,1.341,4.772,.056,.084,2.696,0xd3ba86)
    }else{
      glass(entry,x,1.116,4.116,7.263,5.227,6,1,{bar:.093,c:0x75695a,mirror:j===1.5?.39:.157,heavy:true,door:j!==1.5});
      entry.B(x,1.245,6.943,7.278,.193,.177,0xb4b0a3)
    }
    for(const a of [-1,1])windowBay(entry,x+a*2.039,11.184,3.257,2.549,{d:1.073,n:3,ledge:true,stonework:true});
  }
  for(let j=-2;j<=2;j++){
    const x=8.204*j+.562;
    entry.B(x,.871,4.06,1.21,1.181,11.242,granite);
    skin(entry,x,1.486,4.086,1.211,11.29,'marble');
    entry.B(x,1.087,4.064,.146,.926,5.682,0x8a805e);
    if(j&&Math.abs(j)<2)textTile(entry,'明法',x,1.517,6.257,.948,.563,'#fff6c3','#a46141')
  }
  for(let j=-10;j<=10;j++)entry.B(1.701*j,2.217,9.676,.221,4.136,.403,0xbdbdb2);
  for(let j=0;j<=4;j++)entry.B(0,1.12+j*.742,9.751,35.23,.142,.182,0xabaea6);
  entry.B(0,2.462,10.112,35.131,3.389,.127,0x779292);
  entry.B(0,4.138,10.029,35.244,.236,.393,0xd5d1c3);
  // On the lintel C is at the left. The Chinese and English name is
  // carved at the opposite end, not in the centre of the glass canopy.
  caption(entry,'C',-15.599,1.551,14.073,1.672,1.436,'#907059','Georgia');
  caption(entry,'明德法学楼',14.387,1.556,14.801,4.152,.557,'#756556');
  caption(entry,'Mingde Law Building',14.387,1.556,14.412,4.239,.372,'#756556','Georgia');
  const planter=edge(57.02,-50.01,57.02,-52.88);
  for(let i=0;i<3;i++){
    const h=1.35+i*1.362,depth=17.901-i*2.193;
    planter.B(0,depth/2,.044,2.844,depth,h,granite);
    planter.B(0,depth/2,h+.044,2.922,depth+.05,.161,cream);
    if(i===2){
      planter.B(0,depth/2,h+.196,2.621,depth-.38,.647,0x55622e);
      const leaf=new T.IcosahedronGeometry(1,0);
      for(let j=0;j<37;j++){
        const [s,r]=planter.pt(rand()*1.99-.93,.65+rand()*(depth-1.24));
        push(leaf,take([0x657839,0x6a8734,0x56651c,0x73691d]),[r,h+.787,-s],[.576,.446,.516])
      }
    }
  }
  const rampFace=edge(57.02,-1.346,57.02,-17.529);
  rampFace.B(0,1.66,3.414,16.358,3.59,.759,stone);
  skin(rampFace,0,3.476,3.439,16.358,.754,'pearl');
  openRail(rampFace,0,3.33,4.158,16.226,18);
  textTile(rampFace,'明德楼',-4.36,3.515,3.593,3.847,.499);
  rampFace.B(-.24,1.874,.016,.781,3.217,3.394,granite);
  const lawWell=edge(57.02,-13.439,57.02,-17.247);
  lawWell.B(0,7.447,.019,3.815,14.987,.747,granite);
  for(const u of [-1.8,1.8]){
    lawWell.B(u,7.446,.016,.327,14.92,1.08,stone);
    lawWell.B(u,7.446,1.095,.383,14.93,.068,cream);
    for(let j=0;j<=8;j++)lawWell.post(u,j*1.837,1.163,.324,.031,silver);
    pipe(lawWell.pt(u,.011,1.507),lawWell.pt(u,14.929,1.507),.048,silver)
  }
  const basement=edge(57.02,-52.01,57.02,-61.82);
  basement.B(0,2.918,3.001,9.96,5.785,1.371,granite);
  openRail(basement,0,5.698,4.352,9.824,11);
  for(const x of [-4.54,4.31])basement.B(x,3,.024,.707,5.61,3.011,stone);
  basement.B(0,-7.581,.029,9.91,.414,3.284,shadow);
  for(let j=-2;j<=2;j++)basement.B(j*1.719,-4.32,2.69,.449,.695,.046,0xe3c798);
  const lawN=edge(57.02,-10.56,76.12,-10.56),lawS=edge(76.12,-2.29,57.02,-2.29);
  for(const f of [lawN,lawS])skin(f,0,.131,.032,19.08,4.35,'pearl');
  stoneBase(edge(76.12,-70.74,76.12,-61.82),1,9.76,{n:2});
  stoneBase(edge(76.12,-61.82,76.12,-52.01),1,9.76,{lo:3.37,n:2});
  // Wide two-storey cream frame and recessed *brick* panels, as in
  // the view across the parked cars. The first two bays are infilled.
  const strip=edge(76.12,-52.01,76.12,-10.56),dx=strip.length/5.5;
  skin(strip,0,.036,.022,strip.length,9.74,'oxide');
  for(let i=0;i<5;i++){
    const x=-strip.length/2+dx*(i+.75);
    if(!i)skin(strip,x,.264,.029,dx*1.47,9.5,'marble');
    for(let j=0;j<2;j++){
      const y=1.122+4.54*j;
      for(const a of [-1,1]){
        const center=x+a*dx*.204;
        if(i===2&&j===0&&a===1)glass(strip,center,.237,.1,2.461,3.452,2,1,{door:true,heavy:true});
        else windowBay(strip,center,y,!i?2.27:2.49,2.542,{n:3,mirror:.267,depth:.103,
             d:i?.08:.31,stonework:!i,split:.707});
        strip.B(center,.381,y+2.77,2.661,.291,.188,i?0x944931:stone)
      }
    }
    const edgeX=x+dx*.492;
    strip.B(edgeX,.429,.028,.764,.831,9.656,cream);
    skin(strip,edgeX,.853,.031,.764,9.587,'marble')
  }
  strip.B(0,.395,9.143,strip.length,.903,.635,cream);
  skin(strip,0,.861,9.146,strip.length,.547,'marble');
  stoneBase(edge(76.12,-10.56,76.12,-2.29),1,9.76,{lo:4.38,n:2});
  upper(edge(76.12,-61.82,76.12,0),8,9.76,46.58,9,{small:2,split:4,air:true,grid:true,ribs:1.006,pergola:true});
  upper(edge(76.12,-70.74,76.12,-61.82),1,9.76,returnTop,6,{small:2,split:2,ribs:1.006});
  // The low return is an L in plan. Two groups of tall lights face west,
  // three face south. Above each group are three separate recessed balconies.
  // See the Bergen photograph and the additional frontal stills in survey07.
  const face=edge(43.14,-77.68,57.02,-77.68);
  const tabs=edge(43.14,-64.94,43.14,-77.68);
  for(const [f,bays,out] of [[tabs,2,.831],[face,3,.297]]){
    const pitch=f.length/bays,free=pitch-(bays===2?1.34:.914);
    const lip=bays===2?.741:.557,strip=(free-lip)/2;
    const mood=bays===2?.188:.257;
    const beam=(u,lo,w,h)=>{
      f.B(u,(out-.066)/2,lo,w,out+.066,h,red);
      skin(f,u,out+.012,lo,w+.013,h,'kiln')
    };
    for(let i=0;i<=bays;i++){
      const x=i*pitch-f.length/2,sliver=(pitch-free);
      const a=i===0?1:i===bays?-1:0;
      beam(x+a*sliver*.214,.026,sliver*(a?.604:1),lawTop-.069)
    }
    for(let i=0;i<bays;i++){
      const x=(i+.5)*pitch-f.length/2;
      beam(x,.032,lip,lawGlazing-.028);
      for(let side of [-1,1]){
        const u=x+side*(free+lip)/4;
        const h=(lawGlazing-.511)/4;
        for(let j=0;j<4;j++){
          const y=.529+j*h;
          glass(f,u,.101,y,strip+.091,h*.646,2,1,{c:0x2d2c2a,mirror:mood+.023*j,split:.753,bar:.064});
          f.B(u,.137,y+h*.641,strip+.094,.109,h*.363,j===1?0x353941:0x414943);
          for(let z=0;z<4;z++)flat(f,u,.204,y+h*(.648+z*.114),strip+.098,.062,0x242a26);
          if(j===0)for(let v=0;v<9;v++)flat(f,u,.213,y+h*.719+v*.077,strip-.094,.024,0x676759)
        }
        for(let t of [-1,0,1])f.B(u+t*(strip-.041)*.5,.226,.491,.071,.184,lawGlazing-.424,0x343634)
      }
      const step=(lawTop-lawGlazing-.297)/3,open=step-1.32;
      for(let j=0;j<3;j++){
        const h=lawGlazing+step*j;
        beam(x,h,free,1.32);
        windowBay(f,x,h+1.314,free+.062,open+.047,{n:bays===2?3:2,d:.095,depth:.19,
            mirror:.339,bar:.082,c:0x3c3c38,split:.783});
        for(let a=-1.5;a<2;a++)f.B(x+a*(free-.091)/3,out+.078,h+1.338,.052,.074,.807,silver);
        for(let t=0;t<8;t++)f.B(x,out+.059,h+1.365+t*.108,free+.041,.089,t===7?.071:.04,
          t===7?0xe4e1d6:0xbab9ae)
      }
    }
    beam(0,.023,f.length,.546);
    beam(0,lawTop-.431,f.length+.1,.385);
    f.B(0,.41,lawTop-.094,f.length+.206,1.076,.148,0xb78872);
    pipe(f.pt(-f.length/2,.311,lawTop+.201),f.pt(f.length/2,.311,lawTop+.201),.049,silver);
    for(let i=0;i<=12;i++)f.post((i/12-.5)*f.length,.311,lawTop+.024,.192,.024,louver)
  }
  // Stone corner, a pair of small wall lights and the edge of the planter.
  solid(42.872,-77.584,.033,1.021,.844,lawTop-.064,red);
  skin(tabs,6.294,.876,.072,.77,lawTop-.162,'kiln');
  skin(face,-7.106,.342,.037,1.048,lawTop-.123,'kiln');
  for(const [f,x]of [[tabs,6.123],[face,-6.498]]){
    f.B(x,.659,8.695,.165,1.219,.112,silver);
    f.B(x,1.203,8.592,.364,.272,.239,stone);
    f.B(x,1.355,8.625,.315,.055,.152,0xf5ecd8)
  }
  for(let j=0;j<12;j++)tabs.B((j-5.5)*1.065,1.568,.031,1.051,1.672,.632,0xc9c1b4);
  tabs.B(0,1.546,.653,12.843,1.817,.089,cream);
  const diagonal=edge(68.92,-77,76.12,-70.74);
  upper(diagonal,2,.079,returnTop,8,{small:2,ribs:.704,continuous:true,split:2});
  const angle=edge(62.5,-77.68,68.92,-77);
  glassBlade(angle,5.974,1.336,returnTop-1.27,5,17);
  parapet(angle,returnTop);
  const service=edge(57.02,-77.68,62.5,-77.68);
  bayEnd(service,1,returnTop,8,{continuous:true,ribs:1.04});
  const inset=edge(57.02,-61.82,57.02,-77.68);
  windowBay(inset,0,lawTop+.548,12.89,2.354,{n:10,ledge:true,mirror:.326});
  parapet(inset,returnTop);
  const highFace=edge(57.02,-61.82,76.12,-61.82);
  upper(highFace,3,returnTop,46.58,3,{ribs:.823,split:0,small:2,grid:true});
  bayEnd(edge(57.02,-61.82,46.5,-61.82),2,lawTop,7,{ribs:.84,grid:true});
  for(const f of [edge(46.5,-61.82,46.5,-64.94),edge(46.5,-64.94,43.14,-64.94)]){
    for(let i=0;i<7;i++)windowBay(f,0,1.228+4.306*i,1.73,2.156,{n:2})
  }
  // Low equipment bank on the east return, visible from above the square.
  for(const z of [-68.86,-66.512]){
    for(let i=0;i<5;i++){
      const x=48.17+i*1.658;
      solid(x,z,lawTop+.019,1.231,1.473,1.118,0xa9a89d);
      const [s,r]=md(x,z);
      rod(s,r,lawTop+1.137,.085,.489,0x4a524f);
      rod(s,r,lawTop+1.226,.043,.107,0x928c7b);
      for(let t=-2;t<=2;t++)solid(x+.171*t,z,lawTop+1.239,.021,.92,.026,0xb6b3a8)
    }
    for(let i of [-1,1])solid(51.48,z+i*.5,lawTop+.028,8.425,.16,.189,metal)
  }

  buildMingdeCourt(k,{solid,pt,upper,bayEnd,stoneBase,parapet,openRail,glassBlade,balcony,emblems,bronze});

  // Upper walkways, roof hatches, drains and the large circular void visible
  // in the two orthophotos. Do not fill the central opening with a flat disk.
  sector('Mingde - roof oculus and pergolas');
  const ring=new T.Shape();
  ring.moveTo(-17.85,-9.81);ring.lineTo(17.85,-9.81);ring.lineTo(17.85,9.81);ring.lineTo(-17.85,9.81);ring.closePath();
  const opening=new T.Path();
  opening.absarc(0,0,6.674,0,Math.PI*2,true);ring.holes.push(opening);
  const cap=new T.ExtrudeGeometry(ring,{depth:.646,curveSegments:50,bevelEnabled:false});
  const [mx,mr]=md(ax,9.37);
  const [a,b]=Y.axis;
  const floorMat=new T.Matrix4().makeBasis(new T.Vector3(b,0,-a),new T.Vector3(a,0,b),new T.Vector3(0,-1,0));
  cap.applyMatrix4(floorMat);
  push(cap,0xd3d1c2,[mr,66.381,-mx]);cap.dispose();
  for(let i=0;i<80;i++){
    const t=i*Math.PI/40,q=(i+1)*Math.PI/40,p=(v,h)=>pt(ax+6.711*Math.cos(v),9.37+6.711*Math.sin(v),h);
    for(let h of [65.817,66.493])pipe(p(t,h),p(q,h),.104,0xdcded5);
    if(!(i%4))pipe(p(t,65.786),p(t,66.547),.069,0x858b88)
  }
  // The underside around the opening is cool grey. Break up the
  // reflection with the regular joints in the soffit.
  for(let i=-10;i<=10;i++)for(let j=-7;j<=7;j++){
    const x=i*1.643,z=j*1.274;
    if(Math.hypot(x,z)<7.687)continue;
    solid(ax+x,9.37+z,65.612,1.604,1.231,.146,0x535958)
  }
  const soffit=new T.RingGeometry(6.677,8.69,84);
  soffit.rotateX(Math.PI/2);push(soffit,0x555858,[mr,65.693,-mx],[1,1,1]);soffit.dispose();
  for(let s of [-1,1]){
    for(let y of [61.12,63.53,66.04])solid(ax+s*16.5,9.37,y,6.421,19.22,.291,0x929391);
    for(let j=0;j<6;j++){
      solid(ax+s*15.428,1.58+j*3.13,61.09,.382,.41,5.369,0xd0cabb);
      solid(ax+s*16.922,1.58+j*3.13,66.401,5.373,.194,.304,0x868e86)
    }
    for(let i=0;i<5;i++)solid(ax+12.15*s,2.46+i*3.41,61.081,.418,.513,4.65,0x898382);
    for(const [sign,lo,hi,top] of tiers){
      if(s!==sign)continue;
      const x=ax+s*(lo+hi)*.5;
      solid(x,10.95,top+.021,3.11,5.14,1.171,0x9f7e70);
      solid(x,10.95,top+1.192,3.29,5.34,.147,0xb5aca2);
      for(let j=-2;j<=2;j++)solid(x+.584*j,10.95,top+1.34,.132,5.313,.097,louver)
    }
    for(let i=0;i<=8;i++){
      const x=s<0?-67.8:66.5,z=-57.7+i*6.69,top=s<0?47.91:46.58;
      solid(x,z,top-2.685,9.584,4.638,.16,0x84766c);
      for(let j=-1;j<=1;j++){
        solid(x+j*2.47,z,top-2.524,1.645,2.094,.816,0xb8b6a8);
        const [u,v]=md(x+j*2.47,z);
        rod(u,v,top-1.716,.034,.546,0x515a58);rod(u,v,top-1.652,.081,.171,0x969486)
      }
    }
  }
  buildMingdeStairs(k,emblems.dark)
}

function buildMingdeStairs(k,badge){
  const {T,frame,Y,pipe,panel,sector,skin,flat,stretch,facets,sheet,stone,metal,granite,silver,cream}=k;
  sector('Mingde and Huixian - granite steps');
  for(const step of Y.steps){
    const {center,unit,width:w,count:n,run,rise,landing:g,advance:L,top:y}=step;
    if(step.sunken)continue;
    const f=frame(center,unit,w),end=g+L,lite=0xbcb9b1,dim=0x99968c;
    f.B(0,g*.5-.038,.014,w,g+.076,y+.012,stone);
    const joint=(d,h,span,tone=0x888278)=>{
      const b=Math.max(2,Math.round(w/1.66));
      for(let j=1;j<b;j++)f.B(w*(j/b-.5),d,h,.015,span,.004,tone)
    };
    f.B(0,g/2,y-.068,w,g,.11,lite);
    joint(g/2,y+.043,g);
    for(let i=1;i<g/.863;i++)f.B(0,g-i*.863,y+.043,w,.014,.004,dim);
    for(let i=0;i<n;i++){
      const d=g+i*run+(step.mid&&i>=step.mid.after?step.mid.length:0),h=y-i*rise;
      if(i===step.mid?.after){
        const mid=step.mid.length;
        f.B(0,d-mid*.5,.012,w,mid,h+.031,lite);
        joint(d-mid*.5,h+.043,mid)
      }
      f.B(0,d+run/2,.017,w,run+.007,h+.011,i%3===1?0xa29c90:0xaaa69e);
      f.B(0,d+run/2+.017,h-.007,w+.02,run+.029,.049,i%3===1?0xb9b6ae:lite);
      flat(f,0,d+run+.005,h-.058,w,.035,0x726f68);
      f.B(0,d+run-.036,h+.042,w,.019,.0016,dim);
      if(step.badge||n>6)joint(d+run/2,h+.043,run)
    }
    if(step.key==='auditorium')continue;
    // Sloped capstones and rails stop at the low kerb. The centre section
    // of the broad stair stays clear of handrails, as in the two walks.
    for(const x of [-w/2,...step.rails,w/2]){
      const side=Math.abs(x)===w/2;
      const hw=side?.184:.084;
      if(side){
        f.B(x,g/2,.019,2*hw,g,y+.366,granite);
        f.B(x,g/2,y+.38,2*hw+.06,g,.07,cream);
        const part=sheet('trim').face;
        for(const u of [x-hw,x+hw])part([f.pt(u,g,.018),f.pt(u,end,.018),f.pt(u,end,.392),f.pt(u,g,y+.392)],granite,null,u>x);
        part([f.pt(x-hw,end,.018),f.pt(x+hw,end,.018),f.pt(x+hw,end,.393),f.pt(x-hw,end,.393)],granite);
        part([f.pt(x-hw,end,.392),f.pt(x+hw,end,.392),f.pt(x+hw,g,y+.392),f.pt(x-hw,g,y+.392)],cream)
      }
      const deck=step.mid?g+step.mid.after*run:0;
      const rails=step.mid?[[g,y],[deck,step.mid.after*rise],[deck+step.mid.length,step.mid.after*rise],[end,0]]:[[g,y],[end,0]];
      for(let j=1;j<rails.length;j++){
        const [a,h0]=rails[j-1],[b,h1]=rails[j];
        const nPost=Math.ceil((b-a)/1.78);
        for(let i=0;i<=nPost;i++){
          if(j>1&&i===0)continue;
          const d=a+i*(b-a)/nPost,h=h0+i*(h1-h0)/nPost;
          f.post(x,d,h+(side?.17:.067),side?.849:.961,.042,silver);
          f.post(x,d,h+(side?.296:.057),.083,.072,metal)
        }
        for(const height of [.56,1.021]){
          pipe(f.pt(x,a,h0+height),f.pt(x,b,h1+height),height===.56?.019:.046,silver);
          if(side&&j===1)pipe(f.pt(x,0,y+height),f.pt(x,g,y+height),.034,silver)
        }
      }
      if(side)for(let d=0;d<g-.11;d+=1.438)f.post(x,d,y+.434,.58,.039,silver)
    }
    if(step.badge){
      // BV1w1421i7Xj, 21:54. A round upright plinth, cut on the bias.
      // The cap and the rings share z = level - slope * outwardDistance.
      // In particular there are no rectangular corners behind the emblem.
      const {depth:D,radius:R,base,level:H,slope}=step.drum;
      const angle=Math.atan(slope),segments=144;
      const pos=[],rgb=[],idx=[];
      function ring(radius,y,tilt,col){
        const at=pos.length/3,c=new T.Color(col);
        for(let j=0;j<segments;j++){
          const t=j*2*Math.PI/segments,z=radius*Math.sin(t);
          pos.push(radius*Math.cos(t),y-z*tilt,z);
          rgb.push(c.r,c.g,c.b)
        }
        return at
      }
      function link(a,b){
        for(let i=0;i<segments;i++){
          const j=(i+1)%segments;
          idx.push(a+i,b+i,a+j,a+j,b+i,b+j)
        }
      }
      const start=ring(R-.014,base,0,0xb0aca2);
      const foot=ring(R,base+.05,0,0xcfcabf);
      const shoulder=ring(R,H-.04,slope,0xeee8da);
      link(start,foot);link(foot,shoulder);
      link(ring(R,H-.04,slope,0xe8e3d6),ring(R-.024,H,slope,0xfff7e9));
      for(const top of [true,false]){
        const loop=top?ring(R-.024,H,slope,0xfffaee):ring(R-.014,base,0,0xb0aca2);
        const centre=pos.length/3;
        pos.push(0,top?H:base,0);rgb.push(...rgb.slice(3*loop,3*loop+3));
        for(let i=0;i<segments;i++){
          const a=loop+i,b=loop+(i+1)%segments;
          if(top)idx.push(centre,b,a);else idx.push(centre,a,b)
        }
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
      geo.setIndex(idx);geo.computeVertexNormals();
      const drum=k.mesh('明法大台阶 · 斜切圆柱',geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.74}),true);
      const [s,r]=f.pt(0,D);
      drum.position.set(r,0,-s);drum.rotation.y=f.angle;
      const width=2*(R-.062),height=width/Math.cos(angle);
      const mark=panel(f,'法学楼 · 大台阶校徽',badge,0,D+.001,H+.001-height/2,width,height);
      mark.rotateX(angle-Math.PI/2)
    }
  }
}
