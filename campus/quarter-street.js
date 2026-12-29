/* Walkable neighbourhood surfaces, kerbs, benches and site details.
   No lettering is baked into the
   road or wall material. */
function quarterStreet(k){
  const {T,H,poly,slab,mesh,sheet,side,frame,sector,name,push,box,rod,choice,rand,flat}=k;
  sector(name('Lanes and planting'));
  const stone=slab(H.paving,.066,'paving',5.127,0xe1ddd6);
  function patch(g,y,repeat,tag,palette){
    const geo=poly(g,0,null,y),p=geo.attributes.position,uv=geo.attributes.uv;
    for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/repeat,-p.getZ(i)/repeat);
    const title='Lanes • '+tag;
    const m=k.material(title,painted(title,()=>{
      const c=paper(512),rng=studyRandom(14761);
      c.fillStyle=palette[0];c.fillRect(0,0,512,512);
      for(let j=0;j<67041;j++){
        const w=.56+rng()*1.99;
        c.fillStyle=palette[1+Math.floor((palette.length-1)*rng())];
        c.fillRect(512*rng(),512*rng(),w*(.72+rng()*.28),w*(tag==='green'?1.8:1.162))
      }
      return c
    }));
    return mesh(name(tag),geo,m,false)
  }
  const road=patch(H.asphalt,.042,3.716,'residential grey',['#77746f','#73716f','#727473','#7b7b79','#888480','#686664','#807d78']);
  const green=patch(H.green,.109,4.39,'green',['#8a994d','#78864a','#888944','#a0ad5a','#697936','#68753d','#a3a24c','#8a8f49']);
  const [a,b,u,v]=H.bounds,pixel=2028/Math.max(u-a,v-b),ctx=paper(2048);
  ctx.fillStyle='#fff';ctx.fillRect(0,0,2048,2048);
  ctx.setTransform(pixel,0,0,pixel,10-a*pixel,10-b*pixel);
  ctx.lineJoin='round';ctx.lineCap='round';
  function shade(pts,w,t){
    ctx.beginPath();ctx.lineWidth=w;ctx.strokeStyle='rgba(25,17,8,'+t+')';
    for(const [x,y]of pts)ctx.lineTo(x,y);
    ctx.stroke()
  }
  for(const house of H.houses){
    for(const [w,t]of [[8,.081],[4.4,.167],[1.974,.278],[.697,.43]])shade(house.coords[0],w,t)
  }
  for(const [x,z,r]of H.trees){
    const p=[[x-.02,z],[x+.02,z]];
    shade(p,r*14,.167);shade(p,r*6.72,.192);shade(p,r*3.45,.58)
  }
  for(const s of H.steps){
    const f=k.frames[s.key],w=s.width*.5,end=s.landing+s.advance;
    for(const [a,o]of [[1.48,.16],[.682,.322]])
      shade([f.pt(-w,0),f.pt(-w,end),f.pt(w,end),f.pt(w,0)],a,o)
  }
  for(const [x,z,theta]of H.cars){
    const f=frame([x,z],[Math.cos(theta),Math.sin(theta)]);
    for(const [r,o]of [[3.36,.235],[1.976,.578]])shade([f.pt(-1.546,0),f.pt(1.546,0)],r,o)
  }
  for(const [x,z,count,ang]of H.racks){
    const f=frame([x,z],ang?[0,1]:[1,0]);
    shade([f.pt(-count*.29,0),f.pt(count*.29,0)],1.941,.371)
  }
  for(const [x,y]of H.seats)shade([[x-.841,y],[x+.841,y]],1.052,.413);
  for(const [x,y]of H.lamps)shade([[x-.04,y],[x+.04,y]],.585,.496);
  for(const [a,b]of H.fences)shade([a,b],.445,.32);
  for(const [a,b,w]of H.shades)shade([a,b],w+.39,.416);
  for(const line of H.curbs){
    shade(line,1.037,.117);shade(line,.44,.249);
    for(let i=1;i<line.length;i++){
      const f=side(line[i-1],line[i]);
      if(f.length>.008)f.B(0,0,.039,f.length+.011,.145,.136,0xb4ae9e)
    }
  }
  const map=new T.CanvasTexture(ctx.canvas);map.channel=1;
  for(const obj of [stone,road,green]){
    const geo=obj.geometry,p=geo.attributes.position,uv=[];
    for(let i=0;i<p.count;i++)uv.push((10+(-a-p.getZ(i))*pixel)/2048,1-(10+(p.getX(i)-b)*pixel)/2048);
    geo.setAttribute('uv1',new T.Float32BufferAttribute(uv,2));geo.setAttribute('uv2',geo.attributes.uv1);
    obj.material=obj.material.clone();obj.material.aoMap=map;obj.material.aoMapIntensity=.87
  }
  sector(name('Street furniture and lamps'));
  for(const [s,r,h,style]of H.lamps){
    if(style==='arm'){
      const c=0x363d3e;
      rod(s,r,.06,.302,.126,c);rod(s,r,.349,h-.169,.052,c);
      k.pipe([s,r,h-.29],[s,r-1.177,h-.02],.031,c);
      box(s,r-1.352,h-.084,.279,.689,.109,0xbfc1b5);
      box(s,r-1.387,h-.121,.226,.554,.048,0xf1e4bd);
      rod(s,r,h+.096,.133,.065,c);
      continue
    }
    const tint=style==='old'?0x52635d:0xa1aba9;
    rod(s,r,.048,.121,.174,0x77786e);rod(s,r,.149,.39,.103,tint);
    rod(s,r,.539,h-.596,.056,tint);
    for(const y of [.526,.614,h-.339,h-.146])rod(s,r,y,.043,.083,tint);
    rod(s,r,h-.117,.119,.196,tint);
    rod(s,r,h,.199,.164,0xffe6b1);
    rod(s,r,h+.194,.078,.261,tint);
    push(k.round,0x53615f,[r,h+.269,-s],[.193,.1,.193]);
    for(let i=0;i<4;i++)box(s+Math.sin(i*Math.PI/2)*.171,r+Math.cos(i*Math.PI/2)*.171,h,.021,.022,.21,tint)
  }
  for(const [a,b,w,h,c]of H.shades){
    const f=side(a,b),L=f.length,n=Math.ceil(L/3.31),color=c==='blue'?0x496a8a:0x506e66;
    const edge=w/2+.147;
    const p=[[-edge,-.188],[-edge*.6,-.045],[0,.033],[edge*.6,-.045],[edge,-.188]];
    for(let i=0;i<p.length-1;i++){
      const [d,z]=p[i],[d2,z2]=p[i+1];
      sheet('trim').face([f.pt(-L/2,d,h+z),f.pt(L/2,d,h+z),f.pt(L/2,d2,h+z2),
                        f.pt(-L/2,d2,h+z2)],color,null,true)
    }
    for(let i=0;i<=n;i++){
      const x=L*(i/n-.5);
      for(const sign of [-1,1])f.B(x,sign*(w/2-.107),.047,.077,.077,h-.216,0x698484);
      for(let j=1;j<p.length;j++){
        const [d,z]=p[j-1],[e,v]=p[j];
        k.stretch(f.pt(x,d,h+z),f.pt(x,e,h+v),.059,.062,0x92a09f)
      }
    }
    for(const sign of [-1,1])f.B(0,sign*edge,h-.248,L+.064,.09,.127,0x8a958b);
    for(let i=0;i<L-1;i+=1.82){
      const x=i-L/2+.89;
      f.B(x,0,.067,1.754,w-.115,1.22,choice([0x668183,0x4a6561,0x576461]));
      for(const sign of [-1,1]){
        f.B(x,sign*(w-.082)/2,1.14,1.704,.037,.156,0xa2b0a3);
        f.B(x,sign*(w-.057)/2,.279,.046,.042,.794,0x7d8c84)
      }
    }
  }
  for(const [s,r,angle]of H.cars){
    const f=frame([s,r],[Math.cos(angle),Math.sin(angle)]);
    for(const a of [-1,1]){
      f.B(a*2.49,0,.068,.064,2.46,.006,0xe3ddc8);
      for(const b of [-1,1])f.B(b*2.176,a*1.239,.068,.697,.054,.007,0xe3ddc8);
      f.B(-1.911,a*.698,.072,.132,.691,.082,0x404240);
      for(let j=-1;j<=1;j++)f.B(-1.911,a*.698+.192*j,.128,.15,.077,.038,0xe8b156)
    }
  }
  for(const [x,y,n,along]of H.racks){
    const f=frame([x,y],along?[0,1]:[1,0]),w=.706*n;
    for(const a of [-1,1])f.B(0,a*1.058,.068,w+.172,.06,.005,0xe4ddc4);
    f.B(0,.811,.14,w,.053,.045,0x537774);
    for(let i=1;i<n;i+=2){
      const x=(i/n-.5)*w;
      f.B(x,.757,.09,.04,.045,.46,0x537774);f.B(x,.522,.523,.04,.57,.038,0x537774)
    }
  }
  sector(name('Railings and garden'));
  for(const [a,b,w,h]of H.hedges){
    const f=side(a,b),len=f.length;
    f.B(0,0,.073,len,w*.87,h*.81,0x5d722e);
    k.beds16?.hedge(a,b,w,h);
    for(let i=.104;i<len;i+=.298){
      const [x,y]=f.pt(i-len*.5,(rand()-.5)*w*.264);
      push(k.round,choice([0x6d842c,0x657d37,0x7c9338,0x919b48]),[y,h*.836+.068,-x],
           [.362*w+.146,h*(.214+rand()*.107),w*.486+.067],rand()*3)
    }
  }
  for(const [a,b,style,h]of H.fences){
    const f=side(a,b),L=f.length,post=style==='wall'||style==='stone',tall=style==='court';
    if(style==='greenrail'){
      const n=Math.ceil(L/2.611),c=0x236c52;
      for(let i=0;i<=n;i++)f.B(L*(i/n-.5),0,.036,.068,.077,h-.118,c);
      for(const z of [.251,h-.413,h-.294])f.B(0,0,z,L,.043,.051,c);
      const count=Math.ceil(L/.139);
      for(let j=0;j<count;j++){
        const x=L*((j+.5)/count-.5);
        // A pair of crossed blades keeps each bar visible from the side.
        flat(f,x,0,.092,.029,h-.097,0xdedfd9);
        sheet('trim').face([f.pt(x,-.015,.091),f.pt(x,.015,.091),f.pt(x,.015,h),f.pt(x,-.015,h)],0xbfc5bc)
      }
      continue
    }
    if(style==='hoop'){
      const n=Math.ceil(L/.48),r=L/n*.5;
      for(let j=0;j<n;j++){
        const x=L*(j/n-.5)+r;
        for(let i=0;i<6;i++){
          const t=Math.PI*i/6,u=t+Math.PI/6;
          f.span(x+r*Math.cos(t),.087+r*Math.sin(t),x+r*Math.cos(u),.087+r*Math.sin(u),0,.017,.017,0x306448)
        }
      }
      continue
    }
    const n=Math.max(1,Math.round(L/(tall?3.268:post?3.65:2.613)));
    const c=tall?0x37594e:post?0x4d5751:0x56665f;
    if(!tall){
      f.B(0,0,.023,L,.24,post?.45:.182,post?0x958c7e:0x939286);
      f.B(0,0,post?.413:.178,L,.277,.064,0xc2bdb0)
    }
    for(let i=0;i<=n;i++){
      const x=L*(i/n-.5);
      if(post){
        f.B(x,0,.023,.452,.45,h+.085,style==='stone'?0xb7ad9a:0x9d5e49);
        f.B(x,0,h+.064,.56,.55,.17,0xd2c7b5);
        f.B(x,0,h+.211,.44,.43,.093,0xa79d8e)
      }else{
        f.B(x,0,.036,.071,.071,h+.042,c);f.B(x,0,h+.028,.107,.104,.076,c)
      }
    }
    for(const z of [post?.517:.272,h-.136])f.B(0,0,z,L,.051,.059,c);
    const count=Math.ceil(L/(tall?.118:post?.161:.132)),start=tall?.074:post?.474:.203;
    for(let j=1;j<count;j++){
      const x=L*(j/count-.5);
      flat(f,x,0,start,tall?.012:.027,h-start,c)
    }
    if(tall)for(let z=.164;z<h;z+=.117)flat(f,0,.006,z,L,.013,c);
    if(post)for(let j=0;j<n;j++){
      const x=L*((j+.5)/n-.5);
      f.B(x,0,h-.361,L/n-.189,.048,.038,c)
    }
  }
  if(H.huixian)huixianKerbs(k);
  // Keep the leaf layer separate from the rails at every level of detail.
  sector(name('Dry leaves on footways'));
  // Scatter small leaf clusters only at the edges, away from road centres.
  const blade=sheet('trim').face;
  for(const ring of H.curbs){
    for(let j=1;j<ring.length;j++){
      const f=side(ring[j-1],ring[j]);
      if(f.length<.05)continue;
      for(let i=0;i<f.length;i+=.341+rand()*.38){
        const x=i-f.length/2,d=rand()*.72-.379,y=rand()<.5?.076:.117;
        const scale=.047+rand()*.051;
        blade([f.pt(x-scale,d,y),f.pt(x,d-scale*.45,y+.004),f.pt(x+scale,d+.023,y),
             f.pt(x,d+scale*.38,y+.022)],choice([0xcf932f,0xe5bb45,0xb47032,0xaa7e36]),null,true)
      }
    }
  }
}

function huixianKerbs(k){
  const {H,side,sector,name,frame,flat,skin,sheet,glass,pipe,push,rod,box,rand,choice}=k;
  sector(name('Huixian · residential frontage'));
  const center=x=>236.81+.00573*(x-377.53);
  const paint=roadInk16(k.T,name('Huixian • lane paint'),k.mesh);
  function span(x0,x1,z,w,y,h,c){
    const f=side([x0,center(x0)+z],[x1,center(x1)+z]);
    if(h<.02)paint.line(f,0,0,.04289,f.length,w,c);
    else f.B(0,0,y,f.length,w,h,c)
  }
  const yellow=0xdca540,stone=0xb7ad95,rail=0x647069;
  for(const [x0,x1]of [[381.54,451.27],[460.053,535.42],[545.12,603.1]]){
    span(x0,x1,4.158,.174,.025,.101,yellow);
    span(x0,x1,4.009,.063,.051,.009,0xe0af5b)
  }
  for(const [x0,x1]of [[380.47,403.68],[412.04,453.62],[463.29,502.96],[510.11,605.47]]){
    span(x0,x1,-4.107,.132,.031,.082,yellow);
    span(x0,x1,-3.934,.069,.051,.012,yellow);
    for(let x=x0+.088;x<x1;x+=.574){
      const f=frame([x,center(x)-4.62],[.9999835,.00573]);
      f.B(0,0,.067,.46,.321,.007,0xd6b56e);
      for(let j=0;j<3;j++)f.B(0,(j-1)*.092,.074,.371,.019,.009,0xe6c483)
    }
  }
  for(let i=0;i<39;i++){
    const x=381.39+i*5.916;
    if(H.huixian.crossings.every(s=>Math.abs(s-x)>3.53))span(x,x+2.618,0,.106,.048,.005,0xcfaa63)
  }
  for(const x of H.huixian.crossings){
    for(let i=-5;i<=5;i++)span(x-1.698,x+1.698,i*.694,.378,.055,.007,0xf6f1db)
  }
  paint.add();
  const iron=0x5e605d;
  for(const [s,r] of H.grates){
    const f=frame([s,r],[.999984,.00573]);
    f.B(0,0,.046,.761,.481,.012,iron);
    for(let j=-6;j<=6;j++)f.B(j*.054,0,.061,.031,.391,.009,0x363b37);
    f.B(0,0,.073,.733,.041,.01,0x858579)
  }
  for(const [s,r]of H.nooks){
    rod(s,r,.061,.371,.164,0x8d877b);
    rod(s,r,.423,.049,.19,0xb6ae9f)
  }
  for(const x of [391.4,441.2,452.8,507.6,533,582,601.4]){
    const y=center(x)-.913;
    rod(x,y,.042,.009,.378,0x575957);rod(x,y,.051,.007,.343,0x777570);
    for(let i=-4;i<=4;i++)box(x+i*.063,y,.059,.014,2*Math.sqrt(.1-(.063*i)**2),.006,0x5b5b54)
  }
  for(const [x,y]of H.trees){
    if(x<374||x>607||y<230.862||y>244)continue;
    const s=y-center(x);
    if(s<0&&s>-6.669||s>4.309&&s<6.619){
      for(const sign of [-1,1]){
        box(x+sign*.609,y,.069,.086,1.296,.049,0x8a847c);
        box(x,y+sign*.609,.069,1.24,.086,.049,0x8a847c)
      }
      box(x,y,.064,1.154,1.17,.009,0x6c6255);
      for(let a=-5;a<=5;a++)box(x+a*.093,y,.077,.039,1.12,.009,0x8b8578)
    }
  }
  // A convex traffic mirror at the return by the grove.
  const [s,r]=H.mirror;
  rod(s,r,.047,2.361,.056,0xa39785);
  for(const [x,c,w,depth]of [[-.06,0xa12f28,.411,.09],[.018,0xc24630,.398,.058],[.061,0x809699,.36,.044]]){
    push(k.soft,c,[r,2.116,-s-x],[w,w,depth],-.168)
  }
  // The dark ground layer below the taller trees is visible in both films.
  sector(name('Huixian · understory'));
  const face=sheet('trim').face;
  for(let i=0;i<2408;i++){
    const x=511+rand()*91,y=215.1+rand()*15.35;
    if(x>527.1&&x<532.1||x>539.4&&x<543.8||x>581.95&&x<585.77||y<217&&x<563)continue;
    const rad=.138+rand()*.226;
    for(let m=0;m<3;m++){
      const a=2.0943951*m+rand(),u=rad*Math.cos(a),v=rad*Math.sin(a),
            h=.164+rand()*.188;
      face([[x,y,.096],[x+.55*u-.29*v,y+.55*v+.29*u,h+.076],[x+u,y+v,h],
        [x+.55*u+.29*v,y+.55*v-.29*u,h+.055]],choice([0x627638,0x627e3e,0x889644,0x83904a,0x5a7339,0x647f31]))
    }
  }
  // North of the red brick hall the older gabled entrance faces the gap
  // between Jingyuan 1 and 8. The film shows three arched green leaves.
  sector(name('Student Activities · Huixian side'));
  const f=frame(H.porch,[1,0],86.19),t=7.706,c=0x245343,trim=0xd6c9b4;
  skin(f,0,.035,.053,86.18,t-.093,'kiln',0xffdfd4,3.136);
  for(let a of [-1,1]){
    const x=25.23*a;
    f.B(x,.068,.01,35.78,.219,.883,0x999082);
    f.B(x,.182,.826,35.79,.216,.117,0xd3c7af);
    f.B(x,.097,6.184,35.86,.329,1.53,0xb06450);
    skin(f,x,.266,6.253,35.76,1.465,'kiln',0xb5b5ae);
    f.B(x,.267,6.095,35.832,.694,.207,0x386357);
    for(let j=0;j<8;j++){
      const u=a*(9.174+j*4.475),w=a>0?1.538:1.789;
      k.sash(f,u,.096,1.408,w,3.316,2,{c,trim:0x874835,light:trim,lip:.181,mirror:.206,split:.72});
      for(const p of [2.281,3.117])flat(f,u,.2,p,w,.055,c);
      f.B(u,.24,4.768,w+.349,.28,.117,0x8d4436);
      f.B(u+2.061*a,.137,.915,.316,.306,5.187,0xa45641)
    }
    f.B(a*7.377,.186,0,.214,.629,6.717,0xa65544);
    f.B(a*5.62,.105,0,3.113,.408,.673,0xc3af93);
    for(let i=0;i<4;i++){
      const z=.915+i*.983;
      glass(f,6.094*a,.31,z,1.086,.547,1,1,{c,bar:.079,open:i===0?.215:0,mirror:.21});
      k.rim(f,6.094*a,.343,z,1.136,.58,.148,.075,0x984433,0xc58261)
    }
    f.B(5.148*a,.323,1.516,.572,.061,.512,0x95794a);
    f.B(4.989*a,.443,4.428,.129,.186,.37,0x343c32);
    f.B(4.989*a,.544,4.513,.11,.037,.19,0xf7d99d)
  }
  f.hole([[-7.51,7.547],[7.51,7.547],[0,10.321]],-.13,.533,0xb6624b);
  for(const a of [-1,1]){
    f.span(0,10.331,a*7.924,7.568,.387,.268,.55,0x3d6a60);
    f.span(0,10.431,a*7.958,7.674,.387,.096,.676,0x80918b)
  }
  for(const u of [-4.629,-1.541,1.541,4.629])f.B(u,.41,.049,.452,.62,5.634,trim);
  f.B(0,.406,5.584,9.734,.611,.443,trim);
  f.B(0,.226,6.001,14.513,.398,1.661,0xaf5940);
  for(let i=-1;i<=1;i++){
    const a=i*3.086,w=2.591,base=3.115;
    // An arched transom inset behind the projected square masonry surround.
    const points=Array.from({length:25},(_,j)=>[a+w*.493*Math.cos(Math.PI*j/24),base+1.064*Math.sin(Math.PI*j/24)]);
    f.hole(points,.063,.136,0x18392f);
    for(let j=1;j<points.length;j++)f.span(...points[j-1],...points[j],.227,.092,.239,0x773d36);
    for(let j=2;j<=22;j+=4)f.span(a,base,...points[j],.2,.054,.071,0x346657);
    k.doorSet(f,a,.094,.084,w,3.063,2,c,.197,{beam:2.266,panel:true,cross:true});
    for(let sign of [-1,1])f.B(a+sign*w*.5,.211,.057,.077,.222,3.107,0x79372c)
  }
  f.B(0,1.132,.054,9.796,2.24,.029,0xb2ada4)
}
