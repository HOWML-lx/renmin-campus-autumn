/* The south eaves and four slim windows are visible in the foundation
   photograph. Rear courtyards use the mapped notches, with no reflected
   copy of the white entrance on the Huixian Road frontage. */
function alumniGables(k,b){
  const {H,name,sector,side,frames,flat,cap,sash,skin,glass,shadeBand,pipe,choice,rand}=k;
  const f=frames.returnDoor,E=k.entry('returnDoor'),z=b.height,dark=0x133e34,
        tea=0x9d754e,ivory=0xeee7d5,ledge=0xc4baa7,clay=0xa95c46,edge=0x536658;
  k.shell(b,k.geom(b),b.rearEave);
  k.poly(b.upper,z-b.rearEave,b.tone,b.rearEave);
  sector(name('Alumni / old transverse brick wings'));
  function grilles(g,x,y,w=1.33){
    const d=.682;
    k.condenser(g,x,.127,y+.069);
    for(let j=0;j<6;j++)flat(g,x,d,y+.026+.139*j,w,.063,tea);
    for(const s of [-1,1]){
      const u=x+s*(w*.5-.02);
      g.B(u,.364,y,.049,.704,.79,0x9b744d);
      g.B(u,d,y,.042,.043,.781,0xb48855)
    }
    for(const h of [y,y+.724])g.B(x,d-.013,h,w+.07,.07,.063,0xc6a16a)
  }
  function bands(g,street=false,z=b.height){
    const w=g.length;
    k.streetWall(g,b,z,'clay',0xffece4,.064,.035,3.096);
    k.streetWall(g,b,.944,'pearl',0xefe2cb,.117,.027,3.417);
    for(const [y,h]of [[.934,.098],[3.914,.083],[z-.217,.179]]){
      if(y<1&&street){
        for(const s of [-1,1]){
          const space=w/2-2.33;
          f.B(s*(2.33+space/2),.155,y,space,.184,h,ledge)
        }
      }else g.B(0,.084,y,w+.027,.247,h,y>6?0x965743:ledge)
    }
    g.B(0,.119,z-.071,w+.096,.339,.108,0x667565)
  }
  const [south,central,nRear,nWest]=H.alumni.wings.map(([a,b,d])=>side(a,b));
  bands(south,true);
  // Window leaves with tinted transoms, projecting drip strips, iron boxes.
  function bay(g,u,i,street=false,width=1.877){
    const y=i?(street?4.409:4.653):1.178,h=i?(street?1.638:1.747):1.775;
    const w=street?1.749:width;
    g.B(u,.12,y+h-.014,w+.162,.206,.119,0x815143);
    sash(g,u,.139,y,w,h,2,{c:dark,bar:.069,split:.682,lip:.094,light:ledge,trim:0x824d3d,
                          mirror:.154+rand()*.211,heavy:street});
    g.B(u,.241,y-.083,w+.228,.197,.082,ledge);
    for(let j=-3;j<=3;j++)flat(g,u+j*(w+.072)/7,.227,y+h+.01,.016,.141,0xb88062);
    if(!street&&rand()>.661)grilles(g,u,y-1.044)
  }
  const distances=[3.763,6.858,9.378,11.883,14.469,16.955];
  for(const s of [-1,1]){
    for(let i=0;i<2;i++)for(let x of distances)bay(f,x*s,i,true);
    for(let x of [3.775,9.361,14.461])grilles(f,s*x,3.671);
    for(let x of [6.858,11.883])grilles(f,s*x,.194);
    for(let x of [5.238,10.63,15.872]){
      f.B(s*x,.14,1.006,.238,.26,z-1.007,0xb26b4f);
      skin(f,s*x,.279,1.016,.237,z-1.062,'clay',0xffede0,3.11)
    }
    for(let x of [5.395,15.718])k.down(f,s*x,7.456,.267);
    f.B(s*1.711,.369,.035,.773,.711,3.503,ivory);
    f.B(s*1.733,.461,.058,.535,.811,.404,0xd7d1bc);
    f.B(s*1.467,.811,.283,.086,.152,3.049,0xe8e2d0)
  }
  k.corners(k.geom(b),g=>{
    if(g.u[0]<-.97&&g.pt(0,0)[1]<152.32)return;
    const head=g.pt(0,0)[1]>193.838,high=head?1:2;
    bands(g,false,head?b.rearEave:z);
    const n=Math.max(1,Math.floor(g.length/3.266));
    for(let i=0;i<n;i++){
      const x=g.length*((i+.5)/n-.5);
      if(head){
        // Huixian Road footage shows the long lower row with a grey roof,
        // while the two original wings retain two-storey red-brick ends.
        const w=Math.min(1.833,g.length/n*.531);
        sash(g,x,.13,1.27,w,2.391,2,{c:dark,split:.684,trim:clay,light:ledge,mirror:.272});
        if(g.length>9)g.B(x,.147,3.756,w+.137,.219,.127,0x96533e)
      }else for(let j=0;j<high;j++){
        bay(g,x,j,false,Math.min(1.748,g.length/n*.521))
      }
    }
    if(g.length>8.191)k.down(g,-g.length/2+.536,head?b.rearEave:z,.234)
  });
  sector(name('Alumni / white entrance gable'));
  const t=k.stepFor(E);
  k.tread(f,t,E.inset);
  k.rim(f,0,-.554,t.top,2.419,2.592,1.088,.091,0xe0decc,0xc6b7a1);
  k.doorSet(f,0,-.467,t.top,2.334,2.536,4,dark,.293,{beam:2.119,handle:0xa9996e});
  for(const a of [-1,1]){
    f.B(a*1.133,-.388,.421,.107,.226,2.571,0x1f4436);
    f.B(a*.605,-.406,t.top+.013,.089,.297,2.141,0x204336);
    for(let j=0;j<7;j++)flat(f,a*(.648+j*.068),-.277,.599,.013,1.833,0x3b664f)
  }
  f.B(0,.386,3.054,4.179,1.323,.277,ivory);
  f.B(0,.414,3.302,4.34,1.371,.083,0xeae7d6);
  for(const x of [-1.256,1.256])k.canopyLight(f,x,.664,3.043,.089);
  f.B(0,.161,3.271,4.178,.631,4.548,ivory);
  f.B(0,.514,3.411,3.598,.189,.805,0xd4d0be);
  for(let j=0;j<7;j++)flat(f,0,.617,3.421+j*.112,3.583,.091,0xf1ebda);
  k.raised(f,'校友之家',0,.727,3.341,3.392,.891,'#49362a','STXingkai,KaiTi,serif');
  for(let j=0;j<4;j++){
    const u=(j-1.5)*.786;
    glass(f,u,.513,4.404,.507,1.672,1,1,{c:dark,heavy:true,split:.683,bar:.062,mirror:.447});
    f.B(u,.554,4.298,.602,.249,.083,0xc9c3b6);
    flat(f,u,.488,6.154,.549,.724,0xdad4c7)
  }
  for(let j=-2;j<=2;j++)f.B(j*.786,.721,4.132,.188,.549,3.257,0xf2eddd);
  for(const s of [-1,1]){
    f.B(s*1.886,.669,3.378,.288,.654,3.709,ivory);
    f.B(s*3.533,.573,6.778,3.279,.816,.36,ivory)
  }
  f.hole([[-5.167,7.086],[5.167,7.086],[0,10.736]],.019,.894,ivory);
  for(const s of [-1,1]){
    f.span(s*5.457,6.926,0,10.846,.973,.221,.294,0x3f6048);
    f.span(s*5.57,7.017,0,10.978,.932,.083,.267,0x859582);
    f.span(s*5.329,6.867,0,10.678,.915,.126,.239,0x5e4d3e);
    const p=f.pt(0,1.044,10.818),v=f.pt(s*5.347,1.053,7.014),r=f.pt(s*5.347,-6.133,7.014),a=f.pt(0,-6.136,10.824);
    k.sheet('trim').face([p,v,r,a],0x65776a,null,s===1);
    for(let j=0;j<13;j++){
      const d=1.037-j*.487;
      k.stretch(f.pt(0,d,10.858),f.pt(s*5.448,d,7.051),.038,.061,edge)
    }
  }
  f.B(0,-2.614,10.804,.197,7.587,.176,0x384b3e);
  for(let [j,title]of ['校友工作办公室','校友会','教育基金会'].entries()){
    const y=2.323-j*.536,x=2.536;
    f.B(x,.179,y,.741,.143,.406,0xf5f2e7);
    flat(f,x,.261,y,.741,.074,0xa03938);
    k.raised(f,title,x,.273,y+.103,.637,.162,'#912638','sans')
  }
  sector(name('Alumni / ridges and connecting roofs'));
  const pitch={ribs:.397,steel:0x52715a,trim:0x394d42,gable:0xb46a50,ribColor:0x818a7e};
  for(const [j,g]of [south,central,nRear,nWest].entries()){
    const w=H.alumni.wings[j][2];
    k.pitch(g,g.length,w,(j>=2?b.rearEave:z)+.067,.549,j===2?2.832:j===3?2.341:3.636,j===2?0x999b8f:0x727b71,pitch)
  }
  // Low ridges run between the east-west transverse wings.
  for(const [x,y,len]of [[588.07,159.47,19.552],[588.81,179.431,14.831]]){
    const a=side([x+.033*len,y+len],[x,y]);
    const southEdge=side(a.pt(-a.length/2,4.181),a.pt(a.length/2,4.181));
    k.pitch(southEdge,len,8.42,z+.163,.32,2.303,0x99a296,{...pitch,hip:.684})
  }
  k.flush()
}
