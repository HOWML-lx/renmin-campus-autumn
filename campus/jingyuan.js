/* Brick flats in the northern housing lanes. Stairwell windows are on
   half landings. Projecting south bays have solid aprons, end returns,
   independent casements, upper sashes and an edge above each floor. */
function laneFlats(k,b){
  const {H,sector,geom,poly,frames,entries,side,cap,sheet,skin,flat,glass,rim,choice,rand,name}=k;
  const front=s=>frames[b.key+s],north=front('N'),south=front('S'),h=b.height,
        n=b.units,story=(h-.55)/b.floors,lin=b.family==='lin',street=!!b.huixian,long=b.num===7||b.num===14,
        dark=b.num===9||b.num===10||b.num===12||b.num===19||b.num===20,
        brick=street?'buff':lin?'apricot':dark?'clay':b.num%3?'apricot':'clay',
        endColor=street?'buff':lin?'clay':dark?'oxide':'clay',
        blockTone=street?0xf4e8da:lin?0xffe6c6:b.num%2?0xfff4e6:0xfbe6d5,
        sill=choice([0xc4bca4,0xcac1ae,0xdbd3be]),light=0xede6d8,
        topTone=[0x888781,0xa3a294,0x8a867c,0x989485,0xa8a79a][b.num%5];
  k.shell(b);
  const facade=(f,side)=>{
    k.streetWall(f,b,h-.105,side?endColor:brick,blockTone,.019,.056,3.25);
    k.streetWall(f,b,.518,'mica',0xc1bdb1,.033,.009,4.063);
    k.streetWall(f,b,.568,null,sill,.066,.514);
    f.B(0,.041,h-.174,f.length+.26,.263,.157,0xd2c4ae);
    f.B(0,.062,h-.261,f.length+.245,.165,.093,0x947f6c);
    if(dark||lin||long){
      for(let j=1;j<b.floors;j++){
        const z=.287+j*story;
        flat(f,0,.042,z,f.length,.092,dark?0xb48b74:0xd6b696);
        if(side||j===2||j===4)flat(f,0,.043,z+.092,f.length,.087,dark?0xd2b297:0xcdac8b)
      }
    }
  };
  function casement(f,x,z,w,t,style='room',d=.067){
    const stair=style==='step',bath=style==='vent',edge=style==='edge',
          frame=choice([0xe6e0cf,0xd9d7cb,0xa7aaa3,0xd0c8b4,0xf4edd9,0xd0c6b1,0x9c9a8f]);
    const n=w>2?3:w>=.795?2:1,r=d+.14;
    flat(f,x,d-.027,z-.102,w+.203,t+.198,0x745341);
    glass(f,x,d,z,w,t,n,1,{c:frame,bar:stair?.063:.049,split:bath?0:.736,open:rand()<.09?.109:0,mirror:.154+rand()*.127});
    if(z<7||edge||stair){
      const a=w/2,face=sheet('trim').face;
      for(const s of [-1,1]){
        const p=x+s*(a+.017);
        face([f.pt(p,d,z),f.pt(p,r,z),f.pt(p,r,z+t),f.pt(p,d,z+t)],0xb3937c,null,s>0)
      }
      cap(f,x,d,z-.119,w+.237,.098,.216,sill,0x938270,light)
    }else flat(f,x,r-.036,z-.12,w+.175,.115,sill);
    if(z<2.5&&!stair&&rand()>.28){
      const bars=Math.ceil(w/.162);
      for(let m=0;m<=bars;m++)flat(f,x+(m/bars-.5)*w,r+.064,z,.019,t,0x655f52);
      for(const v of [.06,.366,.69,.94])flat(f,x,r+.069,z+t*v,w+.057,.028,0x827a6d);
      for(const s of [-1,1])f.B(x+s*w*.5,r+.02,z,.03,.114,t,0x766d5d)
    }
    if(z<9&&rand()>.905&&w>1.21)k.plantPot(f,x+.213,r-.015,z-.039,.611,true)
  }
  function cooling(f,x,z){
    if(z<6.135)k.condenser(f,x,.072,z,rand()>.817);
    else {
      const c=choice([0xe7e3d9,0xd5cbba,0xabaeac,0xf2e6d0]);
      cap(f,x,.046,z,.846,.559,.356,c,0xb2b1a8,0xf5efe5);
      flat(f,x-.086,.411,z+.057,.55,.434,0x727d7d);
      for(let j=1;j<6;j++)flat(f,x-.086,.419,z+.057+.071*j,.584,.019,0xb5b6aa);
      flat(f,x+.29,.418,z+.36,.136,.039,0x964b41)
    }
  }
  function sunroom(f,x,z,w,j,index){
    const alum=choice([0xababa6,0xdddcd4,0xeae4d3,0xe4ddd1,0x809392,0xc6bba5,0xa8aaa5]);
    const base=choice([0xc6997a,0xebe1cf,0xcebaa8,0xa85f47,0xe0d4c3,0xb4745e,0xb65643,0xa76652]);
    const depth=street?.944:lin?.79:.836,t=story-.212;
    const floor=z-.032,top=z+t,opaque=rand()>.714;
    cap(f,x,.024,floor,w+.053,.172,depth+.101,0xc7bdac,0x8b8171,0xcac1b0);
    cap(f,x,.029,z+.127,w,.851,depth,street?0xbda38d:base,street?0x918372:0xab7962);
    if(!street&&!opaque)skin(f,x,depth+.036,z+.142,w-.071,.784,brick,0xffe3d2,3.21);
    if(street)for(let a=1;a<5;a++)flat(f,x+w*(a/5-.5),depth+.042,z+.134,.024,.79,0x937f6d);
    flat(f,x,depth+.048,z+.929,w+.027,.068,sill);
    const y=z+.97,ht=top-y;
    glass(f,x,depth+.058,y,w-.08,ht,4,1,{c:alum,bar:.053,mirror:.162+rand()*.116,split:.72,open:rand()>.86?.108:0});
    for(const a of [-1,1]){
      const p=x+a*(w/2-.021),e=side(f.pt(p,.033),f.pt(p,depth+.059));
      const of=a<0?e:side(e.q,e.p);
      flat(of,0,.014,y,depth,ht,0x666458);
      if(rand()>.284)glass(of,0,.033,y,depth-.057,ht,1,1,{c:alum,split:.72,bar:.045,mirror:.183});
      else flat(of,0,.025,y,depth-.043,ht,base);
      flat(f,p,depth+.116,y,.076,ht,alum)
    }
    cap(f,x,.039,top,w+.076,.211,depth+.067,alum,0x83796b);
    if(j===b.floors-1||rand()>(street?.976:.872)){
      const shade=street?0x8d897e:choice([0x50716f,0x5e7c84,0x8f4b3e,0x7c7c6e,0xc1b49d]);
      const face=sheet('trim').face;
      face([f.pt(x-w*.526,depth,top+.13),f.pt(x+w*.526,depth,top+.13),
            f.pt(x+w*.526,depth+.49,top-.031),f.pt(x-w*.526,depth+.49,top-.031)],shade,null,true);
      flat(f,x,depth+.488,top-.102,w*1.053,.089,shade)
    }
    if(j<2&&rand()<.38)k.plantPot(f,x-.37,depth+.093,y-.03,.73,true);
    // Slim laundry rails and occasional cloth are modelled on the outer bay.
    if(j>0&&j<5&&rand()<.174){
      const pole=depth+.572;
      for(const sign of [-1,1])f.B(x+sign*w*.396,pole-.246,y+.84,.029,.6,.042,0x737972);
      flat(f,x,pole+.054,y+.84,w*.811,.044,0xadaea7);
      if(rand()<.62)for(const sign of [-1,1]){
        const u=x+sign*w*.136,dy=rand()*.184;
        const cloth=choice([0x7a8d9d,0xdec4b3,0xdbd2ad,0xd18a6d,0xede0d0,0x616f79]);
        const pts=[f.pt(u-.25,pole+.066,y+.87),f.pt(u+.249,pole+.066,y+.87),
              f.pt(u+.26,pole+.14,y+.164+dy),f.pt(u-.242,pole+.11,y+.121+dy)];
        sheet('trim').face(pts,cloth,null,true)
      }
    }
  }
  sector(name(b.key+' · court windows and stair towers'));
  facade(north,false);
  const len=north.length/n;
  for(let i=0;i<n;i++){
    const u=(i+.5-n/2)*len;
    flat(north,u,.036,2.744,1.868,h-3.123,b.num%2?0xb98262:0xbc8a6e);
    for(let j=0;j<b.floors;j++){
      const z=.281+j*story;
      if(j<b.floors-1)casement(north,u,z+2.896,1.156,1.335,'step');
      for(const sign of [-1,1]){
        const w=len>=15.8?1.864:1.63;
        // Leave a full brick pier for the mailbox and the cast blue
        // plaque. The shortest block used to put grille bars over the sign.
        const vent=j?len*.139:Math.max(2.323,len*.139);
        casement(north,u+sign*vent,z+1.126,.868,1.106,'vent');
        casement(north,u+sign*len*.277,z+.809,1.462,1.483);
        casement(north,u+sign*len*.423,z+.778,w,1.526);
        if(rand()>.623)cooling(north,u+sign*len*.294,z+.169)
      }
    }
    if(i<n-1)k.down(north,u+len/2,h,.174);
    const e=entries(b.key)[i];
    k.laneDoor(e,{unit:true,color:choice([0x42544e,0x376352,0x506159,0x655948,0x3c5851]),stone:0xcab69b});
    const door=frames[e.key];
    door.B(-1.321,.131,1.08,.538,.211,.501,0x7c887d);
    for(const v of [1.17,1.28,1.39,1.5])flat(door,-1.321,.241,v,.45,.019,0x3c4649);
    if(i===0||i===n-1)k.number(door,(lin?'林园':'静园')+b.num,1.275,.126,1.926,.721,.37);
    for(const sign of [-1,1]){
      const x=sign*1.116;
      door.B(x,.733,.017,.098,1.544,.401,0xaea192);
      door.B(x,.732,.414,.133,1.553,.039,sill)
    }
  }
  sector(name(b.key+' · enclosed balconies'));
  facade(south,false);
  const cell=south.length/n;
  for(let i=0;i<n;i++){
    const u=(i+.5-n/2)*cell;
    for(let j=0;j<b.floors;j++){
      const z=.281+j*story;
      for(const sign of [-1,1]){
        if(street){
          const x=u+sign*cell*.318;
          sunroom(south,x,z,cell*.337,j,i);
          casement(south,u+sign*cell*.073,z+.907,cell*.106,1.456);
          if(rand()>.267)cooling(south,u+sign*cell*.079,z+.18)
        }else{
          sunroom(south,u+sign*cell*.235,z,cell*.21,j,i);
          casement(south,u+sign*cell*.417,z+.786,cell*.123,1.561);
          casement(south,u+sign*cell*.07,z+.816,cell*.091,1.55);
          if(rand()>.437)cooling(south,u+sign*cell*.412,z+.139)
        }
      }
    }
    if(i<n-1)k.down(south,u+cell*.501,h,.167)
  }
  sector(name(b.key+' · gables and roof'));
  for(const wall of ['E','W']){
    const f=front(wall);
    facade(f,true);
    if(street){
      const m=wall==='W'?-1:1,x=m*f.length*.215;
      const wide=wall==='E'&&b.num!==15,windows=wide?2:1;
      if(wide)flat(f,x,.053,.498,f.length*.388,h-.973,b.num===1?0xbcb4a6:0xaa8d78);
      for(let j=0;j<b.floors;j++){
        for(let i=0;i<windows;i++)casement(f,x+(i-.5*(windows-1))*1.297,j*story+.97,wide?1.228:.859,1.414,'edge',.092);
        if(wide||b.num===15){
          if(j%2===1||b.num===15&&j<2)cooling(f,x-m*1.18,j*story+.614)
        }
      }
      k.down(f,m*(f.length*.5-.94),h,.157);
      const a=-m*(f.length*.364),y=3.412;
      f.B(a,.131,y,1.146,.067,.697,0xeee9db);
      f.B(a-.14,.179,y+.023,.827,.044,.643,0x273f78);
      k.raised(f,'静园',a-.14,.211,y+.246,.739,.374,'#f3f1ea','sans');
      k.raised(f,'JINGYUAN',a-.14,.209,y+.085,.739,.124,'#f4f4f2','sans');
      k.raised(f,String(b.num),a+.409,.185,y+.14,.244,.438,'#212b42','sans');
      continue
    }
    const offset=lin?-.12:((b.num%4)-1.5)*.11,width=long?1.539:1.279;
    const win=dark||lin||b.num%3===1&&wall==='W'||b.num%3===2&&wall==='E';
    if(win)for(let j=0;j<b.floors;j++)casement(f,f.length*offset,.97+j*story,width,1.29,'edge');
    for(const s of [-1,1])if(dark||lin){
      const x=s*(f.length/2-.168);
      flat(f,x,.057,.4,.23,h-.578,0xad6049);
      for(let j=1;j<b.floors;j++)flat(f,x,.064,.208+j*story,.246,.24,sill)
    }
    if(wall===(b.num<8?'E':'W')||b.num===15||lin){
      k.number(f,(lin?'林园':'静园')+b.num+'楼',f.length*.301,.124,3.13,1.39,.57,0x245262)
    }
    if(b.num%3===0&&wall==='W')k.down(f,-f.length*.366,h,.178)
  }
  if(b.gable){
    const depth=front('E').length;
    k.pitch(south,south.length,depth,h,.457,2.347,b.tiles,
       {ribs:.672,steel:0x883a26,ribColor:0x9e422f,trim:0xc9ab80,gable:0xc48a62});
    for(const f of [north,south]){
      f.B(0,.341,h-.291,f.length+.344,.176,.16,0x867263);
      for(let i=0;i<=n;i++){
        const x=f.length*(i/n-.5);
        f.B(x,.206,h-.416,.083,.42,.128,0x917c70)
      }
    }
    for(let i=0;i<n;i++)for(const a of [-1,1]){
      const x=len*((i+.5)-n*.5)+a*1.312,d=-depth*.252;
      north.B(x,d,h,.641,.65,2.31,0xb16a50);
      north.B(x,d,h+2.21,.778,.819,.14,0xcc8665);
      north.B(x,d,h+2.355,.504,.579,.28,0x835545);
      north.B(x,d,h+2.63,.771,.79,.084,0xb3a08c)
    }
    return
  }
  poly(geom(b),.117,topTone,h);
  for(const f of [north,south,front('E'),front('W')]){
    f.B(0,-.057,h,f.length+.094,.218,.416,0x9f8b79);
    f.B(0,-.052,h+.39,f.length+.178,.287,.083,0xe1d9c9)
  }
  const depth=front('E').length;
  for(let i=0;i<n;i++){
    const u=(i+.5-n/2)*len;
    for(const sign of [-1,1]){
      const p=u+sign*len*.207;
      for(const d of [-1.77,2.548-depth]){
        const z=h+.107,r=.48+rand()*.264;
        north.B(p,d,z,.469,.49,r,0x9c8e7f);
        north.B(p,d,z+r,.39,.434,.174,0x535654);
        north.B(p,d,z+r+.139,.64,.667,.084,0xd7d0bd)
      }
    }
    if(i%2===b.num%2){
      north.B(u,-depth*.47,h+.112,1.41,1.731,.522,0xa8a695);
      north.B(u,-depth*.47,h+.619,1.582,1.817,.128,0x848683);
      north.B(u,-depth*.47,h+.724,1.25,1.511,.069,0x656866)
    }
    if(i)north.B(u-len/2,-depth/2,h+.116,.076,depth-.33,.024,0x6b6e6c)
  }
  k.flush()
}
function buildJingyuan(k){
  const {H,poly,frames,entries,geom,sheet,sector,side,skin,flat,cap,glass,corners,name,choice}=k;
  for(const b of H.houses){
    if(b.style==='flats'){laneFlats(k,b);continue}
    const f=frames[b.key+'S'],N=frames[b.key+'N'],end=frames[b.key+'E'],
          h=b.height,w=f.length,l=end.length,style=b.style;
    k.shell(b);
    sector(name(b.key+' · roofs and reveals'));
    const low=style==='terrace',bikes=style==='cycles',plain=style==='row';
    corners(geom(b),a=>{
      k.streetWall(a,b,h,bikes||plain?'clay':'apricot',0xf2eadf);
      k.streetWall(a,b,.373,'mica',0xb7b6ae,.041);
      a.B(0,.063,h-.205,a.length+.12,.251,.187,0xd1bda4)
    });
    if(low){
      // A low concrete roof, separate from the blue metal cycle shed.
      poly(geom(b),.11,0xb16357,h);
      for(const a of [f,N,end,frames[b.key+'W']]){
        a.B(0,.026,h+.072,a.length+.1,.174,.106,0x8e524a);
        a.B(0,.027,h+.169,a.length+.161,.263,.086,0xbe7366)
      }
      for(let j=1;j<18;j++)f.B(w*(j/18-.5),-l*.5,h+.112,.045,l-.126,.011,0x90544b);
      for(const a of [f,N]){
        for(let j=-8;j<=8;j++){
          const x=(w-.89)*j/17;
          if(j===0&&a===f)continue;
          if((a===N&&j%4===0)||(a===f&&Math.abs(j)%4===3)){
            cap(a,x,.042,.374,2.837,1.983,.127,0x919b99,0x686b67);
            for(let i=0;i<21;i++)flat(a,x,.184,.407+.091*i,2.768,.024,0x636c6a);
            a.B(x,.155,2.349,3.08,.337,.186,0xb6b7a9)
          }else{
            k.sash(a,x,.068,a===f?.703:1.266,2.596,a===f?1.587:.951,3,{c:0x616c65,lip:.142,
                trim:0xab9c86,light:0xd4c7ad,mirror:.193,grate:a===N})
          }
        }
        a.B(0,.166,2.558,w-.218,.315,.164,0x51483f);
        for(const x of [-29.91,-11.51,11.52,28.56])k.down(a,x,h,.168)
      }
      k.laneDoor(entries(b.key)[0],{color:0x47534d,lip:0x798077,depth:1.59});
      k.number(f,'静园11楼',-2.02,.146,1.82,.94,.414);
      for(const a of [end,frames[b.key+'W']]){
        for(const x of [-4.394,-1.39,1.39,4.394])k.sash(a,x,.064,.936,1.86,1.28);
        k.number(a,'静园11楼',.064,.154,2.2,1.08,.434)
      }
    }else if(bikes||plain){
      const color=bikes?0x385d78:0x70665a;
      k.pitch(f,w,l,h,.392,bikes?.721:.382,color,{ribs:.571,steel:bikes?0x577389:0x867569,
            gable:0x987e62,ribColor:bikes?0x527389:0x897c71});
      for(const a of [f,N]){
        const columns=bikes?20:14;
        for(let i=0;i<columns;i++){
          const x=w*((i+.5)/columns-.5);
          if(bikes){
            cap(a,x,.02,.378,w/columns-.182,h-.612,.045,0x383f40,0x4e4f47);
            for(let j=0;j<17;j++)flat(a,x-w/columns*.423+j*(w/columns*.053),.11,.371,.028,h-.581,0x849093);
            a.B(x,.09,1.215,w/columns-.16,.113,.044,0x6b716a);
            flat(a,x,.107,.452,w/columns-.191,.364,0x667472)
          }else{
            k.sash(a,x,.083,1.14,1.553,1.117,2,{grate:i%3===0,c:0x707b76});
            if(i%4===0)k.condenser(a,x+1.226,.056,1.38,true)
          }
        }
      }
      for(const a of [end,frames[b.key+'W']]){
        for(const u of [-l*.314,l*.314])k.sash(a,u,.049,1.015,l*.192,1.03,3,{grate:true});
        cap(a,0,.026,.038,2.602,2.129,.132,0x687570,0x55584d);
        for(let i=-7;i<=7;i++)flat(a,i*.153,.176,.131,.03,1.944,0x4c5651);
        a.B(0,.436,2.214,3.18,.895,.111,color)
      }
    }else{
      const wing=style==='wing';
      const deep=wing?l:frames[b.key+'W'].length;
      k.pitch(f,w,deep,h,.376,1.321,0x526867,{ribs:.78,steel:0x687676,gable:0xc19477,hip:3.242});
      if(!wing){
        // Second ridge meets the longer low axis of the L, visibly off centre.
        const a=frames[b.key+'N'];
        k.pitch(a,a.length,deep+4.73,h+.005,.342,1.457,0x536763,{ribs:.76,hip:2.75});
        k.laneDoor(entries(b.key)[0],{color:0x36564a,depth:1.68})
      }
      corners(geom(b),a=>{
        const [x,z]=a.pt(0,0);
        if(wing&&(a.u[0]<-.8||a.u[1]<-.8)||!wing&&x<414&&z>418&&a.u[1]>.8)return;
        const m=Math.round(a.length/3.42);
        for(let i=0;i<m;i++){
          const u=a.length*((i+.5)/m-.5);
          for(let j=0;j<2;j++){
            if(!wing&&a.u[0]<-.8&&Math.abs(u-1.805)<3.031&&!j)continue;
            k.sash(a,u,.053,.873+j*3.056,Math.min(2.408,a.length/m*.681),1.785,3,
              {c:0x657978,light:0xdcc9aa,lip:.164});
          }
        }
        a.B(0,.064,3.095,a.length+.104,.174,.165,0xd8c3a5);
        if(a.length>11)for(const x of [-1,1])k.down(a,x*(a.length/2-.227),h,.198)
      })
    }
    k.flush()
  }
  sector(name('small court'));
  const c=H.ball.coordinates[0],x=c.reduce((sum,a,i)=>sum+(i?a[0]:0),0)/4,
        z=c.reduce((sum,a,i)=>sum+(i?a[1]:0),0)/4;
  poly(H.ball,.025,0x578478,.063);
  const f=k.frame([x,z],[.99999,.0042]);
  const line=(u,d,w,l,hue=0xd8d5b8)=>f.B(u,d,.089,w,l,.008,hue);
  for(const s of [-1,1]){
    line(0,s*6.493,16.44,.087);line(s*8.17,0,.083,13.012);
    line(0,s*5.752,16.33,.046);line(s*5.28,0,.059,12.89);
    line(s*3.107,0,6.215,.044)
  }
  line(0,0,.063,13.04);
  for(const s of [-1,1]){
    f.post(0,s*6.69,.09,1.098,.053,0x45757a);
    f.post(0,s*6.69,.09,.144,.114,0xa8a9a0)
  }
  // Side net parked at the far edge leaves the court playable on foot.
}
