'use strict';
// The facade and the walkable step share a station and an outward unit normal.
// Depth is positive towards the street. Heights start at the paved datum.
function academicDetail(api){
  const {T,C,frame,wall,byId,pipe,stretch,facets,mesh,material,push,glass,box,rod,
    group,soft,skin,kiosk,windowBay,condenser,eggshell,zinc,limestone}=api;
  const steel=0xa8afa9, iron=0x47535b, charcoal=0x303943, alabaster=0xe7e2da;
  const random=studyRandom(350409);
  function line(a,b){
    const ds=b[0]-a[0],dr=b[1]-a[1],w=Math.hypot(ds,dr);
    return frame([(a[0]+b[0])/2,(a[1]+b[1])/2],[ds/w,dr/w],w)
  }
  function part(f,lo,hi,out=0){return line(f.pt(lo,out),f.pt(hi,out))}
  function lining(f,key='cream',top=18,start=.015,depth=.026){
    skin(f,key,0,depth,start,f.length,top-start);
    f.B(0,depth+.033,start,f.length,.145,.237,0x8d8582)
  }
  function gutter(f,u,top,d=.248,tone=steel){
    const start=.39;
    f.post(u,d,start,top-start,.061,tone);
    for(let y=.73;y<top;y+=3.18)f.B(u,d-.038,y,.164,.213,.043,iron);
    pipe(f.pt(u,d,start),f.pt(u,d+.2,.157),.063,tone)
  }
  function returnWall(f,u,d,base,h){
    f.B(u,d,base,.19,.15,h,alabaster);
    f.B(u,d+.037,base,.075,.154,h,0xc6c5bd)
  }
  // Hinge at the top edge. Both the pane normal and two diagonal stiles move.
  function vent(f,u,y,w,h,d,open=0,tone=alabaster,reflect=.28){
    f.B(u,d-.037,y-.012,w+.053,.061,h+.015,0x232e32);
    f.pane(u,d+.012,y+.02,w-.045,h-.04,false,open,reflect);
    for(const sign of [-1,1]){
      const a=u+sign*(w/2-.02);
      stretch(f.pt(a,d+open+.031,y+.014),f.pt(a,d+.031,y+h-.012),.047,.051,tone);
      if(open>.13)pipe(f.pt(a,d+.02,y+.116),f.pt(a,d+.61*open,y+.415*h),.013,iron)
    }
    f.B(u,d+.02,y+h-.044,w,.069,.05,tone);
    f.B(u,d+open+.025,y,w,.062,.057,tone)
  }
  function ribbon(f,u,y,w,h,n,mode=1,d=.138){
    const tone=0xd9dad3,step=w/n;
    f.B(u,d-.09,y-.071,w+.181,.118,h+.143,0x64676a);
    const cap=h*.72;
    for(let i=0;i<n;i++){
      const x=u+(i+.5-n*.5)*step;
      f.pane(x,d+.016,y+cap,step-.032,h-cap,false,0,.264);
      let open=0;
      if(mode===2&&i>=1&&i<n-1)open=.273+(i%3)*.025;
      if(mode===1&&random()<.2)open=.107+random()*.24;
      if(open)vent(f,x,y,step,cap,d+.013,open,tone,.39);
      else f.pane(x,d+.014,y,step-.02,cap,false,0,.275);
      f.B(x-step*.5,d+.047,y,.043,.088,h,tone)
    }
    f.B(u+w*.5,d+.048,y,.049,.088,h,tone);
    for(const v of [y,y+cap,y+h])f.B(u,d+.047,v-.027,w+.063,.104,.061,tone);
    f.B(u,d+.019,y-.104,w+.215,.313,.101,0xc1bcb0);
    for(const sign of [-1,1])f.B(u+sign*(w*.5+.07),d*.65,y-.087,.095,d+.148,h+.151,0xdfddd3)
  }
  function curtain(f,u,y,w,h,n,m,d=.177,tone=iron,reflection=.42){
    const span=w/n;
    f.B(u,d-.056,y-.061,w+.124,.099,h+.122,charcoal);
    for(let j=0;j<n;j++){
      const x=u+span*(j+.5-n/2);
      f.pane(x,d+.018,y,span-.022,h,false,0,reflection);
      f.B(x-span*.5,d+.05,y,.052,.081,h,tone)
    }
    f.B(u+w*.5,d+.05,y,.055,.085,h,tone);
    for(let j=0;j<=m;j++)f.B(u,d+.067,y+j*h/m-.031,w+.094,.079,j===0||j===m?.076:.049,tone)
  }
  function glassDoors(f,u,d,y,w,h,finish=steel){
    const pair=w*.596;
    f.B(u,d-.061,y,w+.165,.103,h+.14,0x303838);
    for(const side of [-1,1]){
      const x=u+side*(w+pair)/4;
      f.pane(x,d+.01,y+.11,(w-pair)*.5-.03,h-.11,true,0,.24);
      f.pane(u+side*pair*.25,d+.02,y+.121,pair*.5-.018,h-.116,true,0,.25);
      f.B(u+side*w*.5,d+.06,y,.081,.142,h,finish);
      f.B(u+side*pair*.5,d+.07,y,.068,.128,h,finish);
      f.B(u+side*.031,d+.079,y,.038,.104,2.3,finish);
      f.B(u+side*pair*.25,d+.112,y+.951,pair*.45,.032,.062,0xa03d3c);
      f.B(u+side*pair*.25,d+.116,y+.968,pair*.32,.052,.024,0xfce8d0);
      f.post(u+side*.117,d+.234,y+.713,.774,.022,0xc8b18b);
      for(const v of [.729,1.466])f.B(u+side*.117,d+.181,y+v,.043,.131,.049,0xb5aa96)
    }
    for(const v of [.034,2.339,h])f.B(u,d+.058,y+v,w+.098,.156,.088,finish);
    f.B(u,d+.098,y+.02,w,.152,.121,iron);
    f.B(u,d+.132,y+2.415,.683,.051,.218,0x245949);
    f.B(u,d+.17,y+2.506,.449,.036,.029,0xe1e9ce)
  }
  function plates(f,u,d,y,w,h,words,style='sans'){
    f.B(u,d,y,w,.059,h,0x72685b);
    f.B(u,d+.04,y+.021,w-.044,.027,h-.043,0xe1c692);
    if(words)f.label(words,u,d+.058,y+h*.199,w*.88,h*.61,style);
    for(const k of [-1,1])for(const j of [.12,.88])
      pipe(f.pt(u+k*(w/2-.055),d+.053,y+h*j),f.pt(u+k*(w/2-.055),d+.068,y+h*j),.014,0x9c855f)
  }
  function coveredDoor(f,u,base=.012,w=2.62,d=.208){
    glassDoors(f,u,d,base,w,2.722,0x64726b);
    f.B(u,d+.526,base+2.985,w+.944,1.367,.224,0xd4cec2);
    f.B(u,d+1.178,base+2.95,w+1.018,.16,.291,0x90938e);
    for(const k of [-1,1])pipe(f.pt(u+k*w*.47,d,base+3.7),f.pt(u+k*w*.47,d+1.068,base+3.136),.028,iron)
  }
  function parapet(f,top,color=0xd7cebe,cap=0x808688){
    if(f.length<.24)return;
    f.B(0,-.049,top+.167,f.length+.078,.249,.592,color);
    f.B(0,-.055,top+.759,f.length+.145,.321,.089,cap)
  }
  function perimeter(id){
    const b=byId.get(String(id));
    for(const q of b.parts||[b]){
      const coords=q.coords[0];
      for(let j=1;j<coords.length;j++)parapet(line(coords[j-1],coords[j]),q.height)
    }
  }
  // The repeated rooftop fans are built as a single group. At ground level
  // their silhouette is all that is visible. In flight the guards have depth.
  function heatPump(f,u,d,y,w=1.59,n=1){
    const metal=0xadb3ae;
    f.B(u,d,y,w+.247,w*n+.179,.196,0x746e67);
    f.B(u,d,y+.186,w,w*n,1.235,metal);
    for(let j=0;j<n;j++){
      const v=d+(j+.5-n*.5)*w,rad=w*.374;
      f.post(u,v,y+1.41,.082,rad+.06,0x747979);
      f.post(u,v,y+1.49,.052,rad,0x343d40);
      for(let i=-3;i<=3;i++){
        const r=rad*i/4;
        f.B(u+r,v,y+1.539,.041,Math.sqrt(rad*rad-r*r)*2,.03,0x979d97)
      }
      f.post(u,v,y+1.546,.026,rad*.19,0xb5b5ad)
    }
    for(const k of [-1,1]){
      f.B(u+k*(w*.5+.004),d,y+.412,.044,w*n-.21,.873,0x484f51);
      for(let j=0;j<6;j++)f.B(u+k*(w*.5+.024),d,y+.436+j*.152,.047,w*n-.143,.051,0xb7bcb5)
    }
  }
  function shrub(s,r,h=1.7,width=1.25){
    rod(s,r,.024,.606,.125,0x544635);
    const shape=facets(),rn=studyRandom(Math.round(s*473+166*r));
    const rings=13,n=31,pts=[];
    const colors=[[0x34491f,0x485a2b,0x455824],[0x566b2b,0x51642a,0x596f2c],
      [0x748634,0x6d8030,0x657b31],[0x899544,0x8e9e43,0x819340]];
    for(let j=0;j<=rings;j++){
      const a=j/rings*2.36-.791,q=[];
      for(let i=0;i<n;i++){
        const t=(i+(j%2)*.5)*Math.PI*2/n,rad=width*Math.cos(a)*(.954+.062*rn());
        q.push([s+Math.cos(t)*rad,r+Math.sin(t)*rad,h*(.471+.501*Math.sin(a)+rn()*.025)])
      }
      pts.push(q)
    }
    for(let j=0;j<rings;j++)for(let i=0;i<n;i++){
      const a=pts[j][i],b=pts[j][(i+1)%n],p=pts[j+1][(i+1)%n],q=pts[j+1][i];
      const row=colors[Math.min(3,Math.floor((j+rn()*2)/3.4))],tone=()=>row[Math.floor(rn()*3)];
      shape.face([a,b,p],tone());shape.face([p,q,a],tone());
      for(let k=0;k<4;k++){
        const u=rn(),v=rn(),center=a.map((x,m)=>x+(b[m]-x)*u+(q[m]-x)*v);
        const [x,z,y]=center,t=rn()*6.28,dx=Math.cos(t)*.038,dz=Math.sin(t)*.038;
        shape.face([[x-dx,z-dz,y+.022],[x+dx,z+dz,y+.023],[x+dz*2,z-dx*2,y+.081]],tone())
      }
    }
    mesh('Humanities - clipped boxwood '+s,shape.geometry(),
      new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.99}),true,false,true)
  }
  return {...api,line,part,lining,gutter,returnWall,vent,ribbon,curtain,glassDoors,plates,
    coveredDoor,perimeter,parapet,heatPump,shrub,steel,iron,charcoal,alabaster,random}
}
