/* East dormitories and south dining court. Each glazed portal has a
   corresponding cut in the ground storey, a real threshold and a step
   profile shared with the walking camera. Local u goes right, d comes out. */
function courtyardKit(api,H,seed=102590){
  const k=westFabric(api);
  const {T,box,pipe,push,frame,side,shift,sector,poly,skin,sheet,flat,rim,glass,caption,panel,corners}=k;
  const rand=studyRandom(seed),choice=a=>a[Math.floor(rand()*a.length)];
  const bone=0xe4ddcc,nickel=0xb5b6ae,bar=0x475355,teal=0x235549,brass=0xbd9660;
  const normal=f=>Math.abs(f.u[0])>.71?(f.u[0]>0?'N':'S'):(f.u[1]>0?'E':'W');
  const at=(f,value)=>{const i=+(Math.abs(f.u[0])<.71);return (value-f.pt(0,0)[i])/f.u[i]};
  const faceOf=(e)=>({...frame(e.center,e.unit,e.width),u:e.unit});
  const block=Object.fromEntries(H.houses.map(h=>[h.key,h]));
  const entries=key=>H.entries.filter(p=>p.house===key);
  const stepFor=e=>H.steps.find(t=>t.key===e.key);
  const geom=h=>({type:'Polygon',coordinates:h.coords});
  const edgeOf=(h,j)=>{let result;corners(geom(h),(f,i)=>{if(j===i)result=f});return result};
  // Tessellate each panel around cut-outs so that the door recess survives
  // in grey mode, in reflections and in the exported mesh.
  function strip(h,f,i,d,y,height,fn){
    const cut=entries(h.key).filter(p=>p.edge===i).sort((a,b)=>a.offset-b.offset);
    const sub=(a,b,z,t)=>{if(b>a+.001&&t>z+.001)fn((a+b)/2,b-a,z,t-z)};
    const left=-f.length/2,right=-left,head=h.lintel;
    if(!cut.length||y>=head)return sub(left,right,y,y+height);
    let cursor=left;
    for(const p of cut){
      sub(cursor,p.offset-p.opening/2,y,Math.min(head,y+height));
      cursor=p.offset+p.opening/2
    }
    sub(cursor,right,y,Math.min(head,y+height));sub(left,right,head,y+height)
  }
  function stucco(h,f,i,d,y,height,col,stone=null,scale=4.6){
    strip(h,f,i,d,y,height,(u,w,z,t)=>stone?skin(f,u,d,z,w,t,stone,col,scale):flat(f,u,d,z,w,t,col))
  }
  function cap(f,u,d,y,w,h,l,c,edge=c,top=c){
    const a=u-w/2,b=u+w/2,t=y+h,v=d+l,face=sheet('trim').face;
    flat(f,u,v,y,w,h,c);
    for(const x of [a,b])face([f.pt(x,d,y),f.pt(x,v,y),f.pt(x,v,t),f.pt(x,d,t)],edge,null,x===b);
    for(const z of [y,t])face([f.pt(a,d,z),f.pt(b,d,z),f.pt(b,v,z),f.pt(a,v,z)],z===t?top:edge,null,z===t)
  }
  function sash(f,x,d,y,w,h,n=2,opts={}){
    const {c=bone,split=.69,grate=false,mirror=.166+rand()*.199,lip=.129,trim=0x987b69,light=bone,heavy=false}=opts;
    flat(f,x,d-.018,y-.05,w+.106,h+.12,0x594f45);
    glass(f,x,d,y,w,h,n,1,{c,split,mirror,bar:opts.bar||.054,heavy,open:opts.open||0});
    rim(f,x,d+.033,y,w,h,lip,.038,trim,light);
    if(y<9.8||heavy)f.B(x,d+lip+.025,y-.087,w+.199,.188,.076,light);
    if(grate){
      const m=Math.ceil(w/.136);
      for(let j=0;j<=m;j++)flat(f,x+w*(j/m-.5),d+lip+.063,y,.017,h,0x7a7b72);
      for(const t of [.07,.38,.68,.95])flat(f,x,d+lip+.066,y+t*h,w+.08,.021,0x77776d);
      for(const q of [-1,1])f.B(x+q*w/2,d+lip+.042,y,.031,.097,h,0x8d8d80)
    }
  }
  function condenser(f,u,d,y,guard=false){
    const paint=choice([0xe4decd,0xc6c6bc,0xe0ddce,0xd5cdba,0xd4d0c4]),D=d+.415;
    cap(f,u,d,y,.857,.613,.415,paint,0xb0aa9d,0xeae7db);
    flat(f,u+.264,D+.016,y+.392,.179,.054,0x914b38);
    if(guard){
      for(let j=0;j<8;j++)flat(f,u,D+.015,y+.059+.063*j,.782,.04,0x89887c)
    }else{
      const x=u-.111,z=y+.306;
      for(const [r,t,c] of [[.254,.009,0x838478],[.219,.014,0x4a5050],[.064,.019,0xadafa4]]){
        const pts=[];for(let i=0;i<12;i++)pts.push(f.pt(x+r*Math.cos(i*Math.PI/6),D+t,z+r*Math.sin(i*Math.PI/6)));
        sheet('trim').face(pts,c)
      }
      for(let j=-3;j<=3;j++)flat(f,x,D+.024,z+.056*j,2*Math.sqrt(.049-.003136*j*j),.013,0xc1bfb2)
    }
    if(y<11){
      for(const j of [-1,1]){
        f.B(u+j*.31,d+.191,y-.06,.053,.541,.056,0x68695e);
        if(y<5.7)pipe(f.pt(u+j*.31,d,y-.27),f.pt(u+j*.31,d+.371,y-.048),.023,0x747064)
      }
      pipe(f.pt(u+.413,D-.103,y+.143),f.pt(u+.579,d-.07,y+.38),.024,0x998f7b)
    }
  }
  function down(f,x,top,d=.219){
    const c=choice([0xc9c1ac,0xe0d8c6,0xc4b7a3]);
    f.post(x,d,.36,top-.39,.063,c);
    pipe(f.pt(x,d,.411),f.pt(x,d+.213,.17),.067,c);
    for(let z=.82;z<top;z+=3.16)f.B(x,d-.06,z,.164,.277,.047,0x999284)
  }
  function tread(f,t,inset){
    const {width:w,landing:l,top:h,count:n,run,rise}=t;
    const red=t.key==='eastMain';
    const c=red?0xd1ac98:0xb6b3a8;
    f.B(0,(l-inset)/2,.015,w,l+inset,h-.015,0x938f83);
    f.B(0,(l-inset)/2,h-.038,w+.035,l+inset+.039,.044,c);
    for(let i=1;i<=n;i++){
      const v=l+run*(i-.5),z=h-i*rise;
      f.B(0,v,.012,w,run+.015,Math.max(.012,z-.012),0x8e837a);
      if(z>.02)f.B(0,v,z-.041,w+.033,run+.03,.046,c);
      flat(f,0,v-run/2+.012,z+.054,w-.02,.015,0x867971);
      if(i<n)for(let j=0;j<3;j++)f.B(0,v+run/2-.039*j,z+.005,w,.011,.004,0x80796c)
    }
    const cols=Math.ceil(w/.82);
    for(let i=1;i<cols;i++)f.B(w*(i/cols-.5),(l-inset)/2,h+.006,.009,l+inset,.004,0x958a7d)
  }
  // A double leaf and two independent sidelights. The green dining doors
  // and the recessed shop glazing use separate details.
  function gate(f,e,h,{tint=bar,paint=0xada492,sides=false,band=false}={}){
    const w=e.opening,d=.085-e.inset,y=stepFor(e).top,t=h.lintel-y,side=sides?(w-1.81)/2:0;
    rim(f,0,d-.031,y,w-.042,t,e.inset+.023,.096,paint,0xbeb1a0);
    const span=w-2*side-.132;
    f.B(0,d+.042,y-.02,w-.071,.163,.051,nickel);
    glass(f,0,d,y+.074,span,2.11,2,1,{c:tint,heavy:true,mirror:.254,door:true,handles:false,bar:.071});
    if(side)for(const q of [-1,1]){
      const u=q*(w-side)/2;
      glass(f,u,d,y+.068,side-.08,2.126,1,1,{c:tint,mirror:.37,heavy:true});
      f.B(u,d+.049,y,side,.083,.599,tint)
    }
    glass(f,0,d,y+2.248,w-.138,t-2.316,sides?4:2,1,{c:tint,bar:.076,mirror:.18});
    f.B(0,d+.054,y+2.168,w-.121,.107,.098,tint);
    for(const q of [-1,1]){
      const u=q*span/4;
      f.B(u,d+.039,y+.034,span/2-.074,.102,.235,tint);
      const tall=e.key==='boxingMain',mount=tall?.194:.172,elev=tall?.813:.549;
      const base=tall?.898:.845,hue=tall?0xb29b76:brass;
      for(const z of [base+.062,base+elev-.062]){
        pipe(f.pt(q*.119,d,z+y),f.pt(q*.119,d+mount,z+y),.018,hue);
        pipe(f.pt(q*.119,d+.011,z+y),f.pt(q*.119,d+.029,z+y),.039,tint)
      }
      if(tall)f.post(q*.119,d+mount,y+base,elev,.025,hue);
      else f.B(q*.119,d+mount,y+base,.033,.049,elev,hue);
      if(band){
        f.B(u,d+.08,y+.967,span/2-.07,.032,.14,0x922c2c);
        caption(f,'人 大',u,d+.109,y+.976,.303,.117,'#f6ead7')
      }
    }
    const x=-(w/2+.177);
    f.B(x,.151,1.21,.133,.118,.228,0x333330);flat(f,x,.215,1.366,.097,.028,0x82c9b4)
  }
  function signPlate(f,u,d,y,num){
    const c=paper(584,318),title='东风'+num;
    c.fillStyle='#17505a';c.fillRect(0,0,584,318);
    c.strokeStyle='#ccded4';c.lineWidth=7;c.strokeRect(10,10,564,298);
    c.textAlign='center';c.textBaseline='middle';
    c.font='bold 145px "Microsoft YaHei"';c.fillStyle='#f9f7ec';campusType.onBoard(c,'东风',184,138);
    c.font='bold 49px Georgia';campusType.onBoard(c,'Dongfeng',184,248);
    c.beginPath();c.arc(446,159,104,0,2*Math.PI);c.fill();
    c.fillStyle='#923532';c.font='bold 196px Georgia';campusType.onBoard(c,num,445,164);
    f.B(u,d-.032,y-.022,1.23,.069,.706,0x807b6b);panel(f,title,c,u,d+.018,y,1.181,.661)
  }
  function ledge(f,u,d,y,w,deep,h,shade,trim){
    f.B(u,d+deep/2,y,w,deep,h,shade);
    f.B(u,d+deep-.018,y-.028,w+.052,.076,h+.05,trim);
    for(const q of [-1,1])f.B(u+q*w/2,d+deep/2,y-.016,.049,deep,h+.043,trim)
  }
  return {...k,H,block,rand,choice,normal,at,faceOf,entries,stepFor,edgeOf,geom,strip,stucco,cap,sash,
    condenser,down,tread,gate,signPlate,ledge,bone,nickel,bar,teal,brass};
}
function buildHonglou(api){
  const tools=courtyardKit(api,api.data.honglou);
  const {block,entries,sector,tread,faceOf,stepFor}=tools;
  for(const key of Object.keys(block)){
    sector('10 / '+key+' / thresholds');
    for(const e of entries(key))tread(faceOf(e),stepFor(e),e.inset)
  }
  buildEastHalls(tools);
  buildEastDining(tools);
  buildVineGarden(tools);
  tools.flush()
}
