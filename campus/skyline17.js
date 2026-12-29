'use strict';
// Drawn only in the external context. Instances are binned so that the entire
// neighbourhood does not have to be submitted when looking out through a gate.
function skyline17(T,scene){
  const rows=window.CAMPUS_RIM_17;
  if(!rows)return ()=>{};
  const groups=new Map(),root=new T.Group();
  root.name='17 / 中关村街景';root.userData.transient=true;scene.add(root);
  let here;
  function local(s,r,a,ground=false){
    const cs=Math.cos(a),sn=Math.sin(a);
    const key=(Math.floor(s/385)+13)*512+Math.floor(r/385)*2+Number(ground);
    if(!groups.has(key))groups.set(key,{data:[],ground,minX:s,minZ:r,maxX:s,maxZ:r});
    here=groups.get(key);
    here.minX=Math.min(s,here.minX);here.minZ=Math.min(r,here.minZ);
    here.maxX=Math.max(s,here.maxX);here.maxZ=Math.max(r,here.maxZ);
    return (x,d,y,w,l,h,t)=>here.data.push([r+sn*x+cs*d,y+h*.5,-s-cs*x+sn*d,l,h,w,-a,t]);
  }
  const roof=0x858581,white=0xd7d1c2,stone=0xb4afa3,glass=0x506378,metal=0x8a918e,shade=0x3f5055;
  for(const [s,r,a,w,d,h,type] of rows.roofs){
    const B=local(s,r,a);
    if(type===1||type===3){
      B(0,0,h-.093,w+.15,d+.15,.288,metal);
      const m=type===3?3:2;
      for(let i=0;i<m;i++){
        const x=w*((i+.5)/m-.5);
        B(x,0,h+.195,w/m-.16,d,.497,0x566169);
        B(x,0,h+.681,w/m-.08,d+.02,.197,stone);
        B(x,0,h+.875,w/m*.654,d*.776,.055,shade);
        B(x,0,h+.928,.086,d*.805,.062,metal);
      }
    }else{
      const height=Math.min(3.986,Math.max(1.06,w*.32));
      B(0,0,h-.105,w,d,height+.105,type===2?0x9c8d80:stone);
      B(0,0,h+height,w+.29,d+.29,.231,white);
      B(0,0,h+height+.23,w-.182,d-.19,.069,roof);
      for(const i of [-1,1])B(0,d*.5*i,h+.28*height,.72*w,.085,.42*height,shade);
      if(type===4){
        B(w*.223,0,h+height+.27,.138,.138,2.94,0x6a7474);
        B(w*.223,0,h+height+1.566,1.31,.091,.103,metal);
      }
    }
  }
  for(const [s,r,a,w,h,type] of rows.corners){
    const B=local(s,r,a);
    B(0,.01,h-.179,w+.131,.38,.357,type===2?stone:white);
    if(h>15){
      B(0,.129,h-1.285,w-.36,.412,.182,stone);
      if(type===1&&h>32)for(const u of [-1,1])B(u*(.5*w-.503),.106,.163,.63,.401,h-1.439,white);
    }
  }
  for(const [s,r,a,w,h,type] of rows.shops){
    const B=local(s,r,a,true),end=Math.min(w*.46,30);
    const t=[0x4c5755,0x804841,0x3d5a59,0x576d81,0x8a6c59,0x767470][type];
    B(0,.027,.014,end*2,.215,3.56,shade);
    B(0,.438,3.217,end*2+.571,1.38,.281,stone);
    B(0,.246,3.511,end*2+.154,.491,.664,t);
    const count=Math.max(4,Math.ceil(2*end/4.92));
    for(let i=0;i<count;i++){
      const x=end*(2*(i+.5)/count-1),l=end*2/count;
      B(x,.154,.339,l-.177,.09,2.504,i%3?glass:0x6b7574);
      B(x-l*.5,.103,.026,.277,.55,3.213,metal);
      B(x,.227,.293,.113,.189,2.839,shade);
      B(x,.25,2.284,l-.13,.18,.106,metal);
      if(i%4===1)B(x,.881,2.913,l-.1,1.683,.284,t);
    }
  }
  for(const [s,r,a,h]of rows.lights){
    const B=local(s,r,a,true);
    B(0,0,-.074,.154,.164,h,metal);B(0,0,.02,.228,.243,.651,shade);
    B(0,-.77,h-.192,.12,1.733,.141,metal);B(0,-1.71,h-.233,.462,.984,.197,white);
  }
  for(const [s,r,a,w]of rows.marks){
    const B=local(s,r,a,true);
    B(0,0,-.016,6.01,.153,.012,0xdcc598);
    if(w>13)for(const i of [-1,1])B(0,w*.226*i,-.014,3.901,.152,.011,0xe1dbcd);
  }
  for(const [s,r,a,j]of rows.cars){
    const B=local(s,r,a,true),paint=[0xd9d8cb,0x3f525b,0x648789,0x7b4a41,0xb2ada5,0x444b4d,0xece8df][j];
    B(0,0,.071,4.158,1.786,.493,0x292d2c);B(0,0,.32,4.399,1.873,.602,paint);
    B(0,0,.884,2.627,1.665,.561,shade);B(0,0,1.411,2.316,1.611,.146,paint);
    B(.079,0,.902,.132,1.692,.517,paint);
  }
  const geometry=new T.BoxGeometry(),surface=new T.MeshLambertMaterial(),tint=new T.Color();
  const v=new T.Vector3(),dim=new T.Vector3(),q=new T.Quaternion(),m=new T.Matrix4(),up=new T.Vector3(0,1,0);
  for(const [key,chunk] of groups){
    const o=chunk.mesh=new T.InstancedMesh(geometry,surface,chunk.data.length);
    chunk.data.forEach(([r,y,z,x,h,d,a,tone],i)=>{
      o.setMatrixAt(i,m.compose(v.set(r,y,z),q.setFromAxisAngle(up,a),dim.set(x,h,d)));
      o.setColorAt(i,tint.set(tone));
    });
    delete chunk.data;
    o.name='17 / 外街 '+key;o.userData.transient=true;o.renderOrder=4;
    o.receiveShadow=true;o.computeBoundingSphere();root.add(o);
  }
  return (on,s,r,y,limit)=>{
    root.visible=on;
    if(!on)return;
    for(const q of groups.values()){
      const u=Math.max(q.minX-s,0,s-q.maxX),d=Math.max(q.minZ-r,0,r-q.maxZ);
      const l=Math.min(limit+62,(q.ground?265:441)+y*3.2);
      q.mesh.visible=u*u+d*d<l*l;
    }
  }
}
