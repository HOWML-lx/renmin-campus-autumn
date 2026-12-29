'use strict';
// Service courts, small changes of grade and pedestrian equipment.
function everyday17(k){
  const {frame,side,pipe,raised,flat,skin,zone17:zone,block17:block,data}=k;
  const P=data.residence;
  const steel=0xa1a9a6,light=0xd7d6cd,black=0x364043,cherry=0x942c37,old=0x848480,
        painted=0xf6f5e9,ink=0x32494f,rim=0x777e7c,stone=0xaaa59b,brass=0xbe8950;
  const beam=(f,a,b,d,z,r,c)=>pipe(f.pt(a,d,z),f.pt(b,d,z),r,c);
  function streetDrain(a,x,d,y,len,w=.28){
    a.B(x,d,y,len,w,.013,0x4e5857);
    const n=Math.floor(len/.087);
    for(let i=0;i<n;i++)a.B(x+len*((i+.5)/n-.5),d,y+.013,.037,w-.058,.006,old);
    for(const s of [-1,1])a.B(x,d+s*(w*.5-.009),y+.009,len+.035,.031,.012,steel);
  }
  // Waist-high bow rails. Low sections at gate returns stop before crossing
  // points and driveways. Each span is a separate, rounded walk obstacle.
  function curbRail(p,q){
    const a=side(p,q),n=Math.round(a.length/2.63),l=a.length/n;
    block(a,0,0,a.length+.12,.18,'谨勤路护栏');
    for(let j=0;j<=n;j++){
      const t=(j-n/2)*l;
      a.B(t,0,.041,.279,.306,.092,0x707771);
      a.B(t,0,.12,.057,.087,.824,painted);
      a.B(t,0,.876,.083,.101,.112,ink);
      a.B(t,0,.722,.061,.097,.073,brass);
      if(j===n)break;
      beam(a,t,t+l,0,.224,.025,light);
      const u=l/7;
      for(let i=0;i<7;i++){
        const x=t+u*(i+.5);
        for(const s of [-1,1])a.B(x+s*u*.431,0,.225,.032,.035,.514,painted);
        for(let m=0;m<5;m++){
          const h=m*Math.PI/5,b=h+Math.PI/5;
          a.span(x+Math.cos(h)*u*.431,.734+Math.sin(h)*.152,
                 x+Math.cos(b)*u*.431,.734+Math.sin(b)*.152,0,.032,.035,painted);
        }
      }
    }
  }
  zone('世纪馆北 · 谨勤路护栏',()=>{
    for(const [r,z] of [[121.87,136.96],[149.92,174.63],[190.23,197.15],[202.38,210.652]]){
      curbRail([699.998+.0021*(r-120),r],[699.998+.0021*(z-120),z]);
    }
    for(const [r,z] of [[172.692,183.686],[190.823,200.059],[203.51,211.67]]){
      curbRail([692.428,r],[692.45,z]);
    }
  });
  zone('知行 · 地下街入口',()=>{
    for(const entry of data.zhixing.low.filter(e=>e.key.startsWith('q'))){
      const [s,r]=entry.xy,[w,d,h]=entry.size;
      const a=frame([s,r-d*.5],[-1,0]),x=entry.key==='qEast'?-1.56:1.56;
      // The commercial area is below ground. Reproduce the two visible
      // threshold landings only. The footprint does not specify an interior.
      for(const i of [-1,1]){
        const p=x+i*1.059;
        a.post(p,1.034,.097,1.003,.032,steel);
        a.post(p,.551,.237,1.001,.032,steel);
        for(const y of [.556,1.042])pipe(a.pt(p,.412,y+.277),a.pt(p,1.188,y),.032,steel);
        a.post(p,1.026,.105,.053,.079,rim);
        block(a,p,.806,.093,.631,'知行入口扶手');
      }
      a.B(x,.564,2.591,2.119,.219,.349,0x8a2135);
      raised(a,'B1   地下商业街',x,.691,2.623,1.813,.267,'#ffefd4','sans');
      a.B(x,.586,1.24,1.836,.029,.076,0x9f223a);
      for(const p of [-.07,.07])a.post(x-.071+p,.622,.898,.806,.019,steel);
      streetDrain(a,x,1.303,.073,2.231,.171);
      const sign=frame([s+(entry.key==='qEast'?-1:1)*(w/2+.19),r],
                       [0,entry.key==='qEast'?1:-1]);
      sign.B(0,.347,3.037,d-.33,.173,.497,0x842439);
      raised(sign,'知行 Q 街区',0,.45,3.108,2.097,.324,'#fff5de','sans');
    }
  });
  zone('品园 · 验光与水房',()=>{
    const H=P.houses[7].coords[0],a=side(H[1],H[2]),u=a.length/2-17.334;
    // Frames displayed in the optician's existing bay.
    a.B(u,.291,.158,1.966,.417,.467,0x615349);
    a.B(u,.326,.613,1.894,.19,1.374,0x575a52);
    for(let j=0;j<3;j++){
      const y=.766+j*.402;
      a.B(u,.507,y-.051,1.928,.273,.044,0xc7b284);
      for(let t=-2;t<=2;t++){
        const x=u+t*.352,c=(j+t)%2?0x352e2c:0xceab69;
        a.B(x,.454,y,.031,.134,.113,light);
        a.B(x,.516,y+.093,.112,.023,.016,c);
        for(const i of [-1,1]){
          const z=x+i*.063;
          for(let l=0;l<8;l++){
            const h=l*Math.PI/4,b=h+Math.PI/4;
            a.span(z+Math.cos(h)*.051,y+.099+Math.sin(h)*.039,
              z+Math.cos(b)*.051,y+.099+Math.sin(b)*.039,.528,.008,.012,c);
          }
        }
      }
    }
    const t=P.entries.find(t=>t.key==='water'),b=frame(t.center,t.unit);
    // The two shop fronts remain adjacent. Keep bottles off the entrance steps.
    b.B(-2.792,.529,.064,1.054,.482,.668,rim);
    b.B(-2.792,.481,.732,1.172,.603,.063,steel);
    for(let i=-1;i<=1;i++){
      const x=-2.796+i*.346,c=[0x9c4a42,0x437c82,0xb89865][i+1];
      b.post(x,.529,.796,.412,.115,c);
      b.post(x,.529,1.208,.039,.113,steel);
      b.post(x,.529,1.247,.068,.066,black);
      b.post(x,.529,.801,.047,.116,ink);
      b.post(x+.122,.529,.964,.183,.016,c);
      for(const z of [.963,1.139])beam(b,x+.069,x+.14,.529,z,.016,c);
    }
    block(b,-2.79,.482,1.198,.661,'水壶架');
    for(const x of [-1,1]){
      const a=frame([804.835,9.21],[1,.0133]);
      for(let i=0;i<4;i++){
        const u=x*(i+.5)*5.558/8;
        a.B(u,.558,.703,.381,.039,.184,i===3?0x235478:0x875b24);
        for(let j=0;j<3;j++)flat(a,u,.58,.751+.032*j,.283-.031*j,.012,painted);
        for(const t of [-1,1])a.B(u+.223*t,.564,.092,.05,.077,.066,black);
      }
    }
  });
  zone('西区食堂 · 后勤通道',()=>{
    const H=P.houses[6],b=H.coords[0],a=side(b[1],b[0]);
    // Stainless exhaust stacks turn over the north parapet. Ducts attach
    // to wall brackets, above the clearance of the trolley route.
    const h=H.height;
    const spacing=a.length/Math.round(a.length/4.137);
    for(const x of [-spacing,0,2*spacing]){
      a.B(x,.382,3.661,.742,.568,h-2.837,steel);
      a.B(x,.299,3.393,.783,.74,.302,rim);
      for(let i=0;i<=5;i++){
        const y=3.821+i*1.235;
        a.B(x,.326,y,.853,.821,.068,rim);
        flat(a,x,.674,y+.115,.018,.935,0xb7bcbc);
      }
      a.B(x,-.512,h+.582,.765,2.419,.632,0xa9b1ad);
      a.B(x,-1.54,h+.351,.976,.52,.958,rim);
      a.B(x,-1.521,h+1.281,1.086,.824,.151,light);
    }
    // A screened recycling station and two hand trucks at the loading apron.
    const w=frame([955.28,75.129],[1,.0175]);
    w.B(0,0,.066,4.603,1.617,.097,stone);
    w.B(0,-.721,.158,4.539,.091,1.723,0x6c7773);
    w.B(0,0,1.861,4.76,1.789,.125,0x425755);
    for(const x of [-2.22,2.22]){
      w.B(x,.013,.162,.079,1.523,1.745,0x758480);
      w.B(x,.725,.16,.102,.111,1.741,ink);
    }
    for(let i=-2;i<=2;i++){
      const x=i*.823,c=[0x496e61,0x547567,0x696758,0x3f646b,0x424c4f][i+2];
      w.B(x,0,.234,.683,.847,.938,c);
      w.B(x,0,1.155,.762,.903,.092,black);
      w.B(x,.453,.686,.345,.033,.242,light);
      flat(w,x,.472,.783,.24,.051,c);
      w.B(x,.482,1.02,.418,.071,.046,black);
      for(const s of [-1,1])w.B(x+s*.261,-.262,.169,.083,.167,.158,black);
    }
    block(w,0,0,4.579,1.562,'后勤分类点');
    for(const i of [0,1]){
      const x=964.12+i*1.258,a=frame([x,75.04],[1,.0175]);
      for(const s of [-1,1]){
        for(const t of [-1,1]){
          const u=s*.327,d=t*.551;
          beam(a,u-.037,u+.037,d,.16,.095,black);
          a.post(u,d,.198,.979,.019,steel);
        }
        beam(a,-.356,.356,s*.551,1.171,.026,steel);
      }
      for(const y of [.226,.566,.902]){
        a.B(0,0,y,.779,1.231,.071,steel);
        a.B(0,0,y+.064,.685,1.133,.016,rim);
      }
      block(a,0,0,.847,1.29,'餐车');
    }
    for(const p of [[927.982,59.187],[927.81,32.266]]){
      const a=frame(p,[-.01673,.99986]);
      streetDrain(a,0,0,.072,2.227,.321);
    }
  });
  zone('品园 · 楼门细部',()=>{
    for(const t of P.steps){
      if(!['d1','d2','d3','d4','d5','d6','bath','water','canteen','xuezi','store','southExit'].includes(t.key))continue;
      const a=frame(t.center,t.unit);
      // The stair data use a shared front setback for the risers and landing.
      // Only add the sill edge where the entrance is not recessed.
      const y=t.top,d=t.landing+t.advance,wd=t.width;
      for(let i=0;i<t.count;i++){
        const base=t.rise*(t.count-i);
        const z=t.landing+t.run*(i+.79);
        a.B(0,z,base+.035,wd-.28,.041,.014,0x8d8679);
      }
      for(let i=-1;i<=1;i+=2){
        const s=wd*.5*i;
        if(wd>6&&wd<11)for(let j=0;j<3;j++)
          a.B(s-i*(.25+.071*j),d-.093,t.rise+.034,.039,.117,.016,brass);
      }
    }
  });
}
