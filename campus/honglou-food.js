/* The big north porch is ONE recess with three grouped door frames.
   Both side stairs rise to the upper hall. All dimensions are
   reconstruction estimates. No public door is implied on the rear wall. */
function buildEastDining(k){
  const {T,H,block,geom,normal,at,entries,edgeOf,faceOf,stepFor,sector,rand,choice,mesh,material,
        poly,frame,box,pipe,stretch,sheet,side,shift,corners,flat,rim,skin,slab,glass,cap,stucco,
        gate,ledge,sash,down,condenser,caption,panel,textTile,bone,bar,teal,nickel,push,soft,round}=k;
  const h=block.eastFood,e=entries(h.key)[0],f=faceOf(e),step=stepFor(e),y=step.top;
  const P=H.porch,crown=P.crown,upper=P.glass_base,lintel=P.soffit,stone=0xd2cfc4,limestone=0xe2e2d9,ash=0xa3a399,green=0x16745e,
        enamel=0x197968,pale=0xe7dbc3,green2=0x15604c,accent=0xb99a52;
  const top=h.height,w=e.opening,post=.737,main=3.304,half=w/2,archX=P.side_axis,diam=2.13;
  const tab=(w-main-2*post)/2;
  const center=9.487,face=(...args)=>sheet('trim').face(...args);
  function ashlar(g,u,d,z,width,height,cols,rows,fill=stone){
    const q=width/cols,t=height/rows;
    flat(g,u,d,z,width,height,0x9d9990);
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
      const x=u+q*(i+.5-cols/2),r=z+j*t+.007;
      const a=new T.Color(fill).multiplyScalar(.958+rand()*.077);
      flat(g,x,d+.019,r,q-.013,t-.017,a);
      flat(g,x,d+.028,r,q-.026,.019,0xeae7d9)
    }
  }
  function window(g,x,d,z,width,height,n,upper=false,guard=false){
    // Transom and opaque dark green head panel alternate down each wing.
    const jamb=upper?.592:.646;
    glass(g,x,d,z,width,height-jamb,n,1,{c:enamel,bar:.071,split:upper?.74:.725,mirror:.19,heavy:true});
    fTrim(g,x,d,z+height-jamb,width,jamb);
    rim(g,x,d+.053,z,width,height,.217,.065,0x978b76,0xccc5b2);
    g.B(x,d+.105,z-.099,width+.182,.459,.112,0xc9bba7);
    if(guard)for(let i=0;i<11;i++)flat(g,x,d+.137,z+i*.176,width-.147,.041,0x52605b)
  }
  function fTrim(g,x,d,z,width,height){
    g.B(x,d+.048,z,width,.088,height,green);
    flat(g,x,d+.108,z+.071,width-.155,height-.134,green2);
    flat(g,x,d+.113,z+.086,width-.203,height-.182,teal);
    g.B(x,d+.103,z,width+.02,.107,.082,enamel)
  }
  function wings(g,i,dir){
    const L=g.length,A=L/2,north=dir==='N',rear=dir==='S',east=dir==='E',side=east||dir==='W';
    const bays=north?4:side?7:11;
    stucco(h,g,i,.019,.013,top-.01,0xfff9ec,'pearl',6.52);
    stucco(h,g,i,.058,.009,.874,0xe6d5bb,'marble',5.67);
    const end=(loc,len)=>{
      const pitch=len/bays;
      for(let j=0;j<bays;j++){
        const x=loc+(j+.5)*pitch,returnDepth=north?.739:rear?.271:.549;
        const service=side&&j%3===2||rear&&j%5===2;
        const d=.096;
        const flight=east?H.outerStair:H.westStair;
        if(side&&Math.abs(g.pt(x,0)[1]-(flight.stop-flight.deck/2))<3.633){
          for(let j=0;j<9;j++)flat(g,x,d+.07,1.16+j*.113,1.687,.059,0x8d8c80);
          continue
        }
        const width=service?1.887:north?2.555:rear?2.412:2.484;
        cap(g,x,.055,.059,pitch-.766,9.257,d,0xcbbd9f,0xc8b496);
        for(const sign of [-1,1]){
          const u=x+sign*(pitch-.886)/2;
          g.B(u,returnDepth/2+.028,.026,.87,returnDepth,top-.028,0xc1bcb0);
          ashlar(g,u,returnDepth+.034,.188,.886,top-.188,1,15,north?0xd4d0c4:0xc3bcb0)
        }
        if(!rear||j%4!==2){
          window(g,x,.196,1.373,width,2.663,service?2:3,false,rear);
          window(g,x,.196,5.991,width,2.613,service?2:3,true)
        }else{
          for(const z of [1.21,5.91]){
            cap(g,x,.151,z,2.59,2.438,.138,0x464e4e);
            for(let m=0;m<17;m++)g.B(x,.349,z+.123+m*.133,2.459,.159,.074,0x8f938e)
          }
        }
        g.B(x,.403,9.082,pitch,.577,.117,0x8a806f);
        cap(g,x,.152,9.182,pitch,top-9.182,.597,limestone,ash);
        ashlar(g,x,.751,9.192,pitch,top-9.192,4,2,north?0xd7d3c6:stone);
        if((rear||side)&&j%3===1)down(g,x+pitch/2,top,.724);
        if(rear&&j%3===1)for(let r=0;r<2;r++)condenser(g,x-1.624,.34,1.336+r,1)
      }
    };
    if(north){
      end(-A,A+e.offset-center);
      end(center+e.offset,A-center-e.offset)
    }else end(-A,L);
    for(const q of [-1,1]){
      g.B(q*(A-.19),.049,.012,.977,1.282,top,0xcac5b9);
      ashlar(g,q*(A-.19),.711,.113,1.032,top-.113,1,15,stone);
      g.B(q*(A-.19),.142,top,1.161,1.398,.138,limestone)
    }
    if(north)for(const q of [-1,1]){
      const len=A-center-q*e.offset;
      g.B(e.offset+q*(center+len/2),.226,top-.024,len+.009,.931,.162,limestone)
    }else g.B(0,.226,top-.024,L+.92,.931,.162,limestone)
  }
  corners(geom(h),(g,i)=>{
    sector('10 / eastFood / '+normal(g)+' '+i);wings(g,i,normal(g))
  });

  // Each arch is a pair of rising curves with stepped, nested mouldings.
  // The last ring is connected to a continuous ashlar attic. No applied
  // black arch decals or opaque cuts across any of the glazing.
  function arcade(x,r,base,peak,limit,width,small=false){
    const pad=small?.497:.611,steps=small?4:6,depth=.486,z0=.19,count=20;
    function path(j,i,q,d){
      const t=j/steps,a=.816*r,w=r+pad*t,theta=Math.acos(a/(a+w)),p=theta*i/count;
      const h=peak-base+pad*t*(small?1.76:1.233);
      return f.pt(x+q*((a+w)*Math.cos(p)-a),d,base+h*Math.sin(p)/Math.sin(theta))
    }
    for(const q of [-1,1]){
      const edge=x+q*limit;
      for(let j=0;j<=steps;j++){
        const d0=z0+depth*j/steps,d1=z0+depth*(j+1)/steps;
        const u=x+q*(r+j/steps*pad);
        const pale=j%2?0xd6d6cd:0xf2f1e9,side=j%2?0x928d83:0xa6a59b;
        if(j<steps){
          flat(f,u+q*pad/steps/2,d1,.15,pad/steps+.003,base-.15,pale);
          face([f.pt(u,d0,.151),f.pt(u,d1,.151),f.pt(u,d1,base),f.pt(u,d0,base)],side,null,q<0)
        }
        for(let i=0;i<count;i++){
          const pt=(j,i,d)=>path(j,i,q,d);
          if(j<steps){
            face([pt(j,i,d0),pt(j,i,d1),pt(j,i+1,d1),pt(j,i+1,d0)],side,null,q<0);
            face([pt(j,i,d1),pt(j+1,i,d1),pt(j+1,i+1,d1),pt(j,i+1,d1)],i%6===5?stone:pale,null,q<0)
          }else{
            const a=pt(j,i,d0),b=pt(j,i+1,d0);
            const bottom=i===0?base:a[2],top=b[2];
            face([a,f.pt(edge,d0,bottom),f.pt(edge,d0,top),b],0xdadbd6,null,q<0)
          }
        }
      }
      const c=(limit-r-pad)*.5;
      if(c>.001){
        const x0=edge-q*c;
        ashlar(f,x0,.663,.061,2*c,base-.061,1,12,0xe7ebe7);
        f.B(x0,.269,.032,2*c,.811,.319,0xbeb9ad)
      }
      const p=path(steps,count,q,.676)[2];
      flat(f,x+q*limit/2,.677,p,limit,crown-p,0xecf0ee)
    }
  }

  sector('10 / eastFood / north porch');
  f.B(0,-.529,top,center*2,1.406,crown-top,stone);
  flat(f,0,.068,lintel-.011,center*2,crown-lintel+.011,0xe6dab8);
  f.B(0,-.195,crown-.048,2*center+.16,1.831,.161,limestone);
  for(const q of [-1,1]){
    const x=q*(center-.306);
    f.B(x,.236,.052,.639,.841,crown-.069,0xc8c4bc);
    ashlar(f,x,.666,.204,.622,crown-.204,1,22,0xe5e9e7);
    flat(f,q*(half+center)*.5,.071,.038,center-half,6.991,0xe2d5b5);
    for(const z of [1.258,upper]){
      const x=q*archX;
      glass(f,x,.126,z,diam+.031,2.033,3,1,{c:enamel,bar:.069,split:.689,mirror:.16});
      fTrim(f,x,.119,z+2.031,diam+.028,.598)
    }
  }
  arcade(0,half,P.spring,P.apex,4.915,w);
  for(const q of [-1,1])arcade(q*archX,diam/2,P.spring_side,P.side_apex,1.973,diam,true);
  // Continuous thin joints stop precisely at each arch moulding.
  for(let z=7.802;z<crown;z+=.626){
    const widthAt=(r,base,peak,small)=>{
      const a=.816*r,pad=small?.497:.611,w=r+pad,h=peak-base+pad*(small?1.76:1.233);
      if(z>=base+h)return 0;
      const k=(z-base)/h*Math.sin(Math.acos(a/(a+w)));
      return Math.max(0,(a+w)*Math.sqrt(1-k*k)-a)
    };
    const left=widthAt(half,P.spring,P.apex,false),right=widthAt(diam/2,P.spring_side,P.side_apex,true);
    const joint=(a,b)=>flat(f,(a+b)*.5,.703,z,b-a,.029,0xb2b2a9);
    for(const q of [-1,1]){
      if(q<0){joint(-8.85,-archX-right);joint(-archX+right,-left)}
      else {joint(left,archX-right);joint(archX+right,8.85)}
    }
  }
  function leaves(x,width,n){
    const z=y+.082,d=.087-e.inset,wd=width/n;
    glass(f,x,d,z,width,2.292,n,1,{c:green,mirror:.104,door:true,handles:false,heavy:true,bar:.089});
    for(let j=0;j<n;j++){
      const u=x+(j+.5-n/2)*wd;
      fTrim(f,u,d+.041,z+.015,wd-.059,.701);
      for(const sign of [-1,1]){
        const v=u+sign*wd*.403;
        f.B(v,d+.086,z+.071,.064,.106,2.196,green);
        for(const b of [.317])f.post(u+sign*.131,d+.184,z+b,.045,.029,accent)
      }
      const a=u+(j%2?-1:1)*wd*.346;
      f.B(a,d+.162,z+.879,.038,.079,.273,accent);
      f.B(a,d+.138,z+.976,.074,.083,.081,0xd4bb71);
      f.B(u,d+.081,z+2.167,wd-.062,.082,.136,green);
      f.B(u,d+.036,z-.056,wd,.163,.093,green2)
    }
    fTrim(f,x,d+.045,z+2.293,width,.602);
    glass(f,x,d+.044,z+2.946,width,lintel-z-3.019,n===4?2:1,1,{c:green,heavy:true,mirror:.107});
    for(let j=0;j<n*2;j++){
      const u=x+((j+.5)/(n*2)-.5)*width;
      const [s,r]=f.pt(u,d+.179);
      push(round,accent,[r,z+2.61,-s],[.032,.032,.032])
    }
    // A deep brass sill and stone soffit over all three frames.
    f.B(x,-.607,y+.004,width,1.381,.051,0xb1a18a);
    f.B(x,-.532,lintel-.061,width,1.47,.094,0xa09581);
    glass(f,x,.119,upper,width,1.54,n,1,{c:enamel,bar:.069,mirror:.173});
    fTrim(f,x,.073,upper+1.501,width,.532);
    glass(f,x,.116,upper+2.076,width,.738,n,1,{c:enamel,bar:.071,mirror:.206})
  }
  leaves(0,main,4);
  for(const q of [-1,1]){
    leaves((half-tab/2)*q,tab,2);
    f.B(q*(main+post)/2,-.547,y,post,1.459,upper+2.578,0xd4c5ac);
    f.B(q*(main+post)/2,.132,y,post,.148,.185,0xc7bda9);
    f.B(q*(half+.074),-.551,y,.141,1.421,lintel-y+.024,0xc9b699);
    for(const a of [P.inner_light,P.outer_light]){
      const u=q*a;
      f.B(u,.72,P.lantern-.23,.155,.131,.271,0x715b43);
      f.B(u,.872,P.lantern-.162,.065,.271,.066,0x836a51);
      const [s,r]=f.pt(u,.974);
      push(soft,0xfff3cc,[r,P.lantern,-s],[.183,.187,.177])
    }
  }
  f.B(0,.069,upper+2.927,6.447,.171,.091,0xa49a86);
  f.B(0,.088,lintel,w,.275,upper-lintel-.033,0xdaccb3);
  f.B(0,.262,P.seal-.53,1.058,.164,1.054,0x908470);
  const seal=paper(496,496);seal.fillStyle='#827760';seal.fillRect(0,0,496,496);
  seal.strokeStyle='#ded2ad';seal.lineWidth=14;seal.strokeRect(13,13,470,470);
  seal.font='bold 213px "KaiTi","STKaiti",serif';seal.textAlign='center';seal.textBaseline='middle';
  for(const [i,t] of [...'食东堂区'].entries()){
    const x=139+i%2*218,z=145+215*Math.floor(i/2);
    campusType.onBoard(seal,t,x,z,null,'#d5c8ab')
  }
  panel(f,'东区食堂 · 门楣',seal,0,.355,P.seal-.489,.986,.978);
  // The ramp is only to the east. The low fence on the other side encloses
  // a planting strip. It is deliberately not another accessible ramp.
  const R=H.ramps.find(t=>t.key===e.key),left=-step.width/2,len=R.length,depth=step.landing;
  const sides=[left-len,left];
  f.hole([[left-len,.018],[left,.018],[left,y]],.096,depth-.082,0xb7a693);
  stretch(f.pt(left-len,.891,.027),f.pt(left,.891,y+.002),1.637,.034,0xc4b29f);
  for(const q of [-1,1]){
    const a=step.width/2+.07,b=8.721;
    for(let x=a;x<b+.01;x+=.143){
      const z=q<0?y*(1-(x-a)/len):0;
      f.B(x*q,1.791,.024,.055,.066,z+.917,green2);
      if(Math.floor((x-a)/.143)%5===0)f.B(x*q,1.791,.873+z,.081,.083,.122,green)
    }
    for(const z of [.256,.817,.911]){
      stretch(f.pt(q*a,1.791,z+(q<0?y:0)),f.pt(q*b,1.791,z),.077,.064,teal)
    }
    for(let x=5.09;x<8.21;x+=.09)f.B(x*q,1.763,.044,.016,.018,.251,0x2a453e)
  }
  for(const d of [.163,1.653]){
    for(const z of [.597,.89])pipe(f.pt(left-len,d,z),f.pt(left,d,y+z),.034,nickel);
    for(let i=0;i<=3;i++)f.post(left-len*i/3,d,y*(1-i/3),.91,.029,nickel)
  }
  // Slim menu board at the jamb, outside the shared centre aisle.
  const daily=paper(340,670);
  daily.fillStyle='#e8e5d9';daily.fillRect(0,0,340,670);
  daily.fillStyle='#ab4031';daily.textAlign='center';daily.font='bold 44px KaiTi';campusType.onBoard(daily,'东区食堂',170,86);
  daily.font='bold 26px "Microsoft YaHei"';daily.fillStyle='#49443b';campusType.onBoard(daily,'节约粮食   珍惜美好',170,156);
  for(let j=0;j<2;j++)for(let i=0;i<4;i++){
    daily.fillStyle='#a0392c';daily.fillRect(29+145*j,240+i*62,126,46);
    daily.fillStyle='#f5e6d6';daily.font='23px "Microsoft YaHei"';
    campusType.onBoard(daily,['家常小炒','特色面食','风味主食','精品套餐','营养粥品','时令鲜蔬','五谷杂粮','现制饮品'][4*j+i],92+145*j,272+i*62)
  }
  for(let i=0;i<3;i++){
    daily.fillStyle=['#c4843e','#ae553d','#839749'][i];daily.beginPath();
    daily.arc(62+i*103,573,45,0,Math.PI*2);daily.fill()
  }
  f.B(3.603,.423,y+.089,.703,.116,1.546,0x474841);
  f.B(3.603,.459,y+.013,.722,.574,.082,0x474841);
  panel(f,'东区食堂 · 立牌',daily,3.603,.487,y+.146,.655,1.458);

  function outsideStair(t){
    const signToWall=t.wall;
    sector('10 / eastFood / '+(signToWall>0?'east':'west')+' stair');
    const {s,start:a,width:w,run:r,count:n,rise:p,bottom:b,stop:z,rest:m,deck,top}=t;
    const g=edgeOf(h,signToWall>0?2:0),axis=at(g,z-deck/2),u=w/2;
    for(let i=0;i<n;i++){
      const x=a-(i+.5)*r-(i>=n/2?m:0),ht=(i+1)*p;
      box(s,x,.013,w,r+.002,ht-.013,0xb7a38c);
      box(s,x,ht-.034,w+.019,r+.036,.039,0xd4c2ac);
      for(const c of [.016,.059,.102])box(s,x+.5*r-c,ht+.006,w-.105,.014,.006,0x847e73)
    }
    const R1=a-r*n/2,R2=R1-m;
    for(const [x,v,d] of [[(R1+R2)/2,top/2,m],[(b+z)/2,top,deck]]){
      box(s,x,.013,w,d,v-.013,0xc2b19e);
      box(s,x,v-.076,w+.07,d+.04,.079,0xd7cab8)
    }
    // Bridge the small difference between the mapped face and the straight
    // stair. The guard-rail opens onto a sealed upper-floor glazed door.
    box(s+signToWall*(u+.315),(b+z)/2,top-.35,1.04,deck,.345,0xada494);
    const door=shift(g,axis,.349);
    glass(door,0,.091,top+.058,2.18,2.65,2,1,{c:enamel,mirror:.169,bar:.088,heavy:true,split:.857,door:true});
    rim(door,0,.117,top+.028,2.21,2.74,.357,.157,0xbba98f);
    for(const q of [-1,1])door.B(q*.556,.193,top+.038,1.009,.101,.499,teal);
    door.B(0,.398,top-.06,2.611,.9,.081,0xb2b09f);
    const levels=[[a+.18,0],[R1,top/2],[R2,top/2],[z,top],[b,top]];
    const sheets=k.facets();
    for(let i=0;i<levels.length-1;i++){
      const [r0,y0]=levels[i],[r1,y1]=levels[i+1],c=2.97;
      sheets.face([[s-u-.192,r0,y0+c],[s+u+.192,r0,y0+c],[s+u+.192,r1,y1+c],[s-u-.192,r1,y1+c]],0x99babb);
      for(const q of [-1,1]){
        const x=s+q*u;
        stretch([x,r0,y0+c-.059],[x,r1,y1+c-.059],.16,.127,0xd6d8d3);
        if(i!==3||q!==signToWall){
          for(const h of [.15,.32,.86,1.017])pipe([x,r0,y0+h],[x,r1,y1+h],.032,green2);
          stretch([x,r0,y0+.018],[x,r1,y1+.018],.118,.179,0x938d7e);
          const n=Math.ceil((r0-r1)/.146);
          for(let j=0;j<n;j++)box(x,r0+(r1-r0)*j/n,y0+(y1-y0)*j/n+.15,.031,.031,.728,teal)
        }
      }
      const N=Math.ceil((r0-r1)/1.46);
      for(let j=0;j<=N;j++){
        if(j===N&&i<3)continue;
        const y=y0+(y1-y0)*j/N,r=r0+(r1-r0)*j/N;
        box(s,r,y+c-.134,w+.385,.084,.103,nickel);
        if(i!==3||j===0||j===N)for(const q of [-1,1]){
          const x=s+u*q;
          box(x,r,y,.074,.078,c-.059,0xb9c1bd);
          box(x,r,y+.128,.119,.158,.841,teal);
          pipe([x,r,y+2.41],[x-q*.392,r,y+c-.105],.029,nickel)
        }
      }
    }
    mesh('10 / East canteen / '+(signToWall>0?'glass canopy':'west glass canopy'),sheets.geometry(),new T.MeshStandardMaterial({
      vertexColors:true,side:T.DoubleSide,roughness:.33,transparent:true,opacity:.56,depthWrite:false
    }),false);
    for(const y of [.185,.424,.836,1.013])box(s+signToWall*.287,b,top+y,w+.599,.069,.043,teal);
    for(let i=0;i<20;i++)box(s+signToWall*(-u+.067+i*.169),b,top,.031,.036,1.025,green2);
    const sign=side([s-u,a+.216],[s+u,a+.216]);
    sign.B(0,.034,2.215,w,.142,.619,0x38504a);
    const c=paper(876,192);c.fillStyle='#58423a';c.fillRect(0,0,876,192);
    c.fillStyle='#f6ecdb';c.textBaseline='middle';c.textAlign='center';
    c.font='bold 68px "Microsoft YaHei"';campusType.onBoard(c,'东区食堂二层',328,96);
    c.fillStyle='#9e3329';c.fillRect(655,1,221,190);
    c.fillStyle='#fff4d9';c.font='bold 115px Georgia';campusType.onBoard(c,'2F',762,93);
    panel(sign,'东区食堂 / 二层',c,0,.128,2.236,w-.061,.575)
  }
  outsideStair(H.outerStair);
  outsideStair(H.westStair);
  function roof(){
    sector('10 / eastFood / roof');
    const g=edgeOf(h,3),d=edgeOf(h,2).length,L=g.length;
    slab(geom(h),top+.021,'slate',5.87,0xbdbbb3);
    corners(geom(h),(b,i)=>{
      b.B(0,-.049,top+.021,b.length+.14,.251,.596,0xb7b09e);
      b.B(0,-.052,top+.613,b.length+.204,.346,.099,0xe3d7c1)
    });
    for(const q of [-1,1]){
      const u=q*9.574,x=(L/2+9.574)/2;
      g.B(u,-14.5,top,.364,29,1.286,0xbab5aa);
      g.B(u,-14.5,top+1.286,.423,29,.077,0xe1dacc);
      g.B(q*(L/2-4.351),-28.413,top,8.731,.358,.865,0xc0bfba);
      g.B(x*q,-14.32,top+.027,L/2-10.122,27.79,.046,0x585755);
      for(let j=0;j<7;j++){
        g.B(u-q*.826,-1.64-j*1.358,top+.061,1.048,1.205,.893,0x958f81);
        g.post(u-q*.84,-1.637-j*1.358,top+.949,.128,.467,0x555755)
      }
    }
    for(const [x,z,w,l] of [[0,-13.759,17.116,7.261],[-2.656,-22.071,11.806,9.439],[-4.38,-28.219,8.316,3.214]]){
      g.B(x,z,top+.019,w,l,1.436,0xb6afa1);
      g.B(x,z,top+1.425,w+.22,l+.162,.128,0xd7d5c8);
      for(let i=-w/2;i<=w/2;i+=.742)g.B(i+x,z,top+1.548,.069,l+.231,.061,0xb7b4a9)
    }
    for(let j=0;j<17;j++){
      const x=2.321*j-20.871,q=j%4===1;
      if(j%3!==1){
        g.B(x,-d+2.788,top+.048,1.625,2.931,q?1.434:.849,0x9c978b);
        g.post(x,-d+2.119,top+(q?1.481:.882),.122,.627,0x565b58);
        g.post(x,-d+3.507,top+(q?1.48:.888),.196,.498,0xbab5a6)
      }
    }
    for(let i=0;i<3;i++)g.B(1.97,-d+5.18+i*.581,top+.319,34.518,.372,.388,0xb1aaa1)
  }
  roof();

  // BV1xE421N71C, 19:54–20:31. North pavement, from the mobile shop
  // towards the tower. The lettering is seen head-on down the street,
  // on a projecting return, adjacent to the dark green double doors.
  function gym(gym){
    const t=gym.height,[m,main,testing]=entries(gym.key),limestone=0xd3c7b2,frameGreen=0x15443b;
    const {words}=threshold16(k);
    corners(geom(gym),(g,i)=>{
      const n=normal(g),L=g.length,A=L/2;
      sector('10 / boxing / '+n);
      stucco(gym,g,i,.022,.019,t-.022,0xf6f1e8,'marble',5.029);
      stucco(gym,g,i,.045,.026,.78,0xe2ddca,'mica',3.845);
      g.B(0,.103,t-.156,L+.317,.558,.219,0xc5baa4);
      if(n==='N'){
        // One-storey courts behind the colonnade. Group mullions and
        // transoms follow the two door axes instead of a uniform window row.
        for(let j=0;j<=6;j++){
          const u=-29.4+4.32*j;
          g.B(u,.813,.035,.573,1.574,5.507,limestone);
          skin(g,u,1.61,.024,.57,5.513,'marble',0xeee8d6,4.91);
          for(let a=1;a<8;a++)g.B(u,.815,a*.677,.58,1.552,.013,0x938a78);
          if(j===4){
            const front=faceOf(testing);
            gate(front,testing,gym,{tint:frameGreen,paint:0x405744});
            sash(g,testing.offset,.118,3.109,2.146,1.568,2,{c:frameGreen,split:.713,trim:0x9c968b,mirror:.32});
            front.B(-1.343,.114,1.614,.535,.151,.347,0x8c312a);
            words(front,'体测中心',-1.343,.201,1.677,.492,.185)
          }else{
            const w=j===6?1.474:2.84;
            sash(g,u+(j===6?1.225:2.14),.114,j===6?1.857:.982,w,j===6?2.936:3.811,j===6?2:3,
              {c:frameGreen,split:.758,lip:.138,trim:0x928670,heavy:true,bar:.081,mirror:.331})
          }
          if(j===2||j===4||j===5){
            g.B(u,1.659,3.629,.281,.251,.543,0x4f4f44);
            g.B(u,1.802,3.68,.219,.166,.412,0xf6e7c8)
          }
        }
        g.B(-15.183,.942,5.374,29.341,1.923,.582,0xd7ccb9);
        g.B(-15.183,1.911,5.351,29.363,.118,.065,0x8d8879);
        const pi=-.652;
        g.B(pi,1.571,.028,1.334,3.177,t+.188,0xd9cfbe);
        skin(g,pi,3.178,.043,1.327,t+.149,'marble',0xe7e0cf,4.29);
        const west=side(g.pt(.035,3.194),g.pt(.035,.029));
        skin(west,0,.038,.035,3.156,t+.152,'marble',0xe8e0d6,4.64);
        west.B(0,.038,6.113,3.282,.224,.104,limestone);
        west.label('拳道馆',-.034,.052,1.405,1.481,4.146,'cast',true,.988);
        // Shallow coping, drip edge and conduit visible in the street view.
        g.B(11.196,.158,5.486,22.174,.381,.096,0x716c61);
        g.B(11.209,.339,5.57,22.173,.054,.115,0xb1aca1);
        for(let i=0;i<15;i++)g.B(.481+i*1.527,.256,5.444,.046,.245,.146,0x898476);
        const wire=0xc5c0ac;
        pipe(g.pt(.296,.145,3.304),g.pt(.296,.145,5.52),.032,wire);
        pipe(g.pt(.296,.145,3.32),g.pt(.296,.39,3.32),.032,wire);
        for(const z of [3.61,4.818])g.B(.296,.094,z,.13,.178,.037,0x83857e);
        g.B(.296,.183,3.264,.156,.212,.133,0xb1ae9f);
        g.B(.296,.398,3.222,.204,.281,.128,0xe4dfd2);
        g.B(.296,.541,3.225,.16,.054,.101,0x354449);
        for(const [a,b] of [[.113,2.844],[5.023,20.464]]){
          g.B((a+b)/2,.082,.804,b-a,.195,.069,0xaba597);
          g.B((a+b)/2,.078,.86,b-a,.137,.022,0xeee8d6)
        }
        const door=faceOf(main);
        gate(door,main,gym,{tint:frameGreen,paint:0x576357});
        ledge(door,0,.01,3.274,2.913,.924,.131,0xabaeaa,0x918d87);
        for(const q of [-1,1]){
          door.B(q*1.016,.089,.053,.094,.204,2.964,0xb2aa98);
          door.B(q*.449,-.283,.472,.833,.086,.098,frameGreen);
          door.B(q*.446,-.263,.198,.769,.075,.261,frameGreen);
          door.B(q*.979,.05,3.226,.073,.686,.07,0x716e68);
          door.B(q*.979,.15,3.11,.115,.238,.126,0x948f85);
          door.B(q*.979,.248,3.137,.069,.26,.049,0xb3ada3);
          door.B(q*.957,.598,3.232,.13,.121,.049,0xdfd6c3)
        }
        for(let i=-3;i<=3;i++)door.B(i*.393,.957,3.299,.038,.054,.079,0xc3bfb0);
        door.B(-1.583,.094,1.577,.924,.091,.527,0xf0eee6);
        door.B(-1.583,.147,1.587,.922,.043,.129,0x992a1f);
        words(door,'拳道馆入口',-1.583,.163,1.771,.812,.2,'#253448');
        for(const j of [0,1,2]){
          const u=8.812+j*4.294;
          sash(g,u,.093,1.012,3.382,3.888,3,{c:frameGreen,lip:.142,split:.354,heavy:true,bar:.083,mirror:.347});
          g.B(u,.212,1.901,3.365,.108,.109,frameGreen)
        }
        // The first bay sits behind the return. In the eastbound shot
        // the two stacks appear immediately after the projecting pier.
        for(const x of [-2.73,-1.801]){
          for(let j=0;j<2;j++){
            const z=.323+j*.763;
            condenser(g,x,.668,z);
            g.B(x,.539,z-.06,.895,1.055,.053,0x757161)
          }
          for(const side of [-1,1])g.B(x+side*.399,.887,.028,.043,.045,1.026,0x77746a)
        }
        for(const u of [21.98,25.582,28.493])sash(g,u,.131,4.094,2.192,1.197,3,{c:frameGreen,split:.671});
        down(g,20.795,t);
        return
      }
      // Recessed clerestory, green metal lower sashes and paired exhaust
      // vents continue around the two side walls and the service elevation.
      const count=n==='S'?13:7;
      for(let j=0;j<count;j++){
        const pitch=L/count,u=(j+.5-count/2)*pitch;
        g.B(u-pitch*.5+.174,.106,.088,.34,.379,t-.317,0xc9c2b5);
        if(j%4!==1){
          sash(g,u,.112,3.247,pitch-.762,1.981,3,{c:frameGreen,split:.688,trim:0xb5ab95});
          if(j%2===0)sash(g,u,.118,.968,pitch*.648,1.625,3,{c:frameGreen,grate:n==='S',split:.695})
        }else{
          g.B(u,.127,3.373,pitch-.739,.194,1.863,0x3f4c47);
          for(let a=0;a<13;a++)g.B(u,.247,3.435+.133*a,pitch-.676,.199,.061,0xaca58f);
          condenser(g,u,.074,1.782,true)
        }
        if(j%4===2)down(g,u-pitch/2+.469,t)
      }
    });
    sector('10 / boxing / mobile');
    const b=faceOf(m);
    gate(b,m,gym,{tint:0x324440});
    ledge(b,0,0,3.894,4.523,1.585,.118,0x94978c,0x6f7a7a);
    for(const q of [-1,1])pipe(b.pt(q*1.587,.086,4.693),b.pt(q*1.587,1.536,3.989),.033,nickel);
    b.B(0,.263,2.857,3.764,.319,.994,0x1c376d);
    caption(b,'中国移动',-.572,.452,3.241,2.014,.438);
    caption(b,'China Mobile',-.558,.453,3.014,1.863,.223,'#eceada','Georgia');
    caption(b,'5G',1.12,.461,3.055,1.116,.669,'#ffffff','Arial');
    sector('10 / boxing / roof');
    slab(geom(gym),t+.025,'mica',4.69);
    const a=edgeOf(gym,2),depth=edgeOf(gym,1).length;
    for(let j=0;j<3;j++){
      const center=-15.483+j*9.782;
      const line=(i,d)=>a.pt(center+4.875*(i/8-1),d,t+.143+2.272*(1-((i-8)/8)**2));
      for(let i=0;i<16;i++){
        face([line(i,-.162),line(i+1,-.162),line(i+1,-depth-.071),line(i,-depth-.071)],0xd5cbb6);
        for(const v of [-.16,-depth-.067]){
          const lo=line(i,v),hi=line(i+1,v);
          face([[lo[0],lo[1],t-.011],[hi[0],hi[1],t-.011],hi,lo],0xc9bba2,null,v<-.2)
        }
        if(i%2===1)stretch(line(i,-.16),line(i,-depth-.067),.044,.065,nickel)
      }
    }
  }
  gym(block.boxing)
}
