'use strict';
// 17.1. The relief and ornaments are drawn in metre space. These are original
// interpretations of the landmarks, not facsimiles of the artwork on site.
function lanes17(k){
  const {zone17:zone,block17:block,frame,side,pipe,raised,flat,skin,doorSet,glass}=k;
  const steel=0xb5beb9,ink=0x2b3938,jade=0x1a6357,rust=0x8c3428,warm=0xf1e1c5,wood=0x8a5132,
        slate=0x686c68,mist=0xc5c0b3,brass=0xcc9957,blue=0x2e7397;
  zone('世纪馆南 · 校史墙',()=>{
    const a=side([634.971,-56.772],[680.56,-56.496]);
    const w=a.length,clay=0xa96248,bronze=0xab7846,sand=0xe6cfac;
    a.B(0,.253,.041,w,.718,2.787,0x694339);
    a.B(0,.442,.061,w+.201,.807,.231,slate);
    a.B(0,.446,.291,w+.174,.813,.09,mist);
    a.B(0,.355,2.827,w+.146,.877,.128,0xae9883);
    a.B(0,.356,2.947,w+.205,.989,.053,0xcfc2ae);
    for(let i=-11;i<=11;i++)a.B(i*1.981,.65,.383,1.972,.084,2.438,i%2?0x994537:0x964334);
    // Bas-relief horizon with gradually changing mountain silhouettes.
    for(let j=0;j<3;j++){
      const p=[[-22.68,.414],[22.68,.414]];
      for(let i=70;i>=0;i--){
        const u=(i-35)/35;
        p.push([22.68*u,1.147-.181*j+.161*Math.sin(9*u+j)+.145*Math.sin(29*u-j*.714)+.062*Math.sin(i*7.6+j*1.375)]);
      }
      a.hole(p,.701+.047*j,.043,[clay,0x814534,0x66382c][j]);
    }
    const events=[['1937','陕北公学'],['1939','华北联合大学'],['1945','北方大学'],['1948','华北大学'],['1950','中国人民大学']];
    for(let i=0;i<events.length;i++){
      const x=-18+i*9;
      const [year,title]=events[i];
      raised(a,year,x-2.364,.747,1.691,1.926,.764,'#f5d998','Georgia');
      raised(a,title,x+1.283,.741,1.792,title.length*.595,.542,'#f6e5c3');
      a.B(x,.773,1.586,8.68,.038,.029,brass);
      for(let j=-2;j<=2;j++){
        const u=x+j*.877,b=.54,h=.41+.251*(j===0)+.069*Math.sin(i+j);
        a.B(u,.867,b,.834,.071,h,bronze);
        if(i<2){
          a.hole([[u-.443,b+h],[u+.443,b+h],[u,b+h+.206]],.856,.074,sand);
          for(const t of [-1,1]){
            const p=u+t*.157;
            a.B(p,.915,b,.148,.038,h*.56,0x6a4435);
            for(let l=0;l<6;l++){
              const t=l*Math.PI/6,y=(l+1)*Math.PI/6,d=b+h*.56;
              a.span(p+.089*Math.cos(t),d+.096*Math.sin(t),p+.089*Math.cos(y),d+.096*Math.sin(y),.944,.049,.03,sand);
            }
          }
        }else{
          a.B(u,.888,b+h,.875,.101,.061,sand);
          for(let l=-1;l<=1;l++)a.B(u+l*.209,.921,b+.038,.094,.049,h-.071,j===0?sand:0x704330);
        }
      }
    }
    for(const s of [-1,1])a.B(s*(w*.5-.074),.642,.384,.212,.363,2.436,0xc4ac91);
    block(a,0,.407,w+.21,.888,'培训楼北 · 校史墙');
  });

  function headlines(a,x,d,y,w,h,n,phase){
    const hues=[0x984339,0x557984,0xb47753,0x4a6350,0xb08b50,0x6d5066];
    for(let i=0;i<n;i++){
      const u=x+w*((i+.5)/n-.5),z=d+.013*(i%2),l=w/n-.019;
      a.B(u,z,y,l,.046,h,i%2?0xf1e4cc:0xd9d8c3);
      flat(a,u,z+.025,y+h*.68,l*.884,h*.227,hues[(i+phase)%6]);
      flat(a,u-l*.196,z+.026,y+h*.123,l*.469,h*.503,hues[(i+phase+1)%6]);
      for(let j=0;j<4;j++)flat(a,u+l*.234,z+.026,y+h*(.163+j*.129),l*(.32+.04*(j%2)),.014,0x756e61);
    }
  }
  zone('宜园东 · 报刊亭',()=>{
    const a=frame([701.152,322.928],[0,1]);
    block(a,0,0,3.369,2.115,'报刊亭');
    a.B(0,0,.07,3.236,1.87,2.365,jade);
    a.B(0,0,.073,3.35,2.096,.154,slate);
    a.B(0,.958,.826,3.216,.328,.072,wood);
    a.B(0,.961,.912,3.119,.113,1.397,ink);
    for(let j=0;j<3;j++)headlines(a,0,1.061,.93+j*.391,2.872,.384,10,j*2);
    for(const i of [-1,1])a.B(i*1.529,.962,.226,.119,.158,2.152,0x386857);
    for(const i of [-1,1]){
      const b=side(a.pt(i*1.622,.942*i),a.pt(i*1.622,-.942*i));
      glass(b,0,.024,.966,1.463,1.194,2,1,{c:ink,mirror:.238,heavy:true});
      b.B(0,.073,.401,1.579,.092,.489,warm);
      raised(b,'报 刊',0,.136,.463,.833,.38,'#2b6852','sans');
    }
    a.B(0,.164,2.319,3.736,2.694,.177,0x1d493e);
    a.B(0,.121,2.491,3.393,2.277,.356,0x427368);
    a.B(0,.168,2.837,3.532,2.411,.091,jade);
    a.B(0,1.16,2.353,3.203,.268,.474,jade);
    raised(a,'报 刊 亭',0,1.303,2.404,1.426,.404,'#ffeac5','sans');
    for(let i=-6;i<=6;i++)flat(a,i*.228,.942,.257,.023,.518,0x468676);
    const rear=side(a.pt(1.41,-.939),a.pt(-1.41,-.939));
    doorSet(rear,0,.02,.09,.918,2.168,1,ink,.21,{panel:true});
  });
  zone('桃李园与双趣园',()=>{
    const a=frame([715.77,343.662],[0,1]);
    a.B(0,0,.076,1.459,.403,.127,slate);
    a.B(0,0,.201,1.303,.306,.699,0xbab29d);
    a.B(0,.01,.889,1.432,.341,.118,mist);
    raised(a,'桃李园',0,.168,.378,1.128,.383,'#82392a');
    block(a,0,0,1.48,.41,'桃李园名牌');
    k.box(651.666,276.438,.091,1.474,2.857,.049,0x738674);
    bars(651.738,276.438,Math.PI/2,0);
  });
  function bars(s,r,ang,type){
    const a=frame([s,r],[Math.cos(ang),Math.sin(ang)]);
    const pin=0xd49d34,col=0x276a84;
    function post(x,d,h){
      a.post(x,d,.1,h,.055,col);a.post(x,d,.103,.108,.126,slate);
      a.post(x,d,h+.101,.07,.067,pin);
    }
    if(!type){
      block(a,0,0,2.316,1.07,'体育角 · 高低杠');
      for(let i=-1;i<=1;i++)post(i*1.067,0,1.972+i*.242);
      for(let i=0;i<2;i++)pipe(a.pt((i-1)*1.067,0,1.751+.249*i),a.pt(i*1.067,0,1.751+.249*i),.033,pin);
      return;
    }
    block(a,0,0,1.686,1.466,'林园 · 健身器材');
    post(0,0,1.524);
    for(const i of [-1,1]){
      if(type===1){
        pipe(a.pt(0,0,.184),a.pt(.512*i,0,.194),.061,col);
        a.post(.532*i,0,.091,.231,.12,col);
        a.post(.532*i,0,.294,.06,.247,pin);
        a.post(.532*i,0,.351,.017,.214,col);
        pipe(a.pt(0,0,1.232),a.pt(.22*i,0,1.231),.052,col);
        pipe(a.pt(.22*i,-.339,1.206),a.pt(.22*i,.339,1.206),.033,pin);
      }else{
        const x=.411*i,y=1.396;
        pipe(a.pt(0,0,1.028),a.pt(x,0,y),.049,col);
        pipe(a.pt(x,0,y),a.pt(x,.326,y),.03,steel);
        for(let j=0;j<16;j++){
          const t=j*Math.PI/8,p=(j+1)*Math.PI/8;
          const start=a.pt(x+.295*Math.cos(t),.311,y+.295*Math.sin(t));
          pipe(start,a.pt(x+.295*Math.cos(p),.311,y+.295*Math.sin(p)),.021,pin);
          if(j%4===0)pipe(a.pt(x,.311,y),start,.016,pin);
        }
      }
    }
  }
  zone('林园 · 林下活动区',()=>{
    for(const [s,r,t] of [[81.62,370.142,0],[79.041,370.142,1],[76.313,370.142,2]]){
      k.box(s,r,.074,2.622,2.461,.038,t%2?0x708f83:0x597977);
      bars(s,r,Math.PI,t);
    }
    for(const p of [[89.95,374.87],[86.617,389.87]]){
      const a=frame(p,[0,-1]),x=0;
      a.post(x,0,.088,.622,.182,0x928781);
      a.B(x,0,.696,.915,.915,.081,0xc5b7a2);
      for(let i=-4;i<=4;i++){
        a.B(x+.087*i,0,.777,.007,.705,.003,slate);
        a.B(x,.087*i,.78,.699,.007,.002,slate);
      }
      for(let i=0;i<4;i++){
        const u=x+Math.cos(Math.PI*.5*i)*.888,d=Math.sin(Math.PI*.5*i)*.888;
        a.post(u,d,.086,.314,.127,slate);a.post(u,d,.398,.086,.198,mist);
      }
      block(a,x,0,2.203,2.21,'林园 · 石棋桌');
    }
    const sign=frame([83.562,369.816],[0,-1]);
    for(const x of [-.462,.462])sign.post(x,0,.063,1.457,.042,jade);
    sign.B(0,.022,.962,1.117,.086,.682,jade);
    raised(sign,'林园休闲区',0,.076,1.223,1.069,.221,'#fff1c7','sans');
    for(const x of [-.22,0,.22])flat(sign,x,.073,1.107,.132,.017,warm);
    block(sign,0,0,1.128,.157,'林园休闲区');
  });
  zone('东区 · 体育角',()=>{bars(172.946,221.264,0,0);bars(175.466,221.207,0,1)});
  zone('知行 · 自助服务',()=>{
    // Bank point projects inside the service annex. Align the ATM to its
    // street-facing wall instead of placing a stand-alone kiosk in the lane.
    const a=side([667.02,427.628],[658.894,427.285]);
    a.B(0,.149,.067,2.362,.647,3.071,0xb2b3a9);
    a.B(0,.513,.104,2.487,.338,.111,slate);
    a.B(0,.534,.253,1.33,.139,2.322,0x555555);
    a.B(0,.628,.283,.981,.336,1.947,0xbabcbd);
    a.B(0,.771,.999,.866,.393,.134,0x838781);
    a.B(0,.808,1.358,.71,.083,.58,ink);
    flat(a,0,.855,1.409,.603,.452,blue);
    a.B(0,.819,1.208,.431,.108,.056,ink);
    a.B(0,.811,.763,.52,.051,.086,ink);
    for(let i=-1;i<=1;i++)for(let j=0;j<4;j++)a.B(i*.053,.858+j*.027,1.132,.042,.022,.012,ink);
    for(const i of [-1,1]){
      a.B(i*.836,.552,.241,.206,.417,2.342,0xa4a9a9);
      a.B(i*.838,.562,.478,.216,.452,.146,rust);
    }
    a.B(0,.543,2.381,2.646,1.321,.17,0xb1b4b2);
    a.B(0,.676,2.543,2.541,.757,.593,0x972638);
    raised(a,'中国银行  ATM',0,1.068,2.652,2.223,.372,'#fff4df','sans');
    block(a,0,.441,2.527,1.081,'自助银行');
  });
}
