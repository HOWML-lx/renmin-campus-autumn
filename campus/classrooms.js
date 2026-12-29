/* The four public faces share the central field axes.
   Recessed infill sits against the unmodified OSM shells. No walk-throughs. */
function buildClassrooms(tools){
  const {T,C,group,box,rod,push,pipe,mesh,poly,facets,material,frame,wall,door,byId,choose,rand}=tools;
  const zinc=0x777d80,lead=0x514d4e,teal=0x355854,patina=0x56857f,
    eggshell=0xe2ded3,limestone=0xcac4bd,slate=0x7f847d,relief=0xaaa29b;
  // One material per stone type. UVs follow each wall instead of a
  // world-space projection that would stretch across the V-shaped wings.
  const wraps=new Map();
  function skin(f,key,u,d,y,w,h){
    if(!wraps.has(key))wraps.set(key,facets());
    const surf=wraps.get(key),ex=key==='red'?3.2:7.2,ey=key==='red'?1.44:4.24;
    surf.face([f.pt(u-w/2,d,y),f.pt(u+w/2,d,y),f.pt(u+w/2,d,y+h),f.pt(u-w/2,d,y+h)],
      0xffffff,[[0,0],[w/ex,0],[w/ex,h/ey],[0,h/ey]])
  }
  function texture(key){
    return painted('Classroom cladding '+key,()=>{
      const c=paper(768,480),r=studyRandom(4439+key.length*333),brick=key==='red';
      const [base,contrast]=({ash:[[183,178,176],9],cream:[[219,214,203],7],
        chalk:[[231,230,221],6],red:[[156,67,54],23],warm:[[197,189,180],7]})[key];
      const rows=brick?18:6,cols=brick?14:6;
      c.fillStyle=brick?'#9f7567':'#8e8b85';c.fillRect(0,0,768,480);
      for(let i=-1;i<cols;i++)for(let j=0;j<rows;j++){
        const a=(i+(brick?.5*(j%2):0))*768/cols,b=j*480/rows;
        const delta=Math.round((r()-.5)*contrast);
        c.fillStyle='rgb('+base.map(n=>n+delta).join(',')+')';
        c.fillRect(a+.42,b+.46,768/cols-.86,480/rows-.95);
        c.fillStyle='#fffbef39';c.fillRect(a+.42,b+.46,768/cols-.8,1.18);
        c.fillStyle='#493b3e18';c.fillRect(a+.22,b+.36,1.23,480/rows-.62)
      }
      for(let i=0;i<45000;i++){
        c.fillStyle=i%2?'#30383f18':'#fffbf222';c.fillRect(r()*768,r()*480,1+r(),1+r())
      }
      return c
    })
  }
  function stairs(f){
    const {width:w,count:n,rise:h,run:q,landing:d,pillars,ramp}=f.step,outer=d+n*q;
    // Wide, light-coloured stone slabs with thin dark riser lines.
    for(let j=0;j<n;j++){
      const a=outer-j*q;
      f.B(0,a/2,.012+h*j,w,a,h-.022,0x9f9b95);
      f.B(0,a/2+.008,h*(j+1)-.01,w+.022,a+.045,.022,0xd8d3c8);
      f.B(0,a-.093,h*(j+1)+.012,w-.16,.016,.002,0x777578);
      for(let k=-4;k<=4;k++){
        const u=k*(w/9)+(j%2)*.37;
        f.B(u,a-.164,h*(j+1)+.012,.007,.34,.001,0xb2aaa5)
      }
    }
    const base=h*n+.012;
    if(ramp){
      // In the head-on footage both handrails continue horizontally past
      // the outermost arch. Run each ramp parallel to the wall.
      for(const k of f.step.rampSides){
        const u1=k*(w/2),u2=k*(w/2+ramp),[d0,d1]=f.step.rampEdges;
        const shape=facets();
        const a=f.pt(u1,d0,base),b=f.pt(u1,d1,base),c=f.pt(u2,d1,.012),l=f.pt(u2,d0,.012);
        shape.face([a,b,c,l],0xc8c1b9);shape.face([l,f.pt(u1,d0,.012),a],0xaaa6a1);
        shape.face([b,f.pt(u1,d1,.012),c],0xaaa6a1);
        mesh(f.step.key+' - accessible slope '+k,shape.geometry(),
          new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.82}));
        for(const d of [d0,d1]){
          for(let j=0;j<=7;j++)f.post(u1+k*ramp*j/7,d,base-(base-.012)*j/7,.87,.028,0x778983);
          for(const lift of [.121,.486,.874])pipe(f.pt(u1,d,base+lift),f.pt(u2,d,.012+lift),.033,0x627a71)
        }
      }
    }
    return base
  }
  function windowBay(f,u,y,w,h,style='stone',d=.118){
    const dark=style==='red'||style==='blue',white=style==='stone'||style==='ice',
          metal=dark?0x474d50:white?0xb3b7b3:0x6f807c;
    const n=style==='slit'?1:w>3.35?4:w>1.98?3:w>1.14?2:1;
    f.B(u,d-.05,y-.056,w+.141,.09,h+.144,0x474747);
    f.pane(u,d+.012,y,w,h);
    for(let k=0;k<=n;k++)f.B(u+w*(k/n-.5),d+.03,y,k===0||k===n?.064:.048,.078,h,metal);
    const y0=y+h*(style==='red'?.58:.742);
    f.B(u,d+.037,y0,w,.069,.052,metal);
    f.B(u,d+.04,y+h-.043,w+.048,.07,.056,metal);
    f.B(u,d+.038,y-.082,w+.251,.246,.108,white?limestone:0x8e8c85);
    if(style==='red'){
      f.B(u,d+.05,y+h*.476,w,.074,.05,metal);
      for(let j=0;j<4;j++)f.B(u,d+.063,y+.14+j*.139,w,.033,.018,metal)
    }
  }
  function kiosk(f,u,d,y,w,h,leaves,green=teal){
    f.B(u,d-.064,y,w+.21,.095,h+.12,0x36413f);
    const step=w/leaves;
    f.pane(u,d+.002,y+.08,w-.05,h-.127,true);
    for(let i=0;i<=leaves;i++){
      const x=u+(i-leaves/2)*step;
      f.B(x,d+.05,y,.078,.12,h,green);
      if(i===leaves)break;
      f.B(x+step*.5,d+.053,y+.018,step-.022,.095,.418,green);
      f.B(x+step*.5,d+.077,y+.107,step-.148,.063,.246,0x314b47);
      const handle=x+(i%2?.16:step-.16);
      if(leaves<=4||i>0&&i<leaves-1){
        f.post(handle,d+.177,y+.79,.46,.019,0xe3daae);
        for(const j of [.82,1.22])f.B(handle,d+.131,y+j,.037,.106,.04,0x9b957b)
      }
    }
    for(const dy of [h-.05,2.03])f.B(u,d+.054,y+dy,w+.109,.124,.093,green);
    if(h>2.58)f.B(u,d+.051,y+2.47,w+.11,.117,.081,green)
  }
  function arch(f,u,base,w,spring,gap,d,depth,tone,trim){
    // A true curved section with a clear opening. Individual voussoir joints
    // and a single projecting keystone catch the raking evening light.
    const span=w*.5,top=spring+span;
    const pts=[[u-span-gap,base],[u-span,base]];
    for(let i=0;i<=18;i++){
      const a=Math.PI-i*Math.PI/18;
      pts.push([u+span*Math.cos(a),spring+span*Math.sin(a)])
    }
    pts.push([u+span,base],[u+span+gap,base],[u+span+gap,top+gap],[u-span-gap,top+gap]);
    f.hole(pts,d-depth/2,depth,tone);
    if(!trim)return;
    const front=d+depth/2;
    const arc=(t,r)=>[u+Math.cos(t)*r,spring+Math.sin(t)*r];
    for(let i=0;i<13;i++){
      const a=i*Math.PI/13+.004,b=(i+1)*Math.PI/13-.004;
      const deep=i===6?.121:.055;
      f.hole([arc(a,span),arc(b,span),arc(b,span+.144),arc(a,span+.144)],front-.002,deep,
        i%2?0xd6d2c9:0xe1ddd5)
    }
    for(const k of [-1,1]){
      f.B(u+k*(span+gap*.5),front,spring-.113,gap+.185,.193,.125,eggshell);
      f.B(u+k*(span+gap*.5),front,base,gap+.134,.107,.26,limestone)
    }
  }
  function rails(f,u,d,y,w,height=.79){
    f.B(u,d,y+.07,w,.107,.082,zinc);
    for(let i=0;i<5;i++)f.B(u,d,y+.18+i*(height-.19)*.25,w,.066,.035,0x748783);
    for(let k of [-1,1])f.B(u+k*(w*.5-.05),d,y,.055,.074,height+.08,slate);
    f.B(u,d+.055,y+.127,Math.min(1.96,w*.58),.053,height-.088,patina)
  }
  function cornice(f,h,w=f.length,u=0,depth=.79){
    for(const [v,t,d,color] of [[-.41,.14,.56,0x68676a],[-.277,.22,.715,limestone],
                                 [-.064,.221,1,eggshell],[.161,.075,1.043,zinc]]){
      f.B(u,depth*.22,h+v,w+.22,d*depth,t,color)
    }
  }
  function plaques(f,u,d,y){
    for(const side of [-1,1]){
      f.B(side*u,d,y,.724,.074,.532,0xa87b38);f.B(side*u,d+.044,y+.035,.665,.019,.462,0xe3b560);
      for(let j=0;j<5;j++)f.B(side*u,d+.056,y+.15+.047*j,.54-.03*(j%3),.003,.009,0x835336)
    }
  }
  // Low transoms, radiating fanlight bars and chip guards only appear on
  // the public faces. The interior is suggestion by depth, sill and shadow.
  function fanlight(f,u,y,r,d,c){
    let v=[u+r,y];
    for(let i=1;i<=18;i++){
      const a=i*Math.PI/18,w=[u+Math.cos(a)*r,y+Math.sin(a)*r];
      f.span(...v,...w,d,.061,.082,c);
      if(i%3===0&&i<18)f.span(u,y,...w,d-.022,.037,.064,c);
      v=w
    }
    f.B(u,d,y-.06,r*2+.07,.088,.094,c)
  }
  function diamondScreen(f,u,d,y,w,h){
    const dx=.19,tilt=1.34;
    for(let i=0;i<=Math.floor((w+h/tilt)/dx);i++){
      const l=-w*.5+i*dx;
      for(const dir of [-1,1]){
        const a=Math.min(w*.5,l),b=Math.max(-w*.5,l-h/tilt);
        if(a-b>.03)f.span(u+a*dir,y+(l-a)*tilt,u+b*dir,y+(l-b)*tilt,d,.011,.014,0xd0caca)
      }
    }
    for(const x of [-.5,.5])f.B(u+x*w,d,y,.036,.034,h,0xc7c6be);
    for(const z of [0,h*.74,h])f.B(u,d,y+z,w,.041,.042,0xd5d2cd)
  }
  function condenser(f,u,d,y,scale=1){
    f.B(u,d,y,.893*scale,.448,.68*scale,0xada9a0);
    f.B(u,d+.226,y+.052*scale,.822*scale,.018,.574*scale,0x6c6b65);
    pipe(f.pt(u-.075*scale,d+.23,y+.34*scale),f.pt(u-.075*scale,d+.252,y+.34*scale),.249*scale,0x333538);
    for(let j=0;j<9;j++)f.B(u,d+.268,y+scale*(.078+j*.064),.824*scale,.03,.027*scale,0xaaa698);
    f.B(u+.31*scale,d+.275,y+.04*scale,.158*scale,.04,.591*scale,0xc9c5bd);
    f.B(u+.31*scale,d+.292,y+.483*scale,.128*scale,.017,.048*scale,0x667c82);
    f.B(u,d,y-.067,.986*scale,.564,.077,0x6d6662)
  }
  function raisedRoof(f,u,d,y,w,depth,fill){
    f.B(u,d,y,w,depth,.068,fill);
    for(const k of [-1,1]){
      f.B(u+w*.49*k,d,y+.056,.183,depth,.309,0xbbafa2);
      f.B(u+w*.49*k,d,y+.361,.263,depth,.053,0x797975);
      f.B(u,d+depth*.49*k,y+.056,w,.183,.313,0xbbafa2);
      f.B(u,d+depth*.49*k,y+.365,w,.25,.055,0x797975)
    }
    for(let j=1;j<depth/2.3;j++)f.B(u,d-depth*.5+j*2.3,y+.069,w-.21,.055,.012,0x777374)
  }
  function roof(id,indices,top,light){
    const pts=byId.get(String(id)).coords[0];
    for(const i of indices){
      const p=pts[i],q=pts[i+1],len=Math.hypot(q[0]-p[0],q[1]-p[1]);
      if(len<.13)continue;
      const f=wall(id,i+1,i);
      f.B(0,-.056,top+.15,len+.1,.285,.5,light?limestone:relief);
      f.B(0,-.053,top+.647,len+.143,.35,.083,light?0x8b8e8e:0x696964)
    }
  }
  function exhaust(s,r,h,w,d){
    box(s,r,h,w,d,.21,0x686564);
    box(s,r,h+.21,w*.89,d*.86,.78,0xbcb9af);
    for(let k=0;k<4;k++)box(s,r,h+.36+k*.136,w*.925,d*.92,.068,0x777975);
    box(s,r,h+.961,w*1.03,d*1.04,.091,0xbdb6ae)
  }
  // Qiushi Hall. A grey four-storey court, with a taller central pavilion
  // on the playing field side. Its large west entrance is not the east door.
  group('Qiushi - west auditorium');
  {
    const f=door('auditorium'),base=stairs(f),W=wall(7568147,4,3).length;
    skin(f,'ash',0,.015,0,W,16.95);
    f.B(0,.058,.015,W,.184,1.02,0xaaa49d);
    for(const dy of [1.01,4.68,8.63,12.52,16.37])f.B(0,.122,dy,W,.248,.096,0xb8b4ae);
    for(const k of [-1,1]){
      for(let i=0;i<7;i++){
        const a=k*(10.86+i*3.34),entrance=i===4;
        const width=i===0||i===5?1.41:2.144;
        for(let j=0;j<4;j++){
          if(entrance&&j===0)continue;
          windowBay(f,a,1.34+3.88*j,width,2.15,'stone',.175)
        }
        if(i===3||i===5)f.B(a-k*1.63,.087,.97,.6,.52,15.77,0xc1bcb6)
      }
      // Recessed, dark doorways seen from the crossing. No cut through the block.
      const a=k*24.23;
      f.B(a,.207,.023,4.26,.098,3.83,0x322e2f);
      f.B(a,.281,.053,3.3,.037,3.42,0x232125);
      for(const j of [-1,1]){
        f.B(a+j*2.23,.48,.01,.44,.96,4.06,0xc6c1bd);
        f.B(a+j*2.18,.47,3.94,.62,1.12,.24,limestone)
      }
      f.B(a,.59,3.79,4.66,1.07,.56,0xcac6bf);
      f.B(a,.821,4.33,4.93,.65,.095,0xaba6a1);
      f.B(k*26.32,.205,0,1.1,.44,16.86,limestone);
      for(const i of [-1,1])f.B(k*24.24+3.81*i,.24,0,.419,.42,16.92,0xc3beb6);
      f.B(k*24.24,.29,14.69,8.05,.31,.21,limestone)
    }
    cornice(f,16.94);
    // The centre five bays extend up into the louvred parapet.
    f.B(0,-1.74,16.84,19.2,5.36,1.24,0x9a9696);
    skin(f,'ash',0,.268,4.17,19.24,13.92);
    for(let i=-2;i<=2;i++){
      for(let j=0;j<3;j++)windowBay(f,i*3.73,5.12+j*3.83,2.37,2.27,'stone',.33);
      if(Math.abs(i)>1){windowBay(f,i*3.84,1.25,1.53,2.33,'stone',.32);diamondScreen(f,i*3.84,.451,1.25,1.53,2.33)}
    }
    for(let i=-2.5;i<=2.5;i++){
      f.B(i*3.73,.387,4.22,.54,.624,14.16,0xb6b1ad);
      f.B(i*3.73,.611,4.22,.227,.222,14.2,0xd0cbc5)
    }
    f.B(0,.404,15.664,18.88,.327,2.654,0x767472);
    for(let i=-24;i<=24;i++)f.B(i*.394,.774,15.62,.117,.555,2.77,0xcac5bc);
    f.B(0,.6,18.29,20.3,2.37,.285,0x87837e);f.B(0,.55,18.58,20.51,2.47,.091,0xdfdbce);
    for(let i=-1;i<=1;i++)kiosk(f,i*4.24,.277,base,3.294,3.11,4);
    for(const [u,d,t] of f.step.pillars){
      f.B(u,d,base,2*t,t*2,3.55,0xbab5af);f.B(u,d,.376,t*2+.074,t*2+.08,.376,0x9d9a94)
    }
    for(const i of [-1,0,1])f.B(i*4.24,1.32,3.791,1.16,.641,.045,0xfff5ce);
    f.B(0,1.31,3.835,14.84,2.88,.144,0x777578);
    f.B(0,1.35,3.97,14.794,2.812,.509,0xaaaeb0);
    f.B(0,1.338,4.478,14.86,2.91,.068,0xd4d3cf);
    for(let i=-3;i<=3;i++)f.B(i*1.989,2.761,3.975,.013,.012,.494,0x737578);
    for(let i=-3;i<=3;i++)f.B(i*1.006,2.418,4.51,.046,.065,.995,zinc);
    f.label('八百人大教室',0,2.49,4.63,6.73,.969);
    f.B(0,.447,3.416,3.75,.132,.387,0xcac9b8);
    f.label('八百人大教室',0,.516,3.444,3.12,.307,'ink');
    for(const k of [-1,1])f.B(k*1.73,.482,1.37,.201,.042,.334,0x314752)
  }
  for(const [i,side] of [[0,1],[2,-1]]){
    const f=wall(7568147,i+1,i),W=f.length;
    group(side>0?'Qiushi - Wuyuzhang Road':'Qiushi - Chunhua Road');
    skin(f,'ash',0,.02,.92,W,15.92);
    skin(f,'warm',0,.098,0,W,1.057);
    for(const h of [1,4.637,8.64,12.61,16.58])f.B(0,.125,h,W,.229,.121,limestone);
    const span=(W-3.12)/26;
    for(let t=0;t<26;t++){
      const u=(t-12.5)*span;
      for(let l=0;l<4;l++){
        const small=t===0||t===25||t%8===4;
        windowBay(f,u,1.31+l*3.91,small?1.43:2.31,2.29,'stone',.138);
        if(l===0&&(t<2||t>21||side<0&&t%6===2))diamondScreen(f,u,.26,1.31,small?1.43:2.31,2.29);
        if(side<0&&l>0&&t%5===l){
          f.B(u+1.372,.321,1.66+l*3.91,.756,.472,.562,0xd3cabe);
          for(let j=0;j<5;j++)f.B(u+1.372,.564,1.763+l*3.91+j*.068,.673,.054,.026,0x938e88)
        }
      }
      if(t%3===1||t===24){
        f.B(u+span*.5,.145,.014,.511,.509,16.57,0xc1bbb6);
        f.B(u+span*.5,.413,1.05,.269,.037,15.45,0xcfc9c2)
      }
      if(t%6===2){
        f.post(u-span*.5,.227,.07,16.45,.074,0x817f7b);
        for(let k=0;k<8;k++)f.post(u-span*.5,.227,.56+k*2.056,.065,.093,0xa4a09b)
      }
    }
    cornice(f,16.86,W,0,.774);
    f.B(W/2-1.08,.36,1.72,.618,.082,.36,0x355374);
    f.label('求是楼',W/2-1.08,.404,1.83,.492,.141,'gold')
  }
  group('Qiushi - inner garden');
  const inner=byId.get('7568147').coords[1];
  for(let i=1;i<inner.length;i++){
    const f=wall(7568147,i,i-1,1),w=f.length;
    skin(f,'warm',0,.02,.012,w,16.8);
    const n=Math.floor(w/3.21);
    for(let j=0;j<n;j++)for(let k=0;k<4;k++){
      const u=((j+.5)/n-.5)*w;
      f.pane(u,.07,1.18+3.976*k,1.98,2.08);
      f.B(u,.09,1.111+3.976*k,2.19,.226,.085,eggshell)
    }
    f.B(0,.018,16.713,w,.56,.594,0xa49f98)
  }
  roof(7568147,[0,1,2,3],16.8,false);
  for(const r of [-26.3,27.5])for(const s of [174,197,216,237.86])exhaust(s,r,17.12,1.53,1.33);
  // Set the auditorium roof inside the stepped cut of the courtyard.
  // These are roof finishes, not a second building outline.
  const deck=frame([224.49,.195],[1,0]);
  raisedRoof(deck,0,0,17.126,29.79,23.11,0x91877e);
  for(const j of [-1,1])exhaust(233.11,j*7.87,17.202,1.69,1.049);
  for(const j of [-1,1]){
    const f=wall(7568147,j===1?1:3,j===1?0:2);
    for(let i=1;i<=33;i++){
      const u=-f.length/2+i*2.68;
      f.B(u,-4.806,17.123,.064,8.986,.017,0x8a8781)
    }
  }

  // The covered balconies and metal screens repeat on the second classroom,
  // the stacks and the two wings of the humanities block. The gallery is
  // deeper than its window wall, leaving the reveal legible from the street.
  function gallery(f,bays,count,base,pitch,opt={}){
    const {edge=.48,height=base+pitch*count,depth=.714,office=false,
      stone='warm',color=0x9b9992,sill=0x8a8d86,span=f.length,trim=true}=opt;
    const w=(span-2*edge)/bays;
    skin(f,stone,0,.024,Math.max(.012,base-.25),span,height-base+.25);
    for(let i=0;i<bays;i++){
      const u=w*(i+.5-bays/2);
      for(let j=0;j<count;j++){
        const y=base+j*pitch,glass=w*(office?.748:.713);
        windowBay(f,u,y+(office?.45:.764),office?glass*1.063:glass,pitch-(office?.785:1.23),office?'stone':'gallery',.109);
        if(office){
          // Panel, tubular top rail and an exposed horizontal slatted section
          // under each window. Preserve the gaps between the green panels.
          const width=w-.193;
          f.B(u,.23,y+.058,width,.342,.409,0x757671);
          f.B(u,depth*.62,y+pitch-.291,width,depth*.76,.22,0x817d74);
          f.B(u,depth+.121,y+.906,width,.09,.069,0xe4e5d9);
          f.B(u,depth+.098,y+.083,width,.079,.055,0x768079);
          for(let k=0;k<4;k++)f.B(u,depth+.072,y+.207+k*.173,width,.052,.039,0x94a7a0);
          const pw=Math.min(2.098,width*.613);
          for(const side of [-1,1]){
            f.B(u+.49*side*pw,depth+.131,y+.077,.049,.093,.836,0xbdb9a6);
            f.B(u+.464*side*width,depth+.119,y+.077,.063,.083,.836,0xd4d8d0)
          }
          const tone=[0x79aba1,0x75aba2,0x73a99e,0x80ada3,0x78a79c][(i+j*3)%5];
          f.B(u,depth+.159,y+.115,pw-.068,.075,.722,tone);
          f.B(u,depth+.2,y+.812,pw-.027,.071,.044,0xb3cbbb);
          if(w>3){
            // Narrow opening lights divide the broad office glazing.
            for(const side of [-1,1])f.B(u+.372*w*side,.306,y+.927,.126,.624,pitch-1.29,0xc0b9ad);
            if((i*7+j*3)%4===0)condenser(f,u+1.397,depth-.32,y+.18,.75)
          }
        }else rails(f,u,depth+.048,y+.074,w-.232,.88);
        if(trim&&j===0&&i%2===1)f.B(u,depth-.11,y+pitch-.258,.84,.68,.066,lead)
      }
    }
    for(let j=0;j<=count;j++){
      const y=base+j*pitch;
      f.B(0,depth*.474,y-.112,span,depth+.28,.184,sill);
      f.B(0,depth+.108,y-.052,span+.04,.099,.144,j===count?limestone:0x919792)
    }
    for(let k=0;k<=bays;k++){
      const u=w*(k-bays/2);
      f.B(u,depth*.47,base-.118,office?.295:.33,depth+.151,height-base+.172,color);
      f.B(u,depth+.039,base-.056,office?.18:.125,.15,height-base+.044,office?0xd5ccc0:zinc)
    }
    if(trim)cornice(f,height-.046,span,0,1.263)
  }
  group('Teaching 2 - north front');
  for(const [edge,bays] of [[2,9],[6,9],[0,3],[8,3]]){
    const f=wall(298031466,edge+1,edge);
    gallery(f,bays,4,.48,4.28,{height:17.78,stone:'warm',depth:.938});
    for(const k of [-1,1])f.B(k*(f.length/2-.23),.391,.07,.537,1.11,17.73,0xb8b3ac)
  }
  {
    const f=door('second'),base=stairs(f);
    f.B(0,.24,base,15.68,.59,17.24,0x8d8781);
    skin(f,'cream',0,.563,base,15.63,17.19);
    // Five openings, with a wider middle arch and two smaller pairs.
    // The centre clear arch occupies about 58 px of the 316 px portico
    // (10:05). Keep the five openings shared with the obstacle model.
    const entrance=C.dims.second_entrance;
    for(const [u,w,h] of entrance.openings){
      const central=!u;
      f.B(u,.614,base,w+.193,.083,central?4.27:3.67,0x393439);
      if(central){
        kiosk(f,u,.714,base,w-.022,2.856,4,0x233d3a);
        f.B(0,.844,3.338,w-.016,.212,.223,0x212d30);
        fanlight(f,0,3.536,.837,.803,0x4f5a5a)
      }else{
        kiosk(f,u,.731,base,w-.087,2.719,2,0x365453);
        f.B(u,.772,3.341,w,.15,.131,0x383939);
        fanlight(f,u,h+.047,w*.5-.047,.82,0x4e5c54);
        if(Math.abs(u)>5.8)condenser(f,u+.117,1.135,base+2.553,.768)
      }
      arch(f,u,base,w,h,.318,2.346,.724,eggshell,true);
      f.B(u,2.319,h+w/2+.303,w+.67,.772,Math.max(.02,5.353-h-w/2-.3),0xd4d0c6)
    }
    for(const [u,d,t] of f.step.pillars){
      f.B(u,d-.036,base,.891,.643,4.71,0xdad7cd);
      f.B(u,d,base,.536,.637,4.698,0xdad7cd);
      f.B(u,d,base+.484,.623,.726,.138,0xe4ded3);
      f.B(u,d,3.11,.651,.743,.097,0xc8c3b7);
      for(let i=0;i<7;i++)f.B(u,d+.371,1.397+i*.348,.526,.01,.011,0xaaa79b);
      f.B(u,d,base,.646,.748,.518,0xb9b5ae);
      f.B(u,d+.31,2.476,.139,.149,.324,0x555b52);
      f.B(u,d+.417,2.524,.099,.086,.213,0xecd9ad)
    }
    f.B(0,1.527,5.175,15.89,2.704,.33,0xbab2a6);f.B(0,2.67,5.26,15.9,.474,.16,eggshell);
    f.B(0,2.66,5.469,15.93,.236,.088,zinc);
    for(let j=0;j<3;j++){
      const y=5.49+j*3.892;
      f.B(0,1.14,y,15.54,1.531,.18,0xaaa69e);
      windowBay(f,0,y+.451,4.32,3.217,'blue',.748);
      f.B(0,.832,y+2.013,4.34,.124,.123,0x555c5c);
      for(const k of [-1,1]){
        windowBay(f,k*3.853,y+.496,1.77,3.108,'blue',.748);
        windowBay(f,k*6.346,y+.836,1.31,2.12,'stone',.702);
        f.B(k*3.853,.826,y+2.011,1.832,.121,.112,0x525958);
        rails(f,k*6.346,1.859,y+.116,2.096,.763)
      }
    }
    for(const x of [-7.44,-5.094,-2.565,2.565,5.094,7.44]){
      f.B(x,1.093,5.41,.61,1.718,11.829,0xc4bfb4);
      f.B(x,1.902,5.524,.452,.253,11.64,0xd6d1c5)
    }
    for(let i=-2;i<=2;i++)f.B(i*1.218,2.481,5.457,.051,.062,1.273,zinc);
    for(const k of [-1,1])condenser(f,k*5.949,1.151,5.682,.79);
    f.label('教学二楼',0,2.545,5.692,7.56,1.119,'gold',false,1.66);
    f.B(0,.927,17.101,15.84,2.216,.343,0xbdb7ad);
    const ridge=entrance.gable,eave=ridge-4.37;
    f.hole([[-7.92,17.39],[7.92,17.39],[7.92,eave-.09],[0,ridge-.18],[-7.92,eave-.09]],.348,1.63,0xd9d3c6);
    for(let j=0;j<8;j++)f.B(0,1.983,18.34+j*.57,15.67-Math.max(0,j-1)*2.085,.027,.019,0xb9b5ae);
    for(const k of [-1,1]){
      f.span(0,ridge-.201,8.051*k,eave-.151,1.16,.365,2.548,0x4e6c68);
      f.span(0,ridge-.085,8.082*k,eave-.05,2.422,.127,.218,0x6c8b80);
      f.span(0,ridge-.448,7.82*k,eave-.21,2.262,.074,.249,0xebe0c8)
    }
    const pitched=facets();
    for(const k of [-1,1]){
      const outer=f.pt(8.04*k,2.47,eave),back=f.pt(8.04*k,-19,eave+.58);
      pitched.face([f.pt(0,2.47,ridge),outer,back,f.pt(0,-19,ridge)],k>0?0x6b807b:0x526968);
      pitched.face([outer,back,f.pt(8.04*k,-19,17.88),f.pt(8.04*k,2.47,17.88)],limestone);
      for(let j=0;j<20;j++){
        const t=j/20;
        pipe(f.pt(8.04*t*k,2.4,ridge+.016-t*4.37),f.pt(8.04*t*k,-19,ridge+.016-3.79*t),.025,0x78978a)
      }
    }
    pitched.face([f.pt(0,-19,ridge),f.pt(-8.04,-19,eave+.58),f.pt(8.04,-19,eave+.58)],limestone);
    f.B(0,-18.975,17.89,16.08,.051,eave+.58-17.89,limestone);
    mesh('Teaching 2 - gable roof',pitched.geometry(),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}),true)
  }
  roof(298031466,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],17.95,true);
  group('Teaching 2 - service roofs');
  for(const s of [280.44,295.17,301.67,308.1,314.15,321.76,351.8,358.27,366.76,371.8,389.21])exhaust(s,-68.16,18.271,1.247,1.178);
  for(const s of [301.67,314.15,351.8,366.76])exhaust(s,-64.12,18.271,1.144,.951);
  raisedRoof(frame([390.5,-65.1],[1,.0096]),0,0,18.277,14,30.38,0x99978d);
  raisedRoof(frame([281.71,-69.56],[1,.0096]),0,0,18.277,13.03,29.07,0x969487);
  const detail=academicDetail({...tools,skin,stairs,windowBay,kiosk,arch,rails,cornice,plaques,
    fanlight,condenser,raisedRoof,roof,exhaust,gallery,limestone,eggshell,zinc,slate,teal,patina});
  buildTeachingOne(detail);
  buildTeachingThree(detail);
  buildArchive(detail);
  buildHumanities(detail);
  buildClassroomBacks(detail);
  for(const [key,g] of wraps){
    const m=material('Academic walls '+key,texture(key),{roughness:.91});
    m.bumpMap=m.map;m.bumpScale=.006;
    mesh('Academic cladding - '+key,g.geometry(),m,false)
  }
}
