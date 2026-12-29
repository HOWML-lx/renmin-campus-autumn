/* Phase 16. All openings are measured in the same horizontal frame as the
   ground mask. The animation is a function of the camera position: it works
   on a return visit, a stopped frame, at low frame rates and in fly mode. */
function buildBoundary16(api){
  const k=westFabric(api),{T,data,sector,frame,side,sheet,skin,mesh,flat,facets}=k;
  const H=data.phase16,iron=0x364845,pine=0x246047,edge=0x437660,jade=0x256655;
  const pale=0xd1cabe,stone=0xafa69b,shadow=0x68685e,steel=0xa6adab,trim=0x4b585c;
  const moving=[];
  const interpolate=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
  const ease=u=>u<0?0:u>1?1:u*u*(3-2*u);
  const dyn=(f,n,off=0,range=1.46)=>{
    const [s,r]=f.pt(off,0),[a,b]=f.u;
    moving.push({s,r,a,b,n,range,at:NaN})
  };
  // Square piers, brick sill and a dark picket fence. Two crossing facets
  // give a solid edge at grazing angles without thousands of box calls.
  const posts=new Set();
  for(const path of H.rim){
    for(let j=1;j<path.length;j++){
      const a=path[j-1],b=path[j],pieces=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/66);
      for(let i=0;i<pieces;i++){
        const p=interpolate(a,b,i/pieces),q=interpolate(a,b,(i+1)/pieces);
        const f=side(p,q),L=f.length,N=Math.max(1,Math.round(L/5.97)),W=L/N;
        sector('16 / boundary '+Math.floor(p[0]/65)+' '+Math.floor(p[1]/65));
        const deep=sheet('trim');
        for(let z=0;z<=N;z++){
          const u=z*W-L/2;
          const key=f.pt(u,0).slice(0,2).map(x=>x.toFixed(3)).join('_');
          if(!posts.has(key)){
            posts.add(key);
            f.B(u,0,.003,.434,.428,2.019,0x998e7f);
            for(const dir of [-1,1])skin(f,u,dir*.215,.4,.428,1.58,'oxide',0xdac7ad,2.58);
            f.B(u,0,.016,.486,.472,.427,0xaba293);
            f.B(u,0,1.998,.49,.493,.11,pale);
            f.B(u,0,2.107,.527,.531,.062,0x716c63);
            f.B(u,0,2.167,.419,.43,.055,stone)
          }
          if(z===N)break;
          const m=u+W*.5,w=W-.427;
          f.B(m,0,.005,w,.279,.368,stone);
          f.B(m,0,.369,w,.31,.069,pale);
          for(const y of [.53,1.663,1.831])f.B(m,0,y,w,.075,.054,iron);
          for(const d of [-1,1])skin(f,m,d*.141,.05,w,.309,'pearl',0xddd7c9);
          const count=Math.ceil(w/.148);
          for(let v=1;v<count;v++){
            const x=u+.214+v*w/count,y=1.909+(v%3===0?.077:0);
            flat(f,x,.001,.436,.029,y-.436,iron);
            deep.face([f.pt(x,-.019,.436),f.pt(x,.019,.436),f.pt(x,.019,y),f.pt(x,-.019,y)],0x4d5b57);
            if(v%3===0)deep.face([f.pt(x-.036,0,y-.061),f.pt(x+.036,0,y-.061),f.pt(x,0,y+.031)],iron)
          }
          f.B(m,-.042,.437,.068,.06,1.492,iron)
        }
      }
    }
  }
  const brush=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,metalness:.24,roughness:.36});
  const clear=new T.MeshStandardMaterial({side:T.DoubleSide,transparent:true,opacity:.52,
        depthWrite:false,color:0x83bfbd,roughness:.185,metalness:.086});
  function locate(o,f,u,d,y=0){
    const [s,r]=f.pt(u,d);
    o.position.set(r,y,-s);o.rotation.y=f.angle;o.userData.movingGate=true;
    return o
  }
  function block(g,x,y,w,h,z,d,t){
    // Local geometry uses X along the aperture and Z along the surface normal.
    const p=(i,j,k)=>[-z-d*k,x+w*i,y+h*j];
    for(const l of [0,1]){
      g.face([p(l,0,0),p(l,1,0),p(l,1,1),p(l,0,1)],t,null,!l);
      g.face([p(0,l,0),p(0,l,1),p(1,l,1),p(1,l,0)],t,null,!l);
      g.face([p(0,0,l),p(1,0,l),p(1,1,l),p(0,1,l)],t,null,!l)
    }
  }
  function scanner(f,u,keep){
    if(!keep){
      f.B(u,0,.02,.256,1.469,.12,trim);
      f.B(u,0,.134,.241,1.427,.813,steel);
      f.B(u,0,.941,.251,1.432,.048,0x6b7474);
      f.B(u,0,.987,.242,1.423,.064,0x273333);
      for(const dir of [-1,1]){
        f.B(u+dir*.122,0,.878,.011,1.272,.027,0x97e1c0);
        f.B(u+dir*.124,0,.225,.012,1.266,.037,0x718281);
        f.B(u+dir*.124,0,.39,.012,1.279,.029,0x576569);
        f.B(u,dir*.714,.202,.194,.013,.709,0x82908c);
        f.B(u,dir*.722,.631,.155,.012,.248,0x213235);
        for(const t of [-1,1])f.span(u+.046*t,.722,u,.79,dir*.733,.017,.01,0x76ffad);
        for(let y=.265;y<.359;y+=.025)f.B(u,dir*.723,y,.125,.01,.008,trim)
      }
    }
    // A short, bevelled reader, green status bar and two sensor windows.
    for(const q of [-1,1]){
      const d=q*.472;
      f.B(u,d,1.049,.15,.119,.113,trim);
      f.B(u,d,1.127,.191,.084,.264,0x222e34);
      f.B(u,d+q*.044,1.182,.168,.011,.186,0x445b62);
      f.B(u,d+q*.051,1.203,.138,.009,.13,0x162936);
      f.B(u,d+q*.057,1.202,.112,.006,.018,0x56dc97);
      f.B(u,d+q*.057,1.34,.031,.005,.019,0x9cbbba);
      f.B(u,d+q*.053,1.168,.139,.008,.014,0x83e9b9)
    }
  }
  function pedestrian(name,stations,existing){
    sector('16 / '+name+' turnstiles');
    const f=side(stations[0],stations[stations.length-1]),half=f.length*.5;
    for(let j=0;j<stations.length;j++){
      const u=-half+f.length*j/(stations.length-1);
      scanner(f,u,existing);
      if(!j)continue;
      const w=f.length/(stations.length-1),mid=u-w/2,leaves=[];
      const h=existing?.154:.138;
      for(const dir of [-1,1]){
        const at=mid-dir*(w/2-h),len=w/2-h-.028;
        const g=facets(),x=dir>0?0:-len;
        const insert=new T.BoxGeometry(len,.509,.019);
        insert.translate(dir*len/2,.622,0);
        const pane=locate(mesh('16 / '+name+' glass wing',insert,clear,false,true),f,at,dir*.014);
        pane.renderOrder=3;
        for(const y of [.349,.864])block(g,x,y,len,.027,-.016,.032,steel);
        block(g,dir>0?len-.02:-len,.36,.02,.517,-.017,.034,0x7eb6b2);
        block(g,-.016,.319,.032,.586,-.021,.042,trim);
        for(const side of [-1,1]){
          const y=side*.0104;
          block(g,x+.017,.649,len-.034,.024,y-.0008,.0016,0xeef6dd);
          block(g,x+.017,.585,len-.034,.044,y-.0008,.0016,0x458472)
        }
        const item=locate(mesh('16 / '+name+' brushed pivot',g.geometry(),brush,false),f,at,dir*.014);
        leaves.push([dir,pane,item])
      }
      dyn(f,t=>{for(const [dir,pane,item]of leaves)
        pane.rotation.y=item.rotation.y=f.angle+dir*1.56*t},mid,w*.5+.32)
    }
  }
  for(const entry of H.controls)pedestrian(...entry);
  // Stadium transoms and sliding screens. The mesh itself is patterned,
  // the rails and the edge strips keep a physical silhouette at the posts.
  const tile=paper(256);
  tile.strokeStyle='#fff';tile.lineWidth=9;tile.beginPath();
  tile.moveTo(0,128);tile.lineTo(128,0);tile.lineTo(256,128);tile.lineTo(128,256);tile.closePath();tile.stroke();
  tile.lineWidth=7;tile.strokeStyle='#cedbd3';tile.beginPath();
  tile.moveTo(1,126);tile.lineTo(129,254);tile.moveTo(130,1);tile.lineTo(256,127);tile.stroke();
  // An opaque pad near the crossing is sampled by the same material for
  // all the edge rails. Hardware and grille can share a draw call.
  tile.fillStyle='#fff';tile.fillRect(0,118,10,20);
  const wire=k.material('16 / tennis screen',tile,{vertexColors:true,alphaTest:.017,
         transparent:true,depthWrite:false,opacity:.975,roughness:.78});
  wire.map.anisotropy=8;netCoverage16(T,wire);
  const lintels=facets();
  function net(g,pt,u,v,width,height,c){
    const face=(x,y,w,h,bar=false)=>{
      const tex=bar?Array(4).fill([.017,.5]):[[0,0],[w/.11,0],[w/.11,h/.11],[0,h/.11]];
      const z=bar?.018:0;
      g.face([pt(x,z,y),pt(x+w,z,y),pt(x+w,z,y+h),pt(x,z,y+h)],bar?c:0x477267,tex)
    };
    face(u+.029,v+.027,width-.058,height-.056);
    for(const x of [u,u+width-.041])face(x,v,.041,height,true);
    for(const y of [v,v+height*.46,v+height-.041])face(u+.04,y,width-.08,.041,true)
  }
  for(const [a,b,h,kind]of H.nets){
    const f=side(a,b),l=f.length,w=l*.5,c=kind==='blue'?0x365b72:pine;
    const top=kind==='football'?2.55:2.378;
    sector('16 / pitches '+Math.floor(a[0]/80)+' '+Math.floor(a[1]/77));
    f.B(0,.003,top,l,.114,.104,c);f.B(0,-.008,h-.036,l,.089,.079,c);
    f.B(0,.123,top-.024,l+.322,.091,.109,edge);
    net(lintels,f.pt,-w,top+.102,l,h-top-.124,c);
    const doors=[];
    for(const dir of [-1,1]){
      const g=facets(),u=dir===-1?-w:.002;
      net(g,(x,z,y)=>[-z,x,y],u,.083,w-.002,top-.119,c);
      const o=locate(mesh('16 / sliding mesh '+kind,g.geometry(),wire,false,true),f,0,.155);
      o.renderOrder=2;doors.push([dir,o]);
      f.B(dir*(w-.08),.02,.035,.151,.176,.226,0x626f65);
      f.B(dir*(w-.094),.073,top-.072,.117,.252,.152,0x436452)
    }
    dyn(f,t=>{for(const [dir,o] of doors){const [x,y]=f.pt(dir*t*(w+.017),.155);o.position.set(y,0,-x)}},0,w+.79)
  }
  const grille=mesh('16 / netting above doors',lintels.geometry(),wire,false,true);
  grille.renderOrder=1;
  sector('16 / athletics entrance');
  const stadium=side(...H.fieldEast);
  stadium.B(0,0,2.671,7.145,.333,.412,pine);
  stadium.B(0,.065,3.074,7.386,1.573,.144,edge);
  stadium.B(0,0,3.218,7.388,1.577,.07,jade);
  stadium.label('田径场',0,.17,2.7,1.326,.353,'gold');
  for(const u of [-3.387,3.387]){
    stadium.B(u,0,.019,.215,.326,2.694,pine);
    stadium.B(u,0,.024,.244,.376,.269,stone);
    stadium.span(u,2.671,u*.814,3.105,-.019,.083,.114,pine)
  }
  for(let i=-2;i<=2;i++)stadium.B(i*1.57,.005,2.519,.067,.185,.176,pine);

  // Short rolling gates on the residential driveways, set between stone
  // sign piers. The folded end remains inside its mapped area when open.
  function drive(a,b,tag,culture=false){
    const f=side(b,a),W=f.length,east=W/2,west=-W/2;
    sector('16 / quiet garden '+tag);
    const col=culture?0x85695b:0x3f6356;
    f.B(west+.321,0,.02,.694,.707,1.982,0xc7bbaa);
    f.B(west+.321,0,.052,.773,.813,.313,0x817b6d);
    f.B(west+.32,0,1.987,.769,.801,.141,pale);
    f.B(west+.32,0,2.111,.822,.851,.059,shadow);
    f.B(west+.32,.359,.409,.523,.024,1.434,col);
    if(!culture)f.label('静园',west+.32,.381,.594,.431,1.056,'gold',true);
    for(let i=0;i<3;i++)f.B(west+.32,.382,1.712+.017*i,.346,.007,.009,0xd4c3a3);
    f.B(east-.275,.002,.022,.554,.553,1.598,0xb8b9ad);
    f.B(east-.275,.002,1.617,.666,.667,.128,col);
    f.B(east-.275,.283,1.06,.32,.051,.292,trim);
    f.B(east-.275,.313,1.118,.243,.021,.046,0x9ccd93);
    if(!culture){
      f.B(east-.275,.282,.541,.334,.023,.413,col);
      f.label('静园',east-.275,.302,.613,.312,.185,'gold')
    }
    const start=culture?east-.616:east-2.96;
    if(!culture){
      f.B(start,0,.054,.125,.332,1.369,steel);f.B(start,0,1.414,.147,.358,.116,col);
      for(const t of [-1,1]){
        f.B(east-1.081,t*.071,.075,.991,.046,.954,steel);
        for(let j=1;j<5;j++)flat(f,east-1.081,t*.095,.22+j*.14,.971,.013,0x7f8c84)
      }
      // Clear pedestrian path beside the track.
      f.B(east-1.035,0,1.029,1.017,.225,.092,trim)
    }
    const g=facets(),length=start-(west+.737),stride=length/14;
    for(const sign of [-1,1])for(let i=0;i<14;i++){
      const a=i*stride,b=a+stride,m=(a+b)/2,z=sign*.061;
      block(g,m-.021,.176,.042,1.039,z-.018,.036,0xabb1b0);
      block(g,m-.028,1.158,.056,.073,z-.025,.05,0xce5a42);
      for(const u of [0,1]){
        const y=u*.782+.23,t=(1-u)*.782+.23,d=z+sign*(u?.052:.025);
        g.face([[-d,a-.014,y],[-d,a+.014,y],[-d,b+.014,t],[-d,b-.014,t]],0xdbdcd6)
      }
      if(i%2===0)block(g,m-.051,.036,.102,.14,z-.022,.044,0x3f4545)
    }
    block(g,length-.136,.121,.147,1.278,-.213,.426,0x747f7c);
    block(g,length-.142,.303,.165,.926,.216,.009,steel);
    const o=locate(mesh('16 / rolling gate '+tag,g.geometry(),brush),f,west+.735,0);
    dyn(f,t=>{o.scale.x=1-.833*t},0,W*.54);
  }
  for(const [i,ends]of H.jingyuan.entries())drive(...ends,'jingyuan '+(i+1));
  drive(...H.culture,'culture',true);
  k.flush();
  return function approach(s,r,y){
    for(const row of moving){
      const x=s-row.s,z=r-row.r,across=Math.abs(x*row.a+z*row.b);
      const distance=Math.max(Math.abs(x*row.b-z*row.a),Math.max(0,across-row.range)*3.39);
      const t=ease((4.71-distance)/3.19)*ease((4.18-y)/1.31);
      if(t!==row.at){row.n(t);row.at=t}
    }
  }
}
