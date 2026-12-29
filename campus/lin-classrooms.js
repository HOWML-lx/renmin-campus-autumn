/* The two light roofs east of Linyuan road. Independent wings meet around
   the mathematics court. No windows on buried walls or across door cuts. */
function linClassroom(k,b){
  const {sector,name,frames,normal,side,cap,flat,skin,glass,rim,choice,rand}=k;
  const four=b.key==='teach4',h=b.height,story=(h-.587)/2,
        light=0xeee8d7,paint=four?0xe9dfca:0xe4cfae,green=four?0x375550:0x485646,
        shade=0xb6a48c,slate=four?0x738285:0x777d79;
  const front=i=>frames[b.key+'Side'+i],gate=four?'teachFourDoor':'mathDoor';
  k.shell(b);
  sector(name(b.name+' / returns'));
  for(let i=0;i<b.edges;i++){
    const f=front(i),L=f.length,S=normal(f),long=L>15;
    const lobby=four&&i<=8,sideHall=four&&(i>=1&&i<=7);
    const end=four?i===10||!i:i===0||i===4||i===12||i===8;
    const tall=four&&[9,11].includes(i);
    k.streetWall(f,b,h,four?'white':'tufa',four?0xf2eee4:0xfff6dd,.024,.019,4.161);
    k.streetWall(f,b,.72,'mica',0xb7b09e,.041,.043,2.93);
    k.streetWall(f,b,.774,null,0x968673,.088,.717);
    k.streetWall(f,b,.856,null,light,.141,.774);
    if(L>3&&!sideHall){
      const n=Math.floor(L/1.1);
      for(let j=0;j<n;j++)flat(f,L*((j+.5)/n-.5),.053,.092,.015,.603,0x746e64)
    }
    for(const [y,d,w,t]of [[story+.123,.113,.114,shade],[story+.214,.138,.118,light],
               [h-.508,.153,.108,shade],[h-.431,.183,.181,light],[h-.269,.381,.178,paint]]){
      cap(f,0,.034,y,L+.039,t===shade?.084:w,d,t,shade,light)
    }
    if(!sideHall&&L>5)for(const s of [-1,1]){
      const u=s*(L*.5-.329);
      for(let j=0;j<12;j++){
        const y=.885+(h-1.431)/12*j;
        flat(f,u,.054,y,j%2?.606:.402,(h-1.431)/12-.041,j%2?paint:0xd7c7ae)
      }
    }
    let count=Math.max(1,Math.round((L-1.2)/(tall?3.327:3.558)));
    if(i===13&&!four)count=18;
    if(sideHall)count=i===4?1:0;
    if(!sideHall&&L<2.273)count=0;
    const pitch=(L-1.103)/count;
    for(let j=0;j<count;j++){
      const x=(j+.5-count/2)*pitch;
      for(let m=0;m<2;m++){
        if(m===0&&(four&&i===4||!four&&(i===0&&Math.abs(x)<3.49||i===3&&Math.abs(x)<2.165)))continue;
        const w=Math.min(pitch*.686,tall?2.27:sideHall?2.621:end?1.647:2.103);
        const y=.257+m*story+(tall?.884:1.02),t=story-(tall?1.431:1.648);
        if(w<.739)continue;
        const c=lobby?green:choice([0xf0eedc,0xe5e2cb,0xe3ded1,0xdbdace]);
        k.sash(f,x,.076,y,w,t,w>1.769?3:2,{c,trim:0xc3b49b,light:light,bar:.066,
               split:.726,lip:.137,mirror:.178+.146*rand(),grate:!m&&(!four&&i>=9||four&&S==='N'),open:rand()>.789?.112:0});
        if(long||lobby){
          cap(f,x,.056,y+t+.058,w+.208,.131,.179,paint,shade,light);
          if(four&&!m&&tall)flat(f,x,.081,y-.426,w-.062,.198,0xc2b59c)
        }
        if(!m&&rand()>.68&&S!=='N'&&!sideHall)k.plantPot(f,x-.127,.176,y-.083,.738,true);
        if(m&&rand()>.72&&!sideHall&&!end)k.condenser(f,x-.049,.059,y-.812)
      }
    }
    if(L>8&&!lobby){
      k.down(f,L*.5-.38,h-.354,.26);
      if(L>37)k.down(f,-L*.5+.3,h-.384,.26)
    }
    if(tall||i===13){
      const n=Math.round(L/4.753);
      for(let j=0;j<n;j++){
        const x=L*((j+.5)/n-.5);
        flat(f,x,.076,.337,.717,.276,0x645f51);
        for(let n=-1;n<2;n++)flat(f,x,.083,.457+.074*n,.704,.016,0xa09785)
      }
    }
  }
  sector(name(b.name+' / stair and letters'));
  for(const key of four?[gate]:[gate,'mathCourt']){
    const {f,t,e}=k.apron(key,key===gate,0xb5ae9e);
    const w=e.opening,h=e.head-t.top,inner=key==='mathCourt';
    rim(f,0,-e.inset+.043,t.top,w-.073,h-.029,e.inset+.242,.118,0xd2c5ad,0xeee5d4);
    k.doorSet(f,0,-e.inset+.081,t.top,w-.188,h-.091,inner?2:4,green,.214,{panel:true,beam:2.207,handle:0xddc293});
    for(const sign of [-1,1]){
      const x=sign*(w*.5+.344);
      f.B(x,.086,.043,.316,.277,e.head+.277,0xd1c4a8);
      f.B(x,.193,.102,.461,.422,.692,shade);
      f.B(x,.214,.767,.493,.425,.117,light);
      f.B(x,.179,e.head+.012,.532,.449,.164,light);
      f.B(x,.279,2.581,.188,.174,.364,0x6b6553);
      flat(f,x,.37,2.624,.145,.26,0xffdfad);
      f.B(x,.317,2.914,.226,.204,.043,0x524e42)
    }
    const span=w+(inner?1.438:2.112),d=t.landing+.424;
    f.B(0,d*.476,e.head+.073,span,d+.188,.229,0xd8ccb7);
    f.B(0,d*.498,e.head+.29,span+.242,d+.203,.096,0x877d70);
    f.B(0,d*.498,e.head+.371,span+.286,d+.21,.071,0xb8b3a6);
    for(const s of [-1,1])k.canopyLight(f,s*w*.29,.683,e.head+.066,.124);
    if(!inner){
      const words=four?'教学四楼':'数学学院';
      const x=four?3.162:2.851;
      for(let i=-2;i<=2;i++)f.B(i*.594,1.765,e.head+.427,.042,.105,.56,0x787469);
      f.B(0,1.803,e.head+.655,x+.062,.064,.046,0x655b51);
      k.raised(f,words,0,1.883,e.head+.47,x,.546,'#9b261b','brush');
      if(!four)k.number(f,'数学学院',-2.644,.142,1.836,1.133,.387,0x7f2422)
    }
  }
  sector(name(b.name+' / roof trusses'));
  if(four){
    k.pitch(front(9),61.06,11.827,h,.504,2.437,0x8b9d9c,
           {ribs:.721,steel:0x627674,trim:0xcecdc3,gable:0xcabda4,ribColor:0x778884});
    // Fan-shaped stair hall with a lower parapet, visible from the gateway.
    for(let i=0;i<=8;i++){
      const f=front(i),l=f.length+.096;
      f.B(0,-.035,h-.067,l,.293,.447,0xa89e8a);
      f.B(0,-.028,h+.363,l,.408,.111,0xd7d0b9)
    }
    const f=front(0);
    f.B(0,-5.61,h+.013,14.813,10.956,.082,0x9d9b91);
    f.B(-7.487,-5.63,h,1.164,11.209,.376,0xb6a894);
    f.B(-7.5,-5.462,h+.351,1.288,11.02,.126,0xd9cdbb);
    k.roofUnit(f,.21,-6.294,h+.098,3.713,3.86,1.279,2,0xc5bdac);
    for(const j of [0,1]){
      const f=front(10),a=h+.515+j*.227;
      flat(f,.055,.05,a,1.374-.248*j,.171,0x465557);
      flat(f,.023,.063,a+.058,1.366-.26*j,.025,paint)
    }
  }else{
    // Three joined hipped wings. The narrow neck runs back from the
    // south bar and meets the short return across the head of the court.
    const opts={hip:5.648,ribs:.741,steel:0x727f80,trim:0xd3cab6,ribColor:0x859595};
    k.pitch(front(13),65.628,13.059,h,.526,2.365,slate,opts);
    k.pitch(side([83.993,441.859],[83.786,408.482]),33.54,11.923,h+.049,.447,2.227,0x7f8986,{...opts,hip:4.991});
    k.pitch(side([108.85,429.105],[77.021,429.265]),31.778,9.851,h+.013,.488,1.906,
            0x909792,{...opts,hip:4.213});
    k.pitch(front(7),19.783,8.228,h+.027,.421,1.701,0x858e89,{...opts,hip:3.791});
    // Short flat return above the south-east service rooms.
    const end=front(12);
    end.B(.023,-7.591,h+.073,end.length,14.949,.143,0x9a9182);
    k.roofUnit(end,-1.606,-5.744,h+.172,2.443,1.867,.948,3);
    k.roofUnit(end,1.55,-5.73,h+.162,2.49,1.929,1.19,2);
    for(const x of [-18.45,8.68])front(13).B(x,-4.983,h+1.768,.43,.683,.747,0xa69a87)
  }
}
