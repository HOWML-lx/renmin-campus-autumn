/* 08. All wall dimensions are in metres, measured from the outward-facing
   frame of each source edge. Keep middle and end bays independent. */
function buildResidences(api){
  const k=westFabric(api),P=api.data.residence;
  const {T,box,poly,frame,side,shift,sector,skin,sheet,rim,flat,glass,windowBay,door,slab,
    panel,caption,corners,textTile,rod,pipe,metal,silver,cream,stone,granite}=k;
  const rng=studyRandom(82932),pick=a=>a[Math.floor(rng()*a.length)];
  const white=0xf1ebdd,porcelain=0xded9ca,bronze=0x8c5140,lead=0x505956,sill=0xb5ad9e;
  const mark=westSeal('#fffdf4','',true);
  function rail(f,u,d,y,w,h,c,thin=false){
    for(const z of [0,.48,.97])flat(f,u,d,y+z*h,w,.043,c);
    const n=Math.ceil(w/(thin?.21:.47));
    for(let j=0;j<=n;j++)flat(f,u+w*(j/n-.5),d+.013,y,.029,h,c)
  }
  function condenser(f,x,d,y,pale=false){
    // An open wall bracket, fluted steel casing and the circular fan grille.
    f.B(x,d+.21,y,.802,.448,.563,pale?0xe6e4da:0xd5cebd);
    const u=x-.095,v=y+.286;
    flat(f,x,d+.439,y+.012,.811,.036,0x91887e);
    if(y<11.5){
      const disc=(rad,dep,color)=>sheet('trim').face(Array.from({length:12},(_,i)=>{
        const a=i*Math.PI/6;return f.pt(u+rad*Math.cos(a),d+dep,v+rad*Math.sin(a))}),color);
      disc(.233,.443,0x938e80);disc(.201,.451,0x565753);disc(.065,.456,0xb1a795);
      for(let j=-3;j<=3;j++)flat(f,u,d+.467,v+j*.051,.419-.017*Math.abs(j),.017,0xb7b5a9);
      flat(f,x+.26,d+.448,y+.4,.13,.052,0x618b9a);
      for(const t of [-.24,.24])f.B(x+t,d+.211,y-.071,.046,.492,.071,0x858881)
    }else flat(f,u,d+.441,y+.088,.421,.397,0x88857d)
  }
  function sash(f,x,d,z,w,h,age,mirror=.27,n=2){
    glass(f,x,d,z,w,h,n,1,{bar:.052,c:age?0x827668:0xe2e0d1,mirror,split:h>1.8?.753:0});
    rim(f,x,d+.009,z,w,h,.114,.035,0xb0a996,0xe0d9c8);
    flat(f,x,d+.131,z-.077,w+.167,.071,sill)
  }
  function laundry(f,u,d,h,span){
    const fabric=pick([0x7b98a0,0xdfd6c0,0xd9997c,0x849999,0xbeb7ad,0x534b4c,0x9d5950]);
    const x=u+(rng()-.5)*span*.35,l=.55+rng()*.54;
    flat(f,u,d,h,span,.02,lead);
    for(let i=0;i<6;i++){
      const xx=x+(i-2.5)*.124;
      flat(f,xx,d+.06+i%2*.02,h-l,.128,l-.04,i%3?fabric:0xe4dfce)
    }
  }
  function balcony(f,x,z,w,mode,idx){
    const old=mode===5,faceted=mode===4,projection=old?1.287:faceted?1.032:1.135;
    const wide=w-.084,v=z+.024;
    sash(f,x,.078,z+.117,w*.766,2.32,false,.247,3);
    if(!faceted)f.B(x,projection*.477,z-.115,wide+.099,projection+.087,.158,0xcec6b9);
    if(old){
      // Pinyuan 5, prior to refurbishment: continuous recessed loggias
      // facing the courts, opaque kickboards and tubular corner rails.
      f.B(x-wide/2,projection*.54,z,.191,projection+.074,3.159,0xe4dfd3);
      if(!idx)f.B(x+wide/2,projection*.54,z,.191,projection+.074,3.159,0xe4dfd3);
      f.B(x,projection,v,wide-.288,.158,.886,0xe8e6db);
      for(const t of [-1,0,1])flat(f,x-wide*.367+t*.079,projection+.087,z+.64,.038,.151,0x5b584b);
      flat(f,x,projection-.159,z+.977,wide-.303,.157,0x948e7d);
      flat(f,x,projection+.083,z+.109,wide-.22,.026,0xcdc8b9);
      rail(f,x,projection+.031,z+.923,wide-.128,.351,0x8e8a81)
    }else if(faceted){
      const l=wide*.5,a=wide*.29,p=projection,points=[[-l,.041],[-a,p],[a,p],[l,.041]];
      const face=sheet('trim').face;
      face(points.map(([u,d])=>f.pt(x+u,d,z-.142)),0xa09a86,null,true);
      face(points.map(([u,d])=>f.pt(x+u,d,z+.064)),0xc9c4b6);
      for(let i=0;i<3;i++){
        const [t,q]=points[i],[b,g]=points[i+1];
        face([f.pt(x+t,q,z-.142),f.pt(x+b,g,z-.142),f.pt(x+b,g,v+.78),f.pt(x+t,q,v+.78)],i===1?0xe3dac6:0xd0c6b2);
        if(z<15)pipe(f.pt(x+t,q,v+.967),f.pt(x+b,g,v+.967),.028,0xe3e0cf)
      }
      rail(f,x,p+.02,z+.82,a*2,.236,0xdad8c8,true)
    }else{
      f.B(x,projection,z+.024,wide,.101,.53,0xd4c8b0);
      rail(f,x,projection+.02,z+.55,wide,.53,0x756e64);
      for(const sign of [-1,1])f.B(x+sign*wide/2,projection/2,z,.081,projection,1.04,0xd0c8b4)
    }
    if(rng()<(old?.43:.185))laundry(f,x,.72,z+2.22,w*.775);
    if(rng()<.26&&w>2.7)condenser(f,x+w*.316,.174,z+1.37)
  }
  function baseGrille(f,x,y,w,h,d=.088){
    flat(f,x,d,y,w,h,0x3e403d);
    for(let t=-w*.46;t<w*.48;t+=.146)flat(f,x+t,d+.019,y,.029,h,0x817b6d);
    f.B(x,d+.043,y+h,w+.154,.174,.062,0xaca595)
  }
  // The court photograph shows five projecting bays, a band of windows
  // over each entrance and a single bay near the outside corner. The two
  // blocks mirror the massing around the lane between them.
  function dormPair(f,n,h,count,stride,base,front,tint){
    const sign=n===3?1:-1,half=f.length*.5;
    const door=front[0][0],end=half-sign*door,edge=half+sign*door;
    const header=6.36,span=edge+header,c=door+sign*(header-edge)/2;
    const wall=sheet('trim'),face=0xebe4d6;
    f.B(c,.889,4.052,span+.054,1.81,3.124,face);
    f.B(c,.887,4.02,span+.085,1.882,.09,0xe7decc);
    f.B(c,1.75,5.207,span,.131,.025,0xc0b6a5);
    const badge=door+.143*sign;
    sash(f,badge,1.824,5.223,5.41,1.47,false,.152,5);
    flat(f,badge,1.914,6.326,5.4,.045,0xf8f5ec);
    // The outside bays vary in the walking footage. No. 3 ends with a
    // two-light window followed by two slit windows (15:37–15:40).
    // No. 4 has two wider windows and a blue enamel plate (16:25).
    const lights=n===3?[[4.077,.943,2],[5.44,.972,2],[-4.20,.404,1],
                       [-6.683,.438,1],[-8.404,1.248,2]]:
                      [[4.09,.961,2],[5.43,.945,2],[-5.019,1.328,2],[-8.168,1.366,2]];
    for(const [u,width,panes]of lights){
      const x=door+sign*u;
      if(Math.abs(x)+width/2<half)sash(f,x,1.823,5.234,width,1.471,false,.147,panes)
    }
    for(const u of [4.41,5.51])condenser(f,door+sign*u,1.837,4.569,true);
    // The window strip is slightly recessed between the white folds.
    const gallery=5.438,bay0=gallery*.5,start=bay0+.173,step=(end-start-.036)/5;
    f.B(door,.664,7.103,gallery+.21,1.343,h-6.876,face);
    for(let j=2;j<count;j++){
      const y=base+j*stride;
      sash(f,door,1.364,y+.83,gallery-.069,1.529,false,.157,7);
      flat(f,door,1.475,y+1.887,gallery-.094,.039,0xdbdace);
      condenser(f,door+sign*.514,1.408,y+.109,true);
      f.B(door,1.359,y-.097,gallery+.162,.21,.089,0xd2ccbf)
    }
    const bay=(x,w,outer)=>{
      const left=x-w*.5,right=x+w*.5;
      const peak=x+.038*w;
      const points=[f.pt(left,.035),f.pt(left,.708),f.pt(peak,1.918),
        f.pt(right,.708),f.pt(right,.035)];
      const bottom=7.098,top=h+.296;
      const lift=(p,z)=>[p[0],p[1],z];
      for(let j=0;j<4;j++){
        const p=points[j],q=points[j+1];
        wall.face([lift(p,bottom),lift(q,bottom),lift(q,top),lift(p,top)],
          j===2?0xe4dece:tint)
      }
      wall.face(points.map(p=>lift(p,bottom)),0xc7c0b0,null,true);
      wall.face(points.map(p=>lift(p,top)),0xf3eddf);
      const g=side(points[1],points[2]);
      for(let l=0;l<count;l++){
        const y=base+l*stride;
        if(l<2){
          if(!outer&&sign*(x-door)>header+.71){
            sash(f,x,.086,y+.794,1.686,1.447,false,.176,3);
            if(l===1||Math.abs(x)>11)condenser(f,x-.13,.159,y+.092,true)
          }
          continue
        }
        const width=Math.min(1.72,g.length-.285);
        sash(g,.049,.043,y+.835,width,1.614,false,.208,2);
        g.B(.184,.269,y+.029,1.061,.548,.081,0xe7e1d6);
        condenser(g,.193,.076,y+.157,true)
      }
    };
    bay(door-sign*(start+step*.5),step-.019,true);
    for(let j=0;j<5;j++)bay(door+sign*(start+(j+.5)*step),step-.019,false);
    for(const x of [door-sign*(start+step),sign*(half-.141)]){
      f.post(x,.436,.481,h-.444,.058,0xb3b0a3);
      for(let j=2;j<count;j++)f.B(x,.432,base+j*stride,.205,.149,.063,0x9c978e)
    }
    // Light stone end next to the wall that wraps above the approach ramp.
    const plain=edge-start-step;
    if(plain>0)f.B(-sign*(half-plain*.5),.293,7.056,plain,.581,h-6.886,face);
    if(n===4)f.B(door-sign*7.517,1.862,4.327,.86,.107,.502,0xd5cfc6);
    // Past the turn the lower wall is mostly blind. No. 3 has a short
    // exposed pipe and junction box visible from the south court crossing.
    if(n===3){
      const u=door-8.285;
      f.B(u,.194,2.759,.516,.289,.583,0xb5b2aa);
      for(let j=0;j<3;j++)f.post(u-.141+j*.085,.282,.123,2.654,.022,0x968e83);
      pipe(f.pt(u,.224,3.18),f.pt(u-.828,.235,3.416),.049,0x988e81)
    }
  }
  function ribbonWing(f,h,stride,base,n){
    const w=f.length;
    for(let j=0;j<n;j++){
      const y=base+j*stride;
      for(const u of [-.31,0,.31])sash(f,u*w,.106,y+.81,w*.278,1.552,false,.215,4);
      if(j){
        f.B(0,.74,y-.039,w,1.471,1.117,0xe9dfcd);
        f.B(0,1.422,y+1.048,w,.156,.12,0xc3baaa);
        for(const k of [-.48,-.164,.164,.48])f.B(k*w,1.09,y+.99,.23,.774,stride-.75,0xede4d6)
      }
    }
    for(let j=0;j<7;j++)baseGrille(f,(j-3)*w/7,.23,w/7-.42,.53)
  }
  // The sunken windows below the eastern return sit underneath six sash columns.
  function sixReturn(f,h){
    const w=f.length,start=-w/2+4.08,span=(w-4.43)/3;
    f.B(0,.093,0,w,.228,2.57,0x847e78);
    for(let t=.28;t<2.57;t+=.306)flat(f,0,.218,t,w,.014,0xb5aca1);
    f.B(-w/2+1.502,.38,.061,3.117,.827,h+.893,0xd3cdbf);
    flat(f,-w/2+1.545,.816,.366,1.326,h-.47,0x364453);
    f.B(-w/2+1.537,.75,h+.756,3.156,.876,.336,0xe5ded3);
    // Thin stair tower, blue-grey stair glazing and the slatted roof deck.
    f.B(-w/2+1.514,-2.363,h+.35,3.082,5.613,2.934,0xdad7ca);
    f.B(-w/2+1.514,-2.366,h+3.28,3.181,5.692,.134,0xd2cfc3);
    f.B(-w/2+1.546,.887,h+.93,1.151,.13,.86,0x52606a);
    for(let j=0;j<4;j++)f.B(-w/2+1.549,.939,h-.983-j*7.169,1.321,.081,.056,0x657177);
    for(const y of [h+1.108,h+1.513])f.B(.896,-.494,y,w-3.142,.06,.062,metal);
    for(let j=0;j<=21;j++)f.post(-w/2+2.531+j*(w-3.147)/21,-.503,h+.797,.761,.023,metal);
    for(let j=0;j<13;j++){
      const x=-w/2+3.47+1.355*j;
      for(let i=0;i<4;i++)f.B(x,-3.172+.709*i,h+.822+.115*i,1.328,.698,.091,0x546370)
    }
    // In the parking-court photo and the 14:59 video frame the first
    // opening is a hooded doorway. Five hoppers step along the same wall,
    // with one continuous sloping zinc cover below those five only.
    const door=P.entries.find(t=>t.key==='sixCourt');
    const left=door.offset+1.466,right=w/2-.731;
    const tile=(right-left)/12;
    for(let j=0;j<12;j++){
      const x=left+(j+.5)*tile;
      for(let i=0;i<5;i++)f.B(x,.279+i*.194,.601-i*.061,tile+.004,.213,.061,0x397b70);
      pipe(f.pt(x-tile/2,.147,.668),f.pt(x-tile/2,1.174,.382),.024,0x90a7a1)
    }
    for(const x of [left,right]){
      f.B(x,.702,.091,.069,.941,.319,0x838883);
      pipe(f.pt(x,.147,.668),f.pt(x,1.174,.382),.024,0x90a7a1)
    }
    f.B((left+right)/2,1.131,.105,right-left,.092,.249,0x8c8982);
    const stride=(h-2.46)/10;
    for(let j=0;j<3;j++){
      const x=start+(j+.5)*span;
      for(let k=0;k<10;k++){
        const y=2.48+k*stride;
        for(const d of [-1,1]){
          const u=x+d*span*.256;
          sash(f,u,.086,y+.47,span*.365,1.769,false,.16,2);
          flat(f,u,.217,y+.908,span*.358,.026,0xa9aaa2)
        }
        f.B(x,.492,y+.244,1.469,.983,.113,0xb1a9a0);
        f.B(x,.52,y+.368,1.27,.794,1.924,0x514f4b);
        flat(f,x,.939,y+.556,.868,1.472,0x6c6b63);
        for(let p=-4;p<=4;p++)flat(f,x+p*.151,.966,y+.339,.047,2.047,0x9b9588);
        for(let p=0;p<13;p++)flat(f,x,.973,y+.364+p*.164,1.35,.029,0x999280);
        for(const dx of [-.662,.662])f.B(x+dx,.577,y+.301,.045,.86,2.158,0xada896);
        f.B(x,.577,y+2.417,1.41,.86,.065,0xb3ac9c)
      }
      for(const sign of [-1,1]){
        if(j===0&&sign<0)continue;
        const u=x+sign*span*.256;
        sash(f,u,.266,.923,1.828,1.092,false,.191,2);
        for(let i=0;i<4;i++)f.B(u,.334+.172*i,2.126-.057*i,1.986,.183,.052,0xd6d3c6);
        f.B(u,.924,1.894,2.016,.067,.061,0x898a85);
        for(const dx of [-.79,.79])pipe(f.pt(u+dx,.28,1.51),f.pt(u+dx,.95,1.94),.029,metal)
      }
    }
  }
  // The blank ends of No. 5 face the two streets. The exposed stair landings
  // have five thin bronze rails wrapping around the ends of the open slab.
  function fiveEnd(f,stride,base,total,west){
    const sign=west?1:-1,half=f.length/2;
    const x=sign*(half-2.38),u=-sign*(half-1.18);
    for(let i=0;i<total;i++){
      const y=base+i*stride;
      sash(f,u,.064,y+.033,1.282,2.719,false,.142,2);
      for(const h of [.84,1.53,2.41])flat(f,u,.197,y+h,1.275,.063,white);
      if(!west||i>1){
        f.B(x,.751,y-.17,3.63,1.52,.191,0xe3dccf);
        sash(f,x,.096,y+.092,1.907,2.28,false,.12,2);
        for(let j=0;j<5;j++){
          const dy=y+.144+j*.231;
          flat(f,x,1.481,dy,3.56,.039,0x907665);
          for(const d of [-1,1])flat(side(f.pt(x+1.76*d,.047),f.pt(x+1.76*d,1.481)),0,0,dy,1.434,.04,0x987662)
        }
        for(const a of [-1.762,-.57,.57,1.762])f.post(x+a,1.485,y,1.137,.022,0x887663)
      }
      flat(f,0,.054,y-.072,f.length,.026,0xb9b4a9)
    }
    if(!west)pipe(f.pt(-half,.261,4.42),f.pt(half,.19,4.08),.023,0x554943)
  }
  const detail=residenceFronts(k,P,{sash,laundry,baseGrille,balcony,condenser,mark});
  function dorm(b,n,g){
    const h=b.height,total=b.floors,short=n<3,fan=n===3||n===4,palace=n===6,old=n===5;
    const stride=(h-(fan?1.34:.92))/total;
    const base=fan?1.13:.624;
    sector('Pinyuan '+n+' / roof and masonry');
    slab(g,h+.336,palace?'slate':'mica',6.14);
    corners(g,(f,i)=>{
      const w=f.length,[s,r]=f.pt(0,0),[a,z]=f.pt(0,1);
      const east=a<s-.8,west=a>s+.8,north=z>r+.8,south=z<r-.8;
      const dir=east?'east':west?'west':north?'north':'south';
      sector('Pinyuan '+n+' / '+dir);
      const front=detail.onWall(n,i).map(t=>[t.offset,t.width]);
      const open=(x,half)=>front.some(([u,span])=>Math.abs(x-u)<span*.5+half);
      const tint=short?0xd7c7b0:palace?0xe5e4de:old?0xf2ede3:0xe5d9c2;
      // Pale plaster is visually continuous. Keep floor joints, without a stone tile grid.
      flat(f,0,.028,.015,w+.017,h+.19,short?0xeee9de:palace?0xe6e1d6:old?0xf1ede6:0xece4d7);
      for(let i=1;i<total;i++)flat(f,0,.043,base+i*stride-.166,w,.027,0xd6d0c5);
      skin(f,0,.051,.018,w,base+.34,palace?'slate':'pearl',0xf4eddf,4.12);
      f.B(0,.085,h-.27,w+.13,.292,.187,0xccc3b3);
      f.B(0,.172,h+.147,w+.398,.504,.242,tint);
      f.B(0,-.08,h+.374,w+.133,.253,.465,0xb3afa4);
      f.B(0,-.08,h+.839,w+.21,.36,.068,0xe3e1d4);
      const wings=fan&&((east&&w>28)||(west&&w>14&&s<821));
      // The stair towers stand above the two angled dorm wings.
      if(wings&&east){
        const d=n===3?1:-1,tx=front[0][0]+d*.974;
        const ww=n===3?8.517:7.921;
        f.B(tx,-7.783,h+.33,ww,8.32,5.73,tint);
        f.B(tx,-7.783,h+6.041,ww+.237,8.511,.166,0xd4cfbf);
        for(const x of [-2.976,2.08]){
          const wide=x<0?1.158:2.409;
          for(let i=0;i<2;i++)sash(f,tx-x*d,-3.574,h+1.203+2.496*i,
            !i?wide*.737:wide*(x>0?1.728:1.014),1.202,false,.135,!i?2:x>0?6:2)
        }
        for(const dir of [-1,1]){
          const w=side(f.pt(tx+dir*ww/2,-7.783+dir*4.16),f.pt(tx+dir*ww/2,-7.783-dir*4.16));
          for(let j=-1;j<=1;j++)sash(w,j*1.443,.036,h+3.311,.696,1.363,false,.152,1)
        }
      }
      if(old&&east){
        for(const r of [-6.8,6.95]){
          f.B(r,-7.24,h+.54,13.09,13.56,.481,0xe7e1d8);
          f.B(r,-7.24,h+1.021,13.17,13.61,.117,white)
        }
      }
      if(palace&&east&&w>22){
        for(let j=0;j<12;j++)f.B((j-5.5)*1.756,-8.22,h+.486,1.711,14.92,.194,0x919c9e);
        for(const d of [-14.35,-1.94])f.B(0,d,h+.681,21.467,.135,.048,0xcbd3cc)
      }
      if(south&&w>50){
        const u=fan?7.46:n===6?-13:n===1?-6:2.18;
        f.B(u,-7.33,h+.302,7.17,7.03,2.6,tint);
        f.B(u,-7.33,h+2.89,7.68,7.596,.221,0xb3aba0);
        for(let j=-2;j<3;j++)flat(f,u+j*1.06,-3.802,h+1.27,.71,.73,lead);
        if(palace)for(let j=0;j<8;j++){
          const x=(j-3.5)*8.06;
          f.B(x,-5.77,h+.517,7.93,9.2,.165,j%2?0x89979c:0x819196);
          for(let t=-2;t<=2;t++)f.B(x+t*1.544,-5.77,h+.685,.048,9.26,.034,silver)
        }
      }
      if(short){detail.low(f,i,n,total,stride,base);return}
      if(old&&detail.five(f,i,total,stride,base))return;
      if(palace&&detail.six(f,i,total,stride,base))return;
      if(fan&&east&&front.length){
        dormPair(f,n,h,total,stride,base,front,tint);return
      }
      if(fan&&south&&w>45){
        const front=shift(f,n===3?w/2-8.412:0,n===3?.043:0,n===3?16.82:w);
        ribbonWing(front,h,stride,base,total);
        if(n===4)return
      }
      if(old&&((south&&w<18)||(west&&w>15))){
        fiveEnd(f,stride,base,total,west);return
      }
      if(palace&&east&&w>22){
        sixReturn(f,h);return
      }
      const count=Math.max(3,Math.round((w-1.04)/(wings?2.86:3.48)));
      const span=(w-(old?.55:wings?1.83:1.48))/count;
      for(let j=0;j<count;j++){
        const u=(j-(count-1)/2)*span;
        if(n===3&&south&&w>45&&u>w/2-17.3)continue;
        const staircase=fan&&w>38&&Math.abs(j-Math.floor(count*.473))<.48;
        const balconyRow=old&&south&&w>42||fan&&north&&w>35&&j%7!==5;
        if(staircase){
          f.B(u,.34,.192,span+.24,.721,h+1.22,tint);
          for(let y=0;y<total;y++)sash(f,u,.721,base+stride*(y+.19),span*.69,2.1,false,.17,3);
          continue
        }
        if(fan&&north){
          baseGrille(f,u,.251,span-.582,.643,.141);
          if(j%4===1){
            f.post(u+span*.485,.444,.082,7.612,.059,0xe5e1da);
            f.B(u,.39,.986,span,.113,.129,0xe2e1d8)
          }
        }
        for(let level=0;level<total;level++){
          const y=base+level*stride;
          if(level===0&&open(u,span*.5)||level===1&&fan&&open(u,span*.51))continue;

          if(balconyRow&&level>0){
            balcony(f,u,y,span,old?5:fan?4:2,j);continue
          }
          if(wings&&level>1&&Math.abs(u)<w*.35){
            // Vertical groups of windows project from the otherwise flat return.
            const dep=.738+Math.abs(Math.cos(j*1.571))*.367;
            f.B(u,dep*.5,y-.065,span-.018,dep,stride+.073,tint);
            sash(f,u,dep+.03,y+.747,span*.689,1.752,false,.241,3);
            f.B(u,dep+.329,y+.112,1.037,.651,.094,0xd2c4b2);
            if(level<8||rng()>.29)condenser(f,u,dep+.048,y+.214);
            continue
          }
          if(old&&south&&w>42&&level===0){
            baseGrille(f,u,.139,span-.51,.498,.136);
            sash(f,u,.093,1.098,span-.659,1.99,false,.141,3);
            f.B(u,.67,.8,span,.993,.756,0xe3e1d4);
            f.B(u,1.07,3.347,span+.012,2.087,.108,0x319379);
            f.B(u,2.044,3.265,span,.076,.12,0x3f9e7b);
            f.B(u+span*.466,1.237,.765,.246,2.147,2.711,0x388d70);
            f.B(u+span*.466,1.237,.745,.255,2.157,.667,0xdad7ca);
            for(let t=-6;t<=6;t++)flat(f,u+t*span/14,1.268,1.52,.028,1.798,0x367358);
            for(let t=0;t<9;t++)flat(f,u,1.274,1.526+t*.207,span,.026,0x306c58);
            continue
          }
          const ww=Math.min(span*.643,2.362);
          sash(f,u,.091,y+.831,ww,1.612,false,.233,ww>2?3:2);
          if(!(old&&west)&&(level===0||j%2===1&&rng()>.36))
            condenser(f,u+.084,.16,y+.066,true)
        }
      }
      if(w>=31){
        for(let i=0;i<Math.floor(w/17);i++){
          const x=i*16.6-w/2+7.1;
          f.B(x,-3.39,h+.336,.794,.744,.92,0xa59f95);
          f.B(x,-3.39,h+1.241,.98,.981,.091,0xcfc9bf)
        }
      }
      if(w>35){
        for(const u of [-w*.5+.298,w*.5-.29])if(!open(u,.38)){
          f.post(u,.34,.17,h-.42,.091,0xbcb4a6);
          for(let q=1;q<total;q++)f.B(u,.272,base+q*stride,.226,.276,.066,0x938e83)
        }
      }
    })
  }
  function hall(b,g){
    const H=b.height;
    sector('West canteen / roofs');
    const east=detail.diningEnvelope(g,H);
    east.B(0,-7.826,H+.345,72.42,15.16,.243,0x737370);
    for(let j=-4;j<=4;j++)east.B(0,-7.83+j*1.664,H+.588,72.38,.043,.022,0x898984);
    for(let i=0;i<3;i++){
      const x=956.6+i*5.8,z=30+i*12;
      box(x,z,H+.35,4.46,15.88,1.01,0xc9c5b9);
      box(x,z,H+1.36,4.67,16.31,.129,0xdedbd0);
      for(let j=-2;j<=2;j++){
        rod(x,z+2.86*j,H+1.48,.51,.634,0x918f85);
        rod(x,z+2.86*j,H+1.99,.11,.758,0x635f56)
      }
      box(x-5.67,z+4.1,H+.45,7.219,1.234,.719,0xaaa8a1)
    }
    corners(g,(f,i)=>{
      const [x,y]=f.pt(0,0),[s,r]=f.pt(0,1);
      sector('West canteen / '+(s<x-.8?'east':s>x+.8?'west':r>y+.8?'north':'south'));
      detail.diningWall(f,i,H)
    })
  }
  function annex(b,n,g){
    sector('Pinyuan services / '+n);
    const h=b.height;
    slab(g,h+.34,'mica',5.3);
    corners(g,(f,i)=>detail.annexWall(f,i,n,h));
    if(n===8){
      const f=side([916.9,88.1],[959.74,88.1]);
      for(const [a,b]of [[0,-5],[0,5]]){
        const geo=sheet('trim');
        geo.face([f.pt(-21.5,b+5,h+.37),f.pt(21.5,b+5,h+.37),f.pt(18,5,h+2.127),f.pt(-18,5,h+2.127)],0x943f2c,null,b<0)
      }
      f.B(0,5,h+2.12,36.41,.24,.186,0x6a3728)
    }
  }
  // Descending from the dorm landing: parallel runs, shared flat turns
  // and a shallow cheek along the kerb. All dimensions and grades are
  // read from the same profiles used by collision and by central.height.
  function foldedAccess(f,w,ramp){
    const {dir,runs,bars,length}=ramp;
    const x=u=>dir*(w/2+u);
    const y=(i,u)=>{
      const [a,b,,,h,g]=runs[i];
      return h+(g-h)*Math.max(0,Math.min(1,(u-a)/(b-a)))
    };
    for(let i=0;i<runs.length;i++){
      const [a,b,d,z]=runs[i];
      const knots=[...new Set([0,a,b,length])];
      for(let j=1;j<knots.length;j++){
        const u=knots[j-1],v=knots[j],left=y(i,u),right=y(i,v);
        f.hole([[x(u),.014],[x(v),.014],[x(v),right+.064],[x(u),left+.064]],d,z-d,0xc8bfb1);
        if(i===2){
          f.hole([[x(u),.032],[x(v),.032],[x(v),right+.175],[x(u),left+.175]],z-.072,.143,0xd0c6b6);
          pipe(f.pt(x(u),z,left+.173),f.pt(x(v),z,right+.173),.034,0xe3dacb)
        }
      }
      for(let j=0;j<19;j++){
        const u=a+(j+.5)*(b-a)/19;
        f.B(x(u),(d+z)/2,y(i,u)+.065,.026,z-d-.068,.006,0xb5ad9e)
      }
    }
    // The ends of the two dividers have to stop SHORT of the end rails.
    for(let k=0;k<bars.length;k++){
      const [u,z,v,b]=bars[k],row=[2,2,0,0,1,0][k];
      const n=Math.ceil(Math.hypot(u-v,z-b)/1.057);
      const at=(t,extra)=>{
        const l=u+(v-u)*t;
        return f.pt(x(l),z+(b-z)*t,y(row,l)+extra)
      };
      for(let j=0;j<=n;j++){
        const a=j/n,l=u+(v-u)*a,base=k===0?0:k===1?.161:k===2||k===5?y(row,l)+.042:y(row+1,l)+.042;
        f.post(x(l),z+(b-z)*a,base,y(row,l)+1.012-base,.025,0xa4a39c)
      }
      for(const h of [.237,.376,.517,.666,.838,1.009]){
        const points=[0,1];
        if(u!==v)for(const n of runs[row].slice(0,2))if(n>u&&n<v)points.splice(points.length-1,0,(n-u)/(v-u));
        for(let j=1;j<points.length;j++)
          pipe(at(points[j-1],h),at(points[j],h),h>1?.028:.016,h>1?0xc9c7bb:0xa7a89f)
      }
    }
  }
  function porch(step){
    if(detail.threshold(step))return;
    const {center,unit,width:w,landing:v,top:h,count,run,rise,house:n,key}=step;
    const f=frame(center,unit),food=n===7,pair=n===3||n===4;
    sector('08 entrance / '+key);
    const ramp=P.ramps.find(r=>r.key===key);
    const cap=food?4.017:3.96;
    for(let i=0;i<count;i++){
      const d=v+run*(count-i-.5);
      f.B(0,d,.016,w,run+.003,rise*(1+i),0xc2b5a4);
      f.B(0,d+.031,rise*(1+i)+.016,w+.006,run+.063,.034,0xe0d8c8)
    }
    f.B(0,v*.5,.016,w,v+.059,h+.04,granite);
    for(const dir of [-1,1]){
      const u=dir*(w/2-.07);
      const access=ramp?.dir===dir;
      if(!access)continue;
      if(ramp.runs){foldedAccess(f,w,ramp);continue}
      {
        const a=dir*w/2,b=dir*(w/2+ramp.length),v1=v+.04;
        f.hole([[a,.02],[b,.02],[b,.069],[a,h+.061]],.1,v-.076,0xb9b6ad);
        for(let j=0;j<6;j++){
          const x=a+(b-a)*j/5,y=h*(1-j/5);
          f.post(x,v1,y+.04,.94,.033,silver)
        }
        for(const y of [.17,.39,.57,.76,.963])pipe(f.pt(a,v1,h+y),f.pt(b,v1,y),.027,silver);
        f.post(u,v+.03,h,.975,.038,silver);
        for(const y of [.47,.94])pipe(f.pt(u,v,h+y),f.pt(u,v+run*count,y),.033,silver);
        continue
      }
    }
    if(pair){
      // Looking towards the hall from the court. The glass is set well back;
      // the sign is mounted on the long wall of the storey above it.
      const d=n===3?1:-1;
      const under=0x9d9788;
      f.B(0,.102,h+.019,5.034,.199,2.761,0x373935);
      // The two door pairs sit between fixed lights. Their pulls are
      // mounted at the meeting stiles, below the transom.
      glass(f,0,.217,h+.055,4.893,2.677,6,1,
        {split:.757,bar:.047,c:0x3d4443,heavy:true,mirror:.08});
      flat(f,0,.343,h+1.182,4.834,.081,0x863332);
      for(const s of [-1,1])for(const leaf of [-1,1]){
        const q=s*.815+leaf*.064;
        f.B(q,.397,h+.811,.026,.036,.786,0xb5a893);
        for(const z of [.839,1.574])f.B(q,.335,h+z,.029,.124,.026,0x908477)
      }
      for(const dx of [-2.56,2.56]){
        f.B(dx,.703,h,.251,1.327,4.125-h,0xddd8cc);
        f.B(dx,1.27,h,.26,.111,.366,under)
      }
      f.B(0,.682,3.928,5.426,1.317,.17,under);
      if(n===3){
        sash(f,-4.791,.115,h+.828,1.39,1.316,false,.136,2);
        f.B(-4.791,.211,h+.732,1.471,.277,.071,0xd5d2cb);
        // Three low shelves of pots in the sheltered corner.
        for(const x of [4.597,5.681])f.post(x,.344,h+.132,1.709,.025,0x504c44);
        for(let i=0;i<3;i++){
          const y=h+.353+i*.581;
          f.B(5.139,.366,y,1.275,.462,.045,0x5f5b51);
          for(let j=0;j<3;j++){
            const u=4.759+j*.383;
            f.post(u,.367,y+.043,.187,.127,0xa7684d);
            const [s,r]=f.pt(u,.37);
            k.push(k.round,j===i?0x819538:0x4f713a,[r,y+.31,-s],[.169,.168,.158],i+j)
          }
        }
      }
      // A black wall-mounted board is on the right at both entries.
      // On No. 4 two contrasting notices can be seen in the street view.
      f.B(3.528,.094,h+.734,1.582,.126,1.209,0x333734);
      flat(f,3.528,.164,h+.782,1.495,1.122,0x454949);
      if(n===4){
        flat(f,3.914,.171,h+.821,.618,.975,0x25668c);
        flat(f,3.308,.171,h+1.155,.395,.582,0xe5e2d9);
        for(let j=0;j<10;j++){
          flat(f,3.892,.177,h+.895+j*.083,j%3?.523:.377,j>7?.058:.036,0xbae1e4);
          if(j<6)flat(f,3.305,.177,h+1.247+j*.051,.297,.01,0x898077)
        }
        f.B(3.528,.317,h+2.119,.42,.404,.061,0xffefc8)
      }
      const letters=paper(1024,226);
      letters.textAlign='center';letters.textBaseline='middle';
      letters.font='bold 182px "SimHei","Microsoft YaHei",sans-serif';
      for(let i=0;i<4;i++){
        const x=137+i*248,t=['品','园',String(n),'楼'][i];
        campusType.text(letters,t,x,121,221,'#985d44')
      }
      panel(f,'品园'+n+'楼铜字',letters,.21,1.869,4.178,3.631,.837);
      if(n===4)textTile(f,'品园 '+n,-d*7.517,1.937,4.345,1.019,.475,'#fff9e9','#275a95');
      // Raised planter on the side opposite the accessible approach.
      const x=d*(w/2+6.54)*.5,span=6.54-w/2;
      f.B(x,2.147,.03,span,4.243,h+.06,0xd8cbbc);
      f.B(x,2.146,h+.087,span+.08,4.271,.075,0xefe2cc);
      f.B(x,2.26,h+.156,span-.207,3.584,.038,0x594e3a);
      for(let i=0;i<7;i++){
        const q=x+(rng()-.5)*1.323,z=1.06+i*.426;
        f.post(q,z,h+.17,.297,.17,i%2?0xb15c45:0xc09e7e);
        for(let a=0;a<3;a++){
          const p=f.pt(q+.098*Math.cos(a*2),z+.076*Math.sin(a*2));
          k.push(k.round,a===2?0x708d32:0x4b6836,[p[1],h+.531,-p[0]],[.197,.21,.187],a)
        }
      }
      return
    }
    if(food){
      // Everyday frontage (2026 campus food guide). Four columns, two
      // levels of transom lights, left centre bay open into the vestibule.
      const c=0x755543,W=5.275,A=.45;
      const door=P.entries.find(t=>t.key===key),cx=door.portals[0][0];
      const sideW=W/2-1.46,top=h+2.113;
      for(const hand of [-1,1]){
        f.B(hand*2.784,.494,h,.31,.989,cap-h,0xc6c1b6);
        f.B(hand*2.784,1.009,h,.314,.053,cap-h,0xe2ded1);
        f.B(hand*2.782,.998,h+.017,.322,.091,.067,0x949384);
        const x=hand*(1.46+sideW/2);
        f.pane(x,A+.142,h+.077,sideW-.08,2.011,true,0,.247);
        flat(f,x,A+.127,h+.063,sideW-.072,2.031,0x374543);
        for(let j=0;j<12;j++){
          const u=x+(j-5.5)*(sideW-.086)/12;
          flat(f,u,A+.13,h+1.775,(sideW-.089)/12,.297,j%4?0x46514e:0x424947)
        }
        panel(f,'西区食堂窗贴',mark,x,A+.164,h+1.429,.453,.453);
        caption(f,'西区食堂',x,A+.164,h+1.228,.736,.172,'#f9f8f0');
        for(let j=0;j<4;j++)for(let i=0;i<11;i++)
          flat(f,x+(i-5)*.062,A+.158,h+.968+.063*j,.049,.021,0xe0e4de);
        condenser(f,hand*2.19,.315,cap+.912)
      }
      const half=(w,x)=>{
        flat(f,x,A+.205,h+.873,w,.096,0x982732);
        for(let j=0;j<Math.floor(w/.106);j++)
          flat(f,x-w/2+.069+j*.106,A+.211,h+.904,.063,.018,0xf1e2d9)
      };
      for(const hand of [-1,1])half(sideW-.035,hand*(1.46+sideW/2));
      // Two closed leaves on the right; the two open leaves are perpendicular
      // to the street. One recess serves both halves of the same door frame.
      glass(f,.73,A+.132,h+.057,1.438,2.066,2,1,{bar:.043,c,mirror:.166});
      for(const d of [-1,1]){
        const x=.73+.356*d;
        flat(f,x,A+.105,h+.072,.676,2.027,d<0?0x454442:0x343431);
        flat(f,x,A+.123,h+1.848,.677,.215,d<0?0x504c47:0x484642);
        half(.659,x);
        f.B(.73+.063*d,A+.219,h+.686,.022,.03,.678,0xc2b4a5);
        for(const z of [.701,1.349])f.B(.73+.063*d,A+.166,h+z,.025,.106,.023,0xbba48e);
        const u=cx+d*.689,g=k.side(f.pt(u,A+.02),f.pt(u+d*.062,A+.686));
        g.pane(0,0,h+.081,.663,2.016,true,0,.178);
        for(const dx of [-.313,.313])g.B(dx,0,h+.052,.039,.057,2.04,c);
        for(const y of [.092,.917,2.078])g.B(0,0,h+y,.675,.049,y===.917?.093:.046,y===.917?0x9a303d:c);
        for(const v of [-.059,.059]){
          g.B(.243,v,h+.743,.022,.024,.568,0xbdab99);
          for(const z of [.751,1.304])g.B(.243,v/2,h+z,.026,.075,.023,0xb2a694)
        }
      }
      flat(f,.357,A+.181,h+1.049,.271,.233,0xe8e8da);
      for(let j=0;j<4;j++)flat(f,.351,A+.188,h+1.095+.032*j,.221-(j%2)*.029,.008,0x837e75);
      const a=top+.779;
      for(const x of [-W/2,-1.46,0,1.46,W/2])f.B(x,A+.147,h+.05,.064,.137,cap-h-.055,c);
      for(const z of [top,a,cap-.126])f.B(0,A+.135,z,W+.044,.152,.071,c);
      for(const hand of [-1,1])for(let j=0;j<2;j++){
        const x=hand*(j?1.46+sideW/2:.73),width=j?sideW:1.457;
        f.pane(x,A+.111,a+.056,width-.052,cap-a-.188,true,0,.338);
        flat(f,x,A+.091,a+.057,width-.04,cap-a-.207,hand===1?0x454d47:0x3c4443);
        if(j){
          f.pane(x,A+.103,top+.058,width-.05,.7,true,0,.269);
          flat(f,x,A+.081,top+.049,width-.048,.693,0x48514a)
        }
      }
      for(const sign of [-1,1]){
        const paperSign=paper(728,338);
        const bg=paperSign.createLinearGradient(0,0,0,338);
        bg.addColorStop(0,'#9eafb1');bg.addColorStop(.61,'#cbd8d8');bg.addColorStop(1,'#edeae0');
        paperSign.fillStyle=bg;paperSign.fillRect(0,0,728,338);
        paperSign.fillStyle='#8a2734';paperSign.font='bold 134px KaiTi,STKaiti,SimSun,serif';
        paperSign.textAlign='center';paperSign.textBaseline='middle';
        [...(sign<0?'西区食堂':'欢迎您！')].forEach((ch,j)=>campusType.onBoard(paperSign,ch,94+177*j,182,169));
        panel(f,'西区食堂欢迎字',paperSign,sign*.73,A+.159,top+.044,1.387,.691)
      }
      f.B(-.042,A+.316,a-.144,.173,.207,.121,0x403c39);
      f.B(-.042,A+.38,a-.161,.149,.133,.035,0xebe1ca);
      // A shallow lobby seen through one pair of open leaves. Everything
      // behind the public walking limit is scenery, including the inner rail.
      const dark=0x403c35;
      f.B(0,-1.899,.041,5.096,3.803,h+.025,0x756e5e);
      f.B(0,-1.893,h+.049,5.046,3.817,.033,0x837d6d);
      for(let i=1;i<=5;i++)f.B(0,-i*.621,h+.082,5.046,.019,.006,0x5c584d);
      for(let i=-3;i<=3;i++)f.B(i*.614,-1.889,h+.082,.019,3.766,.006,0x5b574c);
      f.B(0,-1.897,3.222,5.093,3.826,.194,0x575147);
      for(let i=0;i<3;i++)f.B(0,-.49-i*1.34,3.149,1.314,.211,.076,0xffedcd);
      for(const d of [-1,1]){
        f.B(d*2.489,-1.901,h+.081,.118,3.829,2.896,0x867359);
        f.B(d*2.411,-1.899,h+.077,.06,3.829,1.004,dark);
        for(let j=0;j<4;j++)f.B(d*2.42,-.34-j*1.032,h+.092,.092,.054,2.71,0x57493e);
        f.B(cx+d*1.39,-1.813,h+.081,d<0?.67:1.348,.436,.861,0x484039);
        f.B(cx+d*1.39,-1.813,h+.947,d<0?.705:1.397,.471,.052,0xa99b81);
        f.B(cx+d*1.231,-1.877,h+.999,.536,.134,.321,0x414849);
        f.B(cx+d*1.231,-1.792,h+1.072,.438,.063,.211,0x89a5a1)
      }
      glass(f,0,-3.718,h+.095,4.798,2.548,6,1,{door:true,split:.8,c:0x535049,bar:.058,mirror:.099});
      flat(f,0,-3.53,h+1.14,4.782,.126,0x7c3023);
      for(const x of [cx-.669,cx+.669]){
        for(const z of [-.849,-1.744,-2.643])f.post(x,z,h+.059,1.073,.024,0xb3ae9e);
        for(const y of [.654,1.109])pipe(f.pt(x,-.849,h+y),f.pt(x,-2.643,h+y),.026,0xb9b4a4)
      }
      f.B(cx,.313,h+.057,1.452,.779,.036,0x57524b);
      f.B(0,1.438,cap,6.495,2.923,.846,0xbcbab3);
      f.B(0,1.451,cap-.052,6.515,2.943,.061,0x837f72);
      f.B(0,2.902,cap+.783,6.516,.055,.064,0xd4d0c5);
      return
    }
  }
  P.houses.forEach((b,i)=>{
    const g={type:'Polygon',coordinates:b.coords};
    if(i<6)dorm(b,i+1,g);
    else if(i===6)hall(b,g);
    else annex(b,i+1,g)
  });
  P.steps.forEach(porch);
  detail.validate();
  const approach=residenceStreets(k,P);
  k.flush();
  return approach
}
