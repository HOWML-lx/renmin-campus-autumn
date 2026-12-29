/* North housing courts. Use the surveyed wall orientation even on the
   slightly skew returns. A blank stair gable is never a second front door. */
function buildZhixing(api){
  const k=westFabric(api),Z=api.data.zhixing;
  const {T,box,rod,group,sector,frame,side,shift,pipe,poly,slab,skin,sheet,flat,rim,
      glass,caption,panel,mesh,corners,facets}=k;
  const rand=studyRandom(91378),pick=a=>a[Math.floor(rand()*a.length)];
  const bone=0xefe6d2,putty=0xd4cabe,rail=0xb7b9ac,shadow=0x444342,lead=0x56565a;
  const peach=0xd88871,light=0xf4e7cf,garnet=0xc7766a,axle=0x928f7d;
  function normal(f){
    const [a,b]=f.u;return Math.abs(a)>.72?(a>0?'N':'S'):(b>0?'E':'W')
  }
  function coordinate(f,v){return (v-(Math.abs(f.u[0])>.72?f.pt(0,0)[0]:f.pt(0,0)[1]))/(Math.abs(f.u[0])>.72?f.u[0]:f.u[1])}
  function cover(f,u,d,y,w,h,depth,tint,side=tint,top=tint){
    const face=sheet('trim').face,a=u-w/2,b=u+w/2,t=y+h,D=d+depth;
    flat(f,u,D,y,w,h,tint);
    for(const x of [a,b])face([f.pt(x,d,y),f.pt(x,D,y),f.pt(x,D,t),f.pt(x,d,t)],side,null,x===b);
    for(const z of [y,t])face([f.pt(a,d,z),f.pt(b,d,z),f.pt(b,D,z),f.pt(a,D,z)],z===t?top:side,null,z===t)
  }
  function sash(f,x,d,z,w,h,n=3,frameColor=bone,split=.72,guard=false){
    flat(f,x,d-.015,z-.07,w+.134,h+.14,0x564c43);
    if(z<12.2){
      glass(f,x,d,z,w,h,n,1,{c:frameColor,split,bar:.048,mirror:.188+rand()*.14,open:rand()<.067?.145:0});
      rim(f,x,d+.038,z,w,h,.128,.037,0x978777,0xd2c5b0);
      f.B(x,d+.124,z-.089,w+.187,.19,.076,putty)
    }else{
      f.pane(x,d,z,w,h,false,0,.19+rand()*.164);
      for(let i=0;i<=n;i++)flat(f,x+w*(i/n-.5),d+.027,z,.046,h,frameColor);
      for(const q of [0,split,1])if(q!==null)flat(f,x,d+.028,z+h*q-.021,w+.071,.047,frameColor);
      flat(f,x,d+.05,z-.074,w+.145,.062,putty)
    }
    if(guard){
      for(const y of [.09,.211,.332])flat(f,x,d+.226,z+y,w+.022,.021,rail);
      if(z<14)for(let i=0;i<=Math.floor(w/.216);i++)flat(f,x+w*(i/Math.floor(w/.216)-.5),d+.224,z,.018,.366,rail)
    }
  }
  function condenser(f,x,d,z,cradle){
    const w=cradle?1.147:.838,l=cradle?.58:.397,h=cradle?.696:.574;
    const tone=pick([0xd0cbb8,0xdfd9cd,0xbcb5a5,0xc7beae,0xe4dfd4]);
    cover(f,x,d,z,w,h,l,tone,0xaba290,0xe6ddc8);
    if(cradle){
      flat(f,x,d+l+.006,z+.055,w-.136,h-.15,0x898575);
      const count=z>12?4:7;
      for(let i=0;i<count;i++)flat(f,x,d+l+.024,z+.07+.51*i/count,w-.108,z>12?.044:.027,0xc7c6b6);
      if(z<16.4){
        for(const dx of [-.45,.453])f.B(x+dx,d+.26,z-.098,.052,.676,.107,0x989781);
        flat(f,x,d+l+.026,z+.568,w+.01,.061,bone)
      }
    }else{
      if(z<15.6){
        const circle=(radius,v,c)=>sheet('trim').face(Array.from({length:14},(_,j)=>{
          const a=j*Math.PI/7;return f.pt(x-.092+radius*Math.cos(a),d+l+v,z+.299+radius*Math.sin(a))}),c);
        circle(.222,.011,0x757567);circle(.187,.016,0x8a8982);circle(.04,.023,0xc2bebb);
        for(let i=-4;i<=4;i++)flat(f,x-.092,d+l+.027,z+.3+i*.043,2*Math.sqrt(.046-i*i*.00185),.012,0xc6c5b9);
        flat(f,x+.246,d+l+.01,z+.38,.16,.043,0x855348);
        pipe(f.pt(x+.26,d+.066,z),f.pt(x+.53,d+.033,z-.233),.021,0xaaa394)
      }else flat(f,x-.098,d+l+.019,z+.089,.443,.368,0x99958a)
    }
  }
  // Narrow, slightly stippled tile plates. A long uninterrupted stripe at
  // each slab and the white recessed window grid are separate layers.
  function dormWall(b,f,e,entries){
    const sideName=normal(f),w=f.length,H=b.height,F=b.floors,key=b.key;
    const mid=key==='z4',bar=key==='z1'||key==='z5'||mid,along='NS'.includes(sideName);
    const pale=key==='z3'||key==='z2',strip=bar&&!along,tower=!bar;
    const exposed=tower?('SN'.includes(sideName)||(key==='z3'?sideName==='W':sideName==='E')):along;
    const base=3.56,step=(H-base-.14)/(F-1),baseColor=pale?0xd98978:mid?0xe19681:0xce7568;
    const slot=key==='z4'&&along;
    const gate=slot?[coordinate(f,695.52),coordinate(f,701.34)].sort((a,b)=>a-b):null;
    function wall(y,h,fun){
      if(!slot||y>=6.138)return fun(0,w,y,h);
      const low=Math.min(6.14-y,h);
      const [l,r]=gate;
      fun((l-w/2)*.5,l+w/2,y,low);fun((r+w/2)*.5,w/2-r,y,low);
      if(h>low+.002)fun(0,w,y+low,h-low)
    }
    wall(.017,base,(x,span,y,h)=>skin(f,x,.019,y,span+.016,h,'pearl',0x93999b,3.37));
    wall(base,H-base+.14,(x,span,y,h)=>skin(f,x,.024,y,span+.014,h,'white',baseColor,4.61));
    const pier=strip?(key==='z1'&&w>16?2.51:1.03):pale?2.72:1.96;
    const free=w-pier*2;
    const n=Math.max(1,Math.round(free/3.485)),pitch=free/n;
    const nearEnd=key==='z1'&&sideName==='W'&&w>16,returnEnd=key==='z1'&&sideName==='W'&&w<12.35;
    const blank=strip&&(w<12.35||key==='z4'&&sideName==='W'||key==='z5'&&sideName==='E');
    for(let j=0;j<=F-1;j++){
      const z=base+j*step;
      if(key==='z1'&&j===0)continue;
      wall(z-.239,nearEnd?.55:.446,(x,span,y,h)=>flat(f,x,.052,y,span+.02,h,bone))
    }
    if(!blank&&exposed&&n>=3){
      for(let j=0;j<=n;j++){
        const x=-free/2+pitch*j;
        if(j===0&&n>8||j===n&&n>8&&key!=='z4')continue;
        const y=(slot&&x>gate[0]-.46&&x<gate[1]+.46)?6.149:base-.03;
        f.B(x,.151,y,.296,.339,H-y+.29,light)
      }
    }
    if(nearEnd){
      // Uninterrupted courses at the NW corner. The narrow staircase
      // window appears close to the middle of the return, not at its end.
      f.B(0,.057,.08,w+.023,.146,.56,0x858481);
      for(let j=0;j<F-1;j++){
        const z=base+j*step;
        const dx=-.876;
        sash(f,dx,.067,z+.317,.904,1.226,1,0xe0d7c6,.853);
        if(j%3!==0&&j!==7)flat(f,dx,.181,z+.392,.79,1.044,0xf4eabe)
      }
      sash(f,1.09,.136,1.049,1.028,1.397,2,rail);
    }else if(returnEnd){
      // The short folded end is visible beyond the long row of north
      // windows. It has one white stack, plus a small stair light.
      const x=w*.5-4.07;
      for(let j=0;j<F;j++){
        const z=j?base+(j-1)*step:0;
        if(j){
          flat(f,x,.118,z-.01,3.21,step+.03,bone);
          sash(f,x,.187,z+.835,2.243,1.627,3,0xe5d9c8,.72,true);
          condenser(f,x-.603,.226,z+.116,true);
          for(const a of [-1,1])flat(f,x+a*1.51,.261,z,.134,step+.055,light)
        }
        sash(f,w/2-1.82,.085,z+(j?.51:.95),.954,1.197,1,0xe5d9c8,.75);
      }
      f.B(x,.107,H-.045,3.24,.51,.927,bone)
    }else if(!blank)for(let i=0;i<n;i++){
      const x=(i-(n-1)/2)*pitch,u=Math.abs(x)/(w/2);
      const stair=strip||tower&&i===Math.floor(n/2)&&!exposed,slit=stair&&u<.285;
      if(strip&&!slit&&i!==0&&i!==n-1)continue;
      const W=Math.min(pitch-.583,stair?1.391:exposed?2.04:1.783);
      if(W<.48)continue;
      for(let j=0;j<F;j++){
        const floor=j?base+(j-1)*step:0;
        const z=floor+(j?1.034:1.19);
        if(key==='z5'&&sideName==='W'&&floor<14.6)continue;
        if(slot&&x+W/2+.32>gate[0]&&x-W/2-.32<gate[1]&&z<6.17)continue;
        if(!j&&entries.some(p=>Math.abs(p.offset-x)<(p.width+W)/2+.41))continue;
        const corner=i===0||i===n-1;
        if(!j&&corner&&w<18)continue;
        // Red stair cores interrupt the room grid. Along the street,
        // step the white room stacks out above a darker stone sill.
        const northWing=key==='z1'&&e===4;
        if(j && (northWing&&(i===4||i===n-3) || key==='z2'&&e===2&&i>=n-2)){
          flat(f,x,.107,floor+.237,pitch-.122,step-.453,0xc77d6e);
          sash(f,x,.119,floor+.92,1.403,1.218,2,0xece0cf,.738);
          continue
        }
        if(!j&&northWing&&i>=n-2){
          flat(f,x,.072,.049,pitch,.964*base,0x554e53);
          f.B(x+pitch/2-.19,.22,.074,.315,.423,base-.14,0x89817c);
          sash(f,x-.151,.101,.95,1.78,1.692,3,0xc7c2b8,.746);
          continue
        }
        const projection=northWing&&j&&(i===n-1||i>n-6&&i<n-3);
        const d=projection?.571:j&&exposed?.132:.067;
        if(projection){
          cover(f,x,.073,floor+.007,pitch-.06,step,.42,bone,putty,light);
          flat(f,x,.517,floor+.165,pitch-.2,.67,0xd3927b)
        }
        if(j&&exposed){
          const w1=pitch-.297;
          flat(f,x,.067,floor+.079,w1,step-.24,i%5===0?garnet:peach);
          cover(f,x,.078,floor+.109,w1+.04,.344,.315,light,0xad9278,bone);
          for(let a of [-1,1])flat(f,x+a*(w1+W)*.25,.082,floor+.421,(w1-W)/2+.023,step-.492,light)
        }
        sash(f,x,d,z,W,j?1.478:1.641,stair?2:3,0xe2e0ce,.791,!stair&&j>0);
        if(j&&!stair&&(!corner||exposed||rand()>.45)){
          const dx=(x>0?1:-1)*Math.min(.71,(pitch-1.32)*.47);
          condenser(f,x+dx,d+.043,floor+.182,true)
        }
        if(!j){
          for(let k=-3;k<=3;k++)flat(f,x+W*k/7,d+.211,z,.019,1.636,0x999991);
          if(rand()<.38)condenser(f,x+.153,.11,.37,false)
        }
      }
    }
    const roof=H+.33;
    f.B(0,.077,H-.108,w+.116,.418,.443,0xe9dbc2);
    if(strip){
      if(nearEnd){
        for(const z of [.104,.327,.565])flat(f,0,.063,roof+z,w,.052,lead);
        for(let j=0;j<=6;j++)f.B((w-.16)*(j/6-.5),.024,roof,.062,.108,.789,lead);
        f.B(0,.042,roof+.727,w,.156,.091,rail)
      }else f.B(0,-.094,roof,w+.037,.198,.51,baseColor);
      if(!blank)for(let i=0;i<2;i++)f.post(w*.5-.367-i*.36,.181,.274,H-.428,.052,0xaea18d)
    }else{
      for(const z of [.104,.327,.565])flat(f,0,.063,roof+z,w,.066,lead);
      const rails=Math.max(2,Math.round(w/2.95));
      for(let j=0;j<=rails;j++)f.B((w-.24)*(j/rails-.5),.024,roof,.134,.187,.776,light);
      f.B(0,.024,roof+.71,w,.219,.112,rail)
    }
    if(!entries.length||strip)return;
    for(const p of entries){
      const x=p.offset;
      f.B(x,.568,base-.063,p.width+.391,1.32,.29,0xadafa8)
    }
  }


  function yiTower(b,f,e,entries){
    const w=f.length,F=b.floors,H=b.height,step=(H-.37)/F,n=normal(f),red=b.key==='yi2';
    const stripe=red?0xc4715e:0xe5a674,wall=red?0xeac9b0:0xf0d6ac,edge=red?0xad6654:0xc9946c;
    skin(f,0,.027,.023,w,H,'white',wall,4.84);
    f.B(0,.047,.015,w+.04,.174,.596,edge);
    const along='NS'.includes(n),outer=n==='W'&&red||n==='E'&&!red;
    // The angled lights at the outer corners and the smaller shafts in
    // the middle of the tower have separate projections at every level.
    const strips=along?[[-.311,4.54,.968],[.304,4.51,1.014]]:
      [[-.35,3.57,.83],[.002,4.11,1.04],[.344,3.57,.84]];
    const ribs=along?[-.459,-.052,.051,.459]:[-.436,-.241,.246,.436];
    for(const p of ribs){
      const bw=outer?1.79:1.1;
      f.B(p*w,.206,.528,bw,.523,H-.327,wall)
    }
    for(let j=0;j<F;j++){
      const z=j*step+.023;
      flat(f,0,.096,z+.027,w+.053,.135,edge);
      for(const p of ribs)flat(f,p*w,.482,z+.026,outer?1.799:1.111,.119,edge);
      for(const [pos,width,dp] of strips){
        const x=pos*w;
        if(!j&&entries.some(q=>Math.abs(q.offset-x)<(width+q.width)*.5+.18))continue;
        const a=x-width/2,c=x+width/2,h=step-1.365;
        // Enclosed balconies. Windows continue around the angled cheek.
        const front=side(f.pt(a+.42,dp),f.pt(c-.42,dp));
        const sides=[side(f.pt(a,.054),f.pt(a+.42,dp)),front,side(f.pt(c-.42,dp),f.pt(c,.054))];
        const tone=j===0&&pos<0?0xcf9884:stripe;
        for(const [k,q]of sides.entries()){
          const l=q.length;
          flat(q,0,.04,z-.008,l+.027,step+.018,tone);
          if(j<2||j%6===1)flat(q,0,.048,z+.07,l,.07,edge);
          if(k===1){
            sash(q,0,.095,z+1.124,l-.132,h,4,pick([0xe6ded0,0xc4c8b5,0xb7ae9a]),.752)
          }else{
            q.pane(0,.067,z+1.09,l-.046,h+.053,false,0,.21);
            flat(q,0,.096,z+1.122,l,.041,0xddd9c2);
            for(const sign of [-1,1])flat(q,sign*(l-.059)/2,.094,z+1.091,.054,h+.071,0xf2ddc5)
          }
        }
        if(!j||j===F-1||j%5===0)front.B(0,-.358,z+.021,front.length+.228,.851,.137,tone)
      }
      const regular=along?[-.163,.154]:[-.178,.182];
      for(const [i,v]of regular.entries()){
        const x=v*w;
        if(!j&&entries.some(q=>Math.abs(x-q.offset)<q.width/2+1.1))continue;
        if(!outer||j%5!==1||i!==0)sash(f,x,.117,z+1.206,1.456,1.357,2,0xebe4d5,.721,j===0);
        if(rand()>.19||j<3)condenser(f,x+(i?-.946:.951),.148,z+.677,false)
      }
      if(along){
        if(j||!entries.length)sash(f,0,.136,z+1.05,1.53,1.575,2,0xacaea5,.72)
      }else if(!outer&&j>0){
        for(const sg of [-1,1])if(j%4!==0)condenser(f,sg*.089*w,.111,z+.88,false)
      }
    }
    for(const x of [-.213,.213])f.post(x*w,.143,.39,H-.64,.058,0xab9d82);
    f.B(0,.029,H-.276,w+.234,.731,.43,wall);
    f.B(0,.07,H+.111,w+.281,.961,.197,putty);
    for(const [d,width,depth]of strips)f.B(d*w,.463,H-.479,width+.452,depth+1.192,.691,wall);
    if(n==='W'&&red)for(let j=0;j<3;j++)
      flat(f,-.112*w,.163,.766+.074*j,.38-j*.065,.027,0xb3604d)
  }

  function walkUp(b,f,e,entries){
    const y=b.key==='yi1',w=f.length,H=b.height,F=b.floors,step=(H-.321)/F,n=normal(f);
    const end='WE'.includes(n),front=n==='S';
    if(y)skin(f,0,.028,.12,w,H,'kiln',0xefcbc0,3.29);
    else skin(f,0,.03,.118,w,H,'pearl',0xffecd3,4.78);
    f.B(0,.044,.074,w+.149,.188,.522,0xa09782);
    f.B(0,.072,H-.373,w+.562,.689,.247,0xc9c5b4);
    f.B(0,.034,H-.095,w+.74,.902,.132,0x988d7e);
    if(end){
      for(let j=0;j<F;j++){
        sash(f,w*.14,.063,.92+j*step,1.138,1.64,2,0xccd0c8,.723);
        if(!y||n==='E')sash(f,-w*.17,.067,1.29+j*step,1.38,1.01,2)
      }
      f.post(w*.34,.111,.073,H-.245,.082,0x958371);
      k.textTile(f,b.name,-w*.15,.172,3.37,2.026,.601,'#eeefe6','#326282');
      return
    }
    const units=y?4:5,spread=w/units;
    // Every street-facing stair is located by its own landing, including
    // the offset bay beside the printing counter.
    const axes=Array.from({length:units},(_,i)=>entries.length?entries.slice().sort((a,b)=>a.offset-b.offset)[i].offset:
      (i-(units-1)/2)*spread);
    for(const [i,x]of axes.entries()){
      const l=i?(axes[i-1]+x)/2:-w/2,r=i===axes.length-1?w/2:(axes[i+1]+x)/2;
      for(let j=0;j<F;j++){
        const z=j*step+.042;
        if(j||!entries.length)sash(f,x,.067,z+.875,1.32,1.716,2,0xdad7c8,.736,j===0);
        for(const dir of [-1,1]){
          const extent=dir<0?x-l:r-x;
          const sw=Math.min(extent*.693,4.07);
          const u=x+dir*(sw*.5+1.193),D=front?1.006:.603;
          const old=j===F-1?0xb2a590:pick([0xdacaae,0xe8dfc6,0xdcc7b0,0xcdbe9f]);
          const shop=front&&y&&f.pt(u,0)[0]>760.05;
          if(!j&&shop)continue;
          // Glazed porches are boxed on three sides with a narrow tile sill.
          const plane=front?D:.476;
          if(!y||front){
            f.B(u,D*.5,z,sw,D,.932,old);
            for(const sign of [-1,1]){
              f.B(u+sign*(sw-.086)/2,D*.5,z+.923,.102,D,step-.905,old);
              if(front)flat(side(f.pt(u+sign*sw/2,.103),f.pt(u+sign*sw/2,D)),
                    0,-sign*.018,z+1.069,D-.127,1.498,0x6b7872)
            }
            f.B(u,D*.5,z+step-.23,sw+.124,D+.167,.257,0xc3b8a6);
            sash(f,u,D+.037,z+.979,sw-.181,step-1.292,4,pick([0x7c8177,0xe1dfcf,0xa49e8c]),.781,!j&&front);
            if(rand()>.38)condenser(f,u+dir*(sw*.5-.386),D+.083,z+.231,false);
            if(j===0||j===1&&rand()>.45){
              for(let t=-8;t<=8;t++)flat(f,u+t*sw/17,D+.281,z+.931,.018,step-1.132,0x8b8f85);
              for(const z0 of [1.39,2.36])flat(f,u,D+.295,z+z0,sw,.029,0x7e7f7b)
            }
          }else{
            sash(f,u,.084,z+.935,sw-.722,1.484,3,0xdcc9ae,.707,j===0);
            if(rand()<.47)condenser(f,u-dir*.803,.103,z+.27,false)
          }
          const remain=extent-sw-1.21;
          if(remain>1.1&&(!shop||j)){
            sash(f,x+dir*(extent-remain/2),.079,z+1.048,Math.min(1.52,remain-.236),1.445,2,0xd1c6b4,.749,!j)
          }
        }
      }
      f.post(x-1.026,.147,.157,H-.32,.069,0x98968c);
      if(!y&&i%2===1)f.post(x+1.032,.155,.157,H-.28,.066,0xae8664)
    }
    if(y&&front){
      const x=coordinate(f,765.63);
      f.B(x,.56,.08,8.51,1.19,2.87,0x726857);
      glass(f,x,1.192,.193,8.23,2.25,9,1,{c:0x575f58,bar:.061,mirror:.146});
      f.B(x,1.134,2.408,8.66,1.079,.286,0x473f3b);
      k.textTile(f,'打印 · 复印',x-1.426,1.752,2.293,2.834,.526,'#fff4e7','#a12c30');
      f.B(x+2.72,1.386,2.577,2.531,1.293,.284,0x3f6387);
      const shop=paper(288,412);
      shop.fillStyle='#9b2731';shop.fillRect(0,0,288,412);
      shop.fillStyle='#fea';shop.font='bold 36px Microsoft YaHei';shop.textAlign='center';
      ['打印复印','资料装订','图文制作','证件照','论文排版','彩色印刷'].forEach((t,i)=>campusType.onBoard(shop,t,144,64+i*58));
      panel(f,'图文店立牌',shop,x-2.561,1.389,.566,.731,1.18);
      f.B(x-.66,1.594,.885,1.784,.51,.101,putty);
      for(let s of [-1,1])f.B(x-.66+s*.72,1.534,.073,.064,.06,.817,0x969b9a)
    }
  }


  function stepFront(entry,index){
    const st=Z.steps[index],f=frame(entry.center,entry.unit),top=st.top+.054;
    const {key,house,width:w}=entry;
    const low=/^(j22|y1u)/.test(key);
    sector('09 / '+key+' threshold');
    for(let j=0;j<=st.count;j++){
      const deck=j===st.count,d=deck?st.landing:st.run,z=top-Math.max(0,st.count-j-1)*st.rise;
      const u=deck?d/2:st.landing+st.advance-st.run*(j+.5);
      f.B(0,u,.041,w,d+.003,z-.041,0xbbb6a8);
      f.B(0,u,z-.031,w+.052,d+.041,.054,0xddd4bd);
      f.B(0,u+d*.5+.013,z-.051,w,.041,.023,0x766e65)
    }
    if(house==='northFood')return;
    if(low){
      const c=key.startsWith('j')?0xaea692:0xbc8a6e;
      f.B(0,.137,top,2.068,.4,2.479,c);
      flat(f,0,.357,top,1.746,2.18,0x393e3a);
      glass(f,0,.381,top+.023,1.546,2.136,2,1,{door:true,heavy:true,c:0x5d6358,split:.793});
      for(const i of [-1,1])f.B(i*.983,.331,top,.208,.537,2.307,0xe8dac1);
      f.B(0,.583,top+2.238,2.44,1.18,.189,putty);
      f.B(0,1.049,top+2.277,2.481,.399,.121,key.startsWith('y')?0x9f6049:0x567674);
      k.textTile(f,key.slice(-1)+'单元',1.304,.229,top+1.78,.47,.245,'#f1eee1','#336289');
      return
    }
    const five=key==='z5',p=st.landing-(five?.193:.29),z=top+(five?3.167:2.666);
    const metal=0x969e9e,grey=0x868784,red=0x9b2728;
    const width=w-.627;
    f.B(0,p*.49,z,width+.848,p+.37,.354,metal);
    f.B(0,p+.31,z+.1,width+.954,.645,.263,0xbcbab0);
    f.B(0,p+.591,z-.022,width+.968,.168,.247,0x979a94);
    const upper=house.startsWith('z'),doorW=upper?3.79:3.032;
    glass(f,0,.163,top+.02,doorW,five?3.081:2.576,4,1,{c:0xbab9ac,bar:.073,door:true,split:.813,heavy:true,mirror:.138});
    f.B(0,.349,z-.417,doorW+.021,.116,.399,red);
    for(const a of [-1,1]){
      f.B(a*(w*.5-.331),p,top-.02,.3,.372,z-top+.09,grey);
      f.B(a*(w*.5-.33),p,top-.014,.43,.478,.305,0xc6bfae);
      const x=a*(width+doorW)/4;
      glass(f,x,.194,top+.042,(width-doorW)*.5-.011,five?3.057:2.548,1,1,{c:metal,split:.81,bar:.058,mirror:.174});
      f.B(a*(doorW/2+.04),.241,top,.118,.234,five?3.22:2.71,metal);
      // Dark threshold and two pairs of handrails either side of the flight.
      const x0=a*(w/2-.154);
      for(const d of [st.landing+.109,st.landing+st.advance-.129])
        f.post(x0,d,d>st.landing+.17?.147:top,.925,.026,0x8b8e86);
      for(const y of [.53,.893])
        pipe(f.pt(x0,st.landing,top+y),f.pt(x0,st.landing+st.advance,.093+y),.029,0xc2beb6)
    }
    const title=entry.label.replace(/([0-9])/,' $1 ');
    if(upper){
      // Folded aluminium eave, with the shallow round nose visible on
      // No. 5. Only the photographed canopy carries a freshers' banner.
      const radius=key==='z5'?.288:key==='z3'?.211:.164;
      for(let i=0;i<8;i++){
        const pt=(x,a)=>f.pt(x,p+.698+Math.cos(a)*radius,z+.149+Math.sin(a)*radius);
        const a=Math.PI*(i/8-.5),b=a+Math.PI/8,span=width/2+.479;
        sheet('trim').face([pt(-span,a),pt(span,a),pt(span,b),pt(-span,b)],i<3?0x75777a:0xb6b5ac)
      }
      for(let j=-2;j<=2;j++)f.B(j*1.13,p+.645,z-.103,.018,.071,.523,0x747d7b);
      const c=paper(624,70);
      c.fillStyle='#a52b2e';c.fillRect(0,0,624,70);
      c.fillStyle='#f6e1b3';c.textAlign='center';c.textBaseline='middle';
      c.font='bold 38px Microsoft YaHei';campusType.film(c,'欢 迎 同 学 们 回 家',312,36);
      if(key==='z5')panel(f,'门前横幅',c,0,.413,z-.404,doorW,.376);
      else{
        f.B(0,.364,z-.418,doorW+.041,.147,.416,0xa3a49e);
        glass(f,0,.444,z-.363,doorW-.138,.298,4,1,{bar:.039,c:0x939997,mirror:.26})
      }
      for(const i of [-1,1]){
        f.B(i*doorW*.477,.259,top+.041,.09,.149,2.23,0x9e9d92);
        flat(f,doorW*.254*i,.344,top+1.053,doorW*.46,.105,0xaaa995);
        for(let j=-1;j<=1;j++)flat(f,doorW*.254*i+j*.42,.349,top+1.088,.193,.016,0x84434a)
      }
      caption(f,title,0,p+.629,z+.403,3.04,.609,'#dfb176','"STKaiti","KaiTi",serif')
    }else k.textTile(f,title,0,p+.713,z-.088,1.601,.474,'#fff4dd','#235284');
    // Notice board and a dark inset call panel at hand height.
    const pos=w/2+.82;
    f.B(pos,.169,1.184,1.114,.133,1.152,0x5c645f);
    flat(f,pos,.248,1.25,1.011,.986,0xd4d4c5);
    flat(f,pos,.273,2.006,.972,.196,0x9e322e);
    for(let j=-1;j<=1;j++){
      flat(f,pos+j*.311,.288,1.457,.28,.461,0xf4efda);
      for(let r=0;r<8;r++)flat(f,pos+j*.311,.293,1.504+r*.046,.175+rand()*.076,.012,0x8b8881)
    }
    f.B(-doorW/2-.161,.375,1.399,.179,.13,.419,0x454a44);
    flat(f,-doorW/2-.161,.446,1.654,.128,.081,0x99bfa8)
  }
  function crown(b,g){
    const coords=g.coordinates[0],w=b.height+.327,yi=b.key.startsWith('yi'),z=b.key.startsWith('z');
    const [s,r]=[0,1].map(i=>(Math.min(...coords.map(p=>p[i]))+Math.max(...coords.map(p=>p[i])))*.5);
    sector('09 / '+b.key+' roof');
    slab(g,w,'mica',6.33,0xc3b8ad);
    const tall=b.floors>6;
    const hats=tall?(b.key==='z1'?[[s-17,r-3.7],[s+15,r-3.31]]:b.key==='z5'?[[s-18,r],[s+18,r]]:[[s,r]]):[];
    for(const [x,y]of hats){
      const wide=b.floors>=14&&b.key!=='z1',dx=wide?9.66:7.31,dz=wide?11.92:6.52,h=wide?3.56:2.873;
      box(x,y,w,dx,dz,h,yi?0xd0ae8e:0xb78069);
      box(x,y,w+h,dx+.48,dz+.51,.19,0xdacebe);
      for(let a=-2;a<=2;a++){
        box(x+1.13*a,y,w+h+.205,.965,3.69,.269,0x737c80);
        box(x+1.13*a,y,w+h+.471,.89,3.58,.05,0x596e79)
      }
      for(let a of [-1,1]){
        box(x,y+a*dz/2,w+.523,5.54,.092,1.431,0x4e5453);
        for(let k=0;k<8;k++)box(x,y+a*(dz+.194)/2,w+.587+k*.178,5.75,.105,.049,0x928e7d)
      }
    }
    if(!tall)for(let i=-3;i<=3;i++){
      box(s+i*8.11,r,w,1.12,.791,.955,0xaca08c);
      box(s+i*8.11,r,w+.941,1.37,.95,.105,0xe0d1bd)
    }
  }
  const helpers={...k,Z,pick,normal,coordinate,cover,sash,condenser,random:rand};
  for(const b of Z.houses){
    const g={type:'Polygon',coordinates:b.coords};
    if(['northFood','service','parcels'].includes(b.key))continue;
    corners(g,(f,e)=>{
      sector('09 / '+b.key+' '+normal(f)+' '+e);
      const entries=Z.entries.filter(p=>p.house===b.key&&p.edge===e);
      if(b.key[0]==='z')dormWall(b,f,e,entries);
      else if(b.floors>6)yiTower(b,f,e,entries);
      else walkUp(b,f,e,entries)
    });
    crown(b,g);
    k.flush()
  }
  sector('09 / No 4 passage');
  box(698.43,430.19,6.065,5.81,17.74,.07,0xe8d7c2);
  for(const x of [695.54,701.32]){
    box(x,430.03,.059,.089,17.69,.867,0x908b7f);
    for(let j=0;j<3;j++)box(x,424.69+j*4.89,3.37,.161,1.24,.213,0xffe9b3)
  }
  for(const r of [421.63,438.64]){
    box(698.43,r,5.601,5.834,.47,.464,0xb8866b);
    box(698.43,r,5.461,5.852,.524,.141,bone)
  }
  Z.entries.forEach(stepFront);
  buildNorthDining(helpers);
  buildNorthGround(helpers);
  k.flush()
}
