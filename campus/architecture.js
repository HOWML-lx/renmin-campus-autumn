/* Secondary facades. Roof plans follow the source polygons. Neither the bay
   counts nor the appearance of individual rooms have been surveyed. */
function buildArchitecture({T,data,scene,box,rod,limb,group,poly}){
  const rnd=studyRandom(927389);
  const choose=list=>list[Math.floor(rnd()*list.length)];
  const pieces=[],library={};
  const stone=['#d0c3b2','#d7ccbc','#cbbfb2','#d5caba','#cfc9bb'];
  const warm=['#b98169','#a97360','#a96958','#b87762','#bf8168'];
  const ochre=['#d8c196','#dcc39f','#d1b393','#d0b592','#cbab86'];
  const pale=['#dcd7ce','#cfcac6','#dbd2c7','#dad8d1','#cbc9c8'];
  const tile=['#bcb5a8','#cbc5b4','#beb9b3','#baada4','#c9bfae'];
  const ice=['#dae0e1','#c6cfd8','#d5d9db','#c5cdd1','#b7c7cf'];
  // A single atlas per family. Scale the repetition in metres around corners.
  // Mullions and sills are painted into distant window bays, with deeper reveals
  // and projecting bands modelled separately on the nearer walls.
  function facadePaint(key){
    const rnd=studyRandom(927389+key.codePointAt(0)*key.length);
    const choose=list=>list[Math.floor(rnd()*list.length)];
    const tower=key==='lide'||key==='offices',red=key==='red',lodge=key==='lodge';
    const colors=red?warm:key==='dorm'?ochre:key==='offices'?ice:key==='gym'?tile:tower?stone:pale;
    const c=paper(1152,1024),width=c.canvas.width,height=c.canvas.height;
    const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
    rect(0,0,width,height,red?'#9a6e61':'#b4b0a9');
    const dx=red?14.4:64,dy=red?5.33333:32;
    for(let j=0;j<height/dy;j++)for(let i=-1;i<width/dx;i++){
      const x=(i+(red?j%2*.5:0))*dx,y=j*dy;
      rect(x,y,dx-.61,dy-.54,choose(colors));rect(x,y,dx-.6,.7,'#fff3cd54')
    }
    for(let i=0;i<6;i++)for(let j=0;j<4;j++){
      c.save();c.translate(i*192,j*256);
      const office=key==='offices',gym=key==='gym';
      const ww=office?175:lodge?146:red?98:gym?132:tower?126:103;
      const hh=office?204:gym?98:lodge?112:tower?212:148;
      const x=(192-ww)/2,y=office?22:tower?16:lodge?69:gym?29:45;
      const frame=red?'#dddbd6':tower?'#42474c':lodge?'#685951':'#e4e2dc';
      rect(x-6,y-5,ww+12,hh+12,'#847873');
      rect(x-2,y-2,ww+4,hh+4,frame);
      const tint=c.createLinearGradient(x,y,x+ww*.47,y+hh);
      let tone=choose(tower?['#517499','#6387ad','#697f98','#758fb2','#536980']:
        ['#6c7982','#7c98a4','#839191','#607886','#7b91a7']);
      tint.addColorStop(0,tone);tint.addColorStop(.46,tone);tint.addColorStop(.49,tower?'#426687':'#64747e');
      tint.addColorStop(1,choose(['#354254','#404d4c','#283741','#2e4453']));
      rect(x+2,y+3,ww-4,hh-5,tint);
      if(rnd()<.46&&!gym&&!office){
        const left=rnd()>.45,v=x+ww*(left?.032:.526);
        const curtain=choose(['#cbc2b6bf','#c3bda781','#d7d1bcae','#bcb9a4ac','#ddd6c288']);
        rect(v,y+hh*.26,ww*.45,hh*.703,curtain);
        for(let n=0;n<6;n++)rect(v+n*ww*.072,y+hh*.27,ww*.023,hh*.69,'#41352433')
      }
      if(rnd()>.69){
        rect(x+4,y+6,ww-8,hh*.23,'#2a2c383d');
        for(let v=0;v<3;v++)rect(x+4,y+6+5*v,ww-8,1.2,'#ece8e697')
      }
      rect(x+ww*.49,y,3,hh,frame);
      rect(x,y+hh*.27,ww,3,frame);
      if(tower){rect(x,y+hh*.79,ww,3,frame);rect(x+6,y+4,7,hh-8,'#addaff37')}
      if(gym||lodge)for(const n of [.24,.74])rect(x+ww*n,y,3.4,hh,frame);
      rect(x,y,ww,9,'#10132552');rect(x,y,5,hh,'#10132539');
      rect(x-7,y+hh+9,ww+14,7,'#3c281837');
      rect(x-8,y+hh+3,ww+16,6,'#d1cbc2');
      if(red||key==='dorm'){
        if(rnd()>.48){
          const u=x+(rnd()>.5?2:ww-42);
          rect(u-5,y+hh+23,52,26,'#5640316c');
          rect(u,y+hh+15,42,26,'#d6d2c4');
          rect(u+2,y+hh+17,26,21,'#827e73');
          for(let n=0;n<6;n++)rect(u+2,y+hh+18+n*3.3,26,1.3,'#dbd6c8');
          rect(u-3,y+hh+41,50,3,'#544941')
        }
      }
      c.restore()
    }
    for(let i=0;i<80000;i++)rect(rnd()*width,rnd()*height,1+rnd(),1.3,i%2?'#27363917':'#ffeeda21');
    return c
  }
  function wallAtlas(key){
    if(library[key])return library[key];
    const c=painted('wall-'+key,()=>facadePaint(key));
    const map=paintMap(T,c,true);
    const skin=new T.MeshStandardMaterial({map,roughness:.73,side:T.DoubleSide,vertexColors:true});
    return library[key]=skin
  }
  const specs={
    '891741438':['red',6,3.18], '1499354969':['offices',7,3.26],
    '1396551747':['red',7,3.18], '1449596771':['lodge',19,3.17],
    '967046865':['lide',17,2.94], '967046866':['lide',3,3.21],
    '298031484':['lecture',3,4.1],'524036156':['red',5,3.26],
    '298031504':['dorm',5,3.48],'515297937':['gym',2,4.39],
    '513380872':['lecture',9,3.45],'524104568':['offices',13,2.96],
    '298031465':['lecture',6,3.71], '524042473':['lodge',1,3.36]
  };
  for(const [idx,b]of [...data.blocks,...data.background].entries()){
    if(idx===0||b.authored)continue;
    const k=b.id.slice(4),height=b.height,near=idx<data.blocks.length;
    if(['298031465','513378599','280166018','280166016'].includes(k))continue;
    const [key,floors,spacing]=specs[k]||
       [height>=26?'offices':k==='524104555'?'red':'dorm',Math.round(height/3.72),3.62];
    if(k==='298031466'){
      // Its remaining walls now use modelled bays. Keep the atlas offsets of
      // all subsequent buildings stable, including the distant skyline.
      const ring=b.coords[0];
      for(let edge=0;edge<ring.length-1;edge++){
        const [s,r]=ring[edge],[x,y]=ring[edge+1];
        if(![0,2,4,6,8].includes(edge)&&Math.hypot(s-x,r-y)>=spacing*.62)rnd()
      }
      continue
    }
    const steps=height/floors,ledge=key==='red'?0xb7957b:key==='dorm'?0xc6b99c:0xc5beb2;
    const glass=key==='lide'||key==='offices';
    if(!near){
      group('Distant walls '+idx);
      const form={type:'Polygon',coordinates:b.coords};
      poly(form,b.height,glass?0x9faab5:0xc7b8ad);
      poly(form,.18,0x999598,b.height);
      if(b.east07)continue
    }
    const p=b.coords[0],pos=[],uv=[],tri=[],rgb=[];
    const dir=p.reduce((n,[s,r],k)=>k?n+s*p[k-1][1]-r*p[k-1][0]:n,0)>0?1:-1;
    group(near?'Sills and roof fascia '+idx:'Distant walls '+idx);
    for(let i=1;i<p.length;i++){
      const [s,r]=p[i-1],[s2,r2]=p[i],len=Math.hypot(s2-s,r2-r);
      if(len<.1)continue;
      const ds=(s2-s)/len,dr=(r2-r)/len,nx=-dir*dr,ny=dir*ds,angle=-Math.atan2(dr,ds);
      const along=(u,y,dep,w,h,tone,off=0)=>box(s+u*ds+nx*off,r+u*dr+ny*off,y,w,dep,h,tone,angle);
      if(near||len>20){
        along(len*.5,height-.08,.61,len+.11,.25,ledge);
        along(len*.5,height+.17,.71,len+.14,.139,0x655d57);
        if(near)along(len*.5,.015,.207,len,.643,0x887c74)
      }
      if(len<spacing*.62)continue;
      const count=Math.max(1,Math.round(len/spacing));
      const first=pos.length/3,start=Math.floor(rnd()*6)/6;
      for(let j=0;j<4;j++){
        const u=j===0||j===3?0:1,v=j<2?0:1;
        const light=v?1:.735;
        rgb.push(light,light,light);
        pos.push(r+dr*len*u+ny*.042,height*v,-s-ds*len*u-nx*.042);
        uv.push(start+u*count/6,v*floors/4)
      }
      if(dir>0)tri.push(first,first+1,first+2,first+2,first+3,first);
      else tri.push(first,first+2,first+1,first+2,first,first+3);
      if(!near){
        // Only the top rows read above the classroom and stacks in the
        // long-lens views. Retain their real distance beyond the play area.
        if(len>26&&(k==='513380872'||k==='524104568')){
          for(let j=floors-5;j<floors;j++){
            along(len*.5,j*steps-.13,.38,len,.279,0xa69687,.081);
            along(len*.5,j*steps+.07,.39,len,.124,0xd5cabb,.087)
          }
          if(k==='513380872'){
            for(let j=0;j<=count;j+=2)
              along(j*len/count,height-steps*5,.54,.56,steps*5+.65,0xc1bcb2,.167);
            along(len*.5,height-.704,.62,len,.725,0xc5bab1,.185)
          }else{
            along(len*.5,height-.66,.39,len,.81,0xbdb7b3,.092);
            along(len*.5,height,.72,len*.486,1.12,0xb0aaa7,-4.48)
          }
        }
        continue
      }
      for(let l=1;l<floors;l++){
        if(glass||key==='lecture'||l%3===1){
          along(.5*len,l*steps-.092,.294,len,.142,glass?0xd9cdbb:ledge,.01);
          along(.5*len,l*steps-.143,.214,len,.047,0x877e74,.03)
        }
      }
      if(glass||key==='gym')for(let u=0;u<=count;u+=glass?2:3){
        along(len*u/count,.042,.32,key==='gym'?.52:.35,height-.086,ledge,.008)
      }
      if(key==='lodge'){
        along(.5*len,3.42,.83,len+.18,.242,0xb5a188);
        along(.5*len,3.37,.798,len+.17,.05,0x634f44);
        for(let j=0;j<count;j++)along(len*(j+.5)/count,1.213,.32,2.62,.093,0xbdb5ac)
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setIndex(tri);g.computeVertexNormals();
    const material=wallAtlas(key);
    const obj=new T.Mesh(g,material);
    obj.name=(near?b.name:'Distant mass')+' - facade '+idx;
    obj.receiveShadow=near;scene.add(obj);pieces.push({obj,material})
  }
  // Thin strips of the avenue, pedestrian bridge and sidewalk seen through the gate.
  // Only the background uses the street data. These objects do not extend navigation.
  group('Zhongguancun Street - backdrop');
  for(const {kind,coords}of data.street){
    const road=kind==='primary',path=kind==='footway',bridge=kind==='bridge';
    const grade=road?-.016:path?-.01:5.6;
    eachEdge([coords],(s,r,dx,dy,len)=>{
      const angle=-Math.atan2(dy,dx);
      function section(u,off,y,w,d,h,col){
        box(s+dx*u-dy*off,r+dy*u+dx*off,y,w,d,h,col,angle)
      }
      if(road||path){
        const width=road?14:5.45;
        section(len/2,0,grade-.09,len+.28,width,.09,road?0x767581:0xc5b7ae);
        if(road)for(const offset of [-1.86,1.86]){
          const count=Math.floor(len/8);
          for(let i=0;i<count;i++)section((i+.5)*len/count,offset,grade,3.39,.14,.004,0xefe7ce)
        }
        for(const offset of [-1,1])section(len/2,offset*width/2,grade-.027,len+.12,.19,.096,0xb9afa8)
      }else{
        const n=bridge?1:35;
        for(let k=0;k<n;k++)section((k+.5)*len/n,0,-.28+grade*(k+1)/n,len/n+.02,3.45,.41,0xb6b7b3);
        const posts=Math.ceil(len/1.42);
        for(const side of [-1,1]){
          let last;
          for(let i=0;i<=posts;i++){
            const dist=len*i/posts,y=(bridge?1:i/posts)*grade+.126;
            const a=s+dx*dist-dy*side*1.58,b=r+dy*dist+dx*side*1.58;
            rod(a,b,y,1.14,.057,0x767e88);
            if(bridge&&i%14===0&&side<0)rod(a,b+.75,0,grade,.515,0xa0958b);
            if(last)limb(last,[b,y+1.14,-a],.078,0xc1c4bd);
            last=[b,y+1.14,-a]
          }
        }
      }
    })
  }
  // Joint between the pedestrian opening and the mapped external footway.
  box(-81,-1.43,-.103,24,23.5,.095,0xc3b3a2);
  return {style(color,neutral){for(const {obj,material}of pieces)obj.material=color?material:neutral}}
}
