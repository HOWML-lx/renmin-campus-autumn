/* Red brick meeting hall, opposite the entrance court. Two long roofs
   linked by a short cross-wing follow the H-shaped outline in the plan. */
function createMingzhiHall(k){
  const {T,frames:{clubSide:E,activity:V},sector,frame,side,shell,apron,skin,sheet,glass,
    sash,flat,rim,course,shadeBand,seal,raised,doorSet,down,pipe,push,choice,box}=k;
  const cast=0x567564,roof=0x627870,shadow=0x693e32,brick=0xb96750,wall=0xc2b5a1,iron=0x245044;
  const west=(a,b,c,d)=>side([a,b],[c,d]);
  shell('club',5.849);
  sector('12 / Student Activities · red brick wings');
  function front(f,n,upper=false){
    const w=f.length,base=upper?.559:.881,h=upper?7.733:6.026;
    skin(f,0,.047,base,w,h-base,'kiln',0xffeae2,3.091);
    f.B(0,.069,.021,w,.196,base,0x9e9386);
    f.B(0,.148,base-.087,w+.041,.193,.118,0xcfbba5);
    for(let j=0;j<n;j++){
      const x=w*((j+.5)/n-.5);
      for(let i=0;i<(upper?3:1);i++){
        const y=upper?.933+i*2.201:1.386;
        const ww=Math.min(w/n*.53,upper?1.829:1.637),hh=upper?1.364:3.359;
        sash(f,x,.097,y,ww,hh,2,{c:0x5a332a,split:upper?.689:.744,lip:.149,trim:shadow,light:wall,mirror:.257});
        if(!upper)for(const v of [.279,.549])flat(f,x,.174,y+hh*v,ww,.049,0x61382f);
        f.B(x,.209,y+hh+.096,ww+.32,.23,.112,0x904d3a);
        if(!upper)for(let j=0;j<=11;j++)flat(f,x+(ww+.238)*(j/11-.5),.336,y+hh+.103,.014,.108,0xc49579)
      }
    }
    for(const q of [-1,1]){
      f.B(q*(w*.5-.11),.182,base,.344,.237,h-base,0xa55440);
      if(w>13.55)down(f,q*(w*.5-.549),h,.291)
    }
    f.B(0,.152,h-.171,w+.167,.412,.208,0x924d3e)
  }
  front(west(503.424,171.797,468.042,171.8),8);
  front(west(449.1,171.8,413.612,171.804),8);
  front(west(413.627,190.696,449.175,190.698),8);
  front(west(468.03,190.31,503.434,190.31),8);
  front(west(503.434,190.31,503.424,171.797),4);
  front(west(413.611,171.805,413.62,181.62),3);
  front(west(449.175,190.696,449.186,208.652),4);
  front(west(468.047,208.541,468.03,190.312),4);
  if(!k.data.quarters?.jingyuan?.porch)front(west(415.253,230.683,501.46,230.684),22,true);
  for(const [a,b,c,d,n]of [[501.459,230.684,501.447,208.545,5],
      [501.447,208.545,468.041,208.545,8],[449.185,208.657,415.231,208.656,8],[415.231,208.656,415.253,230.683,5]])
    front(west(a,b,c,d),n,true);
  box(458.34,219.656,6.038,86.144,21.976,1.711,brick);
  // A roof prism with individual pitched planes, standing seams, projecting
  // green bargeboards and an independent ridge cap.
  function pitch(f,b,e,z,top,width,hip=false){
    const w=width/2;
    f.hole([[-w,z-.067],[w,z-.067],[0,top]],b,e-b,brick);
    for(let q of [-1,1]){
      const i=q*(w+.486);
      const tex=sheet('trim'),end=hip?1.72:.201;
      const p=(u,d,y)=>f.pt(u,d,y);
      tex.face([p(i,b-end,z-.05),p(i,e+end,z-.05),p(0,e+end,top+.151),p(0,b-end,top+.151)],roof);
      for(const d of [b-end,e+end]){
        f.span(i,z-.069,0,top+.089,d,.251,.233,cast);
        f.span(i,z+.044,0,top+.196,d,.103,.305,0x829080)
      }
      const n=Math.round((e-b)/.824);
      for(let k=0;k<=n;k++)f.span(i,z+.009,0,top+.182,b+(e-b)*k/n,.049,.062,0x849187);
      f.B(i,(b+e)*.5,z-.215,.198,e-b+2*end,.203,0x465f54)
    }
    pipe(f.pt(0,b-.419,top+.173),f.pt(0,e+.419,top+.173),.121,0x4a645a)
  }
  pitch(frame([413.616,181.222],[0,1]),-89.78,0,6.041,9.241,18.821);
  pitch(frame([415.243,219.655],[0,1]),-86.181,0,7.726,10.117,22.067);
  pitch(V,-47.598,.267,6.072,10.061,18.898);
  sector('12 / Student Activities · gable, crest and entry');
  const {t}=apron('activity',false);
  for(let q of [-1,1]){
    V.B(q*6.934,-.173,.041,4.624,.279,6.12,brick);
    const f=side(V.pt(q*6.93-2.34,0),V.pt(q*6.93+2.34,0));
    front(f,1);
    V.B(q*7.071,.157,.012,4.802,.278,.818,0x9b9489);
    V.B(q*4.568,-.911,.114,.713,2.287,5.934,0x998f7f);
    V.B(q*3.696,-1.813,.434,1.13,.417,5.61,0x80796b)
  }
  // The side of a gable is tiled up to the sloping edge.
  const g=sheet('kiln');
  const tint=0xfff5ef;
  g.face([V.pt(-9.435,.287,6.045),V.pt(9.435,.287,6.045),V.pt(0,.287,10.067)],tint,
    [[-3.15,2.015],[3.15,2.015],[0,3.356]]);
  skin(V,0,.286,5.83,18.841,.22,'kiln',tint,3.02);
  for(let q of [-1,1]){
    V.span(q*9.893,5.987,0,10.253,.496,.379,.261,cast);
    V.span(q*9.946,6.174,0,10.439,.501,.145,.335,0x93a691);
    V.B(q*3.945,.324,.462,1.23,1.105,6.257,0xc2bbb1);
    skin(V,q*3.945,.905,.467,1.229,6.235,'pearl',0xffffff,6.349);
    V.B(q*3.941,.376,.033,1.303,1.187,.751,0x88877f);
    V.B(q*3.948,.369,.79,1.347,1.228,.11,0xada99f)
  }
  V.B(0,.226,6.118,9.252,1.416,1.043,0xbfbeb6);
  skin(V,0,.938,6.133,9.223,1.021,'pearl',0xfaf9f6,6.201);
  V.B(0,.193,7.162,9.351,1.494,.134,0xc9c8bb);
  V.B(0,-.653,5.839,6.715,2.832,.349,0x9b9383);
  shadeBand(V,0,-1.495,4.642,6.95,1.242,.307,'mica');
  doorSet(V,0,-1.741,t.top,6.302,3.946,6,iron,.257,{beam:2.41,cross:true,panel:true});
  for(const q of [-1,1])V.B(q*3.175,-1.568,t.top,.141,.181,3.92,iron);
  for(const [i,c]of Array.from('学生活动中心').entries())raised(V,c,1.191*(i-2.5),.981,6.233,1.018,.882,'#544437');
  seal(V,'学生活动中心 · 山花校徽',0,.412,7.646,1.309,'#a02336','#d3a197');
  V.post(0,-.389,5.026,.88,.025,0x4b4c41);
  for(let j=0;j<6;j++){
    const x=.44*Math.cos(Math.PI*j/3),v=.44*Math.sin(Math.PI*j/3)-.389;
    pipe(V.pt(0,-.389,5.331),V.pt(x,v,5.096),.027,0x7f795f);
    const [a,b,h]=V.pt(x,v,5.057);
    push(k.soft,0xffebbd,[b,h,-a],[.1,.091,.1])
  }
  for(let i=0;i<3;i++){
    V.B(-3.938,.991,1.568+i*.559,.782,.128,.453,0x5f5c4d);
    flat(V,-3.938,1.071,1.593+i*.559,.691,.402,i===2?0xd4bf8e:0xdad7cd)
  }
  // East end. The dark door and pale drip hood face the annexe, beside
  // yellow and blue bins, as seen from the entrance steps.
  sector('12 / Activity Centre · service lane');
  skin(E,2.662,.047,.782,9.189,5.253,'kiln',0xffeae2,3.091);
  E.B(2.644,.12,.031,9.27,.266,.833,0x9e9c91);
  E.B(0,.193,.046,2.408,.231,2.797,0x674636);
  E.B(0,.329,.072,2.163,.097,2.573,0x183b33);
  for(let q of [-1,1]){
    E.B(q*.539,.398,.097,1.023,.082,2.458,0x254338);
    E.post(q*.11,.523,1.019,.437,.018,0xbcb5a4)
  }
  E.B(0,.629,2.906,2.921,1.277,.142,0xe0d4bc);
  for(let j=0;j<5;j++){
    const u=1.961+j*.759;
    E.B(u,.671,.107,.714,.691,1.084,j===4?0x2771a0:0xc88b19);
    E.B(u,.655,1.172,.748,.749,.114,0x666d65);
    E.B(u,.292,1.322,.793,.109,.449,0x84897d);
    for(const q of [-1,1])E.B(u+q*.245,.661,.043,.074,.135,.156,0x282e2c)
  }
}
