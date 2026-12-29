/* Secondary sports buildings and background classrooms. */
function buildSportHall(kit){
  buildCentury(kit);
  const {T,forms,D,side,frame,entry,faces,skin,panes,doorSet,bay,bowl,box,group,mesh,facets,push,pipe,stretch,soft,material}=kit,steel=0x839393;
  aquatics16(kit);
  clinic16(kit);
  group('West - ancillary sports facilities');
  for(const [nm,surface,trim] of [['practice','red',0xa75b4a],
                      ['sportOffice','sand',0x8a6b51],['ecology','red',0xa06552]]){
    const ecology=nm==='ecology';
    group('West - '+nm);
    faces(nm,(g,i,k,b)=>{
      const len=g.length,n=Math.max(1,Math.round(len/(ecology?3.23:3.77)));
      const h=b.height,levels=3;
      skin(g,0,.038,.022,len,h+.281,surface);
      g.B(0,.074,.007,len,.214,.725,ecology?0x8c7866:0x8c877c);
      g.B(0,.152,h-.048,len+.395,.426,.395,ecology?0x526b5b:trim);
      if(len<2.7)return;
      for(let j=0;j<n;j++){
        const u=((j+.5)/n-.5)*len,[s,r]=g.pt(u,0);
        if(ecology&&r<158.66&&Math.abs(s-541)<5.591)continue;
        for(let k=0;k<levels;k++){
          const p=h/levels;
          bay(g,u,.061,.327+p*(k+.248),Math.min(2.417,len/n*.647),p*.57,ecology?0x434f4b:0x979b90,2,!!ecology)
        }
        if(ecology){
          for(const d of [-1,1])g.B(u+1.189*d,.119,.761,.133,.312,h-1.052,0x426053);
          g.B(u,.214,3.572,2.542,.359,.193,0x697662);
          if(j%2===1){
            g.B(u+.652,.492,4.139,1.083,.545,.681,0xbfb9b2);
            for(let k=0;k<5;k++)g.B(u+.632,.776,4.242+k*.109,.949,.029,.047,0x929491)
          }
        }
      }
      if(len>16)g.B(0,.118,h-1.917,len,.205,.135,trim)
    })
  }
  const env=entry('ecology');
  group('Ecology and environment - brick gable');
  env.B(0,.442,.428,9.689,.906,10.891,0xa35e4d);
  skin(env,0,.912,.442,9.664,10.832,'red');
  env.hole([[-5.648,10.721],[0,12.992],[5.648,10.721]],-1.748,2.845,0xa96754);
  for(const s of [-1,1]){
    env.span(0,13.06,s*5.839,10.676,1.134,.258,.422,0x244d3d);
    env.span(0,12.75,s*5.484,10.673,1.162,.16,.376,0x89755c);
    env.B(s*4.733,1.937,.437,.431,.472,4.537,0xb2aa94);
    env.B(s*4.733,1.937,.44,.605,.621,.684,0x837165)
  }
  env.B(0,1.793,4.749,12.208,4.029,.574,0xd9c6aa);
  env.B(0,1.838,5.276,12.451,4.268,.148,0xf0dec3);
  doorSet(env,6,6.461,.447,1.103,3.663);
  panes(env,0,1.097,6.118,8.482,3.974,6,2,0x62534a,.124,.257);
  env.label('生态环境学院',0,1.394,8.427,8.549,1.193,'bronze',false,1.072);
  const sign=paper(1024,96);
  sign.fillStyle='#f7d8af';sign.textAlign='center';sign.textBaseline='middle';
  sign.font='bold 53px Georgia,serif';campusType.text(sign,'School of Ecology & Environment',512,49,999);
  env.panel('School of Ecology and Environment',0,1.407,7.866,8.554,.726,
    new T.MeshBasicMaterial({map:paintMap(T,sign),alphaTest:.37}),false,true);
  const office=frame([507.67,6.061],[-.006,-.99998]);
  office.B(0,.345,.038,8.815,.712,5.728,0xb6b4a4);
  doorSet(office,4,5.693,.032,.761,3.566);
  office.label('体育部',0,.807,4.199,3.269,.879,'bronze')
}

// An original pen drawing on two red festival panels. The gate and loggia
// are motifs from this campus. No printing, adverts or event dates are used.
function centuryHanging(side){
  const ctx=paper(512,672),wash=ctx.createLinearGradient(40,37,477,664);
  wash.addColorStop(0,'#95172b');wash.addColorStop(.55,'#b91f35');wash.addColorStop(1,'#811028');
  ctx.fillStyle=wash;ctx.fillRect(0,0,512,672);
  ctx.strokeStyle='#ffd29bc2';ctx.fillStyle='#ffe1be';ctx.lineWidth=3;
  ctx.textAlign='center';ctx.font='bold 31px STKaiti, KaiTi, SimSun, serif';
  campusType.film(ctx,'中国人民大学',256,56);
  ctx.font='10px Arial';campusType.film(ctx,'R E N M I N   U N I V E R S I T Y   O F   C H I N A',256,80);
  ctx.strokeRect(49,107,414,540);ctx.strokeRect(57,115,398,524);
  ctx.beginPath();ctx.rect(58,116,396,522);ctx.clip();
  function draw(d,w=3){
    ctx.lineWidth=w;ctx.stroke(new Path2D(d))
  }
  const x=side===1?123:381;
  for(let j=0;j<4;j++){
    ctx.beginPath();ctx.arc(x,207,56+j*7,0,Math.PI*2);ctx.lineWidth=2;ctx.stroke()
  }
  for(let j=0;j<9;j++){
    const h=252+j*7;
    draw('M9 '+h+' Q142 '+(h-43)+' 262 '+h+' T520 '+(h-23),1.6)
  }
  ctx.strokeStyle='#ffe0bf';
  if(side===1){
    // Tall central bay and the sweeping, low pair of roofs.
    draw('M131 288 Q222 301 381 288 M173 294 Q154 341 92 343 Q239 377 420 343 Q354 338 340 294',6);
    for(let j=-8;j<=8;j++)draw('M'+(256+10*j)+' 298 L'+(256+15*j)+' 352',2);
    draw('M126 359 H386 V390 H126 Z M137 390 V531 H156 V390 M356 390 V531 H374 V390 M209 389 V524 H221 V389 M291 389 V524 H303 V389',4);
    draw('M24 402 H126 M24 417 H126 M24 438 H126 M386 402 H484 M386 417 H484 M386 438 H484 M227 365 H285 V382 H227 Z',4);
    for(const x of [79,102,410,433])ctx.strokeRect(x,438,10,93)
  }else{
    draw('M77 532 V331 H159 V532 M353 532 V331 H435 V532 M50 332 H461 L428 309 H84 Z M74 342 H436 M110 344 V513 H138 V344 M374 344 V513 H402 V344',6);
    for(let j=0;j<15;j++)ctx.strokeRect(158+13*j,364,12,151);
    ctx.font='bold 23px STKaiti, KaiTi, serif';campusType.film(ctx,'中国人民大学',256,354);
    draw('M0 403 H77 M0 425 H77 M435 403 H512 M435 425 H512 M0 507 H77 M435 507 H512',4)
  }
  for(let j=0;j<4;j++)ctx.strokeRect(121-17*j,529+9*j,270+j*34,7);
  for(let j=0;j<9;j++)draw('M0 '+(559+j*8)+' Q104 '+(607+6*j)+' 241 '+(581+j*8)+' T520 '+(585+j*7),2.7);
  ctx.strokeStyle='#ffd8aee6';
  for(let i=0;i<29;i++){
    const a=i*2.4;ctx.save();ctx.translate((i%2?453:63)+51*Math.cos(a),175+337*(i/29));
    ctx.rotate(a);ctx.scale(.81+.21*Math.sin(i),.81);
    draw('M0 0 Q-16 -6 -28 -31 Q-6 -44 1 -34 Q11 -45 28 -27 Q15 -8 0 0 L0 21 M0 0 L-11 -30 M0 0 L14 -27',2);
    ctx.restore()
  }
  return ctx
}

function centuryDisplay(f,T){
  const {B}=f;
  // Original autumn athletics graphic, with no time-sensitive event copy.
  const c=paper(1280,686),bg=c.createLinearGradient(0,0,1030,662);
  bg.addColorStop(0,'#471126');bg.addColorStop(.54,'#aa1433');bg.addColorStop(1,'#dc363e');
  c.fillStyle=bg;c.fillRect(0,0,1280,686);
  c.lineCap='round';c.lineJoin='round';
  for(let i=0;i<=13;i++){
    const y=i*21;c.beginPath();c.strokeStyle=i%2?'#fbb38259':'#f89a5c84';c.lineWidth=i%2?2:6;
    c.moveTo(-41,446+y);c.bezierCurveTo(560,716+y,890,548+y,1400,112+y);c.stroke()
  }
  for(let i=0;i<5;i++){
    c.strokeStyle='#fff5dd33';c.lineWidth=2;
    c.beginPath();c.arc(961,318,199+i*33,2.1,5.48);c.stroke()
  }
  function stroke(color,width,points){
    c.strokeStyle=color;c.lineWidth=width;c.beginPath();
    for(const [x,y]of points)c.lineTo(x,y);
    c.stroke()
  }
  // Feet, arms, torso and head of a runner, leaning out of the bend.
  stroke('#f2aa77',30,[[926,266],[1007,317],[1074,252]]);
  stroke('#efa864',43,[[852,368],[966,373],[939,526],[972,542]]);
  stroke('#fff1c9',43,[[850,356],[766,445],[663,393],[649,411]]);
  stroke('#fff9eb',69,[[857,348],[941,254]]);
  stroke('#fff9eb',31,[[930,252],[824,246],[782,315]]);
  c.fillStyle='#fff9eb';c.beginPath();c.arc(987,180,41,0,2*Math.PI);c.fill();
  c.fillStyle='#fff1df';c.font='bold 44px Microsoft YaHei, sans-serif';campusType.film(c,'中国人民大学',85,163);
  c.fillStyle='#ffe0a5';c.font='bold 144px STKaiti, KaiTi, SimSun, serif';campusType.film(c,'世纪馆',77,359);
  c.fillStyle='#fff8e7';c.font='27px Arial';campusType.film(c,'R E N M I N   U N I V E R S I T Y   O F   C H I N A',88,427,483);
  c.fillStyle='rgba(15,6,5,.16)';for(let i=0;i<686;i+=4)c.fillRect(0,i,1280,1);
  B(20.213,6.508,2.97,9.738,.347,5.59,0xb2b6b7);
  B(20.213,6.696,3.082,9.48,.03,5.342,0x312937);
  const led=new T.MeshBasicMaterial({map:paintMap(T,c),side:T.FrontSide});
  f.panel('Century Hall LED',20.213,6.727,3.165,9.295,5.176,led,false,true);
  // A short red matrix above the canopy, separate from the large screen.
  const strip=paper(2048,72);
  strip.fillStyle='#190d19';strip.fillRect(0,0,2048,72);
  strip.font='bold 58px SimHei, Microsoft YaHei, sans-serif';
  strip.shadowColor='#ff072b';strip.shadowBlur=9;strip.fillStyle='#ff2440';strip.textAlign='center';
  const caption='中国人民大学世纪馆欢迎您';
  [...caption].forEach((c,i)=>campusType.film(strip,c,1024+102*(i-(caption.length-1)/2),57));
  for(const x of [19,1934])for(let k=0;k<3;k++)strip.fillRect(x,20+k*14,95,6);
  strip.shadowBlur=0;strip.fillStyle='#31051576';
  for(let y=0;y<72;y+=4)strip.fillRect(0,y,2048,1);
  for(let x=0;x<2048;x+=4)strip.fillRect(x,0,1,72);
  B(0,3.933,10.536,16.286,.226,.941,0x1c1a1c);
  f.panel('Century Hall red marquee',0,4.052,10.668,16.106,.701,
          new T.MeshBasicMaterial({map:paintMap(T,strip),side:T.FrontSide}),false,true);
  for(const i of [-1,1]){
    const u=i*5.959;
    const v=centuryHanging(i);
    B(u,.824,3.713,4.145,.123,5.26,0x842739);
    f.panel('Century Hall banners '+i,u,.892,3.753,4.09,5.19,new T.MeshBasicMaterial({
      map:paintMap(T,v),side:T.FrontSide}),false,true)
  }
}
