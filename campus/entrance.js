/* East gate. The original OSM canopy remains on the plan. The roof and end
   bays here use the local scale check, including the visible depth of the soffit. */
function buildEntrance({T,scene,data,group,push,box,rod,limb,glass}){
  const d=data.dims,[s,r]=d.gate_center,h=d.gate_clear,span=d.gate_shell_span,
      depth=d.gate_shell_depth,fascia=d.gate_fascia;
  const rand=studyRandom(87214);
  const style=[],overlays=[];
  function material(map,c=0xffffff){
    return new T.MeshStandardMaterial({map,color:c,roughness:.796})
  }
  function add(name,geo,mat,x,y,z,angle=0,shadow=true){
    const mesh=new T.Mesh(geo,mat);mesh.position.set(x,y,z);mesh.rotation.y=angle;
    mesh.name=name;mesh.receiveShadow=true;mesh.castShadow=shadow;scene.add(mesh);
    style.push({mesh,mat});return mesh
  }
  // Honed beige stone with half-panel joints and dark reveals under the lintel.
  function limestone(){
  const stone=paper(1024),noise=terrainNoise(9145);
  const img=stone.createImageData(1024,1024);
  for(let y=0;y<1024;y++)for(let x=0;x<1024;x++){
    const q=4*(y*1024+x);
    const n=noise(.009*x,.011*y),m=noise(.04*x,.046*y+n);
    const f=7*n+6*m+12*noise(x*.26,y*.21)+rand()*22-9;
    img.data[q]=231+f;img.data[q+1]=221+f;img.data[q+2]=206+f;img.data[q+3]=255
  }
  stone.putImageData(img,0,0);
  for(let row=0;row<8;row++)for(let j=0;j<4;j++){
    const x=j*256,y=row*128;
    stone.fillStyle=rand()>.47?'#76553c0a':'#fff6d920';stone.fillRect(x,y,256,128);
    stone.fillStyle='#6054489d';stone.fillRect(x,y,256,1.38);stone.fillRect(x,y,1.38,128);
    stone.fillStyle='#fffcedc6';stone.fillRect(x+1.4,y+1.5,255,1.2);stone.fillRect(x+1.4,y+1.5,1.15,127)
  }
  return stone
  }
  const map=paintMap(T,painted('limestone',limestone),true), ashlar=material(map);
  ashlar.bumpMap=map;ashlar.bumpScale=.008;
  function block(name,a,b,y,x,z,height,panel=1.36){
    const g=new T.BoxGeometry(z,height,x),uv=g.attributes.uv;
    for(let i=0;i<uv.count;i++){
      const face=Math.floor(i/4),w=face<2?x:z,l=face===2||face===3?x:height;
      const col=Math.max(1,Math.round(w/panel)),row=Math.max(1,Math.round(l/.66));
      uv.setXY(i,uv.getX(i)*col*.25,uv.getY(i)*row*.125)
    }
    add(name,g,ashlar,b,y+height/2,-a)
  }
  group('Architectural trim - entry');
  block('East gate - estimated lintel',s,r,h,depth,span,fascia);
  box(s,r,h+fascia,.98*depth,span-.18,.07,0xaba091);
  box(s,r,h+fascia+.062,depth-.44,span-.44,.026,0x645e61);
  box(s,r,h-.044,depth-.35,span-8.1,.047,0x7e7163);
  for(const side of [-1,1]){
    const x=r+side*(d.gate_gap/2+.45),wing=r+side*9.45;
    block('East gate - flanking piers',s,wing,0,depth,4.10,h);
    block('East gate - inner supports',s,x,.245,2.10,.90,h-.237);
    box(s,x,0,2.13,.938,.245,0x998c7d);
    box(s,wing,0,depth+.032,4.139,.21,0xa49a90);
    box(s,x,h-.083,2.196,.976,.082,0x9d8c73);
    for(const y of [.268,h-.17])box(s,x,y,2.137,.93,.024,0x806c5a)
  }
  const bays=14,lights=[];
  for(let i=0;i<bays;i++)for(let j=0;j<4;j++){
    const a=s+(j-1.5)*1.066,b=r+(i-(bays-1)*.5)*14.79/bays;
    box(a,b,h-.066,1.055,14.79/bays-.012,.031,0xd2c0ab);
    if((j===1||j===2)&&i%2===0&&Math.abs(Math.abs(b-r)-3.725)>.7){
      rod(a,b,h-.087,.032,.155,0x6b665d);
      rod(a,b,h-.098,.018,.116,0xffefd2);lights.push([a,b])
    }
  }
  const calligraphy=paper(256,1776);
  calligraphy.font='190px STXingkai,华文行楷,KaiTi,STKaiti,SimSun,serif';
  calligraphy.textAlign='center';calligraphy.textBaseline='middle';
  calligraphy.fillStyle='#862b29';
  Array.from('中国人民大学').forEach((c,i)=>campusType.text(calligraphy,c,124,151+290*i));
  const nameplate=campusType.build(T,calligraphy.canvas,.649,4.389);
  const plaque=add('中国人民大学',nameplate.geometry,campusType.metal(T,'东门校名'),
    r-9.45,3.364,-s+depth/2+.016);
  plaque.userData.inscription=nameplate.inscription;overlays.push(plaque);
  // North lodge. Keep all steps, reveals and pilasters out of the travel lane.
  const lodgeS=-54,lodgeR=12.25;
  block('North gate lodge - provisional',lodgeS,lodgeR,0,9,12.75,3.78);
  box(lodgeS,lodgeR,.035,9.047,12.79,.44,0x7c736b);
  for(const [y,x,z,height,tone]of [[3.24,9.23,13.22,.11,0x78604b],
      [3.35,9.79,13.72,.238,0xc1aa8e],[3.588,9.94,13.82,.122,0xe8dfcd],
      [3.71,9.66,13.64,.127,0x988a75]])box(lodgeS,lodgeR,y,x,z,height,tone);
  for(const side of [0,1]){
    const trim=(u,y,depth,width,height,tone,a=0)=>{
      if(side)box(lodgeS+u,5.874-depth*.5-a,y,width,depth,height,tone);
      else box(-49.50+depth*.5+a,lodgeR+u,y,depth,width,height,tone)
    };
    for(let i=side?-1:-2;i<=(side?1:2);i++){
      const u=i*2.11,door=!side&&i===1,w=1.796,y0=door?.147:1.036;
      trim(u,y0-.06,.065,w+.128,2.796-y0,0x56473f);
      trim(u,y0,.092,w,2.65-y0,0x344855);
      trim(u,2.246,.096,w,.396,0x698c9a);
      trim(u-.45,y0,.099,.871,2.214-y0,door?0x31474d:0x506675);
      if(side)glass.lodge(lodgeS+u,5.768,y0,w,2.65-y0,-Math.PI/2,door);
      else glass.lodge(-49.394,lodgeR+u,y0,w,2.65-y0,Math.PI,door);
      for(const o of [-.9,0,.9])trim(u+o,y0,.135,.063,2.73-y0,0xa18b73);
      for(const h of [y0,2.203,2.66])trim(u,h,.131,w+.072,.05,0x9e8972);
      trim(u,y0-.13,door?.48:.21,w+.21,.105,0xceba9d);
      if(door)for(const dir of [-1,1])trim(u+dir*.12,.92,.19,.028,.49,0xb6a486)
    }
  }
  // An unbroken threshold is useful from the portal and the return angle.
  box(-62.08,-1.34,-.013,19.5,22.8,.008,0xb1aba6);
  for(let i=-4;i<=4;i++){
    const x=-72.69+i*1.174,len=10.6-Math.abs(i)*1.47;
    for(const angle of [-.78,.78])box(x,r,.0123,len,.103,.004,0xdfad57,angle)
  }
  // Foliage and the stone occlude part of the plinth. The pole stays visible over the canopy.
  const flag=buildFlag({T,scene,box,rod,group,data});
  return {
    update:flag.update,
    style(color,neutral){
      for(const {mesh,mat} of style)mesh.material=color?mat:neutral;
      for(const m of overlays)m.visible=color;flag.style(color,neutral)
    }
  }
}
function buildFlag({T,scene,box,rod,group,data}){
  group('Motto flagpole');
  const s=.4,r=data.dims.stone_center[1],h=14;
  box(s,r,.04,1.25,1.25,.64,0x8f8476);
  box(s,r,.68,1.14,1.14,.158,0xc1b297);
  rod(s,r,.82,1,.133,0x8c8880);
  rod(s,r,.84,h-.84,.071,0xc2c1bd);
  rod(s,r,h-.31,.265,.084,0x8b8782);
  rod(s,r,h-.021,.075,.112,0xd8b665);
  const cv=paper(900,600);
  cv.fillStyle='#ef1220';cv.fillRect(0,0,900,600);cv.scale(30,30);
  cv.fillStyle='#ffdb0b';
  for(const [x,y,a]of [[5,5,3],[10,2,1],[12,4,1],[12,7,1],[10,9,1]]){
    const start=a===3?-Math.PI*.5:Math.atan2(5-y,5-x);
    cv.beginPath();
    for(let i=0;i<10;i++){const r=a*(i%2?.381966:1),b=start+i*Math.PI*.2;
      cv.lineTo(x+r*Math.cos(b),y+r*Math.sin(b))}
    cv.closePath();cv.fill()
  }
  const w=2.843,v=w*2/3;
  const geom=new T.PlaneGeometry(w,v,38,21),mat=new T.MeshLambertMaterial({
    map:paintMap(T,cv),side:T.DoubleSide,emissive:0x360801});
  const banner=new T.Mesh(geom,mat);banner.name='Flag above the motto stone';
  banner.position.set(r+.069,h-.15,-s);
  banner.receiveShadow=true;scene.add(banner);
  const p=geom.attributes.position,uv=geom.attributes.uv;
  let previous=-1;
  function update(t){
    if(previous===t)return;
    previous=t;
    const gust=weather17.gust(r,-s,t);
    for(let i=0;i<p.count;i++){
      const u=uv.getX(i),down=1-uv.getY(i);
      const a=10*u-4.01*t+1.3*down+.57*Math.sin(t*1.48+2*u)-.726*gust;
      const ripple=.21*Math.sin(a)+.058*Math.sin(a*2.47+.8*t);
      const flutter=.167*Math.sin(-1.49*t+1.08*down+4.18*u);
      p.setXYZ(i,w*u*(.883+.025*Math.cos(a)+.035*gust),
        -down*v-u*(.378-.104*gust)+flutter*u+u*u*.103*Math.cos(a*1.34),
        u*(.911+ripple+.117*Math.sin(2*t+2*down)-.143*gust)+.076*Math.sin(a)*Math.min(1,u*5))
    }
    p.needsUpdate=true;geom.computeVertexNormals()
  }
  update(0);
  return {update,style(paint,neutral){banner.material=paint?mat:neutral}}
}
