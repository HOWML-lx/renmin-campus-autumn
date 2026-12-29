/* 12. Mingzhi Road. The metre-space survey, pedestrian clearances and flight
   envelopes share a local frame. The west and east faces of each
   wing are built independently of the photograph used for its entrance. */
function architecturalKit(api,H,seed){
  const k=courtyardKit(api,H,seed);
  const {side,faceOf,geom,sector,poly,stepFor,glass,flat,rim,pipe,skin,sheet,caption,cap}=k;
  const granite=0xc6c2b8,edge=0xeee5d1,steel=0x929c9e,dark=0x323e41,
        oxide=0x285449,shadow=0x4c4e4b,fawn=0xc8bba4;
  const fonts={brush:'KaiTi,"STKaiti",serif',thin:'SimSun,serif',sans:'"Microsoft YaHei",sans-serif'};
  const frames=Object.fromEntries(Object.entries(H.frames).map(([key,record])=>[key,faceOf(record)]));
  const entry=key=>H.entries.find(e=>e.key===key);
  function elevation(f,x,d,y,z){return side(f.pt(x,d),f.pt(y,z))}
  function extent(f,start,end,delta=0){return elevation(f,start,delta,end,delta)}
  function school(key){return {e:entry(key),f:frames[key],t:stepFor(entry(key))}}
  function shell(key,head,lower){
    const h=k.block[key],outer=geom(h);
    sector(h.name+' '+h.id.replace('/','-'));
    poly(h.podium,head,h.tone);
    const height=lower||h.height;
    if(height>head)poly(outer,height-head,h.tone,head);
    if(h.high)poly(h.high,h.height-height,h.tone,height);
    if(key!=='club'){
      poly(h.high||outer,.115,0x85867e,h.height);
      if(h.high)poly(outer,.086,0x969487,lower)
    }
    return h
  }
  // A line of dimensional lettering with independent posts, laid out on the
  // same local face as its metal backing. campusType extrudes the outlines.
  function raised(f,word,x,d,y,width,height,tone,face='brush'){
    return caption(f,word,x,d,y,width,height,tone,fonts[face]||face)
  }
  function seal(f,name,x,d,y,w,ink='#9f2536',bg='#f1ecde'){
    const ctx=paper(512);
    campusType.seal(ctx,ink,bg,0,0,512);
    return k.panel(f,name,ctx,x,d,y,w,w)
  }
  function roofUnit(f,x,z,base,w,l,height,vents=0,paint=0xa7a598){
    f.B(x,z,base,w,l,height,paint);
    f.B(x,z,base+height-.09,w+.42,l+.42,.16,0xd5d0c0);
    f.B(x,z,base+height+.07,w-.22,l-.22,.06,0x898b82);
    const steps=Math.max(1,Math.floor(w/1.42));
    for(let j=0;j<vents;j++){
      const u=x+w*((j+.5)/vents-.5),t=base+height*.27;
      f.B(u,z+l/2,t,Math.min(1.01,w/steps*.63),.107,height*.51,0x5e645f);
      for(let i=1;i<=6;i++)f.B(u,z+l/2+.071,t+height*.071*i,Math.min(1.02,w/steps*.66),.082,.052,0x999d95)
    }
  }
  function chill(f,x,d,y,w,l,n){
    f.B(x,d,y,w+.24,l+.24,.18,0x8e8e83);
    f.B(x,d,y+.18,w,l,.88,0xc6c6b8);
    f.B(x,d,y+.32,w+.022,l+.02,.58,0x7b8382);
    for(let j=0;j<n;j++){
      const u=x+w*((j+.5)/n-.5);
      f.post(u,d,y+1.06,.13,.47,steel);f.post(u,d,y+1.19,.033,.39,0x4a5354);
      for(let i=-3;i<=3;i++)f.B(u+.088*i,d,y+1.23,.022,2*Math.sqrt(.15-(.088*i)**2),.017,0x929997)
    }
  }
  function rail(f,x0,y0,x1,y1,d,tone=0x747b78,space=1.38,foot=true){
    const n=Math.ceil(Math.abs(x1-x0)/space);
    for(let i=0;i<=n;i++){
      const u=x0+(x1-x0)*i/n;
      f.post(u,d,y0+(y1-y0)*i/n,.943,.025,tone);
      if(foot)f.post(u,d,y0+(y1-y0)*i/n,.071,.065,0x737875)
    }
    for(const h of [.32,.59,.94])pipe(f.pt(x0,d,y0+h),f.pt(x1,d,y1+h),h>.8?.035:.016,tone)
  }
  function doorSet(f,u,d,y,w,h,n=2,c=oxide,tint=.281,opt={}){
    const trans=opt.beam||2.286;
    glass(f,u,d,y+.04,w,trans-.038,n,1,{heavy:true,c,door:true,bar:.089,mirror:tint,handles:false});
    if(h-trans>.08)glass(f,u,d,y+trans+.017,w,h-trans-.011,n,1,{heavy:true,c,bar:.087,mirror:tint});
    if(opt.panel){
      f.B(u,d+.117,y+trans-.082,w+.071,.064,.189,c);
      f.B(u,d+.1,y+h-.333,w+.099,.092,.357,c);
      for(let i=0;i<=n;i++){
        const x=u+w*(i/n-.5);
        f.B(x,d+.128,y+.035,.131,.101,h-.074,c);
        flat(f,x+.049,d+.184,y+.056,.017,h-.097,0x618174)
      }
      for(let i=0;i<n;i++){
        const x=u+w*((i+.5)/n-.5);
        f.B(x,d+.115,y+.031,w/n-.04,.111,.379,c);
        f.B(x,d+.117,y+trans-.234,w/n-.04,.129,.216,c)
      }
    }
    f.B(u,d+.056,y+trans-.057,w+.054,.16,.115,c);
    f.B(u,d+.06,y+.01,w+.023,.31,.041,0xaea99c);
    for(let i=0;i<n;i++){
      const a=u+w*((i+.5)/n-.5),p=a+w/n*(i%2?-.357:.357);
      f.B(a,d+.045,y+.051,w/n-.062,.143,.19,c);
      if(opt.band)f.B(a,d+.068,y+1.12,w/n-.045,.06,.084,0x992e2a);
      if(opt.cross)f.B(a,d+.068,y+.799,w/n-.04,.11,.053,c);
      f.post(p,d+.214,y+.764,.85,.022,opt.handle||0xc2b498);
      for(const top of [.799,1.575])pipe(f.pt(p,d+.064,y+top),f.pt(p,d+.222,y+top),.022,0x8d8269)
    }
  }
  function canopyLight(f,x,d,y,r=.174){
    f.post(x,d,y-.052,.053,r+.054,0x777b75);
    f.post(x,d,y-.074,.026,r,0xffedbe)
  }
  function apron(key,railSides=true,c=granite){
    const {f,t,e}=school(key),w=t.width/2,v=t.landing,y=t.top,a=t.advance;
    k.tread(f,t,e.inset);
    for(const sign of [-1,1]){
      const u=sign*(w+.088);
      const flank=side(f.pt(u,0),f.pt(u,1)),x=newX=>newX-.5;
      if(!(key==='labDoor'&&sign<0)){
        f.B(u,v*.5,.015,.217,v,y+.169,c);
        f.B(u,v*.5,y+.18,.252,v+.03,.074,edge)
      }
      flank.hole([[x(v),.014],[x(v+a),.014],[x(v+a),.165],[x(v),y+.18]],-.115,.23,c);
      flank.span(x(v),y+.199,x(v+a),.195,0,.07,.247,edge);
      if(railSides&&(!Array.isArray(railSides)||railSides.includes(sign))){
        rail(flank,x(v),y+.213,x(v+a),.23,0,0x828785);
        if(v>.52)rail(flank,x(.115),y+.213,x(v),y+.213,0,0x828785)
      }
    }
    return {f,t,e}
  }
  // Local stone joints, returns and shade above the green ribbon windows.
  function course(f,x,d,y,w,h,l=.91,c=0x918e82){
    const n=Math.ceil(w/l);
    for(let i=1;i<n;i++)flat(f,x+w*(i/n-.5),d,y,.016,h,c)
  }
  function ribbon(f,x,d,y,w,h,n,opts={}){
    if(w<.222)return;
    const {lip=.247,tone=0xaca791,trim=0x444e50,split=.793,mirror=.343}=opts;
    glass(f,x,d,y,w,h,Math.max(n,1),1,{split,c:trim,bar:opts.bar||.078,mirror,heavy:!!opts.heavy,continuous:!!opts.continuous});
    rim(f,x,d+.027,y,w,h,lip,.056,tone,0xc6c1b1);
    f.B(x,d+lip*.51,y-.117,w+.165,lip+.16,.113,0xbfbaa9);
    f.B(x,d+lip*.5,y+h,w+.186,lip+.096,.13,0x575953)
  }
  function shadeBand(f,x,d,y,w,h,depth=.164,style='pearl',hue=0xffffff){
    cap(f,x,d-depth,y,w,h,depth,granite,0x968f7e,0xd5d1c3);
    skin(f,x,d+.008,y,w,h,style,hue);
    flat(f,x,d+.012,y,w,.034,0x938b7e)
  }
  Object.assign(k,{frames,entry,elevation,extent,school,shell,raised,seal,roofUnit,chill,rail,
    doorSet,apron,course,ribbon,shadeBand,canopyLight,edge,steel,dark,oxide,granite,shadow,fawn});
  return k
}
function buildArts(api){
  const k=architecturalKit(api,api.data.arts,123710);
  createArtsCourt(k);
  createRotunda(k);
  createScienceArcade(k);
  createMingzhiHall(k);
  createMemorials(k);
  createArtsGarden(k);
  k.flush()
}
