/* Linyuan · Frontages along the library and the football grounds.
   End bays, courts and roof silhouettes follow the local wall axes. */
function buildLinyuan(k){
  const {H,sector,name,frames,geom,poly,flat,sash,skin,glass,choice,rand,side,cap}=k;
  function twelve(b){
    const north=frames.lin12N,south=frames.lin12S,story=2.925,h=b.height,
          stone=0xd4c5a7,pane=0xe8dfca;
    k.shell(b);
    sector(name('Linyuan 12 · garden and pitch elevations'));
    for(const f of [south,north,frames.lin12W,frames.lin12E]){
      k.streetWall(f,b,h,'apricot',0xf7e6d3,.017,.038,3.12);
      k.streetWall(f,b,.637,'mica',0xb3a598,.026,.032,3.995);
      // Break the plinth moulding at each doorway, including its side returns.
      if(f===south)k.streetWall(f,b,.756,null,stone,.094,.632);
      else f.B(0,.023,.632,f.length+.184,.142,.124,stone);
      for(const z of [6.096,11.944,h-.43])f.B(0,.023,z,f.length+.184,.142,.124,stone);
      f.B(0,.041,h-.224,f.length+.249,.265,.271,0xccbda2);
      f.B(0,.013,h+.019,f.length+.295,.29,.092,0xe4ddcb)
    }
    for(let i=0;i<b.units;i++){
      const w=north.length/b.units,x=w*(i+.5-b.units*.5),u=-x;
      // Flush casements and small service windows on the football side.
      for(let j=0;j<b.floors;j++){
        const z=.316+j*story;
        for(const t of [-1,1]){
          const col=choice([0xefe5d4,0xd5cebc,0xc5c0b6,0xe4dfd0]);
          const at=x+w*.167*t;
          sash(north,at,.066,z+.799,2.524,1.546,3,{c:col,lip:.109,light:pane,grate:!j,mirror:.178});
          north.B(at,.105,z+.026,2.585,.163,.707,j===0?0xc28763:0xd6a581);
          flat(north,at,.195,z+.103,2.428,.54,0xc99072);
          if(rand()>.54)k.condenser(north,at+.111*t,.203,z+.089);
          const small=x+w*.396*t;
          sash(north,small,.067,z+1.161,1.24,1.063,2,{c:col,lip:.093,grate:!j,mirror:.191});
          if(j===0&&i%2)k.plantPot(north,small,.169,z+1.08,.738,true);
          const a=u+w*.313*t;
          cap(south,a,.049,z,3.548,.874,.861,0xd2a684,0x95765e,0xe1c8ae);
          skin(south,a,.913,z+.058,3.451,.714,'apricot',0xffeedf,3.53);
          glass(south,a,.907,z+.875,3.492,1.871,4,1,{c:col,bar:.057,split:.72,mirror:.166+rand()*.149});
          cap(south,a,.045,z+2.741,3.639,.199,1.06,stone,0x9c9488,pane);
          for(const sign of [-1,1]){
            const x=a+sign*1.758;
            south.B(x,.51,z+.823,.078,.935,1.921,col);
            const end=side(south.pt(x,.061),south.pt(x,.895));
            if(rand()<.76)glass(sign<0?end:side(end.q,end.p),0,.054,z+.872,.756,1.792,1,1,{c:col,split:.72})
          }
          const w2=u+w*(j?.131:.141)*t;
          sash(south,w2,.067,z+.777,1.12,1.444,2,{c:col,grate:!j});
          if(rand()>.47)k.condenser(south,w2,.083,z+.116)
        }
        if(j){
          const lift=j===1?.635:0;
          sash(south,u,.075,z-.646+lift,1.331,1.523-lift,2,{c:pane,grate:j<2,split:.58,trim:stone})
        }
        if(j>1&&rand()>.728)k.plantPot(south,u+w*.29,.932,z+.807,.632,true)
      }
      if(i)k.down(north,x-w*.5,h-.125,.188);
      k.down(south,u-w*.494,h-.229,.217);
      const e=k.entries(b.key)[b.units-1-i];
      k.laneDoor(e,{unit:true,color:i%2?0x476858:0x3d5551,stone:0xc3bba7});
      // These narrow bays have a grille immediately beside the jamb.
      // Mount the blue number plate on the leading edge of the canopy.
      k.number(frames[e.key],'林园12',0,k.stepFor(e).landing+.475,e.head-.009,.866,.292,0x205574)
    }
    for(const f of [frames.lin12W,frames.lin12E]){
      for(let j=0;j<b.floors;j++){
        sash(f,-2.661,.082,j*story+1.194,1.489,1.423,2,{c:pane,grate:j<2});
        if(j%3)k.condenser(f,-1.13,.063,j*story+.703)
      }
      k.number(f,'林园12楼',3.435,.139,3.267,1.543,.631,0x203b6c)
    }
    poly(geom(b),.118,0x8a887f,h);
    for(let j=0;j<6;j++){
      const x=(j-2.5)*13.35;
      for(const d of [-1.93,-10.841]){
        north.B(x,d,h+.052,.566,.619,.634,0xbaa388);
        north.B(x,d,h+.68,.609,.69,.113,0xe6dbc5)
      }
      if(j===0||j===4)k.roofUnit(north,x,-5.93,h+.111,3.36,2.459,.939,2,0x9e9381)
    }
  }
  function low(b){
    k.shell(b);sector(name('Low roof north of library'));
    const f=frames.libNorthN,h=b.height;
    for(const e of [f,frames.libNorthS,frames.libNorthW,frames.libNorthE]){
      k.streetWall(e,b,h,'pearl',0xe8e7dd);
      e.B(0,.127,h-.241,e.length+.271,.314,.209,0x798485);
      e.B(0,.054,.097,e.length,.155,.495,0x827c6f);
      const n=Math.max(1,Math.floor(e.length/3.35));
      for(let i=0;i<n;i++){
        const w=e.length/n,x=(i+.5-n*.5)*w;
        e.B(x-w*.5,.063,.195,.151,.222,h-.292,0x969c97);
        flat(e,x,.06,1.38,w*.738,1.174,0x474d48);
        for(let j=0;j<8;j++)flat(e,x,.077,1.432+.143*j,w*.706,.089,0x747c76)
      }
    }
    k.pitch(f,f.length,frames.libNorthE.length,h,.12,.612,0x65736e,{ribs:.75,steel:0x97a298});
    for(const x of [-16,16])f.B(x,-1.83,h+.24,11.34,2.95,.138,0xa9aea4)
  }
  for(const b of H.houses){
    if(b.style==='flats')laneFlats(k,b);
    if(b.style==='pitchHouse')twelve(b);
    if(b.style==='low')low(b);
    if(b.style==='classroom'||b.style==='court')linClassroom(k,b);
    if(b.style==='sisters')informationSchool(k,b);
    k.flush()
  }
  northPitches(k);k.flush();
  linBorders(k);k.flush();
  sector(name('Linyuan road and garden'));
  const lanePaint=roadInk16(k.T,name('Linyuan • lane paint'),k.mesh);
  for(const [a,b]of H.junctions){
    const f=side(a,b);
    for(let i=-5;i<=5;i++)lanePaint.line(f,i*.676,0,.04294,.366,3.147,0xe5e1d0)
  }
  // One continuous paint pass against the actual polyline. Clear the
  // junctions and stop before the zebra at the mathematics building.
  const lane=H.roads.find(r=>r.key==='182857675');
  const gaps=[[217,224.45],[356.13,362.73],[392.62,401.32],[431.09,438.42]];
  const segments=lane.points.slice(1).map((p,i)=>[p,lane.points[i]]);
  for(const [a,b] of segments){
    const x=y=>a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1]);
    const run=(s,t,offset,width,color)=>{
      let r=Math.max(a[1],s),end=Math.min(b[1],t,459.61);
      const line=(l,h)=>{
        if(h-l<.02)return;
        const f=side([x(l),l],[x(h),h]);
        lanePaint.line(f,0,offset,.04294,f.length-.002,width,color)
      };
      for(const [l,h]of gaps){
        if(l>r)line(r,Math.min(l,end));
        r=Math.max(r,h)
      }
      line(r,end)
    };
    for(let y=224.8;y<460;y+=5.73)run(y,y+2.49,0,.106,0xe6b95e);
    for(const sign of [-1,1])run(224,460,sign*(lane.width/2-.14),.106,0xdcb261)
  }
  lanePaint.add();
  for(const [x,y] of [[130.37,267.19],[127.13,304.1],[129.63,392.26],[134.31,430.53],[193.31,437.49]]){
    k.rod(x,y,.033,.014,.341,0x6f6760);
    k.rod(x,y,.046,.004,.301,0x8b8981);
    for(let j=-4;j<=4;j++)k.box(x+.06*j,y,.049,.014,Math.sqrt(.291**2-(j*.06)**2)*2,.004,0x56514c)
  }
}

// Planting in the screened courts. Only on the already blocked grass,
// never on the walking lanes, landing pads or the football turf.
function linBorders(k){
  const {H,push,round,sector,name,choice,rand,sheet}=k;
  sector(name('Linyuan · low garden planting'));
  const face=sheet('trim').face;
  const leaf=[0x6c812e,0x778942,0x798446,0x656d2e,0x8c9641,0xa6a650,0x62693b];
  function patch(s,r,w,d,height,n,flowers=false){
    for(let i=0;i<n;i++){
      const x=s+(rand()-.5)*w,z=r+(rand()-.5)*d,a=.157+rand()*.233,
          h=height*(.517+rand()*.428);
      k.beds16?.border(z,-x,a,h,flowers&&i%3===0);
      if(i%5===0)push(round,choice(leaf),[z,.121+h*.429,-x],[a*1.171,h*.817,a*1.236],rand()*4);
      for(let j=0;j<4;j++){
        const t=rand()*2.01+Math.PI/2*j,u=Math.cos(t)*a,v=Math.sin(t)*a,tone=choice(leaf);
        face([[x,z,.094],[x+u*.402-v*.311,z+v*.402+u*.311,h+.086],
              [x+u,z+v,h*.91],[x+u*.361+v*.226,z+v*.361-u*.226,h+.062]],tone)
      }
      if(flowers&&i%3===0){
        const tone=choice([0xd48031,0xe7bd61,0xdba645,0xffce6d,0xe4b332,0xe3d0a7]);
        for(let j=0;j<4;j++){
          const u=x+rand()*.141,v=z+rand()*.193,ht=.24+h*1.042-j*.021;
          face([[u-.062,v-.036,ht],[u-.044,v+.063,ht+.031],[u+.053,v+.04,ht-.041],
                 [u+.067,v-.028,ht+.028]],tone)
        }
      }
    }
  }
  for(const [x,z,w,d]of [[91.38,418.84,5.19,2.267],[106.96,418.61,11.68,2.317],
             [91.68,425.62,3.079,1.147],[103.267,425.66,6.588,1.101]]){
    patch(x,z,w,d,.373,Math.round(w*7.3),true)
  }
  for(const [x,z,v,r]of [[50.79,246.81,86.22,263.45],[89.55,246.917,118.142,262.76],
           [51.77,289.113,77.176,302.117],[80.856,289.113,118.682,302.171],
           [51.739,329.132,90.21,336.823],[94.719,329.378,117.543,336.823],
           [51.7,376.416,69.78,393.311],[92.74,372.171,104.94,393.711],[109.21,373.151,118.54,392.729],
           [231.92,361.83,252.68,368.841],[256.34,362.817,277.45,368.941],
           [282.92,363.74,306.79,369.87]]){
    patch((x+v)/2,(z+r)/2,v-x-.54,r-z-.47,.324,Math.round((v-x)*(r-z)*.266));
    patch((x+v)/2,z+.527,v-x-.74,.672,.437,Math.round((v-x)*2.301),true)
  }
  for(const [x,y]of H.trees)if(x>87&&x<117&&y>416&&y<427||x>140&&x<279&&y>438){
    for(let j=0;j<4;j++){
      let a=j*1.571;
      const x0=x+.571*Math.cos(a),r0=y+.571*Math.sin(a);
      k.box(x0,r0,.069,j%2?1.193:.087,j%2?.087:1.188,.063,0xbcb4a1)
    }
  }
  // Interleaved saplings in the angled planting strip west of the pitch.
  const turf=H.green.coordinates;
  const polygons=H.green.type==='Polygon'?[turf]:turf;
  function contains(ring,x,y){
    let test=false;
    for(let i=0,j=ring.length-1;i<ring.length;j=i++){
      const [u,v]=ring[i],[p,q]=ring[j];
      if((v>y)!==(q>y)&&x<(p-u)*(y-v)/(q-v)+u)test=!test
    }
    return test
  }
  const juvenile=pitchSaplings16(k);
  // Four outer stems used to sit right on the angled lawn edge.
  const inward=[[348.861,387.647,348.611,387.345],[348.861,394.581,349.367,395.192],
    [352.222,415.383,352.566,414.805],[352.222,422.317,352.006,422.597]];
  for(let s=345.5;s<362;s+=3.361)for(let r=384.18;r<423;r+=3.467){
    if(!polygons.some(g=>contains(g[0],s,r)&&!g.slice(1).some(z=>contains(z,s,r))))continue;
    if(H.trees.some(([x,y])=>Math.hypot(s-x,r-y)<1.8))continue;
    const q=inward.find(t=>Math.hypot(s-t[0],r-t[1])<.003);
    juvenile.plant(q?q[2]:s,q?q[3]:r,choice([0x859140,0x9e9d3d,0xa0973e,0xe2b04b]),rand()*3.235,
      choice(leaf),rand()*2.17)
  }
  juvenile.finish()
}

// These young broadleaves stand by the pitch. Use the larger trees' bark,
// but a shorter stem with two leading limbs and smaller outer branchlets.
// Ring offsets are in Three coordinates. All the bark seams share the
// normals of the same ring so they remain smooth when viewed from above.
function pitchSaplings16(k){
  const {T}=k,V=T.Vector3, rnd=studyRandom(614714);
  const p=[],n=[],t=[],c=[],idx=[],tint=new T.Color(),grain=new T.Color();
  let sites=0;
  const curl=studyRandom(62);
  const offset=(pt,r,h,a)=>pt.clone().add(new V(r*Math.cos(a),h,r*Math.sin(a)));
  function limb(points,rad,sides,wash){
    const off=p.length/3,turn=rnd()*4,dist=rnd(),thick=1.15+1.29*rnd();
    let len=0,u=null;
    for(let i=0;i<points.length;i++){
      const pt=points[i],dir=points[Math.min(i+1,points.length-1)].clone().sub(points[Math.max(0,i-1)]).normalize();
      if(!u)u=new V(1,0,0);
      if(i)len+=pt.distanceTo(points[i-1]);
      u.addScaledVector(dir,-u.dot(dir)).normalize();
      const v=dir.clone().cross(u).normalize();
      for(let j=0;j<=sides;j++){
        const angle=2*Math.PI*j/sides,flute=Math.cos(4*angle+turn+.24*len);
        const normal=u.clone().multiplyScalar(Math.cos(angle)).addScaledVector(v,Math.sin(angle));
        const centre=pt.clone().addScaledVector(normal,rad[i]*(1+.072*flute+.034*Math.cos(angle*7-turn)));
        p.push(...centre.toArray());n.push(...normal.toArray());
        t.push(j/sides+.04*len,dist+len*(sides>8?.79:thick));
        let b=(.87+.123*flute+.12*Math.cos(angle-turn))*(i===0?.663:.957);
        const glow=wash&&i<3?.875:1;
        c.push(b*.185*glow,b*.104*glow,b*.067*glow);
        if(i&&j<sides){
          const m=off+i*(sides+1)+j,a=m-(sides+1);
          idx.push(a,a+1,m,a+1,m+1,m)
        }
      }
    }
  }
  function plant(s,r,top,phi,bottom,tilt){
    sites++;
    const h=.92+.299*rnd(),root=new V(r,.014,-s);
    const point=(dx,y,dz)=>root.clone().add(new V(dx,y*h,dz));
    const lo=point(.069*rnd()-.04,.66,.056*rnd()-.041);
    const fork=offset(lo,.084,.352*h,phi+.82);
    const rise=offset(fork,.087,.447*h,phi-1.2);
    const head=offset(rise,.123,.61*h,phi+2.28);
    limb([root,point(0,.095,0),point(.011,.24,-.015),lo,fork,rise,head],[.099,.076,.059,.047,.04,.028,.014],12,true);
    const gold=new T.Color(top),low=new T.Color(bottom);
    const leaves=(pt,w,y,z,angle,ink)=>{
      const col=ink.getHex();
      // A small solid core gives the distant silhouette and casts the
      // shadow. Separate fans overlap on either side of that silhouette.
      if(w>.256)k.push(k.round,grain.copy(ink).multiplyScalar(.472).getHex(),pt.toArray(),[w*.896,y*.975,z*.896],angle);
      k.beds16.crown(pt.x,pt.y,pt.z,w,y,z,angle,col)
    };
    for(let i=0;i<11;i++){
      const u=i/10,a=phi+2.39996*i+.314*rnd();
      const centre=(i<5?fork:rise).clone().lerp(i<5?rise:head,i<5?i*.14:.124*(i-5));
      const b=offset(centre,.163+.114*rnd(),h*(.165+.079*rnd()),a);
      const reach=(.211+.229*rnd())*(1.-.52*u*u);
      const d=offset(b,reach,h*(.134+.081*rnd()),a+.284*(rnd()-.5));
      const tip=offset(d,.126+.164*rnd(),h*(.13+.154*rnd()),a-.218);
      limb([centre,b,d,tip],[.026-.008*u,.018,.012,.0051],7);
      const w=.247+.106*rnd(),v=.202+.143*rnd();
      const ink=tint.copy(low).lerp(gold,.323+.517*u+.151*rnd()).multiplyScalar(.933+.137*rnd());
      leaves(tip,w,v,.944*w,tilt+i*1.38,ink);
      for(let q=0;q<4;q++){
        const phi=tilt+q*1.571+i*.721;
        const out=offset(tip,.211+.167*rnd(),-.153+.384*rnd(),phi);
        const b=.099+.059*rnd();
        limb([tip,out],[.0064,.0019],4);
        leaves(out,b,b*(.65+.467*rnd()),b*1.648,phi+1.57,
          tint.copy(low).lerp(gold,.189+.56*u+.183*rnd()).multiplyScalar(.942+.567*rnd()));
        if(q%2===0||curl()>.652){
          const sprig=offset(out,.094+.087*curl(),-.034+.177*curl(),phi+curl()-.5);
          leaves(sprig,b*1.034,b*.43,b*1.29,phi+1.57,tint.copy(gold).multiplyScalar(.936+.442*curl()))
        }
      }
      for(let j of [-1,1]){
        const side=offset(d,.131+.149*rnd(),h*(.16*rnd()+.023),a+j*(.807+.415*rnd()));
        limb([d,side],[.009,.0032],5);
        leaves(side,.166+.069*rnd(),.15+.06*rnd(),.19+.07*rnd(),a+j*.486,
          tint.copy(low).lerp(gold,.211+.483*u+.194*rnd()).multiplyScalar(.743+.217*rnd()))
      }
    }
    leaves(offset(head,.041,h*.08,phi),.445,.279,.375,tilt,gold);
    leaves(offset(rise,.045,h*.067,phi),.38,.295,.393,phi,tint.copy(gold).lerp(low,.586))
  }
  function finish(){
    const geometry=new T.BufferGeometry();
    for(const [key,a,d] of [['position',p,3],['normal',n,3],['color',c,3],['uv',t,2]])geometry.setAttribute(key,new T.Float32BufferAttribute(a,d));
    geometry.setIndex(idx);
    const tree=k.mesh('Trunks / Linyuan / branching saplings',geometry,k.woodMat,true,false,true);
    tree.userData.saplings16=sites
  }
  return {plant,finish}
}
