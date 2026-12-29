/* Street-scale details, based on the public walking footage.
   Their arrangement is decorative and intentionally separate from the base map. */
function campusDetails({T,scene,data,group,box,limb,rod,push,soft,round,contacts},obstacles){
  const rnd=studyRandom(6117);
  const tire=0x323134,silver=0xbcbab3,metal=0x615951,rubber=0x413735;
  const ring=new T.TorusGeometry(.319,.019,6,32),rim=new T.TorusGeometry(.294,.012,4,32);
  const chain=new T.TorusGeometry(.09,.014,5,18),wheelCap=new T.SphereGeometry(.032,9,6);
  const fender=new T.TorusGeometry(.36,.022,5,18,2.51);
  // A small number of parked bicycles, aligned with the outer edge of the walk.
  function bicycle(s,r,yaw,c,paint,floor=.012){
    const co=Math.cos(yaw),si=Math.sin(yaw);
    const at=(x,y,z=0)=>[r+co*x+si*z,y+floor,-s+co*z-si*x];
    const beam=(a,b,t,color)=>limb(at(...a),at(...b),t,color);
    const beamBox=(x,y,z,w,h,d,c)=>{
      const [a,b,u]=at(x,y,z);box(-u,a,b-h*.5,d,w,h,c,yaw)
    };
    for(const x of [-.576,.537]){
      const p=at(x,.338);
      contacts.push([-p[2],p[0],.243,.9],[-p[2],p[0],.456,.52]);
      push(ring,tire,p,[1,1,1],yaw);push(rim,silver,p,[1,1,1],yaw);
      const q=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),yaw)
               .multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),.29));
      push(fender,paint,p,[1,1,1],q);push(wheelCap,metal,p);
      for(let j=0;j<12;j++){
        const a=j*.2618+.13,dx=.29*Math.cos(a),dy=.29*Math.sin(a);
        beam([x-dx,.338-dy],[x+dx,.338+dy],.0031,silver)
      }
      for(const dir of [-1,1])beam([x,.338,.038*dir],x<0?[-.19,.721,.03*dir]:[.351,.82,.029*dir],.015,c)
    }
    for(const [a,b,d,col] of [
      [[-.578,.336],[-.098,.314],.023,c],[[-.09,.318],[-.218,.883],.027,c],
      [[-.094,.31],[.398,.708],.036,c],[[-.151,.57],[.359,.787],.022,c],
      [[.398,.667],[.287,1.006],.024,c],[[.286,.981],[.239,1.074],.019,silver],
      [[-.156,.616],[-.208,.89],.015,silver],[[-.081,.33],[.011,.021,.238],.012,metal],
      [[-.55,.406],[-.55,.721],.011,silver],[[.538,.335],[.61,.814],.011,silver]
    ])beam(a,b,d,col);
    beam([.239,1.074,-.227],[.239,1.074,.227],.017,silver);
    for(const sign of [-1,1]){
      beam([.232,1.074,sign*.226],[.113,1.062,sign*.261],.019,rubber);
      beam([-.091,.324,sign*.08],[-.132,.325+sign*.126,sign*.109],.012,silver);
      beamBox(-.132,.326+sign*.126,sign*.131,.098,.029,.099,metal);
      beam([-.619,.764,sign*.046],[-.31,.764,sign*.046],.013,silver)
    }
    push(chain,metal,at(-.093,.327,.039),[1,1,1],yaw);
    beamBox(-.321,.364,.052,.502,.073,.021,paint);
    beamBox(-.515,.742,0,.439,.036,.157,metal);
    beamBox(-.73,.718,0,.029,.051,.065,0xd43b2a);
    push(soft,rubber,at(-.22,.902),[.146,.047,.102],yaw);
    // Open metal basket and handlebar reflector.
    beamBox(.578,.758,0,.263,.018,.303,paint);
    beamBox(.771,.901,0,.03,.052,.141,0xf4d593);
    for(const y of [.759,.814,.873,.93,.983]){
      const w=.141+(y-.75)*.15;
      for(const sign of [-1,1]){
        beam([.58-w,y,sign*w],[.58+w,y,sign*w],.0063,paint);
        beam([.58+sign*w,y,-w],[.58+sign*w,y,w],.0063,paint)
      }
    }
    for(const x of [-1,1])for(const z of [-1,1])
      beam([.58+x*.14,.76,z*.14],[.58+x*.177,.985,z*.177],.009,paint);
    contacts.push([s,r,.83,.57]);
    if(s>=-65)for(const t of [-.648,0,.657]){
      const [a,b,x]=at(t,.33);obstacles.push([-x,a,.287,false])
    }
  }
  group('Bicycles - estimated parking');
  const bikes=[0x628f89,0x383c44,0xdf9c1d,0x9e3d29,0x488caa,0x496055];
  for(const side of [-1,1])box(-69.75,-1.32+side*11.71,-.104,9.22,4.05,.101,0xbdb4a7);
  for(let n=0;n<4;n++){
    bicycle(-68.3-n*.852,-12.45+rnd()*.174,Math.PI+rnd()*.23,bikes[n],n%2?silver:tire,-.004);
    bicycle(-66.3-n*.917,11.7+rnd()*.15,.083+rnd()*.21,bikes[5-n],n%2?metal:silver,-.008)
  }
  for(let n=0;n<4;n++)
    bicycle(-43.18+n*1.035,-7.035+rnd()*.21,2.98+rnd()*.293,bikes[n+1],n%2?tire:silver);
  // White railing faces the street. The current core of the forecourt remains open.
  group('Threshold railing - estimate');
  for(const side of [-1,1]){
    const r=-1.33+side*4.28;
    const a=-71.06,b=-62.43;
    for(const y of [.16,.92])box((a+b)*.5,r,y,b-a,.046,.055,0xd9dcda);
    for(let i=0;i<=48;i++){
      const s=a+(b-a)*i/48;
      if(i%12){
        box(s,r,.21,.022,.028,.716,0xe2e2db)
      }else{
        box(s,r,.011,.072,.074,1.052,0xd0d5cd);
        box(s,r,.987,.104,.099,.087,0xdadad1);
        box(s,r,.019,.166,.543,.056,0x696964);
        box(s,r,.72,.08,.08,.094,0xc8ad4c)
      }
    }
  }
  group('Forecourt markers - estimate');
  const dots=[[-25.89,-10.18],[-26.32,-8.73],[-26.72,-4.31],[-26.82,-2.59],
              [-26.77,1.53],[-25.79,6.78],[-24.51,8.7]];
  for(const [s,r] of dots){
    contacts.push([s,r,.41,.86]);
    obstacles.push([s,r,.084,false]);
    rod(s,r,.011,.06,.103,0x6e675e);rod(s,r,.054,.474,.076,0xb7ae9f);
    rod(s,r,.38,.07,.078,0xa26c49);rod(s,r,.493,.068,.079,0x514941);
    rod(s,r,.554,.019,.074,0xd2d4cd);
    box(s,r+.073,.069,.013,.011,.292,0xfff1c8)
  }
  // Slim freestanding bulletin board visible in the stone reference photo.
  group('Qiushi garden noticeboard - estimate');
  const signS=-5.13,signR=-14.352;
  for(const side of [-1,1]){
    const x=signR+side*1.64;
    rod(signS,x,-.038,2.42,.053,0xaaa69a);rod(signS,x,.022,.147,.096,0x727068);
    rod(signS,x,2.39,.051,.067,0xd4cbbb)
  }
  box(signS,signR,.963,.146,3.584,1.351,0x49504e);
  box(signS-.021,signR,1.025,.133,3.453,1.227,0x283845);
  box(signS,signR,2.309,.351,3.695,.057,0xc2beb0);
  box(signS,signR,.937,.202,3.668,.055,0xb3b1a5);
}
