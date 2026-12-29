/* 百家园. The same elevation is sampled by the triangulated hill, the tree
   roots and the walking camera. Absolute coordinates remain in campus metres. */
function baijiaHill(s,r){
  if(s<614||s>651||r<203||r>231.4)return 0;
  const t=Math.min(1,Math.max(0,(r-204.11-(s-625.72)*.58)/5.85));
  // Two shoulders frame the short incline. The free end facing the main
  // threshold stays flat and low, so the stone step remains continuous.
  const nose=Math.max(0,1-((s-620.84)/6.35)**2-((r-211.34)/7.851)**2);
  return 1.069*nose*nose+t*t*(3-2*t)*(1.55*Math.max(0,1-((s-631.53)/17.25)**2-((r-218.45)/12.918)**2)**1.58+
    .22*Math.max(0,1-((s-624.12)/8.67)**2-((r-213.7)/7.05)**2)**2)
}
function buildBaijia(api){
  const {T,data,mesh,poly,material,frame,facets,box,group,rod,pipe,push,soft,clamp}=api,B=data.baijia;
  const rand=studyRandom(73865638),pick=tones=>tones[Math.floor(rand()*tones.length)];
  const floor=.419,deep=B.level;
  function height(s,r){
    if(s>656&&s<685&&r>161.85&&r<168.6){
      let y=.014;
      for(const span of B.spans)for(const {o,h} of span.stones){
        const f=clamp((.68-Math.hypot(s-o[0],r-o[1]))*3.04,0,1);
        y=Math.max(y,f*f*(3-2*f)*h)
      }
      return y-.012
    }
    if(s<652&&r>180){
      const {o,u,width}=B.courtPine,ds=s-o[0],dr=r-o[1];
      const edge=Math.max(Math.abs(ds*u[0]+dr*u[1]),Math.abs(dr*u[0]-ds*u[1]));
      if(edge<width/2+.082)return .003+.023*clamp((width/2+.081-edge)*10,0,1);
      for(const spec of B.ports){
        const {o:[x,z],u:[a,b],w,h,span}=spec;
        const u=Math.abs((s-x)*a+(r-z)*b),d=Math.abs((r-z)*a-(s-x)*b)-h*.5;
        if(u<=w*.5&&d<=0)return floor-.012;
        if(u<span/2+.08&&d<=.938)return (floor-.012)*clamp(1-d/.941,0,1)
      }
      if(inPatch(B.deck,s,r))return floor-.012
    }
    return .003+baijiaHill(s,r)
  }
  // All tiles, quartz inclusions and joints are authored in canvas. Each
  // material has a separate seed so a prewarmed atlas cannot move a tree.
  function course(title,palette,columns,rows,seam,stagger=0,grain=1){
    return painted('Garden 06 / '+title,()=>{
      const w=768,c=paper(w),n=terrainNoise(61902),r=studyRandom(6720+columns*47+rows*53);
      c.fillStyle=seam>5?'#b5a083':'#6b6157';c.fillRect(0,0,w,w);
      if(rows){
        const W=w/columns,H=w/rows;
        for(let j=0;j<rows;j++){
          const col=Array.from({length:columns},()=>palette[Math.floor(r()*palette.length)]);
          for(let i=-1;i<columns;i++){
            const x=(i+(j%2)*stagger)*W+seam/2,y=j*H+seam/2,b=W-seam,d=H-seam;
            c.fillStyle=col[(i+columns)%columns];c.beginPath();
            const k=seam>5?4+6*r():1.85;
            c.moveTo(x+k,y);c.lineTo(x+b-k*.66,y);c.lineTo(x+b,y+k);c.lineTo(x+b,y+d-k);
            c.lineTo(x+b-k*1.28,y+d);c.lineTo(x+k*.56,y+d);c.lineTo(x,y+d-k);c.lineTo(x,y+k);c.closePath();c.fill();
            c.strokeStyle='#fff5db37';c.lineWidth=1.46;c.stroke();
            c.fillStyle='#48343b2b';c.fillRect(x+2.47,y+d-2.6,b-5,1.77);
            c.fillStyle='#fffcd454';c.fillRect(x+3,y+.38,b-6,1.24)
          }
        }
      }else {c.fillStyle=palette[0];c.fillRect(0,0,w,w)}
      const p=c.getImageData(0,0,w,w),a=p.data;
      for(let k=0;k<w*w;k++){
        const x=k%w,y=(k-x)/w;
        const z=(r()-.5)*17+12*n(x*.032,y*.046)+n(x*.075,y*.119)*7+
           5.4*n(x*.0027,y*.004)+6*n(x*.24,y*.39)+(r()<.061?-25*r():0);
        for(let j=0;j<3;j++)a[k*4+j]+=z*grain
      }
      c.putImageData(p,0,0);
      if(!rows||seam>5)for(let i=0;i<(rows?7330:22936);i++){
        const x=r()*w,y=r()*w;
        if(rows&&x%(w/columns)>seam*.54&&y%(w/rows)>seam*.54)continue;
        c.fillStyle=['#e6dac3aa','#564833a5','#6e634999','#fff5cb91'][i%4];
        c.fillRect(x,y,.55+r()*3.1,.61+r()*1.45)
      }
      return c
    })
  }
  // Bisect the longest edge independent of winding. Shared vertices and
  // consistent samples avoid an open seam across planting/paving boundaries.
  function drape(name,patch,cv,repeat,y,slant=.0){
    const base=poly(patch,0,null,y),pos=base.attributes.position,idx=base.index;
    const xx=[],uv=[],tri=[],colors=[],a=Math.cos(slant),b=Math.sin(slant),indices=new Map();
    const noise=terrainNoise(56471);
    function key(s,r){
      const tag=s+','+r;
      if(indices.has(tag))return indices.get(tag);
      const index=xx.length/3;
      indices.set(tag,index);xx.push(r,y+baijiaHill(s,r),-s);
      uv.push(((s-636)*a+(r-187)*b)/repeat,((s-636)*b-(r-187)*a)/repeat);
      const wash=.956+.097*noise(s*.4,r*.5)+.06*noise(s*.17,r*.083);
      colors.push(wash,wash,wash);return index
    }
    function split(u,v,w){
      const d=(i,j)=>(xx[3*i]-xx[3*j])**2+(xx[3*i+2]-xx[3*j+2])**2;
      const m=d(u,v),n=d(v,w),l=d(w,u);
      if(Math.max(m,n,l)<1.18||Math.max(xx[3*u],xx[3*v],xx[3*w])<204.22||
        Math.min(-xx[3*u+2],-xx[3*v+2],-xx[3*w+2])>651.12){tri.push(u,v,w);return}
      if(n>m&&n>=l)[u,v,w]=[v,w,u];else if(l>m&&l>n)[u,v,w]=[w,u,v];
      const point=key(-(xx[3*u+2]+xx[3*v+2])*.5,(xx[3*u]+xx[3*v])*.5);
      split(u,point,w);split(point,v,w)
    }
    const vertex=i=>key(-pos.getZ(idx.getX(i)),pos.getX(idx.getX(i)));
    for(let i=0;i<idx.count;i+=3)split(vertex(i),vertex(i+1),vertex(i+2));
    base.dispose();
    const g=new T.BufferGeometry();g.setIndex(tri);
    g.setAttribute('position',new T.Float32BufferAttribute(xx,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    flatNormals16(T,g);const m=material(name,cv,{vertexColors:true});
    m.bumpMap=m.map;m.bumpScale=.006;
    mesh(name,g,m,false)
  }
  drape('Baijia - hill and turf',B.lawn,course('Slope',['#9da852'],0,0,0,0,2.15),4.64,.038);
  drape('Baijia - seams of the stone path',B.flag,course('Slabs',['#998e83','#948980','#a89d92','#968e87','#9e9491'],7,9,6,.5,1.26),4.19,.016,-.37);
  drape('Baijia - forecourt',B.court,course('Forecourt',['#bfada3','#d1bfb2','#cbb8a8','#c8b7aa','#c4b3a4'],8,10,1.57,.5,.83),6.62,.021,-.795);
  drape('Baijia - earth of pine grove',B.sand,course('Needle mulch',['#b7a17f'],0,0,0,0,1.75),4.29,.018);
  drape('Yishao - stone setting',B.bank,course('Shore',['#91877a'],0,0,0,0,1.6),2.58,.029);
  // A green rail just above the ground, as seen against the daylily leaves.
  group('Baijia - scalloped edging');
  for(const row of B.fences){
    const c=new T.CatmullRomCurve3(row.map(([s,r])=>new T.Vector3(s,0,r)));
    const count=Math.ceil(c.getLength()/.451);
    for(let i=0;i<count;i++){
      let q;
      for(let j=0;j<=6;j++){
        const v=c.getPointAt((i+.5-.5*Math.cos(j*Math.PI/6))/count),p=[v.x,v.z,.013+.29*Math.sin(j*Math.PI/6)];
        if(j)pipe(q,p,.012,0x21564b);q=p
      }
    }
  }
  // X1952–1968. Keep the tree well level with the plaza and leave the
  // perforations visible under the needles. An open collar reveals the soil.
  group('Baijia - square pine grille');
  {
    const {o,u,width}=B.courtPine,f=frame(o,u),half=width/2,edge=half-.035;
    f.B(0,0,.022,width,width,.003,0x483f31);
    for(const z of [-1,1]){
      f.B(z*half,0,.023,.054,width+.055,.017,0x4a544f);
      f.B(0,z*half,.023,width-.055,.054,.017,0x4a544f);
      for(const t of [-1,1]){
        f.B(z*(half+.44)/2,t*half/2,.025,half-.44,half,.003,0x111b17);
        f.B(z*.22,t*(half+.44)/2,.025,.44,half-.44,.003,0x111b17)
      }
    }
    // Four half panels meeting at a square curb. The grille itself is
    // geometry, so the near view stays crisp even in the static export.
    for(let i=-26;i<=26;i++){
      const a=edge*i/26,beam=i%13===0,gap=Math.abs(a)<.44?.442:0;
      const size=beam?.041:.0155,tone=beam?0x304b45:0x24483e;
      for(const k of [-1,1]){
        const m=(edge+gap)*.5*k,L=edge-gap;
        f.B(a,m,.028,size,L,.008,tone);
        f.B(m,a,.028,L,size,.01,tone)
      }
    }
    for(const k of [-1,1]){
      f.B(k*.447,0,.026,.03,.911,.013,0x405a4f);
      f.B(0,k*.447,.026,.891,.03,.015,0x405a4f)
    }
    // Small dark round insets in the paving around the square.
    for(const [radius,n] of [[2.855,25],[3.52,34]]){
      for(let j=0;j<n;j++){
        const a=j*2*Math.PI/n;
        const [s,r]=f.pt(Math.cos(a)*radius,Math.sin(a)*radius);
        if(!inPatch(B.court,s,r))continue;
        rod(s,r,.021,.004,.049,0x69726a);rod(s,r,.024,.004,.034,0x34342d)
      }
    }
  }
  group('Baijia - west pine props');
  for(const [s,r,t,v,y] of B.supports){
    pipe([s,r,.017],[t,v,y],.054,0x14584a);
    rod(s,r,.02,.068,.104,0x3b4843);
    pipe([s+(t-s)*.94,r+(v-r)*.94,y*.94],[t,v,y],.078,0x394f3d)
  }
  // Paired bins in the reverse approach and at the hedge in W1802.
  group('Baijia - bins at lawn edge');
  for(const [s,r,theta]of B.bins){
    const f=frame([s,r],[Math.cos(theta),Math.sin(theta)]);
    f.B(0,0,.024,1.109,.423,.107,0x2a4139);
    f.B(0,0,.883,1.158,.468,.047,0x296149);
    f.B(0,0,.927,1.077,.437,.018,0x648270);
    f.B(0,0,.153,.114,.403,.717,0x2c5146);
    f.B(0,0,.717,.173,.461,.177,0x57665d);
    for(const k of [-1,1]){
      f.B(.523*k,0,.105,.054,.424,.807,0x1c563e);
      f.B(.275*k,0,.134,.439,.385,.536,0x8f9386);
      f.B(.275*k,0,.643,.45,.411,.037,0x495950);
      f.B(.275*k,0,.667,.451,.398,.025,0xc4c1b0);
      for(const d of [-1,1]){
        f.B(.275*k,.199*d,.475,.128,.009,.113,k>0?0xd8d6cc:0x618073);
        f.B(0,.233*d,.781,.089,.012,.063,0x222f29);
        f.B(.275*k,.205*d,.554,.072,.007,.009,0x4c655b)
      }
    }
  }
  group('Baijia - lanterns and rests');
  const drum=new T.CylinderGeometry(1,.58,1,10),shade=new T.CylinderGeometry(.58,1,1,10);
  for(const [s,r] of B.lamps){
    const y=baijiaHill(s,r);
    for(const [z,h,w,col] of [[-.057,.231,.151,0x245443],[.036,.055,.174,0x1e4839],[.122,.317,.09,0x246550],
      [.385,.064,.107,0x234f39],[.419,2.528,.05,0x19805b],[2.43,.277,.058,0x2b724e],[2.67,.075,.078,0xb68c4a],
      [2.72,.091,.106,0x204832],[3.106,.055,.232,0x24674f],[3.254,.06,.074,0x286548]])rod(s,r,y+z,h,w,col);
    push(drum,0xffedc2,[r,y+2.957,-s],[.185,.324,.185]);push(shade,0x275c3f,[r,y+3.2,-s],[.235,.122,.235]);
    for(let j=0;j<4;j++){
      const a=j*Math.PI*.5+.19,b=Math.cos(a),t=Math.sin(a);
      pipe([s+.106*b,r+.106*t,y+2.78],[s+.19*b,r+.19*t,y+3.11],.011,0x24624a)
    }
  }
  for(const [s,r,dir] of B.bench){
    const f=frame([s,r],[-dir,0]);
    for(const u of [-.711,.711]){
      f.B(u,0,.022,.247,.493,.351,0x827a6c);f.B(u,0,.031,.304,.54,.069,0x73685c)
    }
    f.B(0,0,.343,2.0,.489,.071,0x8d8476);f.B(0,0,.402,2.047,.52,.073,0xb8af9e)
  }
  // Overlapping shards of pale limestone on the slope. A fracture separates
  // a low foot, a darker intermediate stratum and the weathered upper face.
  const blocks=facets();
  function outcrop(s,r,w,d,h,random){
    const n=7+Math.floor(3*random()),az=random()*3,lean=(random()-.5)*.86;
    const breakAt=.17+.27*random(),cap=.26+.45*random(),strike=(random()-.5)*.34;
    const radial=Array.from({length:n},(_,i)=>{
      const a=az+Math.PI*2*(i+.35*random())/n,l=.75+random()*.31;
      return [l*Math.cos(a),l*Math.sin(a)]
    });
    const y=baijiaHill(s,r);
    let below;
    for(const [k,b,swivel] of [[1,-.47,0],[.99,breakAt,.02],
        [.85,breakAt+.057,.016],[.915,breakAt+.119,.05],[.75,.725,strike*.72],
        [cap,.924,strike],[cap*.85,1.031,strike*1.013]]){
      const ring=radial.map(([x,z])=>{
        const f=k*(.88+random()*.235);
        return [s+(f*x+lean*b)*w,r+(f*z-swivel)*d,y+h*(b+.167*x+.101*z+(random()-.5)*.046)]
      });
      if(below)for(let i=0;i<n;i++){
        const j=(i+1)%n;
        const tone=new T.Color(b===breakAt+.057?0x887e71:b<.64?0xb6ad9f:0xd3cabd).multiplyScalar(.81+random()*.267);
        blocks.face([below[i],ring[i],ring[j],below[j]],tone)
      }
      below=ring
    }
    blocks.face(below.reverse(),0xd7d1bf)
  }
  for(const [s,r,w,d,h] of B.rocks){
    const random=studyRandom(Math.round((s*312.7+r)*151));
    outcrop(s,r,w*.89,d*.89,h,random);
    outcrop(s+.52*w,r+.387*d,w*.487,d*.523,h*(.39+random()*.337),random);
    if(r>200)outcrop(s-.587*w,r-.188*d,w*.448,d*.48,h*.322,random)
  }
  mesh('Baijia - weathered outcrops',blocks.geometry(),
       new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),true,true);
  const tools={...api,B,rand,pick,course,deep,floor};
  gardenPlanting(tools);
  paintedArcade(tools);
  const capture=yishaoPond(tools);
  return {height,capture}
}

// Liriope, small rose beds and the low, dark hedges behind the open court.
// A single pair of indexed buffers keeps all these small details local.
function gardenPlanting({T,data,B,mesh,facets,rand,pick,soft,push,group,pipe}){
  const tuft=facets(),petals=facets(),leaf=facets();
  const palette=[0x616f2d,0x788137,0x848d40,0x536e30,0x839345,0x42612d,0x9a9b34];
  function grass(s,r,h,y=baijiaHill(s,r)+.029){
    for(let j=0;j<9;j++){
      const a=j*2.61+rand()*.52,x=Math.sin(a),z=Math.cos(a);
      const w=.015+.024*rand(),l=(.52+rand()*.67)*h,v=l*(.41+rand()*.86);
      const p=(k,t,u)=>[s+x*k+z*t,r+z*k-x*t,y+u];
      const q=pick(palette),top=p(v*.47,w*.62,l*.75),b=p(v*.47,-w*.62,l*.75);
      tuft.face([p(.012,w,-.036),p(.012,-w,-.036),b,top],q);
      tuft.face([top,b,p(v,0,l*(.651+.43*rand()))],q)
    }
  }
  const beds=[[670.41,150.37,4.22,1.28],[675.62,150.41,3.78,1.362],[682.4,153.96,2.651,3.12],
      [683.47,159.26,1.21,4.46],[686.82,163.42,.934,6.46],[654.47,157.22,.778,5.17],
      [666.69,173.75,3.01,1.41],[645.2,177.78,1.36,2.14],[674.0,207.74,6.6,2.67]];
  for(const [u,v,w,d] of beds){
    for(let i=0;i<w*d*19;i++){
      const s=u+(2*rand()-1)*w,r=v+(2*rand()-1)*d;
      if(inPatch(B.lawn,s,r))grass(s,r,.23+.252*rand())
    }
  }
  const outline=B.lawn.type==='Polygon'?[B.lawn.coordinates]:B.lawn.coordinates;
  for(const loops of outline)for(const line of loops)for(let i=1;i<line.length;i++){
    const [s,r]=line[i-1],x=line[i][0]-s,z=line[i][1]-r;
    const n=Math.floor(Math.hypot(x,z)/.542+rand());
    for(let j=0;j<n;j++){
      const k=(j+rand())/n;
      grass(s+k*x,r+k*z,.059+.123*rand())
    }
  }
  // Shaded, softly irregular masses, with a scattering of late garden roses.
  group('Baijia - trimmed azalea and box');
  const hedges=facets(),sprig=studyRandom(64076);
  function roseSprays(s,r,y,a){
    // Small clusters of leaves from ground level to the top of the bush.
    // Spread the sprays so they break up the dark lower outline in shade.
    for(let j=0;j<22;j++){
      const az=j*2.4+sprig()*.46,x=Math.cos(az),z=Math.sin(az),v=(j+.81)/23;
      const w=a*(.586+sprig()*.149)*Math.sqrt(1-(v*1.47-.636)**2);
      const u=s+x*w,b=r+z*w,c=y+a*(.127+v*.806);
      const tone=new T.Color([0x607e32,0x849836,0x809446,0x627f3a,0x859843][j%5])
        .multiplyScalar((.63+v*.59)*(.75+sprig()*.53));
      for(let k=-1;k<2;k++){
        const d=az+k*.937,m=Math.cos(d),n=Math.sin(d),l=(.076+.085*sprig())*a;
        const t=l*(sprig()*.883-.185),chip=l*.297;
        hedges.face([[u,b,c],[u+m*l*.48-n*chip,b+n*l*.48+m*chip,c+t*.56],
          [u+m*l,b+n*l,c+t],[u+m*l*.47+n*chip,b+n*l*.47-m*chip,c+t*.51]],tone)
      }
    }
  }
  function hedgeRows(rows,rand){
    const pick=tones=>tones[Math.floor(rand()*tones.length)];
    for(const [s0,r0,s1,r1,h,rose] of rows){
      const n=Math.ceil(Math.hypot(s1-s0,r1-r0)/.271);
      for(let i=0;i<n;i++){
        const s=s0+(s1-s0)*i/n+(rand()-.5)*.42,r=r0+(r1-r0)*i/n+(rand()-.5)*.41,y=baijiaHill(s,r);
        if(!inPatch(B.lawn,s,r))continue;
        const a=h*(.8+rand()*.28),dark=pick([0x37542d,0x475d29,0x385532,0x44642b]);
        push(soft,dark,[r,y+a*.404,-s],[a*.56,a*.518,a*.581],rand()*2);
        roseSprays(s,r,y,a);
        for(let k=0;k<40;k++){
          const az=k*2.39,t=rand()*.89+.09,x=Math.cos(az),z=Math.sin(az),l=.059+rand()*.119;
          const v=a*(.54+rand()*.167)*Math.sqrt(1-t*t),u=s+v*x,b=r+v*z,c=y+a*(.427+t*.59);
          const color=pick([0x48702c,0x637e33,0x749544,0x859d41,0x799148,0x54732e]);
          hedges.face([[u-z*l*.38,b+x*l*.38,c],[u+x*l,b+z*l,c+l*(.32+rand()*.6)],
            [u+z*l*.43,b-x*l*.43,c],[u-x*l*.46,b-z*l*.46,c-.07]],color);
          if(rose&&rand()<.049)for(let j=0;j<5;j++){
            const x1=.051*Math.sin(j*1.257),z1=.051*Math.cos(j*1.257);
            petals.face([[u,b,c+.043],[u+x1-z1*.51,b+z1+x1*.51,c+.082],[u+x1+z1*.57,b+z1-x1*.57,c+.074]],
                   pick([0xe56067,0xdb3d42,0xee7a89]))
          }
        }
      }
    }
  }
  hedgeRows([[645.82,182.11,647.76,181.05,.808],[647.61,181.76,652.41,185.77,.676],
    [655.61,195.1,654.1,196.76,.52],[652.99,196.94,656.57,197.48,.63],[638.11,153.4,639.64,163.84,.58],
    [628.56,180.46,633.49,181.54,.65],[628.44,207.88,631.5,210.59,.829,1],[620.63,197.63,620.3,203.52,.89,1],
    [642.84,212.29,638.17,211.86,.888,1],[617.48,179.82,620.27,177.71,.861],
    [656.36,173.72,651.03,180.01,.769],[651.11,158.37,645.12,157.69,.638],
    [683.13,173.53,685.28,172.53,.47,1],[678.29,180.08,685.22,178.81,.65,1],
    [672.84,176.92,670.48,178.4,.537],[655.09,151.64,652.73,149.48,.517]],rand);
  // The south walk and the path from the pond both break the hedge.
  // W1754, W1782–1790 and the opposite view X1964–1970.
  hedgeRows([[629.84,181.83,634.39,181.43,.805],[627.52,182.74,629.59,181.66,.861],
    [640.072,181.24,644.86,182.17,.792],[640.97,176.09,641.55,180.26,.721],
    [649.67,185.1,653.03,186.29,.596],[656.02,193.79,656.32,196.24,.707],
    [654.82,179.59,658.847,174.24,.854],[659.7,174.2,661.086,173.02,.638],
    [664.78,174.13,669.32,174.18,.861],[665.82,175.07,669.085,175.23,.577,1],
    [669.51,174.57,669.84,178.27,.841],[666.84,181.49,670.02,180.09,.749],
    [672.94,177.32,674.48,179.84,.859],[678.05,180.15,681.73,179.64,.784,1],
    [683.75,164.65,684.168,171.625,.653,1],[682.04,153.78,682.91,160.08,.642]],
    studyRandom(688514));
  // The hedge splits around the stone incline. Leave a window through the
  // trunks for the descending view in X1936–1948.
  hedgeRows([[627.25,206.37,630.64,209.7,1.09,1],[628.99,210.63,631.57,212.52,1.03,1],
    [620.87,202.15,621.03,205.49,1.21,1],[621.28,202.44,622.75,203.94,.914,1],[618.73,205.19,620.77,205.47,1.03],
    [638.85,212.96,643.15,213.13,.956,1],[642.22,214.02,645.31,213.72,.76,1],
    [621.08,209.56,619.42,212.75,.68],[617.18,214.56,616.67,219.56,1.01],
    [620.11,226.18,625.95,225.16,.835],[626.46,226.41,630.13,227.12,.714],
    [643.58,226.16,650.47,225.91,.853]],studyRandom(68053));
  for(let i=0;i<4440;i++){
    const s=615+rand()*77,r=147.51+rand()*83;
    if(!inPatch(B.lawn,s,r))continue;
    const a=rand()*6.283,h=.056+rand()*.067,y=.029+baijiaHill(s,r);
    const x=.043*Math.sin(a),z=.043*Math.cos(a);
    tuft.face([[s+x,r+z,y-.018],[s-x,r-z,y-.018],[s+z*1.56,r-x,y+h]],pick(palette))
  }
  function flake(s,r,y,scale){
    const a=rand()*6.28,v=scale*(.36+rand()*.83),x=v*Math.cos(a),z=v*Math.sin(a),w=.205+rand()*.17;
    const c=pick([0xf3b43c,0xf9c34a,0xffce42,0xec8d2f,0xd4851d,0xefac27,0xce7021,0xe6b33a,0xffde69]);
    leaf.face([[s+x,r+z,y],[s-x*.11-z*w,r-z*.11+x*w,y+.008],[s-x,r-z,y+.006],[s+z*w,r-x*w,y+.003]],c)
  }
  const piles=[[666,167.72,11,3.83,1307],[663.88,165.39,6,3.21,1097],[657.39,161.47,3.1,5.7,660],
    [676.23,166.77,8.43,4.36,1250],[680.41,175.34,5.17,1.98,521],[639.38,197.61,14.4,9,272],
    [648.29,183.82,3.81,7.74,303],[625.81,207.55,3,6,215]];
  for(const [x,z,w,d,n] of piles)for(let i=0;i<n;i++){
    const s=x+(rand()-rand())*w,r=z+(rand()-rand())*d;
    if(inPatch(B.water,s,r)){
      if(rand()<.63&&!B.spans.some(row=>row.stones.some(({o})=>Math.hypot(o[0]-s,o[1]-r)<.41)))
        flake(s,r,B.level+.009+rand()*.006,.059);
      continue
    }
    if(inPatch(B.deck,s,r))continue;
    const y=(inPatch(B.bank,s,r)?.078:inPatch(B.lawn,s,r)?.051:.027)+baijiaHill(s,r);
    flake(s,r,y+rand()*.014,.064)
  }
  for(const [name,f,shade] of [['Baijia - liriope',tuft,1],['Baijia - soft hedge',hedges,1],
     ['Baijia - rose blooms',petals,0],['Yishao - fallen ash leaves',leaf,0]]){
    const g=f.geometry();if(!g.attributes.position.count)continue;
    const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
    mesh(name,g,m,!!shade,false,true)
  }
}
