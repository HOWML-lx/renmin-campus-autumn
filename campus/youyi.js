/* Lide and Youyi Road. Outer walls and cuts come from the survey layer.
   Stone reveals, steps, patios and canopies are measured in the same
   tangent / outward / up coordinates as their entry and walking camera. */
function buildYouyi(api){
  const k=courtyardKit(api,api.data.youyi,825823);
  const {H,sector,block,entries,stepFor,faceOf,tread,gate,pipe,rim,flat,glass,caption,cap,ledge,choice}=k;
  const charcoal=0x2a3338,black=0x1c282e,steel=0x98a3a1;
  const cream=0xe0d0b0,smoke=0x766e60,alum=0xb9bcb7;
  function ramp(f,e,t){
    const r=H.ramps.find(g=>g.key===e.key);
    if(!r)return;
    const {length:l,dir:q}=r,{landing:d,top:y}=t,x=q*t.width*.5;
    f.hole([[x,.034],[x+q*l,.034],[x,y+.004]],.102,d-.091,0xb6afa0);
    for(const v of [.175,d-.014]){
      // The north lobby's inside rail terminates against the west jamb.
      const cut=e.key==='studyHall'&&v<.2?.511/l:0;
      const start=x+q*l*cut,h0=y*(1-cut)+.041*cut;
      for(const z of [.647,.918])pipe(f.pt(start,v,h0+z),f.pt(x+q*l,v,z+.041),.031,0xb4b8b2);
      const n=Math.ceil(l*(1-cut)/1.13);
      for(let j=0;j<=n;j++){
        const p=cut+(1-cut)*j/n,a=x+q*l*p,b=y*(1-p)+.041*p;
        f.post(a,v,b,.924,.031,steel);f.post(a,v,b,.069,.079,0x767b78)
      }
      for(const [u,z]of [[start,h0],[x+q*l,.041]])pipe(f.pt(u,v,z+.643),f.pt(u,v,z+.914),.031,alum)
    }
    for(let j=.34;j<l-.06;j+=.274)f.B(x+q*j,d/2+.04,y*(1-j/l)+.035*j/l,.043,d-.257,.007,0x827e72)
  }
  // The wide lobbies have three bays. Central double leaves and two
  // independently framed side doors sit behind the outer cladding line.
  function lobby(f,e,h,t){
    const z=t.top,w=e.opening,d=.082-e.inset,height=h.lintel-z,slate=0x686457;
    rim(f,0,d-.047,z,w-.026,height,e.inset+.18,.099,slate,0xbbaf9a);
    const pitch=(w-.12)/3;
    for(let i=-1;i<=1;i++){
      const x=i*pitch;
      glass(f,x,d,z+.063,pitch-.051,2.401,2,1,{door:true,heavy:true,c:charcoal,mirror:.372,bar:.064,handles:false});
      for(const q of [-1,1]){
        f.B(x+q*.147,d+.139,z+.657,.043,.051,1.103,alum);
        for(const a of [.722,1.697])f.B(x+q*.147,d+.087,z+a,.046,.14,.039,steel)
      }
      f.B(x,d+.072,z+.921,pitch-.054,.026,.106,0x9e3631);
      for(const q of [-1,1])caption(f,'中国人民大学',x+q*.26*pitch,d+.094,z+.93,.46,.081,'#f6e9d6');
      f.B(x,d+.063,z,pitch-.03,.096,.122,steel);
      glass(f,x,d,z+2.534,pitch-.064,height-2.566,2,1,{heavy:true,mirror:.29,bar:.061,c:black});
      f.B(x,d+.088,z+2.432,pitch,.15,.184,0x3c4545)
    }
    for(const q of [-1,1]){
      const x=q*(w/2+.176);
      f.B(x,.182,z,.266,.298,height,0x7e776b);
      if(e.key==='studyHall')continue;
      f.B(x,.356,z+1.23,.167,.09,.328,black);
      flat(f,x,.406,z+1.46,.128,.023,0x9ce4b0)
    }
  }
  function hood(f,e,t,a){
    const {width:w,depth:d,y}=a;
    const dark=['dormLide','studyHall','np','ic','one','growth'].includes(e.key);
    const edge=dark?charcoal:e.key==='two'?0xdedbd0:0xbcb4a0;
    const deep=dark?black:0x958a79;
    const lower=y-.23;
    ledge(f,0,.02,lower,w,d,.214,deep,edge);
    f.B(0,d+.048,lower+.207,w+.14,.09,.059,dark?0x525a59:0xe1dac9);
    f.B(0,.5*d,lower-.041,w-.294,d-.249,.056,dark?0x49463c:0xc8beae);
    for(let j=0;j<Math.floor(w/1.38);j++){
      const x=(j+.5)*w/Math.floor(w/1.38)-w*.5;
      f.B(x,d*.74,lower-.069,.178,.178,.042,0xfce2ad);
      f.B(x,d*.5,y-.013,.055,d,.037,edge)
    }
    for(const q of [-1,1]){
      f.B(q*(w*.5-.148),d*.53,lower-.067,.056,d*.83,.063,edge);
      if(dark&&e.key!=='one')pipe(f.pt(q*w*.4,.102,y+.8),f.pt(q*w*.4,d*.771,y-.02),.026,steel)
    }
  }
  function plaque(f,u,y,text,latin,scale=1,back=.291){
    // The back plate sits on the wall or projecting stone jamb. The smaller
    // plaques between a jamb and a window keep the same border proportions.
    const w=scale*(text.length*.204+.44),h=.688*scale;
    const rim=Math.min(1,scale),face=back+.114*rim;
    f.B(u,(back+.05)/2,y+.049*rim,w-.085*rim,back-.038,h-.098*rim,0x493a32);
    cap(f,u,back,y,w,h,face-back,0x77382b,0x543226,0xd1b783);
    flat(f,u,face+.008,y+.025*scale,w-.057*rim,.638*scale,0x953d2e);
    caption(f,text,u,face+.028,y+.259*scale,w-.183*rim,.335*scale,'#f8ebd0','KaiTi,"Microsoft YaHei"');
    caption(f,latin,u,face+.031,y+.088*scale,w-.207*rim,.11*scale,'#f0e3c2','Georgia,serif')
  }
  const P=H.garden,[x0,r0]=P.center,[sx,sr]=P.span;
  function height(s,r){
    const l=(s-x0)/sx,b=(r-r0)/sr,k=1-l*l-b*b;
    return k>0?k*k*P.peak:0
  }
  for(const [key,h] of Object.entries(block)){
    sector('11 / '+key+' / thresholds');
    for(const e of entries(key)){
      const t=stepFor(e),f=faceOf(e),aw=H.eaves.find(a=>a.key===e.key);
      tread(f,t,e.inset);ramp(f,e,t);
      if(e.key==='meal')continue; // timber doors beside the eight risers
      if(e.opening>5.2)lobby(f,e,h,t);
      else gate(f,e,h,{tint:e.key==='two'?0x656e71:e.key==='kitchen'?0x614837:charcoal,
                        paint:smoke,sides:e.opening>2.87,band:!['coffee','meal','kitchen','np','minyuan','southShop','two'].includes(e.key)});
      if(e.key==='studyHall')teachingVestibule16(k,f,e,t,aw);
      else if(aw)hood(f,e,t,aw)
    }
  }
  const tools={...k,height,plaque,cream,smoke,alum,steel,charcoal,black};
  buildLide(tools);
  buildYouyiHalls(tools);
  buildDongfengCourt(tools);
  buildLideGarden(tools);
  k.flush();
  return height
}
