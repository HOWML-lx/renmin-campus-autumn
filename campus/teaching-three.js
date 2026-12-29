'use strict';
// BV1w1421i7Xj, 09:55 to 10:29. The ground-floor arcade is offset
// towards the east end of the street elevation, facing the Humanities block.
function buildTeachingThree(A){
  const {C,wall,door,line,frame,part,group,stairs,skin,lining,gutter,perimeter,iron,steel,push,
    alabaster,limestone,slate,eggshell,exhaust,raisedRoof,rails,kiosk,arch,fanlight,windowBay,
    curtain,glassDoors,coveredDoor,plates,pipe,heatPump,condenser,random}=A;
  const cfg=C.faculty.third,id=513378599,h=cfg.roof_m,low=cfg.hall_m;
  const stone=0xcfc6bb,light=0xe2d9ca,ochre=0xbfb3a2,moss=0x467b71,cedar=0x355751;
  const front=wall(id,1,0),right=wall(id,1,2),entrance=door('third'),moduleWidth=cfg.pitch;
  const baseAt=4.661,stepH=(h-.31-baseAt)/4;
  group('Teaching 3 - east arcade and landings');
  const base=stairs(entrance),f=entrance;
  // The main run has a deeper shadow behind each balustrade than Teaching 2.
  // The stone pilasters continue past floor slabs. Their end bays wrap the corner.
  function bay(g,x,y,w,i,j,d=1.189,large=false){
    const glassW=w-(large?.614:.917);
    const a=large?.141:.213;
    g.B(x,.069,y+.058,w-.011,.107,stepH-.186,large?0x998f82:0x756f67);
    g.B(x,d*.536,y-.187,w+.027,d+.013,.238,0x9c938a);
    g.B(x,d+.025,y-.176,w,.194,.15,0x676b66);
    g.B(x,d+.047,y-.032,w,.139,.114,0xada493);
    curtain(g,x,y+.588,glassW,stepH-.893,large?3:2,2,.182,0x445254,.369);
    for(const k of [-1,1])g.B(x+k*(glassW*.5+.092),.163,y+.379,.156,.327,stepH-.613,0xada394);
    g.B(x,d*.58,y+stepH-.281,w-.04,d*.829,.13,0x837d77);
    if(!j&&!large){
      g.B(x,.36,y+.158,w-.159,.951,.315,0xa89f92);
      g.B(x,d,y+.443,w-.121,.143,.09,0x958f87);
      return
    }
    const half=w*.5-.182;
    for(let n=0;n<5;n++)g.B(x,d+.097,y+.148+.158*n,w-.25,.061,.041,0x67847d);
    g.B(x,d+.088,y+.989,w-.138,.082,.058,0x94bcb1);
    g.B(x,d+.131,y+.119,w*.502,.077,.817,[0x48897d,0x50877f,0x3c756e,0x558b81][(i*3+j)%4]);
    for(const side of [-1,1]){
      for(const q of [.514,1])g.B(x+q*half*side,d+.13,y+.062,.043,.102,.948,0x598b7d);
      if(large)for(const v of [.291,.76])g.B(x+side*w*.173,d+.177,y+v,.051,.019,.045,0x2c534e)
    }
    if(!large&&i%4===1&&j%2===1)condenser(g,x-.641,.599,y+.136,.74)
  }
  function course(g,count,y0,levels,deep=1.189,trim=true){
    const first=count===19, span=g.length, post=first?.48:.357, w=(span-2*post)/count;
    lining(g,'warm',h+.215,.014,.03);
    for(let i=0;i<count;i++){
      const x=(i+.5-count/2)*w;
      const lightBay=first&&(i<3||i===count-1);
      for(let j=0;j<levels;j++){
        const y=y0+j*stepH;
        bay(g,x,y,w,i,j+1,deep,lightBay)
      }
      if(y0<5&&(!first||i>3)){
        const x0=y0<4?.39:.467;
        curtain(g,x,x0+.331,w-.703,y0-x0-.682,3,2,.198,iron,.326);
        const atRamp=first&&i<6;
        g.B(x,atRamp?.15:.48,.028,w-.439,atRamp?.273:.881,.584,0x7f796f);
        if(i%2===1&&!atRamp)rails(g,x,deep-.194,.537,w-.372,.732)
      }
    }
    for(let i=0;i<=count;i++){
      const x=(i-count/2)*w,emphasis=(i===0||i===count||i===3&&first);
      const strong=emphasis||first&&i<3;
      const bottom=(first&&i<6)?4.669:y0<5?.018:y0-.184;
      const t=emphasis?.631:strong?.374:.298;
      g.B(x,deep*.546,bottom,t,deep+.209,h+.083-bottom,strong?stone:0x9d968b);
      g.B(x,deep+.194,bottom,t+.025,.107,h+.128-bottom,strong?light:0xb9b2a5);
      if(strong)for(let j=0;j<18;j++){
        const y=bottom+.99+j*1.047;
        if(y<h)g.B(x,deep+.248,y,t+.024,.019,.019,0x827c71)
      }
    }
    if(trim){
      g.B(0,.58,h-.095,span,1.757,.478,stone);
      g.B(0,1.472,h-.05,span+.139,.194,.107,0x8c887f);
      g.B(0,.64,h+.341,span+.216,1.912,.192,light)
    }
  }
  course(front,19,baseAt,4);
  // Six openings are visible across the east end (10:14 to 10:19).
  // The easternmost one sits under the return of the canopy.
  const w=moduleWidth*cfg.bays,outer=w/2,clear=moduleWidth-.694;
  f.B(0,1.073,4.135,w+.966,2.491,.607,stone);
  f.B(0,2.338,4.219,w+.979,.451,.161,light);
  f.B(-outer+moduleWidth/2,-.058,.016,moduleWidth+.934,.311,4.247,stone);
  f.B(-outer,.072,base,.654,.657,4.075,light);
  // Keep the guardrail along the exposed side of the platform.
  const edge=line(f.pt(-outer-.239,.24),f.pt(-outer-.239,1.866));
  rails(edge,0,0,base,edge.length,.92);
  for(let i=0;i<cfg.bays;i++){
    const x=(i+.5-cfg.bays/2)*moduleWidth;
    if(Math.abs(x)<moduleWidth)glassDoors(f,x,.201,base,2.697,3.398,cedar);
    else kiosk(f,x,.187,base,2.678,3.424,2,cedar);
    arch(f,x,base,clear,2.936,.347,2.17,.631,stone,true);
    fanlight(f,x,2.981,clear*.5-.08,.338,0x4f665f);
    f.post(x,1.415,4.042,.115,.123,0x757874);
    f.post(x,1.415,4.013,.054,.103,0xf3dfb7)
  }
  for(const [u,d,t] of f.step.pillars){
    f.B(u,d-.151,base,.587,.803,4.129,stone);
    f.B(u,d+.181,base,.648,.181,.38,0xb3a99b);
    f.B(u,d+.269,base+.36,.692,.114,.106,light);
    f.B(u,d+.246,2.787,.738,.221,.171,light);
    f.B(u,d+.237,3.018,.398,.159,1.334,light);
    if(Math.abs(u)<5.2){
      f.B(u,d+.27,2.511,.273,.211,.444,0x666360);
      f.B(u,d+.369,2.544,.212,.089,.373,0xe8ddb9)
    }
  }
  for(let j=-Math.floor((outer+.18)/.225);j<=(outer+.18)/.225;j++)f.B(j*.225,2.487,4.381,.108,.176,.169,0xdfd7c9);
  f.B(0,1.084,4.53,w+1.222,3.049,.143,0xe2d9ce);
  f.B(0,1.086,4.665,w+1.266,3.163,.074,0xaaa79e);
  for(let i=0;i<4;i++){
    const x=(i-1.5)*1.862;
    f.B(x,2.167,4.709,.043,.067,1.176,0x594c37);
    f.label('教学三楼'[i],x,2.273,4.836,1.174,1.167,'gold');
    pipe(f.pt(x,2.15,5.324),f.pt(x,1.621,4.715),.017,0x77654b)
  }
  plates(f,0,.334,1.921,.386,.546);
  group('Teaching 3 - east and west stone returns');
  const p=wall(id,0,11);
  const endFaces=[part(right,right.length/2+3.46,-right.length/2),
                  part(p,-p.length/2,-p.length/2+21.121)];
  for(const [i,g] of endFaces.entries()){
    lining(g,'cream',h+.275);
    for(const side of [-1,1]){
      g.B(side*(g.length/2-.721),.102,.013,1.201,.435,h+.321,light);
      g.B(side*(g.length/2-1.267),.217,.016,.163,.374,h+.291,ochre)
    }
    for(const x of [-1.114,3.344]){
      g.B(x,.075,.14,2.023,.121,h-.46,0xbdb6ae);
      for(let j=0;j<5;j++){
        const y=j?baseAt+.696+(j-1)*stepH:1.27;
        windowBay(g,x,y,1.458,2.148,'slit',.182)
      }
      for(const k of [-1,1])g.B(x+k*1.096,.126,.021,.266,.363,h-.103,light)
    }
    g.B(0,.186,h-.59,g.length,.849,.568,light);
    for(const y of [4.6,12.23,h-.77,h-.073])g.B(0,.134,y,g.length,.553,.083,0xb0a899);
    gutter(g,i?-6.845:6.941,h+.35);
    if(i)coveredDoor(g,-5.132)
  }
  group('Teaching 3 - roof equipment and stair heads');
  perimeter(id);
  const roof=frame([474.02,-65.733],[.999896,.014447]);
  raisedRoof(roof,0,0,h+.323,68.73,18.601,0xc6c1b2);
  roof.B(-30.22,-.46,h+.399,7.674,15.736,1.733,0xcac3b3);
  roof.B(-30.22,-.46,h+2.102,7.978,16.066,.198,0xe0d8c9);
  for(const sign of [-1,1]){
    for(let j=0;j<7;j++)roof.B(-30.22,sign*6.46+j*.434*sign,h+.706,6.554,.042,.081,0x969184);
    heatPump(roof,-30.12,sign*4.572,h+2.3,1.08)
  }
  for(let j=0;j<6;j++){
    roof.B(-25.83+j*8.481,-4.36,h+.426,.894,1.125,.574,0xaaa196);
    roof.B(-25.83+j*8.481,-4.36,h+.988,1.139,1.349,.081,0xe0d5be)
  }
  for(const i of [0,1,2,3])heatPump(roof,27.46+i*1.729,5.911,h+.397,1.368);
  for(const [x,y,w] of [[430.819,-80.79,21.371],[488.528,-91.358,37.219]]){
    raisedRoof(frame([x,y],[.999896,.014447]),0,0,low+.321,w,9.248,0x968e81);
    exhaust(x-w*.32,y,low+.406,1.69,1.835)
  }
}

// South of the classroom blocks. The plans fix the returns, levels and roof
// breaks. Bay divisions follow the north elevations where the tree canopy
// obscures the wall. Rear doors face Youyi Road. Exact widths are estimates.
function buildClassroomBacks(A){
  const {C,wall,byId,line,part,group,skin,lining,gutter,windowBay,ribbon,curtain,
    condenser,pipe,steel,iron}=A;
  const stone=0xccc3b6,light=0xddd6c9,edge=0xb2a99b,shadow=0x827e72,trim=0x647a74;
  const second=298031466,third=513378599,top=byId.get(String(second)).height;
  const H=C.faculty.third.roof_m,L=C.faculty.third.hall_m;
  const rand=studyRandom(32673);
  function plinth(f){
    f.B(0,.09,.035,f.length,.236,.528,0x897f76);
    f.B(0,.12,.56,f.length,.281,.091,0xb6aea1);
    f.B(0,.11,.65,f.length,.18,.049,shadow);
    const n=Math.round(f.length/1.41);
    for(let i=1;i<n;i++)f.B((i/n-.5)*f.length,.211,.058,.016,.015,.481,0x5d5951)
  }
  function grille(f,x,y,w,d=.234,h=.368){
    f.B(x,d,y,w,.054,h,0x424849);
    for(let j=0;j<6;j++)f.B(x,d+.035,y+.024+j*(h-.034)/6,w,.069,.022,0x898e86);
    for(const k of [-1,1])f.B(x+k*w/2,d+.038,y-.017,.04,.063,h+.034,steel)
  }
  function coping(f,h){
    f.B(0,.107,h-.564,f.length+.03,.356,.102,0x90887a);
    f.B(0,.171,h-.458,f.length+.068,.538,.406,stone);
    f.B(0,.236,h-.067,f.length+.166,.593,.115,light);
    f.B(0,.189,h+.047,f.length+.181,.483,.06,trim)
  }
  function pier(f,x,y,h,w,d=.43,tone=light){
    f.B(x,d*.45,y,w,d*1.1,h,stone);
    f.B(x,d,y+.015,w*.86,.049,h-.03,tone);
    f.B(x,d*.69,y,w+.071,d*.817,.209,edge);
    f.B(x,d*.67,y+h-.146,w+.104,d*.865,.146,tone)
  }
  function sill(f,x,y,w,d){
    f.B(x,d*.5,y-.213,w+.23,d,.131,edge);
    f.B(x,d*.56,y-.094,w+.313,d+.014,.075,light);
    f.B(x,d+.021,y-.116,w+.222,.033,.021,shadow)
  }
  function cooler(f,x,y){
    condenser(f,x,.322,y,.824);
    const at=(a,b,c)=>f.pt(x+a,b,y+c);
    pipe(at(.38,.43,.227),at(.533,.41,.215),.023,0xc2bca6);
    pipe(at(.533,.41,.215),at(.547,.107,.593),.023,0xc2bca6);
    for(const k of [-1,1])pipe(at(.284*k,.527,-.062),at(.284*k,.127,-.391),.021,iron)
  }
  group('Teaching 2 - south classrooms and end walls');
  const main=wall(second,13,12),gable=15.67;
  const phase=main.length*.5;
  // Use the same nine axes on either side of the gable as the front gallery.
  function classrooms(f,count,side=false){
    const span=f.length,step=(span-.76)/count;
    lining(f,'warm',top);plinth(f);coping(f,top);
    for(let i=0;i<=count;i++){
      const x=(i-count/2)*step,corner=!i||i===count;
      if(!side||corner||i%3===0) pier(f,x,.65,top-1.12,corner?.578:.301,corner?.459:.326,corner?light:stone);
      if(i===count)break;
      const u=x+step*.5,narrow=side&&(i===1||i===count-2);
      const w=narrow?1.312:step*(side?.622:.712);
      if(narrow)f.B(u,.059,.694,2.127,.096,top-1.28,0xb6ae9f);
      for(let j=0;j<4;j++){
        const y=1.469+j*4.28;
        if(narrow)windowBay(f,u,y+.179,w,2.202,'slit',.16);
        else {
          ribbon(f,u,y,w,2.524,w>2.66?4:3,1,.117);
          f.B(u,.118,y+2.566,w+.307,.344,.143,edge);
          f.B(u,.156,y+2.692,w+.373,.369,.067,light);
          sill(f,u,y,w,.365);
          if(j&&rand()<.21)cooler(f,u+(rand()<.5?-.65:.65),y-1.019)
        }
      }
      if(i%3===1)grille(f,u,.139,.953)
    }
    for(const y of [4.528,8.808,13.088]){
      f.B(0,.085,y,span,.283,.154,edge);
      f.B(0,.122,y+.137,span,.313,.081,light)
    }
    if(count>2)gutter(f,(count>4?2:1)*step-span*.5+.368,top-.377,.407)
  }
  for(const f of [part(main,-phase,-gable/2),part(main,gable/2,phase)])classrooms(f,9);
  for(const [i,n] of [[9,7],[10,3],[11,2],[13,2],[14,3],[15,8],[1,2],[3,1],[5,1],[7,1]])
    classrooms(wall(second,i+1,i),n,i===9||i===15||i<9);
  group('Teaching 2 - south gable');
  const core=part(main,-gable/2,gable/2);
  skin(core,'cream',0,.118,.012,gable,top);
  plinth(core);
  for(const k of [-1,1]){
    for(const u of [2.64,5.121,7.517])pier(core,u*k,.39,top-.55,.552,.519);
    gutter(core,k*7.08,top-.186,.349)
  }
  for(let j=0;j<4;j++){
    const y=1.378+4.28*j;
    for(let i=-2;i<=2;i++){
      const x=[0,3.896,6.269][Math.abs(i)]*Math.sign(i);
      const w=i===0?4.318:Math.abs(i)===1?1.668:1.264;
      if(!i&&!j)continue;
      curtain(core,x,y,w,2.873,i===0?5:2,3,.201,trim,.298);
      sill(core,x,y,w,.426);
      core.B(x,.227,y+2.916,w+.236,.459,.152,edge)
    }
    core.B(0,.173,y+3.251,gable,.421,.151,stone)
  }
  const peak=C.dims.second_entrance.gable,foot=peak-3.79;
  // Close the small seam between the end of the pitched roof and the wall.
  core.hole([[-8.018,17.72],[8.018,17.72],[8.018,foot-.1],[0,peak-.13],[-8.018,foot-.1]],-.589,1.04,0xd3cbbd);
  for(const k of [-1,1]){
    core.span(0,peak-.117,k*8.107,foot-.116,.108,.239,1.131,0x4b6660);
    core.span(0,peak-.351,k*8.067,foot-.356,.534,.209,.236,light)
  }
  core.B(0,.277,17.681,16.19,.818,.384,stone);
  core.B(0,.321,18.051,16.345,.864,.138,light);
  for(let j=0;j<6;j++)core.B(0,.461,18.53+j*.567,Math.min(15.86,(peak-18.93-j*.567)*4.16),.031,.022,edge);
  grille(core,0,19.65,2.438,.506,.84);

  group('Teaching 3 - rear court and lower wings');
  const ring=byId.get(String(third)).parts[0].coords[0];
  const upper=line(ring[3],ring[4]),court=wall(third,7,6);
  // One continuous high facade. The lower two storeys are exposed only
  // between the lecture halls. Their axes continue through the upper rows.
  const pitch=(H-.31-4.661)/4,span=upper.length,w=span/19;
  skin(upper,'warm',0,.036,L,span,H-L);
  lining(court,'warm',L,.015,.036);plinth(court);coping(upper,H);
  for(let i=0;i<19;i++){
    const x=(i-9)*w,[s]=upper.pt(x,0),atGrade=s<489&&s>443.5;
    const y0=atGrade?.642:L+.082,shade=i===0||i===18||i%6===3;
    const wide=shade?w-.981:w-.746;
    upper.B(x,.073,y0,w-.221,.087,H-y0-.562,shade?0xa59d91:0x9b9285);
    if(i===0)pier(upper,x-w*.5+.214,y0,H-y0-.405,.422,.65);
    const start=i===18?x+w*.5-.215:x+w*.5;
    pier(upper,start,y0,H-y0-.406,shade?.443:.314,shade?.692:.583,shade?light:stone);
    for(let j=atGrade?0:2;j<5;j++){
      if(!j&&i===16)continue;
      const level=j?4.661+(j-1)*pitch:.492;
      const y=Math.max(level+.696,!atGrade?L+.68:0),cap=level+(j?pitch-.572:3.56);
      if(j===2&&!atGrade){
        curtain(upper,x,y,wide,cap-y,3,2,.195,trim,.337)
      }else{
        ribbon(upper,x,y,wide,cap-y,3,1,.184)
      }
      sill(upper,x,y,wide,.488);
      upper.B(x,.267,cap+.114,w-.134,.624,.187,stone);
      upper.B(x,.341,cap+.267,w-.178,.597,.086,light);
      if(j>0&&(atGrade||j>2)){
        upper.B(x,.266,level-.124,w-.312,.623,.213,edge);
        for(const dy of [.073,.272,.462])upper.B(x,.61,level+dy,w-.214,.055,.044,trim);
        for(const k of [-1,1])upper.B(x+k*w*.246,.609,level+.061,.038,.06,.42,trim);
        if(!shade&&(j+3*i)%5===1)cooler(upper,x-.436,level-.18)
      }
    }
  }
  for(const k of [-1,1])gutter(court,k*(court.length/2-.517),H-.443,.658);
  // Group the long hall windows in pairs. Articulate the street corners
  // with wider masonry returns and separate recessed lights on the short ends.
  const west=wall(third,0,11);
  for(const [i,n] of [[2,4],[3,3],[4,6],[5,2],[7,2],[8,4],[9,2],[10,10],[11,5]]){
    const f=i===11?part(west,west.length*.5-21.074,west.length*.5):wall(third,i+1,i);
    const block=i===4||i===8||i===10,delta=(f.length-1.54)/n;
    lining(f,'cream',L+.022);plinth(f);coping(f,L);
    for(const k of [-1,1]){
      const u=k*(f.length*.5-.438);
      pier(f,u,.044,L-.273,.838,.532);
      for(let m=0;m<10;m++)f.B(u,.562,.8+m*.837,.725,.019,.023,edge)
    }
    for(let j=0;j<n;j++){
      const x=(j+.5-n*.5)*delta,bay=delta-(block?.777:1.397);
      if(j)pier(f,x-delta*.5,.621,L-1.036,j%2?.287:.527,j%2?.319:.471,j%2?stone:light);
      f.B(x,.079,1.048,bay+.337,.108,7.251,edge);
      for(const k of [-1,1]){
        const u=x+k*(bay*.5+.132);
        f.B(u,.197,1.026,.174,.348,7.328,light);
        f.B(u,.379,1.026,.112,.042,7.328,stone)
      }
      ribbon(f,x,1.368,bay,2.486,block?4:3,1,.177);
      sill(f,x,1.368,bay,.438);
      f.B(x,.156,4.095,bay+.085,.324,.845,0xb8ad9b);
      f.B(x,.298,4.196,bay-.133,.085,.553,stone);
      curtain(f,x,5.185,bay,2.887,block?4:3,1,.17,trim,.373);
      f.B(x,.25,7.333,bay,.064,.058,trim);
      sill(f,x,5.185,bay,.449);
      f.B(x,.184,8.168,bay+.328,.47,.191,light);
      if(j%2===0)grille(f,x,.129,1.182);
      if(!block&&j===1)cooler(f,x+.49,4.244)
    }
    for(const [y,t,c] of [[3.973,.126,edge],[4.072,.088,light],[4.846,.08,edge],[8.547,.153,stone]])
      f.B(0,.145,y,f.length+.063,.483,t,c);
    for(let j=2;j<n;j+=4)gutter(f,(j-n*.5)*delta,L-.177,.589);
    if(n===2)gutter(f,-f.length*.5+.681,L-.179,.601)
  }
  // Each approach and stair uses the same centre line as the walking mask.
  // The rear door of Teaching 3 is a smaller exit on the restaurant side.
  for(const step of A.data.youyi.classroomBacks){
    const small=step.key==='three',f=A.frame(step.center,step.unit,step.width);
    group('Teaching '+(small?3:2)+' - south entrance');
    const y=A.stairs({...f,step}),w=small?2.24:3.61,t=small?2.816:3.068;
    const hood=step.landing+.44,span=w+(small?.865:1.114),head=y+t+.19;
    f.B(0,.155,y-.016,w+.401,.235,t+.22,0x393f3d);
    A.glassDoors(f,0,.318,y,w,t,small?0x47615b:0x41534f);
    f.B(0,.365,y-.014,w+.14,.338,.042,steel);
    f.B(0,.348,y+t+.082,w+.682,.528,.189,stone);
    for(const side of [-1,1]){
      const x=side*(w/2+.183);
      f.B(x,.343,y,.307,.474,t+.083,light);
      f.B(x,.41,y-.032,.352,.549,.321,edge);
      f.B(x,.388,y+t-.068,.383,.637,.162,stone);
      f.B(x,.617,y+1.889,.184,.133,.411,iron);
      f.B(x,.688,y+1.948,.139,.043,.286,0xffe8ba);
      f.B(side*(w/2-.066),.419,y+t-.108,.238,.071,.073,steel);
      // Tie rods run from the front corners of the hood back to the lintel.
      const u=side*(span*.5-.304);
      pipe(f.pt(u,hood-.135,head+.168),f.pt(u,.305,head+.819),.023,iron);
      f.B(u,.249,head+.742,.169,.357,.155,iron)
    }
    f.B(0,hood/2,head,span,hood,.157,stone);
    f.B(0,hood/2+.021,head+.153,span+.099,hood+.108,.062,0x667d73);
    f.B(0,hood-.012,head-.041,span+.022,.075,.18,trim);
    f.B(0,hood*.65,head-.06,w*.53,.174,.067,0xf0e2c2);
    // A flush bell panel next to the latch side, not another doorway.
    f.B(w/2+.192,.608,y+1.139,.137,.089,.228,iron);
    f.B(w/2+.192,.659,y+1.249,.093,.022,.071,0x738782)
  }
  classroomGardens(A)
}

// Keep the shrub mass and the tips in a single foliage mesh. The same
// centre lines and widths are checked against all four walking masks.
function classroomGardens({data,T,mesh,facets,beds16}){
  const rng=studyRandom(112836),g=facets();
  const tones=[
    [0x263b24,0x405531,0x5f763c,0x859447],
    [0x313c24,0x515930,0x777838,0xa19748],
    [0x203b2d,0x304f33,0x476b40,0x788d48]
  ];
  for(const [s,r,u,v,width,height] of data.youyi.hedge){
    const length=Math.hypot(u-s,v-r),a=(u-s)/length,b=(v-r)/length;
    const count=Math.ceil(length/(width*.87));
    for(let j=0;j<=count;j++){
      const shift=(rng()-.5)*width*.28;
      const x=s+(u-s)*j/count-b*shift,y=r+(v-r)*j/count+a*shift;
      const h=height*(.77+.28*rng()+.121*Math.sin(j*1.63));
      const R=width*(.696+.139*rng()),palette=tones[rng()<.23?1:j%6<3?0:2];
      const point=(t,f,z)=>[x+Math.cos(t)*R*f,y+Math.sin(t)*R*f,.071+h*z];
      for(let m=0;m<10;m++){
        const phi=2.399963*m+1.38*j,level=.216+.677*m/9;
        const [X,Y,H]=point(phi,.849-.309*level*level,level);
        const w=.423*R;
        beds16.crown(Y,H,-X,w,h*.316,w,phi,palette[m<2?1:m<7?2:3])
      }
      for(let m=0;m<5;m++){
        const phi=1.257*m+1.38*j;
        const [X,Y,H]=point(phi,.409,.904+.039*Math.cos(phi+j));
        beds16.crown(Y,H,-X,.426*R,h*.229,.474*R,phi,palette[m===j%5?2:3])
      }
      beds16.crown(y,.067+.98*h,-x,.389*R,h*.214,.397*R,.41*j,palette[3]);
      let previous;
      for(const [index,[rad,z]] of [[.76,.015],[1,.45],[.84,.774],[.49,.976],[0,1.061]].entries()){
        const ring=[];
        for(let k=0;k<10;k++)ring.push(point((k+.347*index)*Math.PI/5,rad*(.795+.098*rng()),z+(rad?.103*rng():0)));
        if(previous)for(let k=0;k<10;k++){
          const q=(k+1)%10;
          g.face([previous[k],previous[q],ring[q]],palette[index-1]);
          if(rad)g.face([ring[q],ring[k],previous[k]],palette[rng()<.4?Math.max(0,index-2):index-1])
        }
        previous=ring
      }
      for(let i=0;i<134;i++){
        const t=rng()*6.283,z=.208+.861*rng(),f=1.036-.917*Math.pow((z-.39)/.765,2);
        const [X,Y,Z]=point(t,f+.061*rng(),z);
        const shade=Math.min(3,Math.floor(z*2.771+1.21*rng()));
        for(let side=-1;side<=1;side+=2){
          const m=t+side*.764,du=Math.cos(m),dv=Math.sin(m),size=.054+.082*rng();
          g.face([[X,Y,Z],[X+size*(du*.63-dv*.34),Y+size*(dv*.63+du*.34),Z+.057],
            [X+size*du,Y+size*dv,Z+size*.791],[X+size*(du*.61+dv*.31),Y+size*(dv*.61-du*.31),Z+.016]],palette[shade])
        }
      }
    }
  }
  mesh('Teaching courtyards - Youyi shrub beds',g.geometry(),
    new T.MeshStandardMaterial({vertexColors:true,roughness:.97,side:T.DoubleSide}),true,false,true)
}
