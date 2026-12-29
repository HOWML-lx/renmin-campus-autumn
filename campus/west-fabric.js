/* Shared masonry for the Mingde complex and the refurbished library district.
   Glazing is behind the projecting reveals. Long runs of stone, mullions and
   corner returns are batched per elevation. All offsets are in metres. */
function westFabric(api){
  const {T,data,frame,mesh,push,poly,group,material,facets,rod,pipe,stretch,box}=api;
  const kerb=new T.MeshStandardMaterial({vertexColors:true,roughness:.91,side:T.DoubleSide});
  kerb.name='16 • pavement returns';
  const Y=data.west,[s0,r0]=Y.origin,[a,b]=Y.axis;
  const rand=studyRandom(711097),take=v=>v[Math.floor(rand()*v.length)];
  const md=(x,z)=>[s0+a*x+b*z,r0+b*x-a*z];
  function side(p,q){
    const l=Math.hypot(q[0]-p[0],q[1]-p[1]);
    const u=[(q[0]-p[0])/l,(q[1]-p[1])/l];
    return {...frame([(p[0]+q[0])/2,(p[1]+q[1])/2],u,l),p,q,u}
  }
  const edge=(x,z,i,j)=>side(md(x,z),md(i,j));
  function shift(f,u,d,w=f.length){return {...frame(f.pt(u,d),f.u,w),u:f.u}}
  const mats=new Map(),sheets=new Map();
  let wing='West';
  const unit=new T.BoxGeometry();
  const granite=0xc7c1b5,cream=0xe3dac7,stone=0xb5ac9d,grout=0x8a8276;
  const claret=0x8c3d32,red=0xa65442,biscuit=0xb56048,copper=0x914736;
  const metal=0x46514f,silver=0xa5a9a3,shadow=0x342d2c;
  function sector(name){wing=name;group(name)}
  function atlas(style){
    if(mats.has(style))return mats.get(style);
    const tag='07 • '+style,brick=style==='kiln'||style==='oxide'||style==='clay'||style==='apricot'||style==='buff',pave=style==='paving'||style==='porphyry';
    const ctx=painted(tag,()=>{
      const w=768,c=paper(w),rng=studyRandom(1798+style.charCodeAt(0)*82+style.length);
      const palettes={
        buff:['#c39d87','#c69983','#bc9883','#bc9683','#c7a38a','#ba937e','#c19881'],
        apricot:['#cd926b','#cb9267','#cb8962','#ce946e','#be8057','#d28f69','#cf9168'],
        clay:['#ae634d','#ac654d','#a35d4c','#a34f36','#b16b52','#af644b','#af6548'],
        kiln:['#a3513d','#a55742','#9b4e3c','#a25241','#a25241','#ae5c47','#a95540'],
        oxide:['#944438','#924131','#8b4036','#9b4e3e','#9a4936','#994b3a'],
        marble:['#d4ccbe','#cac4b8','#d7d0c2','#d2caba','#cfc7ba'],
        pearl:['#bdbdb5','#b7b8b3','#c4c3b9','#b9b7b1','#c6c7c0'],
        mica:['#9b9992','#939590','#a29e96','#989792','#94948d'],
        paving:['#cdc4b8','#bdb6ad','#c1bbae','#c6bfb4','#ccc3b4','#c8beb2'],
        porphyry:['#b98468','#ae785f','#aa785e','#c08c6f','#af7e62'],
        slate:['#70787a','#656e71','#6d787b','#697476','#757c7a'],
        tufa:['#cebca1','#d9caae','#c9bba5','#d3c4a9','#cfbea7'],
        chinaWhite:['#f8f6ee','#eeebe7','#f1efec','#fbf6f0','#efeae7'],
        chinaRose:['#e4b5b4','#dda7aa','#e2acae','#deb0ad','#dba4ab'],
        white:['#f0eadc','#ede8dc','#ede6d7','#e9e4db','#ede8e0'],
        smoke:['#78685c','#756458','#6f5f57','#78675e','#806e61']
      };
      const mosaic=style==='chinaWhite'||style==='chinaRose';
      const colors=palettes[style],rows=mosaic?31:brick?35:style==='porphyry'?22:style==='paving'?8:7;
      const cols=mosaic?31:brick?12:style==='porphyry'?11:style==='paving'?7:5;
      const width=w/cols,h=w/rows;
      c.fillStyle=brick?'#7a4d41':pave?'#837467':'#696967';
      c.fillRect(0,0,w,w);
      for(let j=0;j<rows;j++)for(let i=-1;i<cols;i++){
        const x=i*width+(brick||style==='porphyry'?j%2*.5*width:0),y=j*h;
        c.fillStyle=colors[Math.floor(rng()*colors.length)];
        c.fillRect(x+1.08,y+1.03,width-1.43,h-1.62);
        c.fillStyle=brick?'#ecc29b33':'#fffce94d';
        c.fillRect(x+1.25,y+1.23,width-2,1.62);
        c.fillRect(x+1.25,y+1,1.2,h-2);
        c.fillStyle='#332c261b';c.fillRect(x+1,y+h-1.75,width-.4,1.66);
        if(pave&&rng()>.7){
          c.fillStyle='#7d796f26';c.fillRect(x+3,y+6,1.3,h-15)
        }
      }
      const img=c.getImageData(0,0,w,w),pix=img.data;
      for(let i=0;i<pix.length;i+=4){
        const x=i/4%w,y=Math.floor(i/(w*4)),n=(rng()-.5)*(brick?16:pave?21:18)+
          1.67*Math.cos(x*.034+Math.sin(y*.067))+.84*Math.sin(y*.124+Math.cos(x*.032));
        for(let j=0;j<3;j++)pix[i+j]+=n
      }
      c.putImageData(img,0,0);
      return c
    });
    const m=material(tag,ctx,{vertexColors:true,roughness:brick?.904:.83});
    m.map.anisotropy=8;mats.set(style,m);return m
  }
  function sheet(style){
    const name=wing+' / '+style;
    if(!sheets.has(name))sheets.set(name,{name,style,g:facets()});
    return sheets.get(name).g
  }
  function flush(){
    for(const {name,style,g}of sheets.values()){
      const geo=g.geometry();
      if(!geo.attributes.position?.count){geo.dispose();continue}
      const mat=style==='trim'?new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.73}):atlas(style);
      mesh(name,geo,mat,false)
    }
    sheets.clear()
  }
  function skin(f,u,d,y,w,h,style='kiln',color=0xffffff,repeat=0){
    if(w<.002||h<.002)return;
    const x=u-w*.5,r=u+w*.5,t=y+h;
    const k=repeat||(style==='kiln'||style==='oxide'?3.21:style==='porphyry'?3.13:5.87);
    sheet(style).face([f.pt(x,d,y),f.pt(r,d,y),f.pt(r,d,t),f.pt(x,d,t)],color,
      [[x/k,y/k],[r/k,y/k],[r/k,t/k],[x/k,t/k]])
  }
  function flat(f,u,d,y,w,h,c){
    const x=u-w*.5,r=u+w*.5;
    if(w>0&&h>0)sheet('trim').face([f.pt(x,d,y),f.pt(r,d,y),f.pt(r,d,y+h),f.pt(x,d,y+h)],c)
  }
  // A reveal with four returning surfaces. No back layer is needed.
  function rim(f,u,d,y,w,h,depth,width,tone,bottom=tone){
    const l=u-w*.5,r=u+w*.5,t=y+h,v=d+depth;
    const face=sheet('trim').face;
    for(const a of [l,r]){
      face([f.pt(a,d,y),f.pt(a,v,y),f.pt(a,v,t),f.pt(a,d,t)],tone,null,a===r);
      flat(f,a+Math.sign(a-u)*width/2,v,y,width,h,tone)
    }
    for(const z of [y,t]){
      face([f.pt(l,d,z),f.pt(r,d,z),f.pt(r,v,z),f.pt(l,v,z)],z===y?bottom:tone,null,z>y);
      flat(f,u,v,z===y?y-width:t,w+2*width,width,z===y?bottom:tone)
    }
  }
  // Use individual glass panes with blinds on the lower floors. The upper
  // ribbon windows share larger physical panes and a separate grid of bars.
  function glass(f,u,d,y,w,h,n,m=1,opts={}){
    const {bar=.071,c=metal,mirror=.274,door=false,split=0,open=0,heavy=false}=opts;
    const l=u-w/2,step=w/n,rows=Math.max(1,m),dy=h/rows;
    flat(f,u,d-.012,y-.018,w+.048,h+.049,0x222a2c);
    const units=!door&&h<4.8?Math.min(n,Math.ceil(w/2.52)):n;
    for(let i=0;i<units;i++){
      const tx=l+(i+.5)*w/units;
      if(opts.continuous)f.pane(tx,d,y,w/units-.004,h-.008,true,0,mirror);
      else for(let j=0;j<rows;j++)f.pane(tx,d,y+dy*j,w/units-.004,dy-.007,door&&!j,open&&i===1?open:0,mirror)
    }
    const line=(x,v,b,h,t)=>heavy?f.B(x,d+.037,v,b,.117,h,t):flat(f,x,d+.039,v,b,h,t);
    for(let i=0;i<=n;i++){
      const x=l+i*step;
      line(x,y,bar*(i===0||i===n?1.18:1),h,c);
      if(heavy)flat(f,x+bar*.36,d+.098,y,.016,h,0xb4b6a5);
      if(door&&opts.handles!==false&&i>0&&i<n){
        const handle=x+(i%2===0?-1:1)*step*.36;
        f.B(handle,d+.16,y+.71,.049,.052,1.16,0xd3b781);
        for(const z of [.77,1.81])f.B(handle,d+.116,y+z,.051,.149,.048,c)
      }
    }
    for(let j=0;j<=rows;j++)line(u,y+j*dy-bar*.48,w+.045,bar,c);
    if(split)flat(f,u,d+.048,y+h*split,w,bar*.86,c)
  }
  function windowBay(f,u,y,w,h,opts={}){
    const {d=.072,n=Math.max(2,Math.round(w/1.1)),m=1,c=0x403832,ledge=false,
           shelf=false,stonework=false,depth=.154,lip=.047,split=.709,mirror=.28,shut=false}=opts;
    const x=d+depth;
    glass(f,u,d,y,w,h,n,m,{mirror,split,bar:opts.bar||.061,c,open:shut?.126:0});
    rim(f,u,d+.017,y,w,h,depth,lip,stonework?0xa7a296:0x733c30,stonework?cream:0xb7684f);
    if(ledge)f.B(u,x+.015,y-.101,w+.154,.226,.101,stonework?cream:0xad7f68);
    if(shelf){
      for(let z of [.52,.70,.88])f.B(u,x+.031,y+h*z,w+.025,.277,.108,0xb4b2a6)
    }
  }
  function door(f,u,d,y,w,h,opts={}){
    const {span=w+1.24,depth=2.61,columns=4,header=.35,style='stone',tint=0xa6ada4}=opts;
    const stone=style==='stone',tone=stone?granite:tint;
    glass(f,u,d+.068,y,w,h,columns,1,{c:metal,bar:.097,mirror:.23,heavy:true,door:true});
    f.B(u,d+.16,y+Math.min(h-.42,2.37),w+.19,.181,.129,metal);
    for(const i of [-1,1])f.B(u+i*(w+.274)/2,d+.219,y-.025,.41,.485,h+.454,tone);
    f.B(u,d+.172,y+h,w+.89,.38,header,tone);
    if(depth>0){
      const k=Math.ceil(span/1.27);
      for(let j=0;j<=k;j++)f.B(u-span/2+j*span/k,d+depth/2,y+h+.209,.133,depth+.23,.177,0xb6b2a7);
      f.B(u,d+depth/2,y+h+.38,span+.12,depth,.072,0x738483);
      f.B(u,d+depth,y+h+.27,span+.297,.158,.239,0xbcc0b8);
      for(let i=1;i<=3;i++)f.B(u,d+i*depth/4,y+h+.31,span,.099,.095,0xbab7ae)
    }
  }
  function slab(g,y,style,scale,hue=0xffffff,theta=0,cast=false){
    if(style==='paving'&&y>.013&&y<.105){
      // Exposed returns, including at the cut-out corners of junctions.
      // A paper-thin walk used to show lawn through the kerb at low angles.
      const rim=facets();
      for(const rings of g.type==='MultiPolygon'?g.coordinates:[g.coordinates])
        for(const ring of rings)for(let i=1;i<ring.length;i++){
          const [x,z]=ring[i-1],[s,r]=ring[i];
          if(Math.abs(x-s)+Math.abs(z-r)>.00018)
            rim.face([[x,z,y],[s,r,y],[s,r,-.028],[x,z,-.028]],0xb9b0a4)
        }
      const gR=rim.geometry();
      if(gR.index.count)mesh(wing+' / kerb return',gR,kerb,false)
    }
    const geo=poly(g,0,null,y),p=geo.attributes.position,uv=geo.attributes.uv,cs=[];
    const col=new T.Color(hue),c=Math.cos(theta),s=Math.sin(theta);
    for(let i=0;i<p.count;i++){
      const x=-p.getZ(i),r=p.getX(i);
      uv.setXY(i,(x*c+r*s)/scale,(r*c-x*s)/scale);cs.push(col.r,col.g,col.b)
    }
    geo.setAttribute('color',new T.Float32BufferAttribute(cs,3));
    return mesh(wing+' / '+style,geo,atlas(style),cast)
  }
  function panel(f,name,ctx,u,d,y,w,h,opacity=1){
    const tex=paintMap(T,ctx);
    tex.anisotropy=8;
    const mat=new T.MeshBasicMaterial({map:tex,alphaTest:.33,side:T.FrontSide,
       transparent:opacity<1,opacity,toneMapped:false});
    mat.name=name;
    return f.panel(name,u,d,y,w,h,mat,false,true)
  }
  function caption(f,text,u,d,y,w,h,col='#ece4cc',font='"Microsoft YaHei",sans-serif'){
    const ctx=paper(Math.max(200,Math.ceil(w/h*130)),132);
    ctx.font='bold 96px '+font;
    ctx.textBaseline='middle';ctx.textAlign='center';
    const x=ctx.canvas.width/2;
    campusType.text(ctx,text,x,69,2*x-18,col);
    return panel(f,text,ctx,u,d,y,w,h)
  }
  function placard(f,u,d,y,no,cn,en){
    const ctx=paper(1024,158);
    ctx.fillStyle='#564d43';ctx.textBaseline='middle';ctx.textAlign='center';
    ctx.font='bold 138px Georgia';campusType.text(ctx,no,76,85);
    ctx.fillStyle='#695b49';ctx.font='bold 70px "Microsoft YaHei"';campusType.text(ctx,cn,508,52);
    ctx.font='bold 42px Georgia';campusType.text(ctx,en,508,119,686);
    return panel(f,cn+' · 门楣',ctx,u,d,y,9.6,1.48)
  }
  function corners(g,fn){
    const p=g.coordinates[0];
    let w=0;
    for(let i=1;i<p.length;i++)w+=p[i-1][0]*p[i][1]-p[i-1][1]*p[i][0];
    for(let i=1;i<p.length;i++){
      const f=w>0?side(p[i],p[i-1]):side(p[i-1],p[i]);
      if(f.length>.016)fn(f,i-1)
    }
  }
  function textTile(f,txt,u,d,y,w,h,ink='#f9ead8',col='#792d29'){
    const c=paper(512,170);
    c.fillStyle=col;c.fillRect(0,0,512,170);c.fillStyle=ink;
    c.fillRect(17,13,478,2);c.fillRect(17,155,478,2);
    c.font='bold 71px "Microsoft YaHei",sans-serif';c.textAlign='center';c.textBaseline='middle';
    campusType.onBoard(c,txt,256,90,455);
    f.B(u,d-.032,y-.03,w+.08,.077,h+.06,0x827e72);
    panel(f,txt,c,u,d+.018,y,w,h)
  }
  return {...api,Y,md,edge,side,shift,sector,skin,sheet,rim,flat,glass,windowBay,door,slab,atlas,
      panel,caption,placard,corners,textTile,flush,rand,take,granite,cream,stone,grout,claret,red,biscuit,
      copper,metal,silver,shadow,unit}
}
