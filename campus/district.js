/* The library and athletics districts use the original east-gate metre frame.
   A facade frame points right across the building and out towards the viewer. */
function buildDistrict(api){
  const {T,data,frame,poly,push,group,facets,box,pipe,rod,mesh,material}=api,D=data.district;
  const forms=Object.fromEntries(data.blocks.filter(b=>b.authored).map(b=>[b.authored,b]));
  const rand=studyRandom(215076),take=a=>a[Math.floor(rand()*a.length)],gray=0xb5b3ac,cap=0xd5d1c7,lead=0x454744;
  function entry(key){
    const step=D.stairs.find(a=>a.key===key);
    return {...frame(step.center,step.unit,step.width),step}
  }
  function side(a,b,reverse=false){
    if(reverse)[a,b]=[b,a];
    const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
    return {...frame([(a[0]+b[0])/2,(a[1]+b[1])/2],[dx/len,dz/len],len),a,b,dx:dx/len,dz:dz/len}
  }
  function faces(name,fn){
    const b=forms[name];
    for(const [k,points] of b.coords.entries()){
      let area=0;
      for(let i=1;i<points.length;i++)area+=points[i-1][0]*points[i][1]-points[i-1][1]*points[i][0];
      for(let i=1;i<points.length;i++){
        const f=side(points[i-1],points[i],k?area<0:area>0);
        if(f.length>.095)fn(f,i-1,k,b)
      }
    }
  }
  const sheets=new Map();
  const stoneTypes={
    slate:['#82888b','#909394','#96999c','#8a8d8c','#85898f'],
    ink:['#585b5c','#535555','#656764','#4e5052','#626669'],
    marble:['#e1ded6','#dfdbd2','#dcd8d3','#e3e1dc','#e2dfda'],
    red:['#a46054','#a96751','#a25a46','#ae6552','#995844'],
    wine:['#874e4b','#8c504e','#894d4c','#844b48','#874948'],
    sand:['#c0b6a8','#b8b0a1','#bcb3a6','#c9bfb1','#b6aea4']
  };
  // Wide, thin blue-grey courses with narrow open joints. Alternate short
  // and long slabs. Small flecks keep the far elevation calm but retain grit
  // at arm's length. The two entrances share a single painted stone atlas.
  function stoneWallTexture(){
    return painted('07 • Reading blue granite',()=>{
      const size=768,c=paper(size),r=studyRandom(61312);
      c.fillStyle='#45525c';c.fillRect(0,0,size,size);
      const tones=['#889299','#858e97','#8d979d','#899499','#838f99','#89939b','#899399'];
      for(let j=0;j<11;j++){
        const y=j*size/11;
        for(let i=-1;i<5;i++){
          const x=(i+.5*(j%2))*size/5;
          c.fillStyle=tones[Math.floor(r()*tones.length)];
          c.fillRect(x+1.06,y+1.021,size/5-1.63,size/11-1.986);
          c.fillStyle='#d2d8db99';c.fillRect(x+1.7,y+1.153,size/5-2.592,1.19);
          c.fillStyle='#d2d9df66';c.fillRect(x+1.199,y+1.3,.986,size/11-2.951)
        }
      }
      const p=c.getImageData(0,0,size,size);
      for(let i=0;i<p.data.length;i+=4){
        const tint=(r()+r()-1)*14+(r()<.089?27:r()<.095?-29:0);
        for(let k=0;k<3;k++)p.data[i+k]+=tint
      }
      c.putImageData(p,0,0);return c
    })
  }
  function rock(t){
    if(t==='blueGranite')return stoneWallTexture();
    return painted('Ashlar '+t+(['wine','marble'].includes(t)?' • 06':''),()=>{
      const w=512,v=paper(w),r=studyRandom(4872+t.charCodeAt(1)),hues=stoneTypes[t],tile=t==='red';
      v.fillStyle=tile?'#985744':'#585959';v.fillRect(0,0,w,w);
      const rows=tile?24:t==='marble'||t==='wine'?5:10,cols=tile?12:t==='marble'||t==='wine'?4:5;
      const dh=w/rows,dw=w/cols;
      for(let row=0;row<rows;row++)for(let col=-1;col<cols;col++){
        const x=(col+(t==='marble'||t==='wine'?0:row%2/2))*dw,y=row*dh;
        v.fillStyle=hues[Math.floor(r()*hues.length)];v.fillRect(x+.25,y+.42,dw-.5,dh-.81);
        v.fillStyle=tile?'#c996782a':'#fffaf04e';v.fillRect(x+.36,y+.6,dw-.47,.82);
        v.fillStyle='#2e201b1d';v.fillRect(x+.68,y+dh-1.55,dw-.63,.77)
      }
      const p=v.getImageData(0,0,w,w);
      for(let i=0;i<p.data.length;i+=4){
        const k=(r()-.52)*(t==='marble'?10:21)+(r()<.08?11:0);
        for(let j=0;j<3;j++)p.data[i+j]+=k
      }
      v.putImageData(p,0,0);return v
    })
  }
  // One batch per stone and district. Sheet coordinates are in actual metres,
  // so the joints wrap from a long elevation onto a narrow return.
  function skin(f,u,d,y,w,h,t='slate',tone=0xffffff,tw=0){
    if(w<.01||h<.01)return;
    const [x,r]=f.pt(u,d),name=(x>490?'West':r>237?'Reading':'North')+' ashlar '+t;
    if(!sheets.has(name))sheets.set(name,{f:facets(),t});
    const {face}=sheets.get(name).f;
    const l=u-w/2,v=u+w/2,m=tw||(t==='red'?3.35:t==='marble'||t==='wine'?5.08:5.75);
    face([f.pt(l,d,y),f.pt(v,d,y),f.pt(v,d,y+h),f.pt(l,d,y+h)],tone,
         [[l/m,y/m],[v/m,y/m],[v/m,(y+h)/m],[l/m,(y+h)/m]])
  }
  function panes(f,u,d,y,w,h,n,m,trim=0x444c4b,weight=.093,mirror=.31,doors=false){
    const l=u-w/2;
    f.B(u,d-.038,y,w+.12,.081,h,0x253032);
    for(let j=0;j<m;j++){
      const base=y+j*h/m;
      for(let i=0;i<n;i++){
        const x=l+(i+.5)*w/n;
        f.pane(x,d+.014,base+weight*.36,w/n-weight*.61,h/m-weight*.66,doors&&!j,0,mirror);
        if(doors&&!j&&n>1&&i>0&&i<n-1){
          const a=x+(i%2===1?1:-1)*w/n*.37;
          f.B(a,d+.137,base+.74,.036,.037,.81,0xd7c2a6);
          for(const b of [.774,1.49])f.B(a,d+.079,base+b,.042,.114,.038,0x938473)
        }
      }
    }
    for(let i=0;i<=n;i++)f.B(l+w*i/n,d+.044,y,weight,weight*1.35,h,trim);
    for(let j=0;j<=m;j++)f.B(u,d+.053,y+j*h/m-weight*.5,w+.066,weight*1.31,weight,trim)
  }
  function bay(f,u,d,y,w,h,tone=0x8b8d85,split=2,sill=true){
    f.B(u,d+.022,y,w+.124,.117,h+.11,0x434841);
    const n=split;
    for(let i=0;i<n;i++){
      const x=u-w*.5+(i+.5)*w/n;
      f.pane(x,d+.092,y+.078,w/n-.058,h-.047,false,0,.202);
      if(i)f.B(u-w*.5+i*w/n,d+.118,y+.02,.052,.062,h,tone)
    }
    if(sill){
      f.B(u,d+.134,y+h*.76,w+.02,.074,.059,tone);
      f.B(u,d+.149,y-.034,w+.27,.309,.109,tone)
    }
  }
  function bowl(f,u,d,y,size=1){
    const [s,r]=f.pt(u,d),c=0x54534b;
    rod(s,r,y,.408*size,.408*size,c);rod(s,r,y+.35*size,.118*size,.504*size,0x807769);
    for(let i=0;i<7;i++){
      const a=i*2.399,reach=i?.217:0;
      push(api.soft,take([0x84933d,0x58723f,0x9ea344,0x647939]),[r+Math.sin(a)*reach*size,y+(.719+(i%3)*.119)*size,-s+Math.cos(a)*reach*size],
           [.359*size,.292*size,.336*size])
    }
  }
  function doorSet(f,n,width,y=0,deep=.17,h=3.58,reflection=.265){
    panes(f,0,deep,y,width,h,n,1,0x646a6a,.104,reflection,true);
    f.B(0,deep+.106,y+h-.036,width+.34,.24,.143,0x999794);
    f.B(0,deep+.12,y+h-.813,width+.05,.092,.097,0x999694);
    f.B(0,deep+.109,y+1.26,width,.039,.064,0xe8dcc3)
  }
  // Split granite balustrades at the ends of Century Hall. Each has two
  // copings with a recessed channel between them. All four pairs turn level
  // where the landings meet the twelfth riser.
  function pairedCheek(f,x,w,toe){
    const {step:t,pt,B}=f,a=t.landing,b=a+t.mid.after*t.run,c=b+t.mid.length;
    const d=toe-.067,m=t.top/2;
    const fold=[[a,t.top],[b,m],[c,m],[d,0]];
    function sweep(offset,width,low,high,tone){
      const lo=low===null?[[a,.013],[d,.013]]:fold.map(([u,k])=>[u,k+low]);
      const profile=lo.concat(fold.map(([u,k])=>[u,k+high]).reverse());
      const body=new T.ExtrudeGeometry(new T.Shape(profile.map(p=>new T.Vector2(...p))),
                                      {depth:width,bevelEnabled:false});
      const [s,r]=pt(x+offset+width/2,0);
      push(body,tone,[r,0,-s],[1,1,1],f.angle-Math.PI/2);body.dispose()
    }
    B(x,a/2,.014,w,a,t.top+.241,0xa9a69f);
    B(x,a/2,t.top+.254,w-.104,a,.031,0x74746e);
    sweep(0,w,null,.246,0x9d9c99);
    sweep(0,w-.067,.246,.284,0x777770);
    B(x,d-.124,.011,w+.045,.292,.401,0xaaa8a2);
    B(x,d-.125,.409,w+.057,.306,.037,0xbdbbb2);
    for(const side of [-1,1]){
      const u=side*w*.326,v=w*.348;
      sweep(u,v,.253,.986,0xb7b5ae);
      sweep(u,v+.025,.986,1.041,0x817f77);
      sweep(u,v+.054,1.041,1.123,0xccc9c2);
      B(x+u,a/2,t.top+.24,v,a,.747,0xb7b5ae);
      B(x+u,a/2,t.top+.987,v+.027,a,.056,0x817f77);
      B(x+u,a/2,t.top+1.043,v+.054,a,.081,0xd4cfc5);
      for(let i=1;i<fold.length;i++){
        const [p,y]=fold[i-1],[q,z]=fold[i];
        pipe(pt(x+u,p,y+1.152),pt(x+u,q,z+1.152),.036,0x726c5e);
        for(const k of [.073,.5,.927]){
          const e=p+(q-p)*k,h=y+(z-y)*k;
          pipe(pt(x+u,e,h+1.09),pt(x+u,e,h+1.162),.022,0xa99876)
        }
      }
    }
  }
  function gymTreads(f){
    const {step:t,B,pt}=f,granite=facets(),W=t.width,pad=t.mid;
    const random=studyRandom(25939),tint=k=>new T.Color(0xbdbcb7).multiplyScalar(k);
    for(let j=0;j<=t.count;j++){
      const landing=j===pad.after,i=j>pad.after?j-1:j;
      const x=t.landing+i*t.run+(j>pad.after?pad.length:0);
      const run=landing?pad.length:t.run,y=.014+t.top-i*t.rise;
      // The uninterrupted core, sill and top are also measurable in the GLB.
      B(0,x+run/2,.014,W-.089,run+.003,y-.043,0x8f8e8b);
      B(0,x+run/2,y-.034,W-.063,run,.034,0xb2b0ad);
      const n=j%2?17:18;
      for(let k=0;k<n;k++){
        const u=(k/n-.5)*(W-.084)+.005,v=((k+1)/n-.5)*(W-.084)-.005;
        const shade=.841+.274*random(),z=x+run;
        const face=(l,h,d,c)=>{
          const a=l+.014,b=h-.012;
          granite.face([pt(u,d,a),pt(v,d,a),pt(v,d,b),pt(u,d,b)],tint(c))
        };
        if(!landing)face(y-t.rise,y-.038,z+.003,shade*.607);
        face(y-.061,y+.011,z+.004,shade*.863);
        granite.face([pt(u,x+.004,y+.001),pt(u,z-.002,y+.001),
                      pt(v,z-.002,y+.001),pt(v,x+.004,y+.001)],tint(shade))
      }
      if(!landing)for(const line of [.041,.069])
        B(0,x+run-line,y+.001,W-.12,.011,.003,0x74706b)
    }
    mesh('Century Hall - honed granite '+t.key,granite.geometry(),
         new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),false,true)
  }
  function steps(f){
    const {step:t,B,pt}=f;
    group('District thresholds - '+t.key);
    const W=t.width,V=t.landing+t.advance,left=-W/2,base=.014;
    const gym=t.key==='century'||t.key==='centurySouth';
    const tall=t.count>10,main=t.key==='library',z=t.top+base;
    B(0,(t.landing-t.back)*.5,base,W,t.landing+t.back+.025,t.top,main?0xb8b0a3:gray);
    if(gym)gymTreads(f);
    else for(let i=0;i<t.count;i++){
      const p=t.landing+i*t.run,h=t.top-i*t.rise;
      const cut=t.cheek&&i<t.cheek.risers?t.cheek.inset:0,dx=cut?-t.cheek.direction*cut*.5:0;
      B(dx,p+t.run*.5,base,W-cut-.095,t.run+.005,h-.019,tall?0x939397:0x9d9995);
      B(dx,p+t.run*.54,base+h-.037,W-cut-.065,t.run+.018,.037,tall?0xc0bdb9:cap);
      B(dx,p+t.run-.048,base+h,W-cut-.15,.032,.004,0x8c8a83)
    }
    for(const x of [left,...t.rails,W/2]){
      const outside=Math.abs(x)===W/2,sideTall=outside&&tall;
      if(t.lip){
        const w=gym?(outside?.78:.862):sideTall?.48:.265,h=gym?.985:sideTall?.93:tall?.468:.12;
        if(gym){pairedCheek(f,x,w,V);continue}
        const a=t.landing,b=V-.098;
        if(t.cheek&&x*t.cheek.direction>0){
          // Two straight runs joined by the short transverse return.
          const dir=t.cheek.direction,p=x-dir*t.cheek.inset;
          const split=a+t.cheek.risers*t.run,rise=z*(b-split)/(b-a);
          B(p,a/2,base,w,a,z+h,gray);B(p,a/2,base+z+h,w+.051,a,.078,cap);
          for(const [pos,near,far,lo,hi] of [[p,a,split,rise,z],[x,split,b,0,rise]]){
            const shape=[[near,0],[far,0],[far,h+lo],[near,h+hi]];
            const geo=new T.ExtrudeGeometry(new T.Shape(shape.map(p=>new T.Vector2(...p))),{depth:w,bevelEnabled:false});
            const [sx,rx]=pt(pos+w/2,0);
            push(geo,gray,[rx,base,-sx],[1,1,1],f.angle-Math.PI/2);geo.dispose();
            for(const offset of [-.15,0,.15])
              pipe(pt(pos+offset,near,hi+h+.029),pt(pos+offset,far,lo+h+.029),.093,cap);
            const rail=pos-dir*.09;
            pipe(pt(rail,near,hi+h+.208),pt(rail,far,lo+h+.208),.034,0xacada8);
            for(let j=0;j<=3;j++){
              const d=near+j*(far-near)/3,y=h+hi+(lo-hi)*j/3;
              pipe(pt(rail,d,y+.067),pt(rail,d,y+.206),.024,0x8e8e86)
            }
          }
          B((p+x)/2,split,base,t.cheek.inset+.49,w,rise+h,gray);
          B((p+x)/2,split,base+rise+h,t.cheek.inset+.5,w+.038,.087,cap);
          pipe(pt(p-dir*.09,split,rise+h+.208),pt(x-dir*.09,split,rise+h+.208),.034,0xacada8);
          continue
        }
        B(x,(a-t.back)/2,base,w,a+t.back,z+h,0xb5b2aa);
        B(x,(a-t.back)/2,base+z+h,w+.04,a+t.back,.056,cap);
        const cut=[[a,0],[b,0],[b,h],[a,z+h]];
        const g=new T.ExtrudeGeometry(new T.Shape(cut.map(p=>new T.Vector2(...p))),{depth:w,bevelEnabled:false});
        const [s,r]=pt(x+w/2,0);
        push(g,gray,[r,base,-s],[1,1,1],f.angle-Math.PI/2);g.dispose();
        for(const a0 of [-.097,.097])pipe(pt(x+a0,a,z+h+.04),pt(x+a0,b,h+.062),.038,cap);
        if(t.key.startsWith('centuryWest')){
          // Thick granite cheeks with a lighter coping and a continuous handrail.
          const profile=new T.Shape([[a,z+h],[b,h],[b,h+.137],[a,z+h+.137]].map(q=>new T.Vector2(...q)));
          const rail=new T.ExtrudeGeometry(profile,{depth:w+.072,bevelEnabled:false});
          const [sx,rx]=pt(x+w/2+.036,0);
          push(rail,0xd0c9bc,[rx,base,-sx],[1,1,1],f.angle-Math.PI/2);rail.dispose();
          for(const side of [x>0?-1:1]){
            const dx=side*(w/2-.096);
            pipe(pt(x+dx,a,z+h+.186),pt(x+dx,b,h+.184),.037,0xa8a198);
            for(let i=0;i<=6;i++){
              const d=a+(b-a)*i/6,top=h+.192+z*(1-i/6);
              pipe(pt(x+dx,d,top-.112),pt(x+dx,d,top),.025,0x99958c)
            }
          }
        }
        if(tall&&!outside&&!gym){
          const start=pt(x,a-.21,z+1.07),end=pt(x,b,1.07);
          pipe(start,end,.041,0x656968);
          for(let i=0;i<=5;i++){
            const d=a-.21+(b-a+.21)*i/5;
            pipe(pt(x,d,t.top*(1-i/5)+.24),pt(x,d,t.top*(1-i/5)+1.07),.032,0x797d7b)
          }
        }
      }
    }
    if(main){
      for(let j=-8;j<=8;j++)B(1.62*j,(t.landing-t.back)*.5,z+.002,.016,t.landing+t.back,.003,0x8e8a85);
      for(let j=-19;j<=0;j++)B(0,j*.94,z+.003,W,.014,.003,0x9e968a);
      for(const u of [-8.682,0,8.682])B(u,-8.9,z+.005,.344,18.93,.002,0x888886)
    }
  }
  for(const t of D.stairs)if(!t.fan)steps(entry(t.key));
  const kit={...api,D,forms,side,entry,faces,skin,panes,doorSet,bay,bowl,take,rand};
  buildReadingCourt(kit);
  buildYifu(kit);
  buildChongde(kit);
  buildNorthBlock(kit);
  buildSportHall(kit);
  buildAthletics(kit);
  campusWestRoads(kit);
  parkedCars(kit);
  for(const [name,{f,t}] of sheets){
    const m=material(name,rock(t),{vertexColors:true});
    m.bumpMap=m.map;m.bumpScale=.009;
    mesh(name,f.geometry(),m,false)
  }
}

function campusWestRoads({D,T,frame,side,box,rod,group,pipe,rand,mesh,material,facets,poly,push,soft,take}){
  const marks=roadInk16(T,'Mingzhi and Zhixing markings',mesh),white=0xebe4d4,yellow=0xe8b750;
  const stripe=(f,u,v,w,h,c=white,y=.01288)=>marks.line(f,u,v,y,w,h,c);
  const junctions=[[132.8,39],[131.68,134.74],[131.23,219.2],[247,135.7],[246,236.05],
                   [284.3,136.4],[512.4,140],[512.17,41.53],[518.45,-44.52],[612,-42],[611,-126.7],
                   [695,-41.6],[696.3,142.8],[679,-130.1],[518.47,-164.9],[610,-171.5],[679.8,-175.25]];
  for(const [key,coords,w,lanes] of D.fronts){
    let progress=0;
    for(let j=1;j<coords.length;j++){
      const f=side(coords[j-1],coords[j]),h=f.length/2;
      for(let n=0;n<=2;n++){
        if(!n&&!lanes)continue;
        const offset=n?(w/2-.165)*(n===1?-1:1):0;
        const dashed=!n&&key!=='meal',gap=dashed?5.62:1.335;
        for(let i=(gap/2-progress%gap+gap)%gap;i<f.length;i+=gap){
          const u=i-h,[s,r]=f.pt(u,offset);
          if(key==='lin'&&r>217.88)continue;
          if(junctions.some(([x,z])=>Math.hypot(x-s,z-r)<(dashed?7.57:6.33)))continue;
          stripe(f,u,offset,dashed?2.84:Math.min(2*i,2*(f.length-i),1.339),n?.092:.108,yellow)
        }
      }
      progress+=f.length
    }
  }
  for(const [x,z,a,n,span]of [[245.78,235.81,0,9,7.69],[247.05,135.68,0,8,7.01],
          [661,141.84,0,9,6.95],[695.71,49.58,Math.PI/2,9,6.8],[512.31,41.65,Math.PI/2,8,5.83],
          [612.26,-41.89,0,7,8.36],[518.41,-44.28,0,9,8.22],[284.22,136.18,0,8,6.94],
          [196.5,135.21,0,9,7.01],[132.1,98.02,Math.PI/2,7,8.16]]){
    const f=frame([x,z],[Math.cos(a),Math.sin(a)]);
    for(let i=0;i<n;i++)stripe(f,(i-(n-1)*.5)*.884,0,.43,span,white,.01306)
  }
  group('Library approaches - plaza bands');
  for(const x of [224.18,230.61,237.26,243.85,250.42,257.14]){
    box(x,257.98,.016,.445,36.63,.006,0xa5a49c);
    box(x-.291,257.98,.016,.049,36.61,.006,0xcac1b2)
  }
  for(const z of [243.2,249.8,256.4,263,269.6,275.6])box(240.14,z,.017,39.51,.448,.007,0xa6a6a1);
  for(const [x,z] of [[237.01,244.2],[246.6,258.7],[231.16,253.18],[249.83,208.5],[147.86,134.23],
                       [658.43,138.93],[692.93,89.49],[693.902,10.42],[696.86,16.753],[690.128,6.097],[697.28,24.45],[703.23,14.693],[612.67,-59.43],[559.7,-42.45],[522.13,-102.81]]){
    rod(x,z,.022,.006,.383,0x524c45);rod(x,z,.028,.002,.345,0x827667);
    for(let j=-4;j<=4;j++)box(x+j*.065,z,.03,.026,2*Math.sqrt(.099-j*j*.0041),.003,0x645d54)
  }
  // Drop-off bays by the dining hall and pavement markings beside the gym.
  for(const [x,z,count,dir] of [[253.34,182.44,6,1],[253.39,200.22,6,-1],[242.08,171.67,8,-1],
                      [242.21,206.16,7,-1],[700.53,81.27,9,1],[690.32,76.24,10,-1]]){
    const f=frame([x,z],[0,1]);
    for(let i=0;i<count;i++)stripe(f,i*2.61,0,.086,3.05,0xe3cb91);
    stripe(f,(count-1)*1.305,-dir*1.52,(count-1)*2.61,.074,0xe3cb91)
  }
  group('Zhixing - Century Hall west shoulder');
  // Paint terminates at the mouth of the car park. Leave the axis across
  // the south courts, gate at r=39 and entire shopping frontage free.
  const ochre=0xd99f39,rule=0xd9d2bf;
  function stroke(a,b,w=.105,tone=ochre){
    const f=side(a,b);stripe(f,0,0,f.length,w,tone,.01314)
  }
  function curb(a,b,w=.147){
    const f=side(a,b);f.B(0,0,.012,f.length,w,.069,0xa6a197);
    f.B(0,0,.055,f.length,w+.001,.035,ochre)
  }
  function stop(x,z){
    box(x,z,.013,.163,1.859,.088,0x393f40);
    for(const a of [-.72,-.24,.24,.72])box(x,z+a,.042,.164,.228,.069,0xe7b746)
  }
  const start=[699.183,9.14],corner=[706.821,13.46],end=[699.238,18.387];
  stroke(start,corner,.161);stroke(corner,end,.161);stroke([703.38,5.973],[703.38,18.855],.153);
  for(const r of [5.96,8.7])stroke([700.65,r],[706.472,r],.099,rule);
  stop(704.443,7.338);
  for(const r of [20.129,22.925])stroke([707.375,r],[712.45,r],.095,rule);
  for(const x of [712.433,715.14,717.99,720.695,723.4])
    stroke([x,15.736],[x,20.739],.071,rule);
  for(const x of [707.816,710.132,712.448]){
    box(x,23.003,.024,2.33,.127,.087,0x383e3b);
    for(let j=-2;j<=2;j++)box(x+j*.449,23.003,.06,.229,.128,.063,0xe1ad46)
  }
  curb([706.502,25.278],[722.196,25.223]);curb([706.45,25.373],[706.511,28.55]);
  stroke([706.563,25.12],[752.18,24.98],.121);
  for(let i=0;i<6;i++){
    stroke([699.784,59.125+i*2.68],[705.138,59.125+i*2.68],.091,rule);
    if(i<5)stop(704.521,60.465+i*2.68)
  }
  curb([691.847,30.397],[692.109,66.681],.103);
  for(const r of [5.3,15.817,42.63,68.14]){
    const s=691.93+r*.00689;
    box(s,r,.019,.339,.642,.01,0x4a4945);
    for(let j=-4;j<=4;j++)box(s,r+j*.066,.028,.324,.024,.006,0x797670)
  }
  marks.add()
}
