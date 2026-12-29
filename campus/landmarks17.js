'use strict';
// Measurements follow the individual entrance frames. Small fittings and
// engraving patterns are reconstruction details, not a transcription of notices.
function landmarks17(k,S){
  const {frame,raised,pipe,flat,zone17:zone}=k;
  const graphite=0x41494b,iron=0x606566,silver=0xb2b4ac,black=0x303438,brass=0xb69565,
        slate=0x888982,white=0xe7e2ce,glass=0xffefcd;
  const mount=t=>frame(t.center,t.unit,t.width);
  function uplight(f,x,d,y,w=.47){
    f.B(x,d,y,w,.18,.046,graphite);
    f.B(x,d-.018,y+.044,w-.044,.113,.079,iron);
    f.B(x,d-.019,y+.117,w-.073,.082,.014,white);
    for(const j of [-1,1])f.B(x+j*(w*.5-.016),d,y+.043,.032,.173,.116,black)
  }
  // Mats, set just inside each sheltered entrance. The backing and tread
  // ribs are separate geometry so the mat still casts a shadow at the edges.
  function mat(f,x,d,y,w,h){
    const rows=Math.ceil(h/.068);
    f.B(x,d,y-.003,w,h,.015,black);
    for(const i of [-1,1]){
      f.B(x+i*(w/2-.016),d,y+.012,.032,h,.006,iron);
      f.B(x,d+i*(h/2-.013),y+.012,w-.065,.024,.006,slate)
    }
    for(let i=0;i<rows;i++)
      f.B(x,d+(h-.063)*((i+.5)/rows-.5),y+.012,w-.081,.035,.007,0x535451)
  }
  function wallBox(f,x,d,y){
    f.B(x,d+.041,y,.23,.112,.413,black);
    f.B(x,d+.084,y+.034,.21,.123,.351,0xccc5ad);
    for(let j=0;j<4;j++)f.B(x,d+.123,y+.085+j*.072,.238,.073,.019,graphite);
    f.B(x,d+.089,y+.388,.262,.189,.037,iron);
  }
  function grooves(f,x,d,y,w,n=2){
    for(let j=0;j<n;j++)f.B(x,d-j*.031,y-.0013,w,.011,.0045,j?0x968e7c:0x888374)
  }
  // The contrasting tactile strips are cast into the last flat bay of the
  // ramp or landing. Keep the existing walk profile and clear turning circles.
  function warning(f,u,d,y,w,h){
    const count=Math.max(2,Math.floor(w/.31));
    for(let i=0;i<count;i++){
      const x=u+((i+.5)/count-.5)*w;
      f.B(x,d,y-.009,w/count-.005,h,.014,0xb5a17a);
      for(let j=-1;j<=1;j++)f.B(x+j*.075,d,y+.005,.031,h-.079,.009,0xd3bd8e)
    }
  }
  // Reverse faces of the five maps were unpainted. These small diagrams
  // indicate bearings from each board, not lengths or turn-by-turn routes.
  const directory=[['明德主楼','明德法学楼','世纪馆'],['图书馆','明德主楼','世纪馆'],
    ['汇贤大厦','明德法学楼','世纪馆'],['西门','明德商学楼','明德主楼'],['西门','明德法学楼','图书馆']];
  const destinations={'明德主楼':[872,342],'明德法学楼':[833,296.6],'世纪馆':[661,105],
    '图书馆':[240,280],'汇贤大厦':[905,157],'明德商学楼':[941,269],'西门':S.west.gate};
  S.west.signs.forEach(([s,r,name],i)=>zone('路牌背面 · '+name,()=>{
    const f=frame([s,r],[-1,0]),red=0x812735,ink=0x375152;
    f.B(0,.087,.779,1.516,.05,1.381,0xece4cd);
    f.B(0,.118,1.78,1.512,.027,.384,red);
    f.B(0,.004,2.221,1.682,.262,.057,0x52524b);
    raised(f,name,0,.136,1.806,1.179,.294,'#fff3dd','thin');
    for(const [j,key] of directory[i].entries()){
      const [u,v]=destinations[key],a=Math.atan2(v-r,s-u),dx=Math.cos(a),dy=Math.sin(a);
      const h=1.613-j*.322;
      const plot=(x,y)=>[-.532+dx*x-dy*y,h+dx*y+dy*x];
      const tail=plot(-.102,0),tip=plot(.094,0);
      for(const p of [tail,plot(.01,.074),plot(.01,-.074)])f.span(...p,...tip,.124,.023,.018,ink);
      raised(f,key,.144,.117,h-.104,.209*key.length,.214,'#314b4b','sans');
      if(j)flat(f,0,.115,h+.156,1.302,.009,0xa6a093)
    }
    for(const x of [-.644,.644])f.B(x,0,.046,.187,.243,.114,iron)
  }));
  zone('求是楼 · 匾边与台明',()=>{
    const f=frame([S.hallEnd,0],[0,1]);
    for(const sign of [-1,1]){
      const x=sign*5.37,bronze=0x7c582b;
      for(const dir of [-1,1]){
        flat(f,x+dir*.346,.344,1.573,.008,.977,bronze);
        flat(f,x,.344,2.061+.486*dir,.685,.008,bronze);
        flat(f,x,.345,2.085+.202*dir,.521,.006,bronze)
      }
      raised(f,'中国人民大学',x,.346,2.337,.52,.109,'#553821','thin');
      raised(f,'求是楼',x,.346,1.969,.577,.236,'#563427');
      raised(f,'QIUSHI',x,.346,1.742,.406,.088,'#654520','Georgia');
      for(let j=0;j<3;j++){
        const z=2.784+j*.227;
        f.B(4.288*sign,3.838,z,.118,.091,.059,0x5d4731);
        f.B(4.288*sign,3.879,z+.009,.081,.029,.039,brass)
      }
      // Shadow gap around the projecting bronze cap.
      f.B(5.61*sign,2.23,4.266,.087,5.04,.024,0x593427);
      f.B(5.64*sign,2.23,4.631,.048,5.064,.043,brass)
    }
    for(const u of [-3,-1,1,3]){
      f.B(u,.547,3.044,1.855,.057,.03,0x917755);
      for(const s of [-1,1]){
        f.B(u+s*.782,.561,3.002,.247,.071,.11,0x72674f);
        f.B(u+s*.747,.613,3.061,.344,.059,.032,brass);
        for(const y of [1.504,2.056])f.B(u+s*.131,.589,y,.067,.041,.071,brass)
      }
    }
    mat(f,0,1.203,.616,7.825,1.191);
    for(const x of [-2.736,0,2.736])uplight(f,x,4.656,4.75,.45)
  });
  for(const t of S.central.steps){
    const f=mount(t),b=t.rise*t.count+.012,w=t.width;
    zone('教学区 · '+t.key+' 台阶与扶手',()=>{
      for(let i=0;i<t.count;i++){
        const d=t.landing+(i+1)*t.run;
        grooves(f,0,d-.019,b-i*t.rise,w-.137)
      }
      if(!t.ramp)return;
      const [d0,d1]=t.rampEdges;
      for(const s of t.rampSides){
        const a=s*w/2,v=a+s*t.ramp;
        for(const d of [d0,d1]){
          for(let i=0;i<=7;i++){
            const x=a+s*t.ramp*i/7,h=b-(b-.012)*i/7;
            f.post(x,d,h-.028,.106,.055,iron);
            f.post(x,d,h+.076,.017,.062,silver)
          }
          // Stainless return bends only on the landing side; no posts
          // added in the path at the foot of the existing ramp.
          for(const [x,y,step] of [[a,b,-s*.211],[v,.012,s*.168]]){
            for(const h of [.486,.874]){
              pipe(f.pt(x,d,y+h),f.pt(x+step*.73,d,y+h),.032,0x698776);
              pipe(f.pt(x+step*.73,d,y+h),f.pt(x+step,d,y+h+(h>.5?-.047:.047)),.031,0x6d8679)
            }
            pipe(f.pt(x+step,d,y+.533),f.pt(x+step,d,y+.827),.032,0x698776)
          }
        }
        warning(f,a-s*.334,(d0+d1)*.5,b+.001,.397,Math.min(.952,d1-d0-.25));
      }
    })
  }
  for(const t of S.district.stairs){
    if(t.key==='century'||t.key==='centurySouth'||!t.count)continue;
    const f=mount(t);
    zone('石材收口 · '+t.key,()=>{
      for(let i=0;i<t.count;i++){
        const cut=t.cheek&&i<t.cheek.risers?t.cheek.inset:0;
        const x=cut?-t.cheek.direction*cut*.5:0;
        const d=t.landing+(i+1)*t.run;
        grooves(f,x,d-.087,t.top-i*t.rise+.014,t.width-cut-(t.cheek?.56:.328));
      }
    })
  }
  zone('图书馆 · 柱廊与门槛',()=>{
    const t=S.district.stairs.find(q=>q.key==='library'),f=mount(t),L=S.district.reading.library.model;
    for(const [x,d,r] of t.posts){
      const h=d===0&&Math.abs(x)>8?L.outer:L.inner;
      for(const dir of [-1,1]){
        f.B(x+dir*r,d,.694,.067,2*r+.023,.062,iron);
        f.B(x,d+dir*r,.696,2*r+.054,.063,.061,iron);
        f.B(x,d+dir*(r-.004),h-.115,2*r+.097,.098,.055,0x67696a)
      }
      if(!d){
        uplight(f,x,d+r-.133,h+.004,.545);
        if(Math.abs(x)>8)wallBox(f,x,d+r+.003,1.669)
      }
    }
    // Louvered light wells under the cross-beam, mounted at the joints.
    for(let i=-2;i<=2;i++){
      const x=L.pitch*i*.5;
      if(Math.abs(i)===1)continue;
      for(const sign of [-1,1]){
        const p=x+sign*1.815;
        f.B(p,-.102,L.low-.716,.903,.441,.126,0x545959);
        f.B(p,-.099,L.low-.737,.808,.33,.036,0xe7ddc2);
        for(let j=-2;j<=2;j++)f.B(p+.128*j,-.094,L.low-.742,.018,.346,.013,0x8f8a7f)
      }
    }
    for(const s of [-1,1]){
      f.B(s*L.pitch*.459,.028,L.low+.522,.066,.129,L.high-L.low-1.04,0x64696c);
      f.B(0,.025,L.sign+s*1.16,L.pitch*.912,.122,.031,0x6e7370);
      for(const x of [3.18,7.422]){
        f.B(s*x,-10.688,L.canopyTop-1.149,.667,.226,.118,iron);
        f.B(s*x,-10.696,L.canopyTop-1.187,.56,.178,.051,glass)
      }
    }
    mat(f,0,-10.066,.619,5.716,1.355);
    // Radial mat joints around the four corner bases, in the forecourt stone.
    for(let j=-10;j<=10;j++){
      f.B(j*1.265,-5.146,.613,.009,9.381,.003,0x9e998e)
    }
    for(let j=1;j<=10;j++)f.B(0,-.891*j,.614,26.032,.008,.003,0x9b9589)
  });
  for(const t of S.district.stairs.filter(q=>q.key==='century'||q.key==='centurySouth')){
    const f=mount(t);
    zone('世纪馆 · '+t.key+' 檐下',()=>{
      for(let j=-2;j<=2;j++){
        const x=j*1.91;
        f.B(x,2.097,9.554,.836,.232,.172,iron);
        f.B(x,2.097,9.539,.726,.183,.033,glass);
        for(const d of [1.67,2.52])f.B(x,d,9.619,.139,.624,.071,0xadada6)
      }
      for(const s of [-1,1]){
        f.B(s*7.389,2.178,9.161,1.344,3.104,.046,0x919398);
        for(let j=0;j<3;j++){
          f.B(s*7.387,1.399+j*.786,9.129,.511,.287,.049,iron);
          f.B(s*7.387,1.399+j*.786,9.108,.421,.219,.036,glass)
        }
        for(const x of [1.252,2.504,3.756])
          for(const y of [4.511,5.543])f.B(s*x,1.007,y,.091,.134,.096,silver);
        for(const x of [2.1,10.088])warning(f,x*s,9.06,3.721,1.86,.311)
      }
      mat(f,0,1.702,3.711,7.544,1.126)
    })
  }
  for(const t of S.west.steps){
    if(t.sunken)continue;
    const f=mount(t),w=t.width;
    zone('明德楼群 · '+t.key+' 台缘',()=>{
      for(let i=0;i<t.count;i++){
        const d=t.landing+(i+1)*t.run+(t.mid&&i>=t.mid.after?t.mid.length:0),y=t.top-i*t.rise+.045;
        // Leave a clear reveal around the slanted cylindrical school badge.
        if(t.badge&&Math.abs(d-t.drum.depth)<t.drum.radius+.63){
          for(const s of [-1,1])grooves(f,s*(w*.25+.913),d-.091,y,w/2-2.42)
        }else grooves(f,0,d-.091,y,w-.677)
      }
      if(!t.badge)return;
      for(const s of [-1,1]){
        for(let i=0;i<=4;i++){
          const d=.46+i*1.137;
          f.B(s*w*.5,d,t.top+.426,.246,.079,.037,slate)
        }
        warning(f,s*11.73,5.419,t.top+.049,2.168,.342)
      }
    })
  }
}

function drains17(k){
  // Machine rings, seating groove, picking holes and raised chevrons.
  // Four millimetres from wearing course to top tread. No duplicate sheet
  // in the central disc. Batches are small enough for street-level culling.
  const cells=new Map();
  for(const row of window.ROAD17.covers){
    const id=Math.floor(row[0]/158)*100+Math.floor(row[1]/146);
    if(!cells.has(id))cells.set(id,[]);
    cells.get(id).push(row);
  }
  const rng=studyRandom(561734);
  for(const [cell,rows] of cells)k.zone17('路面 · '+cell,()=>{
    const {face}=k.sheet('trim');
    for(const [s,r,h,a] of rows){
      const f=k.frame([s,r],[Math.cos(a),Math.sin(a)]);
      const metal=rng()>.36?0x494949:0x595550;
      const pt=(angle,rad,up)=>f.pt(rad*Math.cos(angle),rad*Math.sin(angle),h+up);
      const top=.00362;
      const rim=[[.383,.00088,0x3c3b39],[.372,.00154,0x484342],[.347,.00194,0x282727],
        [.334,.00313,0x6d6a5e],[.316,top,metal]];
      for(let i=0;i<40;i++){
        const x=i*Math.PI/20,y=(i+1)*Math.PI/20;
        for(let j=1;j<rim.length;j++){
          const [u,b,c]=rim[j-1],[v,d]=rim[j];
          face([pt(x,u,b),pt(x,v,d),pt(y,v,d),pt(y,u,b)],c)
        }
        face([pt(0,0,top),pt(y,.316,top),pt(x,.316,top)],metal)
      }
      const bar=(x,y,w,d,z,tone)=>{
        face([f.pt(x-w/2,y-d/2,h+z),f.pt(x-w/2,y+d/2,h+z),
          f.pt(x+w/2,y+d/2,h+z),f.pt(x+w/2,y-d/2,h+z)],tone)
      };
      for(const t of [-1,1]){
        bar(.273*t,0,.036,.096,.00485,0x22211f);
        bar(.296*t,0,.005,.101,.00487,0x878175)
      }
      for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++){
        const x=i*.054,z=j*.05;
        if(x*x+z*z>.273**2||Math.abs(x)>.236&&Math.abs(z)<.069)continue;
        const tone=(i+j)%2===0?0x67655f:0x747269;
        const u=(i+j)%2===0?.017:-.017;
        face([f.pt(x-u+.004,z-.016,h+.00482),f.pt(x-u-.004,z-.016,h+.00482),
           f.pt(x+u-.004,z+.016,h+.00482),f.pt(x+u+.004,z+.016,h+.00482)],tone)
      }
    }
  })
}
