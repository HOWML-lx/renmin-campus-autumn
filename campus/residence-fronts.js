/* Pinyuan, 08.3. Coordinates in a wall frame run right as viewed from the
   street. One record per surveyed or estimated location.
   The wall, its sign, the threshold and the landings use the same record. */
// The top-down map and the roof retain the outer footprint. Cut out
// three recesses in the extruded ground volume only, then add the lintels
// above the clear height of each opening in diningEnvelope.
function residenceDiningShell(P){
  const pts=P.houses[6].coords[0],boundary=[];
  const cuts=[['banquet',1.424,8.47,7.174],['canteen',2.543,3.886,3.403],['southExit',2.18,2.87,3.39]]
    .map(([key,d,depth,lintel])=>{
      const t=P.entries.find(e=>e.key===key),u=t.offset;
      return {t,l:u-d,r:u+d,u,d,depth,lintel}
    });
  for(let i=0;i<pts.length;i++){
    boundary.push(pts[i]);
    for(const {t,d,depth}of cuts.filter(q=>q.t.edge===i).sort((a,b)=>b.u-a.u)){
      const [s,r]=t.center,[a,b]=t.unit;
      for(const [x,v]of [[d,0],[d,-depth],[-d,-depth],[-d,0]])
        boundary.push([s+a*x-b*v,r+b*x+a*v])
    }
  }
  return {cuts,body:{type:'Polygon',coordinates:[boundary]}}
}
function residenceFronts(k,P,parts){
  const {frame,side,shift,sector,skin,sheet,rim,flat,glass,windowBay,slab,
    panel,caption,textTile,corners,pipe,metal,silver,stone,granite,cream,box,rod}=k;
  const {condenser,sash,laundry,baseGrille,balcony,mark}=parts;
  const rng=studyRandom(82406),pick=a=>a[Math.floor(rng()*a.length)];
  const white=0xeeeae0,stoneGrey=0xb9b6ac,ink=0x394144,al=0xd9d8cd;
  const locations=new Map(P.entries.map(t=>[t.key,t]));
  const landing=new Map(P.steps.map(t=>[t.key,t]));
  const seen=new Set();
  const onWall=(house,i)=>P.entries.filter(t=>t.house===house&&t.edge===i);
  function wallFrame(t){
    return {...frame(t.center,t.unit,t.width),u:t.unit}
  }
  function plate(f,x,z,y,w,h,str,fill,fg){
    f.B(x,z-.031,y,w,.065,h,fill);
    caption(f,str,x,z+.016,y+.014,w*.94,h-.025,fg)
  }
  function characters(f,n,x,z,y,w,h){
    const c=paper(1024,240);
    c.font='bold 194px SimHei,"Microsoft YaHei",sans-serif';
    c.textAlign='center';c.textBaseline='middle';
    [...('品园'+n+'楼')].forEach((ch,i)=>{
      const m=124+i*253;
      campusType.text(c,ch,m,119,228,n<3?'#8b4935':'#83543b')
    });
    panel(f,'品园'+n+'楼立体字',c,x,z,y,w,h)
  }
  function glazedDoor(f,x,d,y,w,h,frameTone=0x49443d,warning=true){
    flat(f,x,d-.01,y,w+.086,h+.069,0x242b29);
    glass(f,x,d+.055,y+.026,w,h-.044,4,1,{heavy:true,bar:.056,
      split:.772,mirror:.092,c:frameTone});
    // Raised door-pulls, red waist band, kick plate and small notices.
    for(const i of [-1,1]){
      f.B(x+i*.105,d+.241,y+.813,.031,.038,.61,0xc4bfb2);
      for(const b of [.84,1.4])f.B(x+i*.105,d+.184,y+b,.03,.134,.03,0x968575);
      for(let j=0;j<2;j++)f.B(x+i*(j+.5)*w/4,d+.137,y+.035,w/4-.064,.021,.117,0x928e83)
    }
    if(warning){
      flat(f,x,d+.165,y+1.104,w-.04,.068,0xa22e26);
      for(let i=-1;i<=1;i++)for(let j=0;j<7;j++)
        flat(f,x+i*w/3+(j-3)*.054,d+.167,y+1.123,.032,.031,0xe9c7a8);
      flat(f,x+w*.379,d+.168,y+1.323,.301,.395,0xd9dcd2);
      flat(f,x+w*.379,d+.17,y+1.647,.302,.072,0x47637b)
    }
  }
  function greenery(f,x,d,y,w,depth,h=.63){
    // Low clipped hedges. Darker undergrowth, sunlit tips on the top and
    // the two ends, and a slight overhang above the stone cap.
    const rows=Math.max(2,Math.ceil(depth/.279)),n=Math.ceil(w/.283);
    const dx=w/n,dz=depth/rows;
    const leaf=[0x3d542c,0x435c2b,0x50632c,0x485429],tips=[0x5b732e,0x66803a,0x788739,0x647537];
    function tuft(u,v,z,rx,ry,rz,palette){
      // Keep the inner tufts inside the stone bed, clear of the facade.
      const reach=Math.max(rx,rz)*1.49+.055;
      const [s,r]=f.pt(x+u,Math.max(d+v,Math.min(d,reach)));
      k.push(k.round,pick(palette),[r,y+z,-s],[rx,ry,rz],rng()*3.14)
    }
    for(let i=0;i<n;i++)for(let j=0;j<rows;j++){
      const u=(i+.5)*dx-w/2,v=(j+.5)*dz-depth/2;
      const high=h*(.959+.09*rng());
      tuft(u,v,high*.46,dx*.804,high*.522,dz*.864,leaf);
      for(let m=0;m<3;m++){
        const a=(i+.329*j)*2.18+2.094*m;
        tuft(u+dx*.36*Math.sin(a),v+dz*.36*Math.cos(a),
          high*(.794+rng()*.069),.115+.039*rng(),high*.205,.118+.044*rng(),tips)
      }
      if(j===rows-1||!i||i===n-1){
        const edge=j===rows-1;
        for(let m=0;m<3;m++){
          const t=(rng()-.5)*.178;
          tuft(u+(edge?t:i===0?-dx*.443:dx*.443),v+(edge?dz*.443:t),
            high*(.25+.213*m+.081*rng()),.104,high*.193,.119,m===2?tips:leaf)
        }
      }
    }
  }
  // The six-storey pair is plainer than Nos. 3 and 4. The top-hung window,
  // paired AC racks and continuous corner rail are visible from Jinqin Road.
  function low(f,i,n,count,stride,base){
    const w=f.length,H=w/2,door=locations.get('d'+n);
    const front=door.edge===i,ret=i===2,short=i===0&&n===2||i===5&&n===1;
    const cornerLength=n===1?0:front?H-door.offset+3.566:ret?6.34:0;
    const start=-H+(ret?cornerLength:0),end=H-(front?cornerLength:0);
    const whitePlaster=0xeae8e0;
    flat(f,0,.057,.065,w,1.37,0xc4c4bc);
    f.B(0,.115,1.405,w,.235,.067,0x9f9e95);
    for(let level=0;level<count;level++){
      const y=base+stride*level;
      if(level){
        f.B(0,.091,y-.162,w+.07,.192,.107,0xbfbeb5);
        flat(f,0,.193,y-.133,w+.04,.034,0xaba99d)
      }
      if(level&&cornerLength){
        const l=ret?-H:H-cornerLength,r=ret?-H+cornerLength:H+1.64;
        const span=r-l,x=(l+r)/2,depth=1.647;
        f.B(x,.812,y-.193,span+.026,1.704,.188,0xd6d1c5);
        f.B(x,depth,y-.021,span+.026,.13,.71,whitePlaster);
        f.B(x,depth+.034,y-.141,span+.041,.124,.119,0xe1ded3);
        f.B(x,depth+.012,y+.685,span+.021,.171,.059,white);
        f.B(x,depth+.024,y+.822,span+.022,.038,.045,0x958d7e);
        for(let t=l+.092;t<r;t+=.664)f.post(t,depth+.032,y+.722,.127,.018,0x938977);
        if(!ret){
          const left=side(f.pt(l,.036),f.pt(l,depth+.048));
          flat(left,0,0,y-.18,depth+.08,.9,0xd0cec6);
          for(let j=0;j<3;j++){
            const t=l+1.605+3.477*j;
            sash(f,t,.097,y+.144,1.723,2.318,false,.24,2);
            if(j<2){
              for(let a=0;a<=7;a++)f.B(t+1.632,.15+.193*a,y,.02,.025,stride,0x918779);
              if((j+level+n)%3===0)laundry(f,t,.995,y+2.388,2.933)
            }
          }
          if(n===2&&level===1){
            f.B(r-3.249,.268,y,2.42,.493,2.999,0xe4ddcd);
            caption(f,'拾 光',r-3.115,.534,y+2.063,1.298,.504,'#386977');
            caption(f,'小 屋',r-3.374,.536,y+1.538,1.189,.447,'#528b91')
          }
          if(level===1)characters(f,n,door.offset+.37,depth+.109,y-.097,2.806,.697)
        }else{
          for(const t of [l+1.784,r-1.616])sash(f,t,.086,y+.836,1.91,1.604,false,.247,3);
          for(let a=0;a<8;a++)f.B(r-.059,.201+.178*a,y,.024,.023,stride,0x8d857b)
        }
      }
    }
    // Set out the flat part separately so a balcony never crosses an opening.
    const sections=n===1&&i===4?6:short?1:Math.max(2,Math.round((end-start-.662)/3.45));
    const gap=(end-start-.68)/sections;
    for(let j=0;j<sections;j++){
      const x=(start+end)/2+(j-(sections-1)/2)*gap;
      const stair=n===2&&i===3;
      const ww=short?2.18:stair?1.632:Math.min(1.92,gap*.575);
      for(let level=0;level<count;level++){
        const y=base+stride*level;
        if(short&&level===0)continue;
        if(stair&&j!==1)continue;
        if(n===1&&front&&!level&&x>door.offset-5.326)continue;
        if(n===1&&ret&&(j===0||j===1))continue;
        const u=stair?-.127:x;
        if(!stair){
          if(n===1&&front){
            // White paired casements beneath a dark top light. The old
            // south front has neither AC cages nor a balcony ribbon.
            const width=1.603;
            sash(f,u,.087,y+.786,width,1.756,false,.171,2);
            flat(f,u,.226,y+2.037,width,.464,0x454b46);
            flat(f,u,.229,y+2.016,width,.061,0xe4e0d7);
            flat(f,u,.231,y+2.471,width,.043,0xdcd8c6);
            flat(f,u-width*.342,.225,y+.799,.031,1.241,0xdfdbca);
            if(!level)for(let b=-3;b<=3;b++)
              flat(f,u+width*b/8,.237,y+.786,.019,1.221,0x7d7a70)
          }else{
            sash(f,u,.087,y+.835,ww,1.617,false,.23,3);
            flat(f,u,.216,y+2.026,ww,.051,0xe1dfd7);
          }
          if(level===0&&!(n===1&&front))for(let b=-3;b<=3;b++)flat(f,u+ww*b/8,.226,y+.834,.022,1.612,0x85857b)
        }else{
          sash(f,u,.093,y+.367,2.279,2.321,false,.19,2);
          if(!level){
            baseGrille(f,u,.195,2.27,.391,.243);
            f.B(u,.43,3.383,2.693,.918,.106,0x5c6260);
            f.B(u,.87,3.356,2.718,.089,.086,0x858981);
            for(const d of [-1,1])f.B(u+d*1.128,.186,.996,.073,.179,2.348,0x52564f);
            f.B(u,.228,2.937,2.259,.084,.064,0x474c45)
          }
        }
        if(!short&&!stair&&j%2===0&&j+1<sections&&!(n===1&&front)){
          const p=x+gap*.495;
          condenser(f,p,.182,y+1.061,true);
          if((j+level+n)%5!==2)condenser(f,p,.182,y+1.822,true);
          f.B(p,.428,y+1.002,.982,.531,.044,0x948c78);
          if(!level)f.post(p+.484,.248,.107,stride*count-.12,.069,al)
        }
      }
      if(!short&&!stair&&j%3===0)flat(f,x+gap*.399,.061,1.49,.016,stride*count-1.24,0xb7b4aa)
    }
    if(n===2&&(front||ret)){
      const x=front?door.offset+4.831:-H+2.221;
      sash(f,x,.076,1.579,1.684,1.613,false,.168,3);
      if(front){
        condenser(f,x+.935,.203,1.299,true);
        const grille=sheet('trim');
        for(let row=-9;row<=9;row++)for(const sign of [-1,1]){
          const lo=Math.max(-.818,-.574-row*.151),hi=Math.min(.818,.574-row*.151);
          if(hi-lo<.015)continue;
          const pt=(p,dy)=>f.pt(x+p,.242,2.176+sign*(p+row*.151)+dy);
          grille.face([pt(lo,0),pt(hi,0),pt(hi,.012),pt(lo,.012)],0x84877e)
        }
      }
    }
    if(n===1&&ret){
      const x=-H+1.317;
      textTile(f,'品园 1',x,.154,4.69,1.171,.608,'#f0f2e7','#265085');
      // Glazing on the short return above the shared corner steps.
      flat(f,x+.642,.089,.631,1.495,2.586,0x344044);
      glass(f,x+.642,.148,.649,1.424,2.541,2,1,{bar:.065,c:0x363d3c,mirror:.147,split:.785});
      f.B(x+.642,.198,.574,1.601,.381,.076,0x9a968c);
      flat(f,x+.642,.218,1.691,1.41,.174,0x526267);
      f.B(x+.378,1.584,3.492,3.746,.036,.028,0x51554b);
      f.B(x+.374,.763,3.535,3.733,1.699,.247,white);
      f.B(x+.377,1.578,3.456,3.726,.063,.083,0xaaa798)
    }
    if(n===1&&i===4){
      f.post(-H+.438,.218,.111,18.98,.079,al);
      f.post(H-.438,.218,.111,18.98,.079,al);
    }
    f.B(0,.168,base+count*stride-.021,w+.356,.377,.226,0xe2e0d7);
    return true
  }
  function five(f,i,count,stride,base){
    const w=f.length,H=w/2;
    if(i===0){
      // On Pinyuan Road the wall is largely blind. One short stair
      // descends along the wall. The curved canopy belongs to a window.
      for(let level=1;level<count;level++){
        const y=base+level*stride,u=.48;
        f.B(u,.92,y-.125,3.96,1.883,.183,0xe1dcd0);
        sash(f,u,.093,y+.11,2.082,2.36,false,.147,2);
        for(let j=0;j<5;j++){
          const z=y+.178+j*.211;
          flat(f,u,1.841,z,3.898,.039,0x967664);
          for(const d of [-1,1])pipe(f.pt(u+1.94*d,0,z),f.pt(u+1.94*d,1.841,z),.02,0x867361)
        }
        for(const dx of [-1.935,-.6,.6,1.935])f.post(u+dx,1.839,y,.995,.023,0x806a54)
      }
      for(const s of [-1,1]){
        f.post(s*(H-.476),.288,.134,base+stride*count-.282,.082,0xd8dad2);
        f.B(s*(H-1.017),.668,.098,2.51,1.352,1.116,0xdbd8ce);
        sash(f,s*(H-.943),.091,1.216,1.646,2.194,false,.09,2);
        for(let j=0;j<5;j++){
          const d=.21+j*.384,y=3.542-.354*(j/4)**2;
          f.B(s*(H-.977),d,y,2.597,.396,.055,0x378773);
          for(const u of [-1.28,0,1.28])f.B(s*(H-.977)+u,d,y+.04,.044,.393,.054,0x617768)
        }
      }
      return true
    }
    if(i===5){
      // Counterview from the garden. Rows of inset balconies flank the
      // staircase, with the solid east lift tower and two small window stacks.
      const shaft=-H+4.36;
      f.B(shaft,.286,.106,7.88,.623,base+count*stride+3.73,0xe1ddd4);
      const roof=base+count*stride;
      f.B(shaft,-3.8,roof+.478,7.88,7.97,3.336,0xe1ddd4);
      f.B(shaft,-3.58,roof+3.816,8.249,8.596,.147,0xc3bdb1);
      for(let row=0;row<2;row++){
        for(const x of [-1.311,-.366])sash(f,shaft+x,.679,roof+.718+row*1.561,.719,1.011,false,.168,1)
      }
      const span=(w-13.52)/16;
      for(let j=0;j<count;j++){
        const y=base+stride*j;
        if(j){
          sash(f,shaft-.837,.652,y+1.24,1.197,1.236,false,.146,2);
          sash(f,shaft+2.53,.664,y+1.363,.536,.712,false,.124,1)
        }
        for(let i=0;i<16;i++){
          const x=-H+10.21+span*(i+.5);
          if(i!==6&&i!==7){
            if(j)balcony(f,x,y,span,5,i);
            else sash(f,x,.143,y+.719,1.891,1.706,false,.139,3)
          }else sash(f,x,.107,y+.631,1.514,1.77,false,.142,2)
        }
        sash(f,H-1.5,.087,y+.953,1.372,1.617,false,.211,2)
      }
      return true
    }
    if(i===4){
      // Six open loggias and continuous green mesh, then the white portico.
      const span=(w-7.72)/6;
      for(let j=0;j<6;j++){
        const u=-H+.329+span*(j+.5);
        for(let l=1;l<count;l++)balcony(f,u,base+l*stride,span,5,j);
        baseGrille(f,u,.188,span-.743,.549,.152);
        sash(f,u,.104,1.28,span-.736,1.887,false,.119,3);
        f.B(u,.705,.79,span-.016,1.304,.745,0xe5dfd2);
        f.B(u,1.041,3.33,span+.017,2.038,.092,0x428f71);
        f.B(u,2.028,3.208,span,.068,.162,0x3d7f68);
        for(const t of [-.46,.46]){
          f.B(u+span*t,1.267,1.42,.119,2.016,1.915,0x389377);
          f.B(u+span*t,.693,.784,.164,1.512,.768,0xd1cfc2)
        }
        for(let t=-7;t<=7;t++)flat(f,u+t*span/16,1.387,1.52,.032,1.798,0x2e775b);
        for(let t=0;t<10;t++)flat(f,u,1.398,1.532+t*.187,span,.023,0x256750)
      }
      for(let l=1;l<count;l++){
        const y=base+l*stride;
        const cx=locations.get('d5').offset;
        for(const u of [-1.489,0,1.483])sash(f,cx+u,.127,y+.902,1.138,1.693,false,.147,2);
        condenser(f,cx-2.825,.089,y+.758,true);
        condenser(f,cx+1.173,.103,y+.224,true);
        for(const x of [cx-3.296,cx+2.739])
          f.post(x,.229,y-.172,stride+.181,.046,0xc5bfb6)
      }
      return true
    }
    return false
  }
  // Across from the cycle shed, the basement windows share three long
  // standing-seam covers. Their full extent is reserved in the walking mask.
  function sixLightwells(f){
    const surf=sheet('trim'),metallic=0x737f82;
    for(const [r,w]of P.lightwells){
      const x=(r-f.pt(0,0)[1])/f.u[1],a=x-w/2,b=x+w/2;
      f.B(x,.713,.043,w,1.338,.143,0x898778);
      f.B(x,.781,.182,w-.12,1.154,.061,0x424847);
      for(let j=0;j<12;j++){
        const t=a+j*w/12,q=t+w/12;
        surf.face([f.pt(t,.091,1.104),f.pt(q,.091,1.104),
          f.pt(q,1.401,.817),f.pt(t,1.401,.817)],j%2?0x9ca7a7:0xa5ada9)
      }
      for(let j=0;j<=12;j++){
        const t=a+j*w/12;
        pipe(f.pt(t,.087,1.117),f.pt(t,1.43,.822),.018,j%3?metallic:0x616565);
        if(!(j%3)){
          f.B(t,1.351,.139,.043,.049,.675,metallic);
          pipe(f.pt(t,.127,.196),f.pt(t,1.351,.805),.019,metallic)
        }
      }
      for(const t of [a,b])surf.face([f.pt(t,.096,.195),f.pt(t,.096,1.103),
        f.pt(t,1.359,.821),f.pt(t,1.359,.195)],0x616867);
      f.B(x,1.415,.746,w+.067,.069,.082,metallic);
      f.B(x,1.66,.044,w+.06,.591,.137,0xa6a294);
      f.B(x,1.67,.184,w-.014,.544,.136,0x5f633a);
      greenery(f,x,1.694,.211,w-.39,.598,.524)
    }
    // Small barrel hood at the end of the window row.
    const u=(f.length-1.762)*5.5/12+.345;
    const arch=(t,j)=>f.pt(u+t,.108+1.147*j/10,3.211-.573*(1-Math.cos(1.479*j/10)));
    for(let j=0;j<10;j++){
      surf.face([arch(-1.123,j),arch(1.123,j),arch(1.123,j+1),arch(-1.123,j+1)],0xd3c9a9);
      for(const t of [-1.125,0,1.125])pipe(arch(t,j),arch(t,j+1),.022,metallic)
    }
    pipe(arch(-1.16,10),arch(1.16,10),.029,metallic);
    for(const t of [-1.078,1.078])pipe(arch(t,10),f.pt(u+t,.125,2.627),.021,metallic)
  }
  function six(f,i,count,stride,base){
    if(i===0)sixLightwells(f);
    const w=f.length,H=w/2;
    if(i===4)return false; // sixReturn, the three verified grilles by the lot
    flat(f,0,.067,.03,w,2.852,0x858582);
    for(let z=.29;z<2.88;z+=.262)flat(f,0,.072,z,w,.016,0xb1afa6);
    if(i===5||i===2){
      // Blind cross-wall at each end. The tall reveal, angled exhausts
      // and the low turquoise basement cover are visible at 15:20.
      const x=i===5?-.955:H-2.88;
      flat(f,x,.086,.41,1.946,count*stride-.193,0x5a625f);
      for(let b=0;b<count;b++){
        const y=stride*b+.94;
        glass(f,x,.121,y,1.728,2.663,2,1,{c:ink,bar:.058,mirror:.156,split:.592});
        f.B(x,.296,y+1.422,1.606,.428,.058,0x535956)
      }
      rim(f,x,.12,.28,1.862,count*stride-.38,.255,.038,0x555859);
      textTile(f,'品园 6',H-1.106,.148,4.188,1.135,.474,'#ece5d5','#5b5e5c');
      f.B(x,.562,.296,2.473,1.115,.27,0x53938f);
      return true
    }
    const entries=onWall(6,i),col=i===0?12:i===1?20:16,span=(w-1.762)/col;
    const top=base+stride*count;
    // On the second storey the wide stair light is flanked by two grilles.
    if(i===1){
      const x=locations.get('d6').offset,y=base+stride-.115;
      glass(f,x,.136,y,4.619,2.77,4,1,{c:ink,bar:.074,mirror:.219,split:.35});
      for(const dir of [-1,1]){
        const u=x+dir*2.821;
        f.B(u,.417,y-.012,.974,.835,2.746,0x565855);
        for(let j=0;j<19;j++)flat(f,u,.861,y+.027+j*.143,.978,.059,0x898985);
        for(const a of [-1,1])f.B(u+a*.527,.431,y-.015,.086,.883,2.782,0x9a978a)
      }
    }
    // Pairs share a single external metal air-conditioning cage.
    // On the inside corner the basement strip continues below ten rows
    // of room windows. Align their sills with the east return by the lot.
    const court=i===3,roomPitch=court?(P.houses[5].height-2.46)/10:stride;
    for(let j=0;j<col;j++){
      const offset=(j-(col-1)/2)*span,d=j%2?1:-1;
      const x=offset+d*.345;
      for(let l=0;l<count+(court?1:0);l++){
        const y=court?2.237+(l-1)*roomPitch:base+l*stride;
        if(i===1&&l===1&&Math.abs(x-locations.get('d6').offset)<4.37)continue;
        if(!l){
          if(entries.some(t=>Math.abs(t.offset-offset)<t.width/2+1.51))continue;
          glass(f,x,.127,1.164,1.943,1.282,2,1,{bar:.063,c:0x4e585b,mirror:.137});
          rim(f,x,.141,1.146,1.958,1.3,.226,.06,0x535553);
          if(i!==0)f.B(x,.478,2.397,2.171,.849,.099,0xc8c3b7);
          if(i===3){
            f.B(x,.592,.289,span-.131,1.181,.214,0x45827f);
            for(let a=-2;a<=2;a++)f.B(x+a*span/5,.602,.504,.024,1.15,.026,0x87a7a0)
          }
          continue
        }
        const z=y+.713;
        const size=Math.min(1.914,span-.983);
        glass(f,x,.097,z,size,1.816,2,1,{bar:.052,c:0x485056,split:.291,mirror:.216});
        rim(f,x,.096,z,size,1.814,.157,.036,0x76766e,0xccc9bf);
        if(j%2===0){
          const u=offset+span/2;
          f.B(u,.376,z-.31,1.102,.697,2.263,0x535a5d);
          for(let j=0;j<13;j++)flat(f,u,.742,z-.247+j*.168,1.091,.058,0x8b8d8b);
          for(const dx of [-.553,.553])f.B(u+dx,.409,z-.36,.066,.796,2.411,0x777a77);
          f.B(u,.416,z-.361,1.176,.819,.089,0x868581)
        }
      }
    }
    for(let j=1;j<col;j+=2)flat(f,(j+.5-col/2)*span,.069,2.91,.018,top-2.947,0xc3c3ba);
    return true
  }
  // The east front has an uninterrupted line of paired panes except at
  // the central, recessed entrance and the tall stairway at the south tip.
  function eastCanteen(f,H){
    const door=locations.get('canteen'),upper=locations.get('banquet');
    const w=f.length,u=door.offset,pitch=4.257;
    for(let j=-8;j<=8;j++){
      const x=u+j*pitch;
      if(Math.abs(x-upper.offset)<upper.width/2+1.7||Math.abs(x)+1.71>w/2)continue;
      if(!j){
        flat(f,x,.103,5.139,3.211,2.446,0xc1bcb4);
        rim(f,x,.115,5.141,3.213,2.44,.255,.063,0x999388);
        for(const dx of [-.52,.52])flat(f,x+dx,.138,5.17,.021,2.38,0xa39d92);
        for(const y of [5.881,6.667])flat(f,x,.138,y,3.177,.018,0xa09b92);
        continue
      }
      const ix=Math.abs(j+(j<0?3:0))%3,c=[0x98a9a9,0x5c6171,0xa1b5b0][ix];
      flat(f,x,.105,5.084,3.267,2.452,0x3e3e3b);
      // Alternating translucent curtains and dark returns behind the reveal.
      for(let k=-19;k<20;k++){
        const open=(ix===1&&Math.abs(k)<11)||(ix===2&&k< -6);
        const xw=x+k*.0808;
        flat(f,xw,.131,5.143,.0817,2.218,open?0x4b5260:c);
        flat(f,xw,.139,5.143,.013+rng()*.024,2.213,open?0x484a53:[0x758782,0x545e68,0x899990][ix])
      }
      for(let t of [-1,0,1])flat(f,x+t*.809,.145,5.122,.024,2.333,0x747675);
      flat(f,x,.163,7.289,3.166,.133,0x44413d);
      rim(f,x,.098,5.075,3.256,2.446,.257,.048,0x686258,0xaba69c);
      flat(f,x,.105,1.083,3.28,2.415,0x424441);
      for(let k=-2;k<=2;k++)for(let y=0;y<2;y++){
        const blue=j===1&&(y||k===1||k===-2);
        flat(f,x+k*.636,.127,1.127+y*1.17,.588,1.091,blue?0x206893:
          y?[0x405557,0x465657,0x455252][ix]:[0x546463,0x625e54,0x637271][ix]);
        flat(f,x+k*.636-.274,.148,1.156+y*1.17,.021,1.06,0x94958a)
      }
      rim(f,x,.112,1.09,3.253,2.411,.248,.041,0x73726b);
      f.B(x,.292,1.021,3.331,.309,.082,0xaaa598);
      if([-6,-3,4,7].includes(j))condenser(f,x+.577,.318,.243,true);
      if(j%3===0||Math.abs(j)===1){
        const xx=x+Math.sign(j)*pitch*.484;
        f.post(xx,.413,.126,H-.412,.067,0xd7d7ca);
        for(const y of [1.075,3.685,6.172,8.482])f.B(xx,.355,y,.197,.284,.078,0x877f74);
        f.B(xx,.28,H-.445,.28,.549,.261,0xdddcd4);
        if(Math.abs(j)===1)f.B(x,.271,3.809,3.13,.112,.094,0xe2ded0)
      }
    }
  }
  const {cuts}=residenceDiningShell(P);
  function diningEnvelope(g,H){
    const pts=g.coordinates[0],east=side(pts[4],pts[3]);
    for(const {t,u,d,depth,lintel}of cuts)
      side(pts[t.edge+1],pts[t.edge]).B(u,-depth/2,lintel,d*2+.021,depth,H+.011-lintel,0xa19b92);
    slab(g,H+.346,'slate',4.84,0xbab4a4);
    return east
  }
  function diningWall(f,i,H){
    const w=f.length,front=i===3,back=i===8||i===7,passage=i===0||i===2;
    const top=H+.176;
    // All four elevations use jointed stone, with smaller clerestories
    // and exhaust plenums in the kitchen return. No inferred loading doors.
    const intervals=[];
    let start=-w/2;
    const openings=cuts.filter(q=>q.t.edge===i);
    for(const q of openings){
      intervals.push([start,q.l,.044],[q.l,q.r,q.lintel]);
      start=q.r
    }
    intervals.push([start,w/2,.044]);
    for(const [l,r,y]of intervals){
      const u=(l+r)/2;
      skin(f,u,.036,y,r-l,top-y,'pearl',0xfcf9ef,5.3);
      for(let t=.828;t<H;t+=.663)if(t>y)flat(f,u,.063,t,r-l,.016,0xa59e90);
      if(y<1)f.B(u,.117,.022,r-l,.238,.393,0xa39f93)
    }
    for(let t=1;t<Math.round(w/1.08);t++){
      const x=w*(t/Math.round(w/1.08)-.5);
      const hole=openings.find(q=>q.l<x&&q.r>x);
      const z=hole?hole.lintel:.368;
      flat(f,x,.062,z,.015,H+.143-z,0xaaa69d)
    }
    f.B(0,.041,H+.156,w+.11,.242,.343,0xaaa69f);
    f.B(0,.152,H+.493,w+.426,.331,.076,0xd7d4c9);
    if(front){eastCanteen(f,H);return}
    if(w<3.5)return;
    const cols=Math.max(1,Math.round(w/(back?4.54:4.137))),dx=w/cols;
    for(let j=0;j<cols;j++){
      const x=(j-(cols-1)/2)*dx;
      const stair=i===4&&x>w/2-8.423;
      if(stair)continue;
      if(!onWall(7,i).some(t=>Math.abs(t.offset-x)<t.width*.5+dx*.435)){
        const y=back?2.091:1.137,ht=back?1.356:2.34;
        const width=dx*(back?.696:.751);
        glass(f,x,.126,y,width,ht,4,1,{bar:.059,c:0x363a39,split:.561,mirror:.197});
        rim(f,x,.13,y,width,ht,.164,.049,0x766f69,0xcbc6b1);
        if(back||i===1||i===5){
          for(let z=0;z<8;z++)flat(f,x,.304,y+.066+z*(ht-.16)/8,width,.063,0xb5b4ac);
          if(j%2===1)condenser(f,x,.183,.463,true)
        }else if(j%3===0)condenser(f,x+.578,.212,.284,true)
      }
      const upper=dx*(back?.644:.764);
      glass(f,x,.115,5.094,upper,2.404,3,1,{c:0x535149,bar:.066,mirror:.229});
      rim(f,x,.129,5.094,upper,2.408,.224,.061,0x9f9b90);
      for(let k=-1;k<=1;k++)
        flat(f,x+k*upper/3,.173,5.119,.199,2.328,pick([0xdad8c7,0x647d80,0x96aaa4,0x636474]));
      if(j%3===0){
        const t=x+dx*.449;
        f.post(t,.363,.066,H-.238,.081,0xcfd1ca);
        f.B(t,.324,H-.287,.203,.397,.235,silver)
      }
    }
    if(i===4){
      // The glazed return of the exterior escalator rises towards the west.
      const cols=8,s=.894;
      for(let j=0;j<cols;j++){
        const x=w/2-.29-(j+.5)*s,y=.764+j*.517;
        flat(f,x,.141,y,s,7.778-y,0x394346);
        flat(f,x,.17,y+.059,s-.069,7.624-y,j%3===1?0x738282:0x5f6d70);
        for(let t=2;t<8;t+=1.265)if(t>=y)flat(f,x,.19,t,s,.052,0xbdbab2)
      }
      pipe(f.pt(w/2-.292,.215,.716),f.pt(w/2-7.429,.215,4.921),.067,0xb4aca0)
    }
    if(back&&w>22){
      for(const x of [-8.371,9.176]){
        f.B(x,.385,3.936,1.041,.766,H-3.031,0x999990);
        for(let j=-2;j<=2;j++)flat(f,x+j*.177,.776,3.997,.059,H-3.176,0x666a62);
        for(let t=0;t<7;t++)f.B(x,.429,4.33+t*.841,1.112,.782,.062,0xb4b4ab)
      }
    }
    if(passage||back||i===6)f.B(0,.193,4.354,w,.372,.138,0xaba598)
  }
  function storeFascia(f,x,w,d,main,wrap=false){
    const y=3.218,h=2.046;
    f.B(x,d*.49,y,w,d,h,0x883e36);
    for(let j=0;j<26;j++)flat(f,x,d+.019,y+.047+j*.077,w,.042,0xb36a59);
    for(let j=0;j<=Math.round(w/1.28);j++)
      f.B(x+(j/Math.round(w/1.28)-.5)*w,d+.026,y,.024,.032,h,0x7e3e37);
    for(const dy of [y+.022,y+h])f.B(x,d+.026,dy,w+.038,.088,.079,0xcc8b72);
    const u=x+w*(main?.078:wrap?.096:0),span=w*(main?.532:wrap?.531:.847);
    caption(f,'品　园　商　店',u,d+.099,4.022,span,1.217,'#fff7da');
    caption(f,'Pinyuan  Store',u+span*.279,d+.089,3.284,span*.491,.761,'#f6edd6');
    if(main)panel(f,'品园商店圆徽',mark,x-w*.289,d+.088,3.649,1.221,1.221);
    for(let j=0;j<Math.floor(w/2.25);j++)f.B(x-w/2+1.168+2.25*j,d*.69,y-.03,.39,.32,.049,0xffebbc)
  }
  function shopfront(f,t){
    const w=t.width,half=w/2,top=landing.get(t.key).top+.037;
    flat(f,0,.095,.05,w,3.422,ink);
    const colors=[0x7d9d7d,0xba705a,0xb39876,0x8d984f,0xe3c77f,0x647e8c,0xdad0ab];
    // One two-step plinth across the entire east face. Read from the street,
    // the exit is on the left and the entrance is on the right.
    const [[out],[into]]=t.portals;
    for(const [a,b]of [[-half,out-1.133],[out+1.133,into-1.133],[into+1.133,half]]){
      const n=Math.round((b-a)/1.64),width=(b-a)/n;
      f.B((a+b)/2,.227,top,b-a,.401,.821,0xa76552);
      for(let r=0;r<10;r++)flat(f,(a+b)/2,.432,top+.052+r*.075,b-a,.014,0xb4816a);
      for(let j=0;j<n;j++){
        const x=a+(j+.5)*width;
        glass(f,x,.182,top+.839,width-.016,2.111,1,1,{c:0x58594e,mirror:.137,bar:.052});
        for(let shelf=0;shelf<4;shelf++){
          const z=top+.916+shelf*.298;
          f.B(x,.291,z,width-.051,.126,.033,0xbbb3a2);
          for(let b=0;b<9;b++){
            const u=x+width*(b-4)/9.45;
            const h=.094+rng()*.124;
            const tone=pick(colors);
            flat(f,u,.258,z+.021,width/10,h,tone);
            if(j%2||shelf<2)flat(f,u,.261,z+.052,width/11,.029,0xe2cca7)
          }
        }
        for(let j=0;j<=1;j++)f.B(x+width*(j-.5),.364,top,.064,.186,2.935,0x626358);
        flat(f,x,.291,2.702,width*.54,.039,0xfcf2d0);
        flat(f,x,.273,2.097,width,.22,0x43534d);
        f.B(x,.298,1.146,width,.317,.059,0x747062)
      }
    }
    for(const [i,[x]] of t.portals.entries()){
      glazedDoor(f,x,.329,top,2.226,2.849,0x67675d,false);
      flat(f,x,.497,2.573,2.22,.568,0x485147);
      caption(f,i?'入口':'出口',x,.509,2.591,1.041,.497,'#f1eee1');
      for(let k of [-1,1]){
        f.B(x+1.137*k,.337,top,.063,.282,2.851,0x726c60);
        for(let j=0;j<4;j++)flat(f,x+.865*k+j*.051,.476,top+.025,.033,2.146,0x9e977b)
      }
    }
    for(let j=0;j<5;j++){
      flat(f,-1.736,.477,.454+j*.477,1.499,.443,[0xa07156,0x9eac96,0x8f7667,0x708595,0x645a52][j]);
      for(let i=0;i<4;i++)flat(f,-1.724,.483,.482+j*.477+i*.086,1.05-rng()*.419,.021,0xe3d1b6)
    }
    storeFascia(f,0,w+.98,1.388,true)
  }
  function alongSouthAlley(f){
    const H=f.length/2;
    // The fascia wraps the south-east corner, over a low brick plinth
    // and two display windows. The taller sills start behind the corner.
    const u=H-9.072,W=20.936;
    storeFascia(f,u,W,.679,false,true);
    skin(f,H-9.71,.085,.065,19.43,3.118,'pearl',0xfff7ee,4.171);
    for(let j=0;j<2;j++){
      const t=H-.78-1.572*j;
      f.B(t,.205,.022,1.573,.431,.984,0xab604b);
      for(let y=.087;y<.97;y+=.102)flat(f,t,.426,y,1.569,.019,0xc78f71);
      glass(f,t,.14,1.017,1.551,2.119,1,1,{bar:.067,c:0x64564d,mirror:.237});
      flat(f,t,.24,1.095,1.399,1.943,j?0x85908c:0x92a19e);
      flat(f,t,.25,1.399,1.451,.167,0x929287);
      f.B(t-.771,.407,.084,.092,.15,3.066,0x71574c)
    }
    // The side windows are high, with painted frames and diamond screens.
    for(let j=0;j<5;j++){
      const x=H-4.357-2.431*j;
      f.B(x,.225,.072,2.38,.268,1.312,0xdbd5c9);
      f.B(x,.358,1.351,2.407,.135,.063,0xb5ab98);
      glass(f,x,.209,1.407,2.279,1.626,3,1,{c:al,bar:.067,mirror:.126,split:.756});
      for(let k=-8;k<=8;k++)for(const hand of [-1,1]){
        const a=k*.145,b=a+.413*hand;
        if(Math.max(a,b)>1.112||Math.min(a,b)<-1.112)continue;
        pipe(f.pt(x+a,.381,1.422),f.pt(x+b,.381,1.931),.009,0xceccbc)
      }
      f.B(x+1.202,.304,.034,.136,.48,3.166,0x8f8171);
      flat(f,x+1.208,.551,.073,.092,3.047,0xb5ac98)
    }
    // A service label is verified. The precise tenant lettering isn't readable.
    caption(f,'验 光 配 镜',H-16.381,.806,3.938,4.264,.809,'#f6bd5d');
    f.B(H-17.515,.261,.028,4.313,.522,.139,0xb5a48a);
    glass(f,H-17.508,.207,.193,4.323,2.812,5,1,{bar:.054,c:0x7c7469,mirror:.163,split:.753});
    f.B(H-15.758,.399,.083,1.114,.749,1.298,0x9b9b8d);
    for(let j=0;j<20;j++)flat(f,H-15.758,.78,.142+j*.062,1.045,.032,0xbfbcb3);
    f.B(H-18.313,.417,2.561,.946,.419,.566,0xe2dfd1);
    for(let j=0;j<6;j++)flat(f,H-18.345,.641,2.649+j*.053,.811,.022,0x616d6f);
    f.B(H-9.791,.423,.018,19.714,.925,.057,0xb9ae99);
    for(let j=0;j<44;j++)f.B(H-.195-j*.453,.448,.073,.012,.88,.005,0x877764)
  }
  function annexWall(f,i,n,h){
    const w=f.length;
    if(n===8&&i===0||n===9&&i===1)return;
    const street=n===8&&i===1,store=n===8&&i===2,returnSign=n===8&&i===3;
    skin(f,0,.044,.043,w,h,'kiln',0xe8d3c0);
    f.B(0,.101,h-.111,w+.176,.249,.216,0x9b8979);
    if(store)return;
    if(street)alongSouthAlley(f);
    if(returnSign)storeFascia(f,-w*.5+1.886,6.624,.7,false);
    const cols=Math.max(2,Math.floor(w/(street?3.702:4.686))),span=w/cols;
    for(let j=0;j<cols;j++){
      const x=(j+.5-cols*.5)*span;
      if(onWall(n,i).some(t=>Math.abs(t.offset-x)<t.width*.5+span*.388))continue;
      if(returnSign&&x< -w/2+5.377||street&&x+span/2>w/2-19.447)continue;
      if(street&&x> -w/2+3.822&&x<w/2-2.66){
        const market=x<3.14&&x> -12.3,food=x< -12.3;
        f.B(x,.214,.065,span,.438,.696,food?0xbb9c7b:0x8c6956);
        glass(f,x,.108,.738,span-.113,2.266,3,1,{bar:.067,c:0x5c554d,split:.8,mirror:.19});
        f.B(x-span/2,.366,.072,.156,.638,3.067,0x918476);
        f.B(x,.577,3.091,span+.015,1.167,.717,market?0xf3e9ce:food?0x9e483b:0x656b5c);
        if(market)for(let c=0;c<3;c++)flat(f,x,1.172,3.118+c*.069,span,.064,
          [0xdd8538,0x507691,0x72a897][c]);
        if(j%3===2)for(let y=0;y<3;y++)flat(f,x,.219,.881+y*.34,span*.78,.129,0xb29969);
        continue
      }
      const y=returnSign?1.418:1.102;
      windowBay(f,x,y,Math.min(span-.641,2.352),1.843,{n:3,mirror:.215,ledge:true});
      if(j%4===1)condenser(f,x+.544,.184,y+2.061,true)
    }
    if(street){
      caption(f,'便利蜂',-4.667,1.203,3.322,2.728,.539,'#175b87');
      caption(f,'美食厨房',-15.661,1.203,3.133,3.441,.67,'#ffe0b5');
      f.B(-9.773,.624,3.855,w-19.532,1.249,.117,0x886452)
    }
    if(returnSign){
      // Return as seen from the north. The sign stops over a plastered wall,
      // then a red pier separates the shop from a short set of railed steps.
      const end=-w/2,x=end+4.329;
      flat(f,end+1.57,.087,.038,3.142,3.187,0xeae5d7);
      f.B(end+.035,.111,.03,.138,.223,3.193,0xd7d0bf);
      for(const u of [end+1.423,end+1.497])f.post(u,.15,.119,3.094,.033,0xaca18d);
      f.B(end+.97,.14,2.442,.613,.102,.654,0xe5dfd3);
      f.B(end+1.677,.446,.069,1.148,.624,.941,0xb8b7a8);
      for(let i=0;i<14;i++)flat(f,end+1.666,.768,.148+i*.057,1.056,.029,0x656967);
      for(let i=-4;i<=4;i++)f.B(end+1.672+i*.127,.791,.154,.014,.024,.843,0xbcbbae);
      f.B(end+1.678,.463,1.012,1.202,.679,.044,0x98988f);
      f.B(x,1.133,3.113,2.312,2.318,.182,0x826556);
      f.B(x,.669,.018,2.134,1.367,.824,0x744b40);
      // Keep this an architectural detail. The photograph cannot identify
      // a public opening or its function beyond the upper landing.
      flat(f,x,.09,.84,1.985,2.319,0x502f27);
      skin(f,x,.096,.842,1.872,2.294,'oxide',0x95827d);
      for(let l=0;l<5;l++){
        f.B(x,1.473+l*.312,.023,2.104,.322,.805-.159*l,0x824635);
        f.B(x,1.497+l*.312,.828-.159*l,2.123,.346,.032,0xaf7358)
      }
      for(const u of [x-.973,x+.973]){
        for(const i of [0,2,4])f.post(u,1.427+i*.31,.834-i*.159,1.025,.027,silver);
        for(const y of [1.823,1.39])
          pipe(f.pt(u,1.408,y),f.pt(u,2.874,y-.746),.029,silver)
      }
    }
  }
  function stair(f,t){
    const {count,run,rise,landing:v,width:w,top:h}=t;
    const stone=t.key==='store'?0xc1ad90:0xbcb2a1;
    for(let i=0;i<count;i++){
      const d=v+run*(count-i-.5),y=rise*(1+i);
      f.B(0,d,.014,w,run+.006,y,stone);
      f.B(0,d+.014,y+.011,w+.012,run+.039,.031,0xe2dac8);
      flat(f,0,d+run*.5+.036,y+.018,w-.021,.014,0x968e7e);
      for(let j=.62;j<w;j+=.62)f.B(j-w/2,d,y+.043,.009,run,.004,0x948b7e)
    }
    f.B(0,v*.5,.014,w,v+.032,h+.028,granite);
    for(let j=.619;j<w;j+=.62)f.B(j-w/2,v*.5,h+.044,.009,v,.004,0x988f83)
  }
  // No. 2. A landing between two planters, then four treads which
  // turn out along both ends. Use the same rise on the cheeks and front.
  function flaredStair(f,t){
    const {count,run,rise,landing:v,width:w,top:h}=t;
    f.B(0,v*.5,.017,w,v+.008,h+.018,granite);
    for(let i=0;i<count;i++){
      const d=run*(count-i),y=.022+i*rise;
      f.B(0,v+d/2,y,w+2*d,d,rise,0xbdb4a6);
      f.B(0,v+d-.032,y+rise-.011,w+2*d+.026,.101,.027,0xe1d9cd);
      for(const side of [-1,1]){
        f.B(side*(w/2+d-.035),v+d/2,y+rise-.011,.096,d,.027,0xe1d9cd);
        for(let k=.687;k<d-.173;k+=.687)
          f.B(side*(w/2+d-run*.5),v+k,y+rise,run,.009,.005,0x9d9487)
      }
      for(let x=.624-w/2-d;x<w/2+d-.217;x+=.624)
        f.B(x,v+d-run*.5,y+rise,.009,run,.005,0x9d9487)
    }
  }
  function wrapStair(f,t){
    const [edge,back]=t.wrap,left=-t.width/2;
    // Join the two flights at a moving square corner. The boundary of each
    // step is the same max(x-edge,v) level set used by the eye-height code.
    for(let j=0;j<t.count;j++){
      const d=t.landing+t.run*(t.count-1-j),D=d+t.run;
      const y=j*t.rise+.023,u=.5*(left+edge+D);
      f.B(u,D/2,y,edge+D-left,D,t.rise,0xbcb4a6);
      f.B(edge+D/2,-back/2,y,D,back,t.rise,0xbcb4a6);
      f.B(u,D-.033,y+t.rise-.012,edge+D-left+.027,.114,.031,0xe1d9cb);
      f.B(edge+D-.034,(D-back)*.5,y+t.rise-.012,.111,back+D,.031,0xe1d9cb);
      for(let x=left+.66;x<edge+D;x+=.711)f.B(x,D-t.run*.5,y+t.rise,.009,t.run,.005,0xa99683);
      for(let v=-back+.61;v<d;v+=.699)f.B(edge+D-t.run*.5,v,y+t.rise,t.run,.009,.005,0x9e958c)
    }
    // Closed return against the wall. The street side is open.
    f.B(edge+t.landing*.5,-back-.064,.037,t.landing,.131,t.top+.035,granite)
  }
  function canopyName(f,n,x,d,y,w,h,col='#b37650'){
    const plate=paper(1024,224);
    plate.textAlign='center';plate.textBaseline='middle';
    plate.font='bold 198px SimSun,serif';
    [...('品园'+n+'楼')].forEach((c,i)=>{
      campusType.text(plate,c,125+i*255,107,235,col)
      for(const dx of [-.091,.091])f.post(x+w*((i+.5+dx)/4-.5),d-.05,y-.106,h*.368,.012,0x947555)
    });
    panel(f,'品园'+n+'楼檐顶字',plate,x,d,y,w,h)
  }
  function fiveDoor(f,step,h){
    const [edge,back]=step.wrap,roof=h+2.842;
    const front=.238,c=0x504942,lintel=0xd3cec3;
    const light=0xe3ddd0;
    // Three narrow glazed bays, stone piers, no rails across the corner.
    f.B(-.035,.106,h+.02,7.29,.217,roof-h,0xc3bcad);
    skin(f,-.026,front,h+.027,7.281,roof-h,'pearl',0xfffcf2,6.884);
    for(const [x]of locations.get('d5').portals){
      const y=h+.044;
      flat(f,x,.26,y,1.026,2.484,0x262925);
      glass(f,x,.286,y,1.002,2.472,1,1,{c,door:true,bar:.043,mirror:.108,split:.82});
      f.B(x,.407,y+2.006,1.024,.146,.069,c);
      f.B(x-.376,.492,y+.696,.025,.028,.608,al);
      for(const z of [.722,1.279])f.B(x-.376,.457,y+z,.032,.087,.035,al);
      flat(f,x,.424,h+.106,.962,.137,0x79716c);
      flat(f,x+.289,.435,y+1.917,.216,.053,0xd5cdb2);
      for(const dx of [-.5,.5])f.B(x+dx,.325,y,.043,.161,2.479,c)
    }
    for(const x of [-3.047,-2.29,-.731,.731,2.29,3.15])
      flat(f,x,.252,h+.046,.012,roof-h-.071,0x928777);
    for(const z of [.685,1.427,2.099,2.488])
      for(const x of [-2.812,-.731,.731,2.812])flat(f,x,.252,h+z,Math.abs(x)>2?1.276:.425,.016,0x928777);
    const ret=side(f.pt(edge,.232),f.pt(edge,-back));
    skin(ret,0,.724,h+.017,ret.length,roof-h,'pearl',0xfff8e6,6.712);
    glass(ret,.206,.766,h+.039,1.936,2.363,3,1,{bar:.05,c,mirror:.173,split:.8});
    f.B(.58,.928,roof,8.957,2.357,.271,light);
    f.B(edge+.702,-back/2,roof,1.681,back+.196,.271,light);
    f.B(.58,2.114,roof-.018,8.966,.073,.312,lintel);
    f.B(edge+1.471,(2.13-back)/2,roof-.017,.109,back+2.139,.311,lintel);
    for(let j=-3;j<=4;j++)rod(...f.pt(j+.238,1.629).slice(0,2),roof-.031,.025,.091,0xffe5b6);
    for(const d of [-.529,-1.771,-3.023])rod(...f.pt(edge+1.012,d).slice(0,2),roof-.027,.024,.086,0xffe5b6);
    canopyName(f,5,.071,2.034,roof+.369,3.116,.657);
    // A raised clipped juniper bed separates the stairs and green window grilles.
    const L=step.landing+step.advance-.139;
    f.B(-4.134,L/2,.043,1.238,L,1.048,stoneGrey);
    f.B(-4.134,L/2,1.068,1.289,L+.076,.091,light);
    f.B(-4.124,L/2,1.149,1.097,L-.103,.024,0x67523a);
    for(let i=0;i<4;i++){
      const d=.818+i*.741;
      for(let j=0;j<8;j++){
        const q=j/8,[s,r]=f.pt(-4.197+Math.sin(i*3.72)*q*.316,d+q*.294,0);
        const R=.59-q*.499;
        k.push(k.round,[0x344f2c,0x3f6437,0x365f35,0x53713d][(i+j)%4],
          [r,1.316+.243*j+.124*Math.cos(j*i),-s],[R,.454,R*.818],i*1.22)
      }
    }
  }
  function sixDormDoor(f,step,h){
    const {landing:d,width:w,adjacent:[sideWidth,run]}=step;
    const l=w/2,r=l+sideWidth,away=d+run,top=h+.042;
    const k0=sheet('trim');
    f.B((l+r)/2,d*.5,.02,sideWidth,d,h+.022,0xbab4a8);
    k0.face([f.pt(l,d,top),f.pt(r,d,top),f.pt(r,away,.041),f.pt(l,away,.041)],0xc7c2b4);
    for(const x of [l,r])k0.face([f.pt(x,d,.031),f.pt(x,d,top),f.pt(x,away,.041)],0x98978b);
    for(let j=0;j<14;j++){
      const t=(j+.5)/14;
      f.B((l+r)/2,d+run*t,top*(1-t)+.042*t,sideWidth-.076,.022,.006,0xb6b2a7)
    }
    // Photo of No. 6: grey split-face tile, a deep charcoal soffit,
    // bronze letters mounted above the canopy, and the flush ramp at right.
    f.B(0,.077,.036,6.315,.199,3.349,0x636768);
    // Staggered grey blocks, light bevels, and two pipes under the steel canopy.
    for(let row=0;row<15;row++){
      const bottom=.073+row*.226;
      for(let j=-9;j<=7;j++){
        const l=Math.max(-3.154,j*.413+(row%2)*.2065);
        const r=Math.min(3.154,(j+1)*.413+(row%2)*.2065);
        if(r-l<.031||bottom>.624&&bottom<3.181&&l>-1.811&&r<2.489)continue;
        const col=[0x777d7f,0x808280,0x74797b,0x757d80,0x747b80][(j+row*3+10)%5];
        const u=(l+r)/2;
        flat(f,u,.19,bottom+.009,r-l-.014,.193,col);
        flat(f,u,.19,bottom+.202,r-l-.023,.009,0xa4a6a3);
        flat(f,u,.19,bottom,r-l-.019,.009,0x505a5c)
      }
    }
    for(const side of [-1,1]){
      f.post(side*3.2,.224,.065,3.411,.042,0x9d998f);
      for(let i=0;i<3;i++)f.B(side*3.2,.224,.644+i*1.145,.106,.134,.033,0x635e58)
    }
    const x=.334,y=top+.023,tone=0x474948;
    flat(f,x,.2,y,4.341,2.628,0x333b39);
    // Two double-leaf openings and a fixed light under a common transom.
    glass(f,x,.224,y,4.334,2.598,3,1,{bar:.052,mirror:.281,c:tone});
    f.B(x,.308,y+2.124,4.334,.141,.061,tone);
    for(const dx of [-1.445,0,1.445]){
      const moving=dx<1;
      f.B(x+dx,.286,y,.048,.092,moving?2.126:2.592,tone);
      if(!moving)continue;
      for(const dir of [-1,1]){
        const xpos=x+dx+.076*dir;
        f.B(xpos,.388,y+.694,.027,.033,.694,silver);
        for(const v of [.735,1.345])f.B(xpos,.324,y+v,.029,.129,.026,tone)
      }
    }
    f.B(x,.306,y+2.598,4.511,.195,.078,0x403e37);
    for(const u of [-1.445,0,1.445])f.B(x+u,.372,y+2.551,.221,.039,.051,0x807b72);
    for(const u of [-1.445,0]){
      for(const a of [-.646,.646]){
        f.B(x+u+a,.365,y+.044,.042,.029,.181,silver);
        f.B(x+u+a,.363,y+1.837,.041,.029,.147,silver)
      }
      f.B(x+u,.382,y+.039,1.421,.129,.041,0x959788)
    }
    const roof=3.582;
    f.B(0,.993,roof-.106,6.412,1.993,.327,0x52585a);
    f.B(0,1.994,roof-.103,6.412,.053,.322,0x747b7c);
    for(let j=-2;j<=2;j++){
      f.B(j*1.277,.974,roof-.119,1.267,1.979,.023,0x454a4e);
      f.B((j-.5)*1.277,2.022,roof-.103,.014,.014,.322,0x383c3f)
    }
    canopyName(f,6,.014,1.983,roof+.314,3.131,.609,'#d59a71');
    f.B(2.717,.342,3.265,.088,.327,.041,0x342f2a);
    f.B(2.717,.442,3.163,.098,.201,.095,0x383b37);
    f.B(2.717,.549,3.185,.063,.037,.063,0x262e30);
    f.B(-2.42,.429,2.384,.175,.519,.083,0x847463);
    f.B(-2.42,.619,2.167,.228,.199,.214,0xc8ad7d);
    f.B(-2.42,.616,2.119,.202,.165,.067,0x444642);
    f.B(-2.416,.248,1.668,.429,.076,.291,0xaa8659);
    for(let j=0;j<3;j++)flat(f,-2.415,.291,1.814+j*.04,.26-.073*j,.012,0x765b42);
    for(let i=0;i<6;i++){
      const u=-2.92-.338*(i%2),v=.477+.698*Math.floor(i/2),h=.249+(i%3)*.064;
      f.B(u,v,.064,.36,.395,h,i%2?0x8b6248:0x9b8d7e);
      f.B(u,v,h+.051,.414,.416,.047,0x98745b);
      greenery(f,u,v,h+.094,.422,.472,.539-i*.039)
    }
  }
  function sideStoop(t,step,f){
    const stairs=frame(step.center,step.unit);
    stair(stairs,step);
    const {width:w,landing:v,top:h,advance}=step,a=w/2-.077;
    const rail=0xdbdcd4;
    for(let i=0;i<=5;i++){
      const d=i<3?v*i/2:v+advance*(i-2)/3,z=i<3?h:h*(5-i)/3;
      stairs.post(a,d,z+.039,1.086,.033,rail)
    }
    for(let j=0;j<6;j++){
      const z=.194+j*.187;
      stairs.B(a,v*.5,h+z,.046,v,.043,rail);
      pipe(stairs.pt(a,v,h+z),stairs.pt(a,v+advance,z),.027,rail);
      stairs.B(0,.027,h+z,w,.047,.043,rail)
    }
    glazedDoor(f,-.127,.112,h+.045,1.978,2.472,0x58665d,false);
    f.B(0,.957,3.642,3.789,1.981,.182,0xe4ded1);
    for(const d of [-1,1])f.B(d*1.346,.33,h,.216,.637,3.678-h,0xe2dfd8)
  }
  function dormDoor(f,t,h){
    const n=t.house,w=t.width;
    if(n===1){
      // Distinct low corner. The 2017 view shows narrow panes separated
      // by a substantial pier beneath the thin slab; placement is estimated.
      const roof=3.535;
      f.B(.514,.881,roof,11.648,1.809,.247,white);
      f.B(.531,1.766,roof-.082,11.649,.061,.081,0xafa897);
      f.B(.712,.815,roof-.063,11.251,1.665,.059,0xcbc6b6);
      for(const [x]of t.portals){
        f.B(x,.115,h+.033,1.739,.247,roof-h-.027,0xefebdf);
        glass(f,x,.272,h+.077,1.436,2.652,2,1,
          {split:.782,c:0x343e43,bar:.065,mirror:.211,heavy:true});
        rim(f,x,.254,h+.057,1.521,2.692,.189,.056,0x979489);
        for(const dx of [-.095,.095])f.B(x+dx,.465,h+.903,.028,.041,.447,0xb0b3ad);
        flat(f,x,.414,h+1.114,1.423,.192,0x526267);
        f.B(x,.398,roof-.107,1.016,.167,.038,0xeeead4)
      }
      f.B(0,.122,h+.042,1.302,.264,roof-h-.048,white);
      plate(f,0,.288,h+1.744,.632,.357,'品园一楼',0x78593f,'#e6d4b1');
      f.B(.47,.298,h+1.265,.142,.07,.219,0x42413a);
      flat(f,.467,.337,h+1.393,.073,.043,0x77adaa);
      for(const d of [-1,1])f.B(d*2.716,.16,h+.032,1.056,.312,.826,0xd2cfc7);
      characters(f,1,.051,1.457,3.784,3.129,.72);
      for(let i=0;i<4;i++)f.B(-1.118+.789*i,1.408,3.771,.122,.118,.534,0x847164);
      f.B(-5.379,.948,.034,3.043,1.834,.679,0xc6c1b5);
      f.B(-5.379,.947,.697,3.144,1.946,.061,0xe1dcd1);
      greenery(f,-5.373,.928,.758,3.019,1.781,.532);
      for(const x of [-1.42,1.39]){
        f.B(x,.17,roof-.263,1.956,.227,.129,0xe5e1d5);
        f.B(x+.058,.36,h+.049,1.563,.301,.029,0xa4a5a1)
      }
      for(let j=0;j<8;j++)f.B(3.217+j*.181,.231,3.308,.174,.136,.066,0x777063);
      f.post(3.918,1.377,3.244,.307,.064,0x545452);
      f.B(3.88,1.411,3.258,.18,.288,.123,0x4c5152);
      return
    }
    if(n===2){
      // The outer two panes are fixed. Only the central pair has handles.
      // Red strips stop at the jambs, with a glazed return to the wall.
      const depth=.493,frame=0x31383e,y=h+.042;
      const w0=4.268;
      flat(f,0,depth-.015,y,w0+.09,2.754,0x252e30);
      glass(f,0,depth+.015,y,w0,2.729,4,1,
            {c:frame,bar:.069,heavy:true,continuous:true,mirror:.213});
      f.B(0,.593,y+2.074,w0,.119,.079,frame);
      f.B(0,.651,y+.936,2.168,.066,.141,0x44484c);
      f.B(0,.665,y+.024,2.133,.057,.069,0x788084);
      for(const d of [-1,1]){
        const sideLite=side(f.pt(d*2.162,.042),f.pt(d*2.162,depth+.065));
        glass(sideLite,0,0,y,.484,2.706,1,1,{bar:.057,c:frame,split:.756,mirror:.198});
        f.B(2.162*d,.57,y,.109,.176,2.749,frame);
        f.B(2.162*d,.291,3.327,.09,.571,.076,0x343b40);
        f.B(1.067*d,.594,y,.074,.126,2.156,frame);
        f.B(d*.091,.727,y+.758,.031,.035,.564,0xaaa895);
        for(const v of [.778,1.293])f.B(d*.091,.682,y+v,.029,.09,.025,frame);
        flat(f,d*1.607,.625,y+.965,.97,.082,0x932d3c);
        for(let j=-4;j<=4;j++)flat(f,d*1.606+j*.099,.627,y+1.004,.048,.016,0xe2c6b7);
        flat(f,1.73,.62,y+1.087,.274,.126,0xe2deca);
        flat(f,-1.822,.62,y+1.353,.169,.299,0xe4e1d3);
        for(let j=0;j<4;j++)flat(f,-1.822,.623,y+1.393+j*.045,.114,.009,0x917e6e);
        const bedDepth=t.depth-.038;
        f.B(d*(w/2+1.095),bedDepth*.5,.017,2.122,bedDepth,.722,0xb5ad9b);
        f.B(d*(w/2+1.095),bedDepth*.5,.731,2.203,bedDepth+.044,.063,0xe1d8c5);
        greenery(f,d*(w/2+1.095),bedDepth*.54,.79,2.027,bedDepth*.86,.647);
        const u=d*2.413;
        f.post(u,.612,h+.045,.184,.127,0xdadad6);
        f.post(u,.612,h+.203,.062,.145,0xf2f1e6);
        f.post(u,.612,h+.26,.013,.129,0x564131);
        for(let j=-2;j<=2;j++)f.post(u+j*.034,.608+.013*(j%2),h+.271,.087+.044*Math.cos(j),.035,0x60783d)
      }
      // Retractable sign and sloping stays on the left fixed panel.
      const board=side(f.pt(-2.127,.591),f.pt(-1.373,.715));
      board.B(0,0,h+.063,.693,.058,.84,0x456961);
      board.B(0,.04,h+.209,.602,.032,.623,0x879e90);
      for(let i=0;i<3;i++)flat(board,0,.061,h+.668+i*.04,.417-i*.057,.012,0xd7d7bd);
      for(const d of [-1,1]){
        board.B(d*.348,0,h+.044,.036,.065,.902,0x666b60);
        board.B(d*.299,.065,h+.012,.104,.314,.039,0x393f3b)
      }
      const stride=(P.houses[n-1].height-.92)/6;
      f.B(0,.736,3.347,4.528,1.457,.624+stride-.19-3.346,0xd8d3c9);
      f.B(0,1.473,3.383,4.628,.098,.081,0x474640);
      f.B(0,.924,3.281,1.529,.263,.048,0xf7edcc);
      flat(f,.933,.606,y+2.479,.768,.047,0xe2dcb6);
      return
    }
    if(n===5)return fiveDoor(f,landing.get(t.key),h);
    if(t.key==='sixCourt'){
      // Dark double doors under an unlettered metal hood. The use of this
      // opening is unknown. Do not duplicate the main dormitory's sign.
      f.B(0,.201,.073,2.419,.365,2.458,0x4a5256);
      const frame=0x333d3f;
      glass(f,0,.401,h+.047,1.882,2.198,2,1,
        {bar:.061,c:frame,split:.868,continuous:true,heavy:true,mirror:.169});
      for(const s of [-1,1]){
        f.B(s*1.022,.397,h+.014,.119,.311,2.222,frame);
        f.B(s*.109,.578,h+.824,.034,.037,.356,0x92958b);
        for(const z of [.855,1.161])f.B(s*.109,.54,h+z,.038,.076,.026,0x737870);
        f.B(s*.467,.508,h+.041,.898,.071,.142,0x454d4d)
      }
      f.B(0,.611,2.419,2.667,1.232,.243,0x444e51);
      f.B(0,1.243,2.427,2.683,.041,.219,0x50595c);
      f.B(0,.722,2.398,.714,.244,.021,0x969d92);
      return
    }
    if(t.key==='d6')return sixDormDoor(f,landing.get(t.key),h);
    const roof=3.542,sideSpan=w*.5-.292;
    glazedDoor(f,0,.192,h+.044,w-1.217,roof-h-.167,0x454948);
    {
      for(let j=0;j<9;j++){
        flat(f,0,.378,h+.192+j*.098,w-1.32,.093,j%2?0x8ab5b3:0x8fb8b2);
        for(let a=0;a<3;a++)flat(f,(a-1)*1.043,.382,h+.19+j*.098,.034,.094,0x586369)
      }
      for(const x of [-1.533,1.533]){
        plate(f,x,.393,h+1.442,.558,.616,'浴',0x416978,'#e9eae2');
        flat(f,x,.403,h+1.352,.48,.049,0x6593a6)
      }
      f.B(0,.899,roof-.072,2.388,.249,.059,0xf2ddac)
    }
    for(const d of [-1,1]){
      f.B(d*sideSpan,.666,h,.467,1.345,roof-h,0x8b8b85);
      skin(f,d*sideSpan,1.356,h,.472,roof-h,'slate',0xe0e0d9,2.02);
      f.B(d*sideSpan,1.007,.041,.466,1.984,h+.034,0x999893);
      f.B(d*sideSpan,1.717,roof-.09,.47,.254,.064,0xffe5b5);
      const x=d*(w/2-.064),v=t.depth,L=landing.get(t.key).advance;
      for(const y of [.422,.923]){
        pipe(f.pt(x,.219,h+y),f.pt(x,v,h+y),.027,silver);
        pipe(f.pt(x,v,h+y),f.pt(x,v+L,y),.027,silver)
      }
      for(const z of [v-.02,v+L-.022])f.post(x,z,.041,h*(z<=v?1:0)+.912,.029,silver)
    }
    f.B(0,1.045,roof,w+.793,2.157,.428,0x526669);
    f.B(0,2.152,roof+.408,w+.848,.129,.064,0x9d9e98);
    f.B(0,2.113,roof-.069,w+.787,.026,.074,0x4c5153);
    caption(f,'西 区 浴 室',0,2.161,roof+.019,2.514,.453,'#efe6d3');
    textTile(f,'浴室',-w*.5-.524,.253,2.345,.939,.412,'#ffffff','#365971')
  }
  function banquet(f,h){
    // Stone surround, perforated inner border, gold reveal, two potted
    // shrubs and the first visible treads of the glazed escalator.
    const H=7.32,depth=1.946;
    flat(f,0,.138,h+5.041,4.746,H-5.042,0x24221f);
    for(const d of [-1,1]){
      f.B(d*1.941,.965,h,.851,depth,H,0x544f4b);
      skin(f,d*1.941,1.954,h,.841,H,'slate',0x9b928b,2.41);
      f.B(d*1.512,1.263,h,.242,1.413,5.616,0xd6ba8b);
      f.B(d*1.311,.637,h,.183,1.266,5.031,0x9c8261);
      f.B(d*1.871,2.225,h,.599,.614,.468,0x444438);
      greenery(f,d*1.871,2.21,h+.471,.708,.675,.744)
    }
    const {depth:deep,d:half,lintel}=cuts[0];
    const stairCount=27,rise=.166,run=.282,foot=.987,top=h+stairCount*rise;
    // The inlet floor, landing and risers make a continuous enclosed run.
    f.B(0,-deep*.5,.019,half*2,deep,h+.05,0x48413a);
    f.B(0,-deep*.5,lintel-.132,half*2,deep,.134,0xc5ba9f);
    for(const dir of [-1,1]){
      f.B(dir*(half-.04),-deep*.5,h,.09,deep,lintel-h-.13,0xb3a285);
      for(let j=0;j<8;j++){
        f.B(dir*(half-.121),-j-.428,h,.078,.039,lintel-h-.134,0x816a55)
      }
    }
    flat(f,0,.032,5.122,2.826,2.169,0x695848);
    f.B(0,-7.345,h,2.61,2.14,top-h,0x625f58);
    f.B(0,-7.339,top,2.65,2.126,.08,0xab9d87);
    glass(f,0,-deep+.16,top+.115,2.42,2.312,3,1,{c:0x504231,bar:.046,mirror:.081,split:.775});
    for(let j=0;j<stairCount;j++){
      const z=foot-(j+.5)*run,y=h+.038+j*rise;
      f.B(0,z,h+.012,2.268,run+.004,y-h+.143,0x45433d);
      f.B(0,z,y+.146,2.274,run+.008,.033,0x858074);
      for(let i=0;i<7;i++)f.B(0,z-.117+i*.039,y+.179,2.241,.012,.007,0xb1a893);
      flat(f,0,z+.159,y+.136,2.248,.029,0xb69150);
      for(const d of [-1,1]){
        f.B(d*1.093,z,y+.172,.046,run,.006,0xcaad65);
        f.B(d*1.211,z,h,.149,run+.012,y-h+.479,0x77776f)
      }
    }
    for(const d of [-1,1]){
      const u=d*1.164,L=foot-run*stairCount;
      const rail=(v,off)=>f.pt(u,v,h+off+Math.max(0,Math.min(foot-v,foot-L))*rise/run);
      for(const z of [.39,1.128]){
        const c=z>1?0x25251f:0xbbb69f;
        pipe(rail(2.12,z),rail(foot,z),.061,c);
        pipe(rail(foot,z),rail(L,z),.061,c);
        pipe(rail(L,z),rail(L-.83,z),.061,c);
        pipe(rail(2.12,z),rail(2.214,z-.119),.059,c)
      }
      for(let j=0;j<=9;j++){
        const v=foot-3*run*j;
        pipe(rail(v,.414),rail(v,1.119),.027,silver)
      }
      for(let k=0;k<5;k++)f.B(d*.893,-.62-k*1.64,lintel-.163,.162,.491,.059,0xe9d7a9)
    }
    f.B(0,.974,h+5.411,4.707,depth,H-5.411,0x574e46);
    f.B(0,1.432,h+5.02,3.147,1.075,.429,0xd8bf93);
    f.B(0,1.421,h+5.473,3.634,1.118,.343,0x9b876d);
    // Fretted scrolls sit over a dark backing. Use a separate tile for
    // the vertical strips to keep the motif at a constant physical size.
    function fret(n,standing){
      const q=standing?paper(60,n*61.6):paper(n*154,150);
      if(standing)q.scale(.4,.4);
      if(standing){q.translate(150,0);q.rotate(Math.PI/2)}
      q.fillStyle='#4c4539';q.fillRect(0,0,n*154,150);
      for(const y of [5,139]){
        q.fillStyle='#ddc497';q.fillRect(0,y,n*154,6)
      }
      q.lineCap='round';
      for(let i=0;i<n;i++){
        const x=i*154;
        q.strokeStyle='#e2c596';q.lineWidth=8;
        q.beginPath();q.moveTo(x,75);
        q.bezierCurveTo(x+65,72,x+36,20,x+93,23);
        q.bezierCurveTo(x+141,25,x+126,85,x+86,63);
        q.quadraticCurveTo(x+70,50,x+95,46);q.stroke();
        q.beginPath();q.moveTo(x+154,75);
        q.bezierCurveTo(x+101,69,x+117,128,x+56,126);
        q.bezierCurveTo(x+14,124,x+23,66,x+69,91);
        q.quadraticCurveTo(x+86,108,x+56,104);q.stroke();
        for(const dir of [-1,1]){
          const u=x+77+dir*54,y=75+dir*38;
          q.fillStyle='#dec597';
          q.beginPath();q.ellipse(u,y,15,7,-.69,0,2*Math.PI);q.fill()
        }
      }
      return q
    }
    panel(f,'扶梯横向卷草纹',fret(12,false),0,1.997,h+5.472,3.58,.308);
    const edge=fret(29,true);
    for(const d of [-1,1])panel(f,'扶梯两侧卷草纹',edge,d*1.689,1.995,h+.045,.191,5.452);
    for(let z of [6,6.592,7.123])flat(f,0,1.954,h+z,4.556,.022,0x756d61);
    for(let j=-2;j<=2;j++)flat(f,j*.912,1.954,h+5.826,.014,1.468,0x6f6c63);
    f.B(0,.97,h+H-.14,4.749,2.026,.168,0x766e66);
    caption(f,'峰尚圣宴',.438,2.014,h+6.298,2.673,.537,'#ecd094','KaiTi,STKaiti,serif');
    caption(f,'F·S  GRAND BANQUET',.162,2.016,h+5.909,3.043,.341,'#ffe5ab');
    const logo=paper(300,300);
    logo.lineCap='round';
    for(let j=0;j<3;j++){
      logo.beginPath();logo.moveTo(16,107-j*29);
      logo.bezierCurveTo(116,-14-j*12,151,233-j*22,280,47-j*12);
      logo.lineWidth=16;logo.strokeStyle=['#b08a39','#e8c361','#f7dd93'][j];logo.stroke();
      logo.beginPath();logo.moveTo(29,263-j*19);
      logo.bezierCurveTo(123,113-j*23,186,317-j*32,276,165-j*19);logo.stroke()
    }
    logo.beginPath();
    for(let i=0;i<118;i++){
      const a=i*.104,r=(118-i)*.619;
      logo.lineTo(150+r*Math.cos(a),155+r*Math.sin(a))
    }
    logo.lineWidth=16;logo.strokeStyle='#b23a36';logo.stroke();
    panel(f,'峰尚扶梯标志',logo,-1.33,2.02,h+6.166,.875,.89)
  }
  // Separate, smaller exit in the projecting south wing. Keep the
  // centre clear and let the lower glass catch the opposite dormitory.
  function southExit(f,h){
    const dark=0x524337,stone=0xc6baaa;
    f.B(0,-1.42,h,4.32,2.87,.058,0xa19585);
    f.B(0,-1.42,3.261,4.36,2.87,.135,0x595146);
    glass(f,0,-2.718,h+.083,4.22,2.799,4,1,{door:true,split:.79,mirror:.082,c:dark,bar:.059});
    flat(f,0,-2.528,h+1.163,4.156,.107,0x862f23);
    f.B(0,.628,h+.043,2.25,1.275,.031,0x60605c);
    for(const d of [-1,1]){
      f.B(d*2.142,-1.369,h+.071,.068,2.767,2.809,0x9b8a78);
      f.B(d*2.631,.754,h,.277,1.679,2.978,stone);
      f.B(d*2.63,.807,h,.312,1.734,.267,0x999186);
      f.B(d*2.137,.078,h+.03,.087,.26,2.912,dark);
      glass(f,d*1.704,.082,h+.076,.814,2.173,1,1,{c:dark,mirror:.153,bar:.068});
      flat(f,d*1.707,.236,h+1.134,.808,.096,0x922e2a);
      f.B(d*1.256,.057,h+.038,.094,.19,2.257,dark);
      const leaf=side(...(d<0?[f.pt(-1.24,.162),f.pt(-1.016,-1.062)]:
                              [f.pt(1.016,-1.062),f.pt(1.24,.162)]));
      glass(leaf,0,0,h+.084,1.208,2.153,1,1,{bar:.067,c:dark,mirror:.117});
      flat(leaf,0,.114,h+1.134,1.193,.098,0x9b382d);
      leaf.post(-d*.424,.184,h+.837,.586,.026,0xb7a67d);
      for(const y of [.867,1.411])leaf.B(-d*.424,.128,h+y,.039,.125,.033,0xb8ab8d);
      for(let j=0;j<3;j++)f.B(d*.913,-.58-j*.82,3.214,.631,.239,.048,0xffeac9);
      f.B(d*2.343,.782,3.54,.052,1.494,.239,dark)
    }
    f.B(0,.157,2.655,4.311,.194,.103,dark);
    glass(f,0,.046,2.75,4.259,.561,4,1,{bar:.053,c:dark});
    f.B(0,.789,3.379,5.971,1.682,.306,stone);
    f.B(0,.805,3.664,6.014,1.741,.076,0xa59c8f);
    f.B(0,.724,3.346,5.422,1.479,.041,0x807366);
    plate(f,0,.274,2.834,1.456,.388,'出　口',0x295c48,'#f7ffef')
  }
  function southern(f,t,h){
    const tone=0x4b382f;
    glazedDoor(f,0,.614,h+.054,3.726,2.634,tone);
    for(const d of [-1,1]){
      glass(f,d*2.944,.628,h+.061,2.074,2.62,2,1,{c:tone,bar:.064,mirror:.116,split:.65});
      flat(f,d*2.944,.725,h+1.102,2.063,.086,0x9d3028);
      f.B(d*4.046,.434,h,.154,.929,2.697,tone)
    }
    f.B(0,.77,3.131,t.width+.2,1.572,1.212,0x493933);
    for(let j=0;j<93;j++)flat(f,(j-46)*.091,1.562,3.134,.038,1.204,0x241f1c);
    f.B(0,1.55,4.348,t.width+.216,.113,.061,0x846853);
    panel(f,'学子居圆徽',mark,-3.54,1.591,3.522,.618,.615);
    caption(f,'学 子 居',-1.407,1.594,3.205,3.025,1.011,'#d65540','KaiTi,serif');
    caption(f,'川菜　湘菜',2.129,1.598,3.711,3.34,.536,'#de5539');
    caption(f,'粤菜　家常菜',2.129,1.598,3.199,3.34,.507,'#df6040');
    for(let i=0;i<2;i++){
      const d=4.63+i*1.178;
      f.B(d,.528,.077,1.148,1.011,3.046,0xc2b9a5);
      for(let j=0;j<23;j++)flat(f,d,1.045,.295+j*.108,.983,.043,0x807967)
    }
  }
  // All entrances, including the pair rendered by the older ribbon-wing
  // builder and the photo-matched main door, are enumerated once.
  function threshold(step){
    const t=locations.get(step.key),h=step.top;
    if(!t||seen.has(step.key))throw Error('Missing/duplicate Pinyuan landing '+step.key);
    seen.add(step.key);
    if(t.house===3||t.house===4||step.key==='canteen')return false;
    sector('08 entrance / '+step.key);
    const f=wallFrame(t);
    if(t.turn){sideStoop(t,step,f);return true}
    if(step.wrap)wrapStair(f,step);else if(step.sideRuns)flaredStair(f,step);else stair(f,step);
    if(t.house<7)dormDoor(f,t,h);
    else if(t.key==='banquet')banquet(f,h);
    else if(t.key==='southExit')southExit(f,h);
    else if(t.key==='xuezi')southern(f,t,h);
    else if(t.key==='store')shopfront(f,t);
    else if(t.key==='water'){
      // First shop bay next to the optician. The door is recessed
      // between two tiled jambs, under the same eave as the neighbour.
      skin(f,0,.187,.035,5.37,3.747,'pearl',0xd9dcd3,3.13);
      glazedDoor(f,0,.304,h+.052,2.932,2.552,0x486565,false);
      for(const side of [-1,1]){
        f.B(side*1.71,.326,.033,.421,.541,2.978,0xb6bfb4);
        f.B(side*1.71,.35,.068,.485,.596,.517,0x859487);
        for(let i=0;i<13;i++)flat(f,side*1.71,.603,.65+i*.173,.397,.011,0x92a293);
        flat(f,side*1.074,.484,h+.158,.674,.893,0x88a1a0)
      }
      plate(f,0,1.155,2.947,4.58,.724,'开　水　房',0x34595b,'#eef6ec');
      f.B(0,.571,3.672,4.704,1.234,.122,0x9caea3);
      f.B(0,.55,2.94,4.597,1.142,.061,0x8b9186);
      f.B(0,.748,2.89,1.266,.153,.033,0xfff5d3);
      for(let i=0;i<8;i++)flat(f,-1.795,.615,1.512+i*.062,.261,.032,0x64716e)
    }else throw Error('Unknown frontage '+step.key);
    return true
  }
  function validate(){
    if(seen.size!==locations.size||seen.size!==P.entries.length)
      throw Error('Mismatch between entrance drawings and building data')
  }
  return {onWall,low,five,six,diningEnvelope,diningWall,annexWall,threshold,validate}
}
