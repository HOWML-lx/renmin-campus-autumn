'use strict';
// Arcades and the roof crown in the two 2024/25 front views, side returns
// looking along Wu Yuzhang Road. Rear windows use the same storey pitch.
function buildHumanities(A){
  const {C,skin,stairs,windowBay,kiosk,arch,rails,cornice,plaques,fanlight,condenser,raisedRoof,
    roof,exhaust,gallery,limestone,eggshell,zinc,slate,teal,patina,group,door,frame,wall,pipe,
    iron,steel,curtain,coveredDoor,box,heatPump,shrub,gutter,lining,part}=A;
  // Humanities. The east-facing wings and colonnade follow the existing V.
  group('Humanities - library side arcade');
  {
    const f=door('humanities'),base=stairs(f);
    for(const [a,b] of [[5,3],[7,6]]){
      const full=wall(280166016,a,b);
      const trim=1.928;
      const wing=part(full,-full.length/2+(a===5?trim:0),full.length/2-(a===7?trim:0)),W=wing.length;
      gallery(wing,6,7,6.814,3.402,{office:true,height:30.647,depth:1.352,edge:.667,
              color:0xaaa89f,stone:'ash',sill:0xa39e96});
      skin(wing,'warm',0,.033,.01,W,6.79);
      const w=(W-1.334)/6;
      for(let j=0;j<6;j++){
        const u=w*(j-2.5),span=w-.821;
        // The outer arches cover windows. Only the three in the middle
        // form the central entrance.
        curtain(wing,u,5.127,w-.368,1.369,3,1,.207,iron,.385);
        wing.B(u,.459,4.857,w+.035,1.097,.223,0x817d74);
        wing.B(u,.508,5.041,w+.038,1.15,.093,0xd9d4c5);
        wing.B(u-.5*w,.674,4.78,.231,1.351,1.932,0xc4bcab);
        wing.B(u,.087,.115,span+.291,.131,4.53,0x434642);
        wing.pane(u,.169,.243,span-.04,3.998,true);
        wing.B(u,.245,2.172,span,.167,.231,0x5c685d);
        wing.B(u,.238,.062,span,.184,.361,0xb0a99b);
        for(const k of [-1,0,1])wing.B(u+.229*span*k,.232,.318,.047,.126,1.961,0x828782);
        rails(wing,u,.952,.369,span-.117,.881);
        for(const side of [-1,1]){
          wing.B(u+side*span*.474,1.572,1.122,.068,.098,1.143,0xb8afa2);
          wing.B(u+side*span*.473,1.531,3.906,.068,.108,.688,0xc6beb1)
        }
        if(j===1||j===4)condenser(wing,u+.426,.526,.352,.86);
        fanlight(wing,u,2.425,span*.5-.057,.281,0x606462);
        arch(wing,u,.051,span,2.425,.412,1.04,1.138,0xd1c9bf,true);
        wing.B(u,.892,2.42+span*.5+.27,w+.01,1.556,Math.max(.16,2.378-span*.5),0xc6beb0);
        for(let m=1;m<=5;m++)wing.B(u+.5*w,1.612,.39+m*.316,.806,.012,.011,0x898379)
      }
      for(let k of [-1,1]){
        wing.B(k*(W*.5-.277),.631,.012,.72,2.262,31.986,0xe0d7c9);
        wing.B(k*(W*.5-.362),1.823,6.592,.558,.193,25.14,0xf3e8d5);
        wing.B(k*(W*.5-.29),1.409,.01,.791,.756,4.956,0xc6bdb3)
      }
      // Fine dentils pick up the shade beneath the top course.
      const n=Math.round(W/.263);
      for(let i=0;i<n;i++)wing.B(W*((i+.5)/n-.5),1.682,4.643,.13,.144,.242,0xe2ddd2);
      wing.B(0,1.576,4.529,W,.362,.11,0xbcb5ac);
      wing.B(0,1.606,4.851,W,.382,.168,0xe0dcd4);
      wing.B(0,.79,4.961,W,2.037,.276,eggshell);
      wing.B(0,.54,30.54,W,1.45,1.277,0xd6cdbc);
      wing.B(0,.814,30.555,W,1.542,.128,0x7b7976);
      wing.B(0,.92,31.66,W+.308,2.183,.405,0xdfd9ce)
    }
    for(const k of [-1,1]){
      f.B(5.376*k,.322,.015,.766,1.112,30.761,0xbdb4a6);
      f.B(5.377*k,.501,4.834,.717,1.629,1.43,0xadab9d);
      f.B(4.768*k,.561,base,.433,1.317,4.058,0xc7bdb3)
    }
    for(const [u,d,t] of f.step.pillars){
      f.B(u,d,base,.604,.813,4.514,0xe1dacc);
      f.B(u,d+.331,base,.753,.23,.33,0xb7b6ad)
    }
    for(const i of [-1,0,1]){
      const u=i*3.244;
      kiosk(f,u,.213,base,2.829,3.74,2);
      arch(f,u,base,2.536,3.018,.36,1.561,1.172,0xe0d9ce,true)
    }
    f.B(0,1.05,4.496,10.461,2.185,.831,0xd3cbc2);
    for(const [u] of f.step.pillars){
      f.B(u,2.101,base,.478,.218,4.26,0xd9d4c7);
      f.B(u,2.216,base+.183,.587,.181,.169,0xbcb4a8);
      f.B(u,2.096,2.844,.805,.336,.176,eggshell);
      f.B(u,2.119,4.367,.84,.367,.267,0xd6d1c8);
      f.B(u,2.172,4.621,.93,.407,.079,0xe7e1d6);
      f.B(u,2.235,4.077,.165,.122,.186,0xaca69a)
    }
    f.B(0,2.133,4.572,10.664,.384,.142,0xe6e3d8);
    for(let j=-22;j<=22;j++)f.B(j*.229,2.21,4.738,.111,.203,.207,0xbfbab0);
    f.B(0,1.149,4.944,10.815,2.499,.196,eggshell);
    f.B(0,1.11,5.123,10.988,2.734,.181,0xd4cabe);
    curtain(f,0,5.289,10.323,1.399,9,1,.374,iron,.419);
    for(let k=0;k<2;k++)condenser(f,3.712,1.835,5.339+k*.597,.826);
    for(const u of [-1.622,1.622]){
      f.B(u,2.289,2.217,.319,.144,.565,0x7a7772);
      f.B(u,2.366,2.254,.22,.077,.465,0xf1e5c5)
    }
    gallery(f,4,6,6.814,3.402,{height:27.225,depth:1.35,span:10.29,edge:.129,stone:'warm',office:true,trim:false});
    for(let i=-2;i<=2;i++)f.B(i*2.496,1.573,5.52,.248,.84,21.193,0xc6c1bb);
    // The name is small against the nine-metre cornice. No oversized gold fascia.
    f.label('人文楼',0,2.511,5.279,2.138,.596,'bronze',false,1.39);
    for(const k of [-1,0,1])f.B(k*.684,2.399,5.273,.062,.063,.354,0x826850);
    for(const [kind,s,r] of C.furniture)if(kind==='shrub')shrub(s,r,1.747,1.139);
    f.B(0,-1.1,26.96,9.425,5.378,6.212,0xd7d1c8);
    for(let j=0;j<7;j++){
      windowBay(f,(j-3)*1.167,27.52,.714,1.83,'slit',1.717);
      f.B((j-3)*1.167,1.646,30.19,.771,.083,1.296,0x4c6266)
    }
    for(let j=-3;j<=3;j++)f.B(2.173*j,-2.41,32.08,.243,10.475,.187,zinc);
    for(let j=-3;j<=3;j++)curtain(f,j*1.25,31.371,1.101,1.281,2,2,1.649,iron,.317);
    f.B(0,-1.431,33.16,9.471,6.324,.52,0xb9afa6);
    for(let j=-1;j<=1;j++){
      f.post(3.7*j,-1.92,32.421,4.572-.57*Math.abs(j),.064,zinc);
      f.post(3.7*j,-1.92,32.421,2.041,.095,slate)
    }
    for(const i of [-1,1])for(const d of [-7.68,2.773]){
      f.B(i*6.933,d,29.813,.296,.311,5.628,0x636d72)
    }
    for(const d of [-7.7,2.773,0]){
      f.B(0,d,35.16,14.193,.324,.375,0xb3afa6);
      f.B(0,d,35.521,14.325,.362,.081,0xeae5d9)
    }
    for(let j=-3;j<=3;j++){
      f.B(2.311*j,-2.48,35.168,.267,10.878,.359,0x61686b);
      f.B(2.311*j,2.7,32.117,.237,.217,3.039,0x707670)
    }
  }
  roof(280166016,Array.from({length:11},(_,i)=>i),31.4,true);
  const id=280166016,h=31.4,pitch=3.402;
  // At the tips, the ground floor turns along the two streets. A bank of
  // deep stone arches on the north face, shaded bays on the south face.
  for(const i of [2,7]){
    group('Humanities - street end '+i);
    const g=wall(id,i+1,i),L=g.length,w=(L-1.094)/3;
    gallery(g,3,7,6.814,pitch,{office:true,stone:'ash',depth:1.032,height:30.632,
      color:0xb7b3a9,sill:0xa7a193,edge:.547});
    skin(g,'cream',0,.035,.024,L,6.829);
    for(let j=-1;j<=1;j++){
      const x=j*w;
      curtain(g,x,5.201,w-.444,1.281,3,1,.181,iron,.329);
      if(i===2){
        if(!j)coveredDoor(g,x,.203,2.676,.191);
        else curtain(g,x,.384,w-.683,3.681,3,2,.191,0x45544d,.219);
        arch(g,x,.185,w-.784,2.824,.394,.735,.866,0xdbd2c6,true);
        g.B(x,.475,.13,w,.986,.157,0xbdb6ae);
        g.B(x,.964,4.321,w,.722,.432,0xbab5ac)
      }else{
        g.B(x,.073,.042,w,.143,4.789,0x827970);
        g.B(x,.089,4.282,w,.215,.866,0x78716d);
        g.B(x,.124,.14,w-.35,.24,.813,0xb1a59a);
        curtain(g,x,1.226,w-.53,2.839,3,1,.23,0x405651,.154);
        g.B(x-w*.5,.738,.023,.496,1.59,4.929,0xd2c9ba);
        for(let k=1;k<8;k++)g.B(x-w*.5,1.542,.034+.618*k,.498,.024,.016,0x978e7f);
        g.B(x,1.078,.064,w-.442,.824,.829,0x6e803d);
        g.B(x,1.08,.021,w-.371,.918,.411,0xbfb5ab)
      }
    }
    g.B(0,.701,4.752,L,1.739,.318,0xd6cfc3);
    g.B(0,.688,5.038,L,1.849,.133,0xe2dbca);
    for(const k of [-1,1]){
      const u=k*(L/2-.224);
      g.B(u,.436,.013,.549,1.836,h+.443,0xd7d1c5);
      g.B(u,1.379,.032,.561,.144,h+.201,0xe3e0cf);
      for(let j=0;j<11;j++)g.B(u,1.455,.711+j*.689,.58,.067,.012,0x9a978d)
    }
    g.B(0,.468,30.61,L,1.352,1.431,0xd4cdc0)
  }
  // The long west leg is set behind both arms of the V. Here the return
  // screens have shallower slabs, and two window sizes break up the rear.
  for(const i of [0,1,8,9,10]){
    const g=wall(id,i+1,i),L=g.length;
    const bays=i===10?4:i===1||i===8?7:12,span=(L-1.19)/bays;
    group('Humanities - secondary elevation '+i);
    skin(g,'warm',0,.043,.023,L,h+.417);
    g.B(0,.109,.014,L,.426,1.061,0x89847c);
    for(let j=0;j<bays;j++){
      const x=span*(j+.5-bays/2);
      if((i===10&&j===1||i===9&&j===4||i===0&&j===8)){
        coveredDoor(g,x,.032,2.833,.211)
      }else{
        windowBay(g,x,1.224,span-.84,2.695,'blue',.19);
        g.B(x,.427,.793,span-.598,.962,.102,0xccc1b2);
        rails(g,x,.571,.856,span-.919,.743)
      }
      windowBay(g,x,4.802,span-.634,1.546,'gallery',.149);
      for(let k=0;k<7;k++){
        const y=6.803+k*pitch;
        const alternating=(i===0||i===9)&&j%4===3;
        const size=alternating?span*.56:span*.795;
        curtain(g,x,y+.48,size,2.37,alternating?2:3,1,.133,0x3e4e52,.332);
        g.B(x,.225,y+.397,size+.197,.372,.111,0xa29e96);
        if(!alternating){
          rails(g,x,.687,y+.081,span-.354,.844);
          if((j*3+k)%5===0)condenser(g,x+.787,.467,y+.116,.789)
        }
      }
      if(j)g.B(x-span/2,.282,.044,.266,.912,30.724,j%4===0?0xddd5c7:0x9a9991)
    }
    for(let j=0;j<8;j++){
      const y=6.714+j*pitch;
      g.B(0,.283,y-.142,L,1.081,.249,0xa9a294);
      g.B(0,.816,y+.057,L,.156,.051,0x726c66)
    }
    for(const k of [-1,1]){
      g.B(k*L*.48,.292,.045,.533,1.18,h+.346,0xdbd1c1);
      gutter(g,k*(L/2-1.038),h,.613,0x898981)
    }
    g.B(0,.33,30.493,L,1.217,1.302,0xccc7b8);
    g.B(0,.456,31.662,L+.274,1.631,.261,0xe5dbca);
    g.B(0,.741,4.215,L,.366,.121,0x938e87)
  }
  group('Humanities - long roof and projecting wing ends');
  const top=frame([460.93,-1.116],[.999982,.006]);
  raisedRoof(top,0,0,31.729,46.748,13.237,0x9f9a8e);
  top.B(-3.56,.047,31.814,37.49,8.421,1.128,0xb0a99e);
  top.B(-3.56,.047,32.934,37.648,8.733,.177,0xccc6bc);
  for(let i=0;i<11;i++){
    const x=-16.95+i*2.852;
    heatPump(top,x,-5.387,31.84,1.388);
    top.B(x,.047,33.109,.04,8.696,.017,0xb0aaa0)
  }
  for(let i=0;i<3;i++)top.B(-3.052,-4.621-i*.189,32.294,31.487,.132,.162,0xa4a197);
  for(const [i,j] of [[5,3],[7,6]]){
    const g=wall(id,i,j);
    raisedRoof(g,0,-6.341,31.73,g.length-2.592,10.762,0x8a897f);
    for(let k=-1;k<=1;k++)heatPump(g,k*4.812,-8.818,31.831,1.204)
  }
  const cap=frame([428.826,-.678],[0,1]);
  cap.B(0,-1.16,31.743,11.439,5.34,1.459,0xb1a99a);
  cap.B(0,-1.16,33.187,11.852,5.629,.136,0xcfc6b7);
  cap.post(1.632,-1.3,33.252,4.662,.037,zinc);
  for(const y of [35.634,36.152])cap.B(1.632,-1.31,y,1.062,.062,.061,steel)
}
