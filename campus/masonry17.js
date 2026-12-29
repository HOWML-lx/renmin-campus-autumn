'use strict';
// Architectural fittings. Offline clearance checks generate the per-building
// locations. Keep every child with its own building for visibility and export.
function masonry17(k){
  const {frame,zone17,block17,pipe,flat,skin}=k;
  const silver=0xaeb6b5,ivory=0xdcdacf,pearl=0xece5d6,graphite=0x505756,galv=0x8e9491,
        bronze=0x7d7260,black=0x383f3f,lead=0x6e706e,guard=0xa7a798,ink=0x40565b;
  const rng=studyRandom(17309);
  function stack(f,x,d,y,s=.38){
    f.B(x,d,y,s*2.38,s*2.226,.266,0x9c998d);
    f.post(x,d,y+.259,.65,s,lead);
    f.post(x,d,y+.837,.071,s*1.135,silver);
    f.post(x,d,y+.906,.19,s*.932,black);
    f.post(x,d,y+1.093,.074,s*1.19,ivory);
  }
  function roof([s,r,h,theta,w,l,kind]){
    const a=frame([s,r],[Math.cos(theta),Math.sin(theta)]),hw=w*.5,hl=l*.5;
    block17(a,0,0,w,l,'屋面设备',h+1.51,false);
    // A recessed foundation seats on the surveyed plane even after rounding.
    a.B(0,0,h-.075,w,l,.178,0x747978);
    const z=h+.102;
    if(kind===0){
      // Low strip lights. Crest, ribs and end glazing are distinct solids.
      a.B(0,0,z,w-.147,l-.161,.282,ivory);
      a.B(0,0,z+.279,w-.21,l-.233,.24,0x495b65);
      const n=Math.round(w/.84);
      for(let i=0;i<=n;i++)a.B((i/n-.5)*(w-.15),0,z+.514,.054,l-.119,.064,silver);
      for(const sign of [-1,1])a.B(0,sign*(hl-.084),z+.446,w-.117,.064,.141,ivory);
      a.B(0,0,z+.519,w-.121,.07,.083,lead);
    }else if(kind===1){
      const b=l-.183;
      a.B(0,0,z,w-.147,b,.826,ivory);
      for(const sign of [-1,1]){
        a.B(0,sign*b*.501,z+.169,w-.386,.061,.527,graphite);
        for(let i=0;i<5;i++)a.B(0,sign*(.5*b+.035),z+.192+.11*i,w-.293,.075,.025,guard);
      }
      const n=Math.max(1,Math.floor(w/1.335)),p=Math.min(b*.399,w/n*.382);
      for(let j=0;j<n;j++){
        const x=w*((j+.5)/n-.5);
        a.post(x,0,z+.816,.143,p,lead);a.post(x,0,z+.957,.018,p*.916,black);
        for(let i=-3;i<=3;i++)a.B(x+i*.217*p,0,z+.974,.026,1.837*p*Math.sqrt(1-(.217*i)**2),.018,silver);
        a.post(x,0,z+.992,.035,p*.18,galv);
      }
    }else if(kind===2){
      const n=w>4.7?3:2;
      for(let i=0;i<n;i++)stack(a,(i+.5-n/2)*w/n,0,z,Math.min(.381,hl*.54));
      for(const i of [-1,1])pipe(a.pt(-hw+.32,i*hl*.76,z+.137),a.pt(hw-.32,i*hl*.76,z+.137),.064,silver);
    }else if(kind===3){
      // Utility housings and air intake louvers along the short returns.
      a.B(0,0,z,w-.396,l-.315,1.086,0xb5ab98);
      a.B(0,0,z+1.079,w-.112,l-.07,.164,ivory);
      a.B(0,0,z+1.241,w-.362,l-.279,.042,lead);
      for(const sign of [-1,1]){
        const f=k.side(a.pt(hw*sign-.185*sign,sign*(hl-.17)),a.pt(hw*sign-.185*sign,-sign*(hl-.17)));
        f.B(0,0,z+.192,l-.62,.088,.627,graphite);
        for(let i=0;i<6;i++)flat(f,0,.046,z+.23+.094*i,l-.609,.032,silver);
      }
    }else{
      const n=Math.round(w/1.01);
      for(let i=0;i<n;i++){
        const x=w*((i+.5)/n-.5);
        a.B(x,0,z,w/n-.163,l-.213,.183,bronze);
        a.B(x,0,z+.181,w/n-.182,l-.263,.782,0xbec0b9);
        a.B(x,0,z+.942,w/n-.137,l-.201,.065,pearl);
        flat(a,x,hl-.123,z+.271,w/n-.258,.529,graphite);
        for(let j=0;j<5;j++)flat(a,x,hl-.119,z+.312+j*.096,w/n-.255,.031,silver);
      }
      pipe(a.pt(-hw+.126,0,z+1.071),a.pt(hw-.126,0,z+1.071),.064,silver);
    }
  }
  function drain(f,h){
    // Stand clear of the elbow at ankle height and the wider hopper at the eave.
    block17(f,0,.175,.147,.364,'落水管',h+.06);
    const paint=rng()<.47?0xb6b3a6:0x969896;
    f.post(0,.184,.445,h-.445,.056,paint);
    for(let y=.689;y<h-.2;y+=3.37){
      f.B(0,.081,y,.079,.286,.063,galv);
      f.post(0,.184,y-.01,.072,.071,lead);
    }
    f.B(0,.104,h-.19,.232,.331,.245,paint);
    f.B(0,.142,h+.027,.286,.39,.046,ivory);
    pipe(f.pt(0,.184,.464),f.pt(0,.288,.294),.056,paint);
    f.post(0,.288,.178,.123,.056,paint);
    f.post(0,.288,.175,.026,.064,lead);
  }
  // Folded supports, compressor cabinet, fan grille and supply conduit.
  function condenser(f,y){
    block17(f,0,.303,.942,.682,'外机',y+.678,false);
    const c=rng()<.5?0xd4d1c1:0xc8cbc5,d=.382;
    f.B(0,d,y+.043,.84,.412,.548,c);
    f.B(0,d,y+.577,.862,.442,.042,ivory);
    f.B(0,d,y+.023,.857,.437,.043,galv);
    for(const x of [-.304,.304]){
      f.B(x,.219,y-.012,.053,.729,.052,lead);
      f.B(x,.041,y-.232,.045,.177,.495,lead);
      pipe(f.pt(x,.096,y-.177),f.pt(x,.46,y+.011),.017,galv);
    }
    // Disc and the lip are short extrusions normal to the façade.
    pipe(f.pt(-.123,.576,y+.322),f.pt(-.123,.61,y+.322),.221,0x8c8f89);
    pipe(f.pt(-.123,.61,y+.322),f.pt(-.123,.621,y+.322),.197,0x515b58);
    for(let j=-4;j<=4;j++){
      const dy=.042*j;
      flat(f,-.123,.624,y+.321+dy,2*Math.sqrt(.042-dy*dy),.013,silver);
    }
    f.B(.251,.597,y+.404,.177,.04,.093,0x546c74);
    flat(f,.25,.622,y+.434,.132,.019,ivory);
    pipe(f.pt(.324,.317,y+.114),f.pt(.45,.168,y+.149),.026,ivory);
    pipe(f.pt(.45,.168,y+.15),f.pt(.45,-.054,y+.376),.026,ivory);
  }
  for(const [name,pads,attachments]of window.CAMPUS_PADS_17){
    zone17(name+' · 屋面与设备',()=>{
      for(const p of pads)roof(p);
      for(const [x,r,c,s,z,type] of attachments){
        const f=frame([x,r],[c,s]);
        if(type)condenser(f,z);else drain(f,z);
      }
    });
  }
}
