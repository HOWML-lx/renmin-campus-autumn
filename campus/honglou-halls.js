/* Dongfeng 6/7, the three red dormitories and the small eastern services.
   Hips and cross ridges are separate roof planes. Preserve the small return
   of each L and the lower supermarket roof where it touches Red 1. */
function buildEastHalls(k){
  const {H,block,geom,normal,at,entries,edgeOf,faceOf,stepFor,sector,rand,choice,
      poly,box,pipe,stretch,sheet,side,shift,corners,flat,rim,skin,slab,glass,cap,stucco,
      gate,signPlate,ledge,sash,down,condenser,caption,panel,textTile,bone,bar,teal,nickel}=k;
  const plaster=0xedcfb0,lip=0xe2d8bf,slate=0x747a78,rust=0xa35144;
  const slots=(h,i)=>entries(h.key).filter(p=>p.edge===i);
  const clear=(gates,x,w,m=.17)=>!gates.some(a=>Math.abs(x-a.offset)<(a.opening+w)/2+m);
  const wall=(h,fn)=>corners(geom(h),(f,i)=>{
    const n=normal(f);sector('10 / '+h.key+' / '+n+' '+i);
    fn(f,i,n,slots(h,i))
  });
  const roofFace=(p,c,k=4.93)=>{
    const a=p[0],b=p[1],c1=b[0]-a[0],c2=b[1]-a[1],l=Math.hypot(c1,c2);
    if(l<.001)return;
    const clockwise=c1*(p[2][1]-a[1])-c2*(p[2][0]-a[0])>0;
    sheet('slate').face(p,c,p.map(([x,z,y])=>[((x-a[0])*c1+(z-a[1])*c2)/l/k,
      Math.hypot(((x-a[0])*c2-(z-a[1])*c1)/l,y-a[2])/k]),clockwise)
  };
  function hip(f,width,depth,y,top,isRed=false,ridges=[]){
    const a=width/2,b=depth/2,ext=a-Math.min(a*.55,b*.989),p=(x,z,t=y)=>f.pt(x,z,t);
    const col=isRed?0xd3bd9c:0x7b8385;
    const plane=(...points)=>{
      if(isRed){
        const M=points.map(([x,z])=>[x/4.51,z/4.51]);
        const [u,v,w]=points;
        sheet('marble').face(points,0xf4eedc,M,(v[0]-u[0])*(w[1]-u[1])-(v[1]-u[1])*(w[0]-u[0])>0)
      }else roofFace(points,0xfdfefa)
    };
    for(const q of [-1,1]){
      plane(p(-a,b*q),p(a,b*q),p(ext,0,top),p(-ext,0,top));
      plane(p(a*q,-b),p(a*q,b),p(ext*q,0,top));
      for(const l of [-1,1])stretch(p(q*a,l*b),p(q*ext,0,top+.037),.144,.131,col);
      for(let u=-ext;u<ext;u+=1.01){
        if(ridges.some(x=>Math.abs(x-u)<b))continue;
        stretch(p(u,b*q,y+.011),p(u,0,top+.016),.037,.043,col)
      }
    }
    stretch(p(-ext,0,top+.032),p(ext,0,top+.032),.223,.153,col);
    f.B(0,0,y-.512,width,depth,.509,isRed?0xaa5347:0x717677);
    for(const x of ridges){
      for(const q of [-1,1]){
        const peak=p(x,b*.99*q,top-.053),c=p(x,0,top+.039);
        const ends=[-1,1].map(l=>p(Math.max(-a,Math.min(a,x+b*l)),b*q,y+.035));
        for(const e of ends){
          plane(e,c,peak);stretch(c,e,.154,.115,0xbba882)
        }
        plane(...ends,peak);stretch(c,peak,.198,.17,0xe2cead);
        for(const e of ends)stretch(e,peak,.136,.131,0xcab997)
      }
    }
  }
  function roof(h,isRed){
    const y=h.height,id=h.key;
    sector('10 / '+id+' / roof');
    slab(geom(h),y+.019,'mica',5.9,0xc7c0b2);
    corners(geom(h),f=>{
      f.B(0,.04,y-.004,f.length+.31,.24,.308,0xc3b6a3);
      f.B(0,.049,y+.296,f.length+.358,.34,.066,0xeae3d2)
    });
    const face=edgeOf(h,isRed?(id==='red3'?0:3):1);
    if(isRed){
      const wide=id==='red1'?19.414:id==='red2'?17.426:16.531;
      const f=shift(face,0,-wide/2),span=wide-5.72;
      const vv=[id==='red2'?87.62:89.63,44.12].map(x=>at(f,x));
      hip(f,f.length-.78,span,y+.529,h.crown-.093,true,vv);
      for(const sign of [-1,1]){
        for(let i=1;i<f.length-3.3;i+=3.6){
          const x=i-f.length/2+1.42;
          if(vv.some(a=>Math.abs(x-a)<1.74))continue;
          f.B(x,sign*(wide/2-1.27),y+.03,.76,1.44,.26,0x998f7e);
          f.B(x,sign*(wide/2-1.27),y+.29,.814,1.478,.067,0xbfb8a6);
          if(i%3<1.6)f.post(x+.61,sign*(wide/2-.918),y,.74,.096,0xb0aa96)
        }
        for(let i=-1;i<=1;i++)f.B(i*f.length*.248,sign*(wide/2-2.11),y+.068,f.length*.249,.092,.098,0xa39b8a)
      }
    }else{
      const wide=id==='feng6'?14.31:17.17;
      const f=shift(face,0,-wide/2);
      hip(f,f.length-.133,wide-.053,y+.354,h.crown-.115);
      const g=edgeOf(h,4),w=edgeOf(h,5).length;
      hip(shift(g,0,-w/2),g.length-.133,w-.12,y+.354,h.crown-.115);
      const count=id==='feng6'?5:4;
      for(let i=0;i<count;i++){
        const x=-f.length/2+(i+.5)*f.length/count;
        for(const q of [-1,1]){
          const u=x+(q===1?.21:0),d=q*wide*.277;
          f.B(u,d,y+.38,1.27,1.53,1.38,0x928e84);
          f.B(u,d,y+1.74,1.43,1.66,.099,0xb2b0a8);
          f.B(u,d,y+1.84,1.16,1.399,.037,0x575d5d)
        }
      }
    }
  }
  function flatRoof(h,metal=false){
    const y=h.height;
    sector('10 / '+h.key+' / roof');
    slab(geom(h),y+.015,metal?'slate':'mica',4.9);
    corners(geom(h),f=>{
      f.B(0,-.037,y-.033,f.length+.12,.172,.247,0x9a978c);
      f.B(0,-.034,y+.21,f.length+.197,.248,.061,0xe9dcc6)
    });
    const f=edgeOf(h,0),w=edgeOf(h,1).length;
    if(metal)for(let x=-f.length/2+.37;x<f.length/2-.23;x+=.63)
      f.B(x,-w/2,y+.021,.042,w-.32,.062,0xa0a5a0);
    for(let i=0;i<(metal?2:5);i++){
      const u=(.26-i*.081)*f.length;
      f.B(u,-w*.68,y+.028,.86,.89,.34,0xb3ab9b);
      f.B(u,-w*.68,y+.368,.69,.7,.078,0x73766d)
    }
  }

  function railing(f,u,y,w,deep){
    const c=0xa3a59c;
    for(const d of [.077,deep])for(const q of [-1,1])f.post(u+q*w/2,d,y,.949,.026,bar);
    for(const z of [.103,.8,.967]){
      f.B(u,deep,y+z,w+.088,.043,.047,c);
      for(const q of [-1,1])f.B(u+q*w/2,deep/2,y+z,.041,deep,.047,c)
    }
    const n=Math.floor(w/.163);
    for(let j=1;j<n;j++)f.B(u+(j/n-.5)*w,deep,y+.096,.023,.025,.74,c);
    for(const q of [-1,1])for(let j=.24;j<deep-.058;j+=.17)f.B(u+w*q/2,j,y+.096,.022,.024,.74,c)
  }
  function services(f,x,y){
    f.B(x,.17,y,.67,.297,.793,0xa6a8a1);
    f.B(x,.326,y+.03,.614,.052,.723,0xb9b9b1);
    flat(f,x-.187,.358,y+.386,.043,.071,0x4a4942);
    for(let j=-1;j<=1;j++)f.post(x+j*.168,.158,.295,y-.24,.024,0x909086);
    for(let i=0;i<4;i++)flat(f,x+.155,.368,y+.101+i*.043,.204,.021,0x6d706b)
  }
  const D=H.dongfeng;
  function fengEnd(h,e,id){
    const f=faceOf(e),w=e.width/2,top=stepFor(e).top;
    gate(f,e,h,{band:true,tint:0x394349,paint:0xbbae9b});
    caption(f,'东风'+id+'楼',D.copper[0],.212,D.copper[1]-.2415,1.386,.483,'#ab6733','"KaiTi","STKaiti",serif');
    signPlate(f,id==='6'?D.plaque[0]:7.22,.15,D.plaque[1]-.33,id);
    services(f,D.cabinet[0],D.cabinet[1]-.397);
    f.B(-2.873,.174,3.377,3.846,.132,.073,0x979381);
    f.B(3.042,.147,3.836,2.44,.099,.061,0x74736a);
    f.post(2.141,.203,2.946,1.527,.039,0x817d71);
    for(const q of [-1,1]){
      const x=q*(w+.418);
      f.B(x,.734,.02,.81,1.332,.635,0xa19b91);
      skin(f,x,1.408,.068,.801,.58,'pearl',0xebe9de,2.72);
      f.B(x,.739,.642,.871,1.397,.064,0xd2c8b9);
      f.B(x,.739,.705,.705,1.233,.028,0x625847);
      for(let j=0;j<10;j++){
        const [s,r]=f.pt(x+(rand()-.5)*.59,.366+rand()*.787);
        k.push(k.round,choice([0x56602f,0x485827,0x7a732a,0x394822]),[r,.809+rand()*.201,-s],[.281,.28,.267])
      }
      const a=q*(w-.112);
      for(const [v,z]of [[.23,top],[1.19,top],[2.217,.092]])f.post(a,v,z,.853,.028,nickel);
      for(const z of [.469,.88]){
        pipe(f.pt(a,.199,top+z),f.pt(a,1.216,top+z),.031,nickel);
        pipe(f.pt(a,1.21,top+z),f.pt(a,2.273,.067+z),.031,nickel)
      }
    }
    for(let j=1;j<6;j++){
      const z=D.first+D.pitch*(j-1);
      ledge(f,0,.004,z-.164,D.width,D.depth-.042,.172,0xb3a997,rust);
      railing(f,0,z+.039,D.width-.135,D.depth-.092);
      sash(f,0,.072,z+.03,D.light,D.light_height-.03,2,{c:0xd6d3c8,split:.795,lip:.087,trim:0xafa698});
      f.B(.272,.17,z+.058,.67,.071,.572,0xbec3be)
    }
    f.B(0,.41,D.first-.277,.657,.347,.053,0x7c7b76);f.B(0,.41,D.first-.299,.536,.245,.027,0xffedcb)
  }
  function dongfeng(h){
    const id=h.key.slice(-1),t=h.height,e=entries(h.key)[0];
    wall(h,(f,i,n)=>{
      const L=f.length,A=L/2,front=i===0,main=i===1||i===7;
      const c=id==='6'?0xd7bfb2:0xdcc4b7;
      stucco(h,f,i,.016,.014,t-.014,c);
      stucco(h,f,i,.034,.014,.437,0xd8cbc1,'mica',3.07);
      if(front)stucco(h,f,i,.026,.432,D.seam-.435,0xc8b49f);
      const cols=front?Math.round(L/2.011):Math.round(L/1.818);
      for(let j=1;j<cols;j++){
        const x=L*(j/cols-.5);
        const z=front&&Math.abs(x-e.offset)<1.07?D.head+.041:.437;
        flat(f,x,.041,z,.022,t-z,0x9c8074)
      }
      for(let j=0;j<6;j++){
        const base=D.pitch*j;
        if(front){
          for(const h of [1.955,D.seam]){
            const z=base+h;
            if(j===0&&h<2)continue;
            flat(f,0,.049,z,L,.024,0x977970)
          }
        }else{
          for(const offset of [.909,3.063]){
            flat(f,0,.061,base+offset-.083,L,.079,0x94857d);
            cap(f,0,.024,base+offset,L+.091,.091,.239,0xdacebb,0xac9f90,0xf4ebd7)
          }
        }
      }
      f.B(0,.082,t-.231,L+.548,.528,.248,0xe7e0cf);
      f.B(0,.123,t-.319,L+.415,.331,.077,0x908b81);
      if(front)return fengEnd(h,e,id);
      const count=main?Math.round(L/3.59):Math.max(2,Math.round(L/3.95)),
            pitch=(L-1.51)/count;
      for(let j=0;j<count;j++){
        const x=(j+.5-count/2)*pitch,isCore=(main&&i===7&&j%7===3)||i===4&&j===3;
        const width=Math.min(2.183,pitch*.587);
        for(let l=0;l<6;l++){
          const z=1.008+l*D.pitch;
          if((i===3&&j===0)||(i===2&&j===count-1)){
            if(l%2===0)for(let y=0;y<5;y++)flat(f,x,.081,z+.478+.066*y,.653,.042,0x776e65);
            continue
          }
          if(isCore){
            sash(f,x,.089,z-.046,1.306,2.084,2,{trim:0xb0a390,light:bone,split:.493});
            for(const q of [-1,1])cap(f,x+.84*q,.053,z-.196,.139,2.374,.215,0xe8ddc9)
          }else{
            sash(f,x,.089,z,width,1.953,3,{trim:0xb5a797,grate:!l,open:rand()<.082?.16:0});
            if(j%2===0&&j<count-1&&pitch>3.11&&i!==3&&i!==2){
              const u=x+pitch/2;
              for(const dz of [-.013,.932])condenser(f,u,.152,z+dz);
              if(!l)down(f,u-.574,t-.2,.286)
            }
          }
        }
      }
      if(i===1)signPlate(f,-A+1.094,.327,D.plaque[1]-.33,id);
      if(i!==2&&i!==3)down(f,A-.318,t-.119,.303)
    });
    roof(h,false)
  }
  dongfeng(block.feng6);dongfeng(block.feng7);

  function redDoor(h,e,no){
    const bath=e.key==='shower',annex=h.key==='redAnnex',f=faceOf(e),w=e.opening;
    const paint=bath?0x506964:0x564c47;
    gate(f,e,h,{band:!bath,sides:true,tint:paint,paint:0xc6ad92});
    ledge(f,0,-.022,3.145,e.width+.226,1.671,.174,0xe3d4bd,bath?0x5d796d:0xc9ad8c);
    for(const sign of [-1,1]){
      const x=sign*(w+.39)/2;
      f.B(x,.089,.014,.395,.266,3.153,0xdcc8b1);
      skin(f,x,.227,.089,.377,3.069,'tufa',0xfbf2e9,3.87);
      f.B(x,.154,.06,.443,.28,.571,0xb5a797);
      f.B(x,.429,2.95,.155,.752,.167,0xa89e8d);
      f.B(1.419*sign,.967,3.067,.454,.216,.072,0xf2e5be)
    }
    if(bath)textTile(f,e.label,0,1.695,3.032,3.044,.545,'#f8fcf5','#366766');
    else{
      textTile(f,e.label,-w/2-.219,.285,1.777,annex?1.21:1.064,.395,'#fff7d8','#72372a');
      const x=w/2+.847;
      f.B(x,.133,1.011,.834,.121,1.218,0x8b8174);
      flat(f,x,.207,1.058,.757,1.108,0xe5e3d6);
      flat(f,x,.23,2.003,.755,.168,0x913e30);
      for(let i=0;i<11;i++)flat(f,x,.219,1.915-i*.071,i%3===0?.589:.64,.013,0x716d65)
    }
  }
  function redDorm(h){
    const no=h.key.slice(-1),annex=h.key==='redAnnex',t=h.height;
    const coat=annex?0xd5a086:no==='1'?0xe0a17d:no==='2'?0xd89879:0xdc9879;
    wall(h,(f,i,n,doors)=>{
      const L=f.length,A=L/2,long=n==='S'||n==='N',zmax=annex?3.165:3.359;
      const shared=h.key==='red1'&&i===1;
      const low=shared?4.44:0;
      stucco(h,f,i,.012,.018,t-.018,coat);
      stucco(h,f,i,.035,.012,1.041,0xf1e5d6,'pearl',3.46);
      for(let j=0;j<3;j++){
        const z=1.05+j*zmax;
        stucco(h,f,i,.047,z,.024,0x9c6551);
        stucco(h,f,i,.048,z+2.011,.021,0xb97a60)
      }
      f.B(0,.098,t-.412,L+.27,.278,.177,0xa7765c);
      f.B(0,.161,t-.316,L+.887,.631,.341,lip);
      if(!long&&!annex)f.B(0,.046,t+.327,L-5.964,.187,.106,0x914236);
      for(let j=0;j<3;j++)f.B(0,.426-j*.106,t-.341,L+.728,.038,.029,0x9b917e);
      if((long||annex)&&!shared){
        const south=n==='S',divs=Math.round((L-2)/(annex?3.645:3.49)),pitch=(L-2)/divs;
        const shower=h.key==='red3'&&south;
        const pillars=annex?[]:[at(f,no==='2'?87.62:89.6),at(f,44.1)];
        for(const x of pillars)if(Math.abs(x)<A-2.62){
          cap(f,x,.001,3.385,3.098,t-3.764,.185,0xdeb191,0xbf856a,plaster);
          for(const v of [-1,1])f.B(x+v*1.62,.13,3.373,.22,.275,t-3.739,0xeecaae);
          for(let j=1;j<3;j++){
            const y=1.067+j*zmax;
            sash(f,x,.245,y-.364,1.993,2.322,3,{grate:false,light:lip,split:.5});
            f.B(x,.31,y-.548,2.357,.447,.161,lip)
          }
        }
        for(let j=0;j<divs;j++){
          const x=(j+.5-divs*.5)*pitch,first=j===0||j===divs-1;
          const paired=!annex&&j%5===0&&!first,dist=Math.min(5,...pillars.map(v=>Math.abs(v-x)));
          const clearDown=clear(doors,x,1.885,.56);
          if(clearDown&&dist>2.7&&!first&&(j%5===1||j%5===2))
            flat(f,x,.051,1.069,1.702,t-1.534,j%5===1?0xe5c2a4:0xe3bb98);
          for(let l=0;l<3;l++){
            const y=1.103+l*zmax;
            if((!l&&!clearDown)||(l&&dist<2.79))continue;
            const bath=shower&&x>19&&!l;
            if(bath){
              f.B(x,.103,y+.627,1.711,.097,.785,0x777d73);
              for(let m=0;m<8;m++)f.B(x,.201,y+.647+m*.097,1.643,.133,.046,0xa8afa4);
              continue
            }
            const opts={c:0xeee5d0,grate:!l&&(!south||j%4===1),open:rand()<.104?.151:0,split:.719,light:0xead4b5};
            if(paired){
              for(const v of [-1,1])sash(f,x+v*.627,.092,y,.873,1.899,1,opts)
            }else sash(f,x,.088,y,first?.925:annex?1.586:1.475,1.897,first?1:2,opts);
            if(l<2&&j%2===1&&!paired&&(!south||j%4===1)&&clearDown&&dist>3.26)
              condenser(f,x+.098,.172,y+2.243)
          }
          if(j%6===3&&dist>2.63&&clear(doors,x-pitch/2,.712))down(f,x-pitch/2,t-.316)
        }
        if(!annex)for(const q of [-1,1]){
          const x=q*(A-.262);f.B(x,.061,1.044,.32,.147,t-1.42,0xe3ac89)
        }
        if(h.key==='red1'&&n==='S'){
          for(let z=0;z<3;z++)sash(f,-A+.613,.091,1.101+z*zmax,.466,1.885,1,{light:plaster})
        }
      }else if(!annex){
        const west=n==='W',sg=west?1:-1;
        const bays=[-A+2.613,-.375,A-4.722].map(x=>sg*x);
        for(const [j,x]of bays.entries()){
          flat(f,x,.056,1.063,j===1?1.456:1.731,t-1.423,0xe2be9f);
          for(let l=0;l<3;l++){
            const y=1.09+l*zmax;if(y<low)continue;
            sash(f,x,.096,y,j===1?1.113:1.409,1.886,2,{grate:!l,light:0xe9c79d});
            if(j===1){
              f.B(x,.444,y-.118,1.527,.88,.098,0xb9a38a);
              for(let m=0;m<6;m++)f.B(x+.82*sg,.202,y+.128+m*.406,.202,.368,.041,0x988167)
            }else if(l!==2&&y+1.93>=low)condenser(f,x,.139,y+2.329)
          }
        }
        for(const q of [-1,1]){
          const x=q*(A-2.189);
          if(west&&q===1){
            const c=paper(230,810);
            c.font='bold 182px "KaiTi","STKaiti",serif';c.textBaseline='middle';c.textAlign='center';
            const letters=['红',no,'楼'];
            letters.forEach((v,a)=>{
              const z=144+a*257;
              c.font=(a===1?'bold 211px Georgia':'bold 190px "KaiTi","STKaiti",serif');
              campusType.text(c,v,110,z,null,'#84442c')
            });
            panel(f,h.name+' · 西南角',c,x,.156,2.46,.753,2.683)
          }
        }
        if(!shared){
          for(const y of [3.153,3.209])f.B(-sg*1.82,.235,y,L-4.87,.056,.039,0x56443a);
          services(f,-sg*2.98,1.52);
          down(f,-sg*(A-.445),t-.29)
        }
      }
    });
    sector('10 / '+h.key+' / entrances');
    for(const e of entries(h.key))redDoor(h,e,no);
    if(annex)flatRoof(h);else roof(h,true)
  }
  for(const h of [block.red1,block.red2,block.red3,block.redAnnex])redDorm(h);

  function hotWater(h){
    wall(h,(f,i,n,doors)=>{
      const L=f.length;
      stucco(h,f,i,.016,.028,h.height-.019,0xe1bc93,'white',3.42);
      stucco(h,f,i,.035,.021,.579,0xf0ede6,'mica',3.06);
      const bays=Math.round(L/3.52);
      for(let j=0;j<bays;j++){
        const x=(j+.5-bays/2)*(L-.54)/bays;
        if(!clear(doors,x,2.74,.355))continue;
        if(n==='N'&&j%3===1){
          condenser(f,x,.175,1.199,true);down(f,x+1.223,h.height)
        }else{
          const short=n!=='S'||j%6===5;
          sash(f,x,.086,short?1.837:1.014,short?1.496:2.071,short?.843:1.659,3,{c:0x818079,split:.594,grate:!short});
          if(n==='N'&&j%2===1)for(let t=0;t<7;t++)flat(f,x,.073,1.185+t*.079,1.107,.053,0x797971)
        }
      }
      f.B(0,.139,3.593,L+.393,.399,.16,0xc7ccbd);
      f.B(0,.249,3.534,L+.451,.309,.108,0x934436)
    });
    const e=entries(h.key)[0],f=faceOf(e);
    sector('10 / hotEast / water station');
    gate(f,e,h,{sides:true,tint:0x48544f,paint:0xc8c4b1,band:true});
    ledge(f,0,-.02,3.019,4.787,1.479,.125,0x9da3a1,0x722e24);
    textTile(f,'东区开水房',0,1.502,2.83,4.771,.622);
    for(let j=0;j<6;j++)f.B((j-2.5)*.822,.768,3.143,.049,1.471,.062,bar);
    for(const q of [-1,1])pipe(f.pt(2.15*q,.104,3.59),f.pt(2.15*q,1.3,3.15),.025,nickel);
    flatRoof(h,true)
  }
  function grocery(h){
    wall(h,(f,i,n,doors)=>{
      const L=f.length,A=L/2;
      stucco(h,f,i,.019,.015,4.22,0xebe8d8,'pearl',3.12);
      if(n==='S')return;
      if(n!=='E'){
        for(let u=-A+2.3;u<A-1.2;u+=4.577){
          sash(f,u,.087,1.81,2.023,.809,3,{c:0xa6a99b,split:null});
          if(n==='W')condenser(f,u,.161,.573,true)
        }
        f.B(0,.24,3.831,L+.35,.538,.38,0xbec1b5);
        return
      }
      let end=-A;
      const glazing=(x,z)=>{
        const count=Math.max(1,Math.round((z-x)/1.417));
        if(z-x<.41)return;
        const w=(z-x-.138)/count;
        for(let j=0;j<count;j++){
          const u=x+.069+(j+.5)*w;
          glass(f,u,.077,.309,w-.039,2.553,1,1,{c:bar,heavy:true,mirror:.264});
          for(const [b,c] of [[.972,0x265280],[1.028,0xf3e8d6],[1.098,0x992d2b]])flat(f,u,.17,b,w-.071,.059,c);
          f.B(u,.089,.048,w,.212,.28,0x989b93)
        }
      };
      for(const e of doors.sort((a,b)=>a.offset-b.offset)){
        glazing(end,e.offset-e.opening/2);end=e.offset+e.opening/2;
        const g=faceOf(e),isMart=e.key==='mart';
        gate(g,e,h,{sides:true,tint:0x383e3e,paint:0x8c8a7a});
        for(const q of [-1,1])g.B(q*(e.opening/2+.124),.149,.045,.179,.347,2.926,isMart?0xaa132d:0xb4ab98);
        if(isMart){
          for(let j=0;j<2;j++){
            const x=1.836+.247*j;
            g.B(x,-.173,.186,.241,.378,2.167,0xe2af38);
            for(let y=0;y<9;y++)flat(g,x,.028,.229+.225*y,.212,.209,0xe5c978)
          }
        }
      }
      glazing(end,A);
      f.B(0,.351,2.973,L+.045,.901,1.197,0x868780);
      for(let x=-A+.078;x<A;x+=.135)f.B(x,.846,2.993,.074,.17,1.21,0xe7e4d8);
      ledge(f,0,0,2.825,L,1.065,.156,0x8e8f86,0xbd1830);
      f.B(0,1.084,2.917,L+.05,.07,.022,lip);
      f.B(-1.18,1.033,2.957,7.842,.194,1.396,0xa51c30);
      for(const q of [-1,1]){
        const x=-1.18+q*4.106;
        f.hole([[x-.211*q,2.955],[x-.211*q,4.347],[x+.487*q,2.955]],.906,.213,0xa51c30);
        f.span(x-.133*q,4.324,x+.538*q,2.968,1.121,.043,.047,0xeee5c8)
      }
      f.B(-1.18,1.112,4.319,7.974,.088,.047,0xf9dfc8);
      caption(f,'生活服务网点',-1.13,1.163,3.324,5.461,.711);
      caption(f,'物美',4.549,1.029,3.323,1.664,.549,'#ba1834');
      caption(f,'WU MART',4.549,1.032,3.12,1.763,.245,'#204a80','Georgia');
      caption(f,'超市综合服务中心',8.419,1.026,3.232,5.234,.417,'#234783');
      caption(f,'紫藤园',-8.916,1.042,3.274,3.117,.556,'#375384')
    });
    flatRoof(h,true)
  }
  hotWater(block.hotEast);
  grocery(block.wuMart)
}
