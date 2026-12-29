/* The courtyard between the four wings at the west gate. Store position
   follows the university's guides; bays, fittings and planting are estimates. */
'use strict';
function huixianCourt16(k){
  const {T,data,frame,side,skin,slab,flat,rod,pipe,sector,mesh,box}=k;
  const {south,north,head,floor,garden}=data.phase16.arcade;
  const {words}=threshold16(k);
  const grey=0x86847d,pearl=0xd2cbbd,bronze=0x74604b,brass=0xd6b884,
        garnet=0x8b3930,wood=0x984d32,glass=0x495b57,ink=0x372d2a;

  sector('16 / Huixian / lane');
  k.huixianFloor=slab(floor,.038,'paving',5.136,0xe7ded1);
  const s=side(...south),n=side(...north);
  const A=n.pt(0,0),B=s.pt(0,0);
  const length=A[1]-B[1],w=n.length;
  const hall=frame(A,[1,0]);
  hall.B(0,-length/2,.028,w-.067,length+.014,.028,0xa29b8d);
  hall.B(0,-length/2,head-.116,w-.04,length-.179,.102,0xaea397);
  for(let i=1;i<13;i++)hall.B(0,-length*i/13,.055,w-.153,.027,.004,0x8b8278);
  for(const q of [-1,1]){
    const wall=side(q>0?north[1]:south[1],q>0?south[0]:north[0]);
    skin(wall,0,-.02,.096,wall.length,head-.196,'tufa',0xc9c1ad,5.02);
    wall.B(0,-.083,.047,wall.length,.149,.353,grey);
    for(let j=-2;j<=2;j++)wall.B(j*2.901,-.098,.134,.121,.171,3.231,pearl);
    for(const x of [-2.684,2.684]){
      hall.B(x,-length/2,.054,.118,length,.008,0x736758);
      hall.B(x,-length/2,head-.161,.064,length-.158,.061,0xafa495)
    }
    for(const j of [1,3,5]){
      hall.B(q*1.823,-j*length/6,head-.147,.278,1.327,.091,0x635b56);
      hall.B(q*1.823,-j*length/6,head-.167,.214,1.187,.041,0xfdeac0)
    }
    for(const y of [-3.131,-10.21]){
      const panel=frame(hall.pt(q*(w*.5-.103),y),[0,q]);
      panel.B(0,.104,1.128,1.861,.082,.978,bronze);
      panel.B(0,.164,1.171,1.761,.056,.886,0xe8debd);
      words(panel,'汇贤大厦',0,.208,1.689,1.172,.212,'#7b3c30');
      words(panel,'礼·念商店',0,.208,1.376,1.173,.227,'#664d35');
      panel.B(0,.205,1.618,1.316,.017,.018,0x866843)
    }
    for(let i=0;i<4;i++){
      const x=3.097*q;
      for(const p of [n,s]){
        p.B(x,.102,i*.798+.066,.234,.276,.781,pearl);
        p.B(x,.24,i*.798+.062,.241,.044,.038,grey)
      }
    }
  }
  for(const f of [s,n]){
    f.B(0,.173,3.285,w+.651,.467,.222,pearl);
    f.B(0,.174,3.483,w+.787,.592,.116,grey);
    f.B(0,.428,3.261,3.254,.161,.387,bronze);
    words(f,f===s?'汇贤大厦   B 座':'品园路',0,.524,3.299,f===s?2.526:1.036,.295)
  }

  // A sheltered strip under the two high bridges, a central clear lane
  // and three circular tree seats. Different radii keep the trunks free.
  sector('16 / Huixian / garden');
  for(const [x,y,r] of garden){
    rod(x,y,.047,.186,r-.086,0x747f39);
    const count=r>2?40:24;
    for(let i=0;i<count;i++){
      const a=i*Math.PI*2/count,dx=Math.cos(a),dz=Math.sin(a);
      const edge=frame([x+r*dx,y+r*dz],[dz,-dx]);
      const span=2*r*Math.tan(Math.PI/count);
      edge.B(0,-.082,.041,span,.174,.286,i%3?0x8e867a:0xb1a593);
      if(i%10===9)continue;
      for(let j=-1;j<=1;j++)edge.B(0,.092+j*.123,.406,span+.021,.113,.056,
        [0x955336,0xb06d42,0x995438,0xad6443][(j+i+5)%4]);
      edge.B(0,-.021,.272,.074,.455,.129,0x564c44);
      const v=edge.pt(0,-.444);
      k.push(k.soft,i%3?0x758742:0x979c4e,[v[1],.388,-v[0]],[.439,.24,.455])
    }
  }
  for(const x of [906.13,915.56,924.7,933.35]){
    rod(x,180.19,.041,.419,.169,0x575a53);
    rod(x,180.19,.299,3.408,.059,0x434d4e);
    rod(x,180.19,3.594,.57,.173,0xe6d8b1);
    for(const y of [3.563,4.155])rod(x,180.19,y,.073,.212,0x384447)
  }
  const passage=frame([932.77,201.4],[1,0]);
  for(const sign of [-1,1]){
    passage.B(sign*2.947,-7.608,.054,.224,15.209,.012,0x786458);
    for(let i=0;i<9;i++)passage.B(sign*2.947,-.846-i*1.671,.063,.162,1.487,.009,0xbda581)
  }
  for(const q of [1,-1]){
    const p=frame([q===1?928.77:936.97,197.79],[0,-q]);
    for(const at of [-1.874,1.874]){
      for(const y of [2.535,2.951])p.B(at,-.335,y,.048,.699,.047,0x515350);
      p.B(at,-.178,.051,.052,.064,3.126,0x505456);
      p.B(at,-.178,.042,.126,.142,.121,0x6f706c)
    }
    p.B(0,.041,2.437,4.982,.091,.603,garnet);
    words(p,'礼 · 念 商 店',0,.105,2.564,2.648,.32);
    p.B(q*1.918,.095,2.709,.524,.069,.036,brass);
    for(const sign of [-1,1])p.span(q*2.169,2.733,q*2.001,2.733+sign*.113,.115,.038,.036,brass)
  }
  // Both buildings use a real four-sided shell and a continuous shop floor.
  // Their origin is the door centre, so casework, walls and walk masks line up.
  giftShop16(k,data.phase16.chongdeShop,true);
  giftShop16(k,data.phase16.arcade,false)
}

function giftShop16(k,plan,east){
  const {T,frame,side,sector,mesh,pipe}=k,{words}=threshold16(k);
  const f=side(...plan.gift),[lo,corner,hi]=plan.limits,step=plan.inset;
  const dark=east?0x465456:0x482e24,wood=east?0x8c9285:0x65402f,brass=0xd9b47a,
        rim=east?0xafb9b8:0x775445,glow=east?0xe9f7eb:0xffeed7,stone=0x9e9e95;
  const tag=east?'17 / Chongde / Li Nian':'16 / Huixian / Li Nian';
  sector(tag);
  const clear=new T.MeshPhongMaterial({color:east?0x87c7b9:0x91beba,opacity:east?.28:.21,
      transparent:true,depthWrite:false,side:T.DoubleSide,shininess:81,specular:0xffefd9});
  clear.name=tag+' glass';
  function glass(p,x,d,y,w,h){
    const [s,r]=p.pt(x,d);
    const g=mesh(tag+' / window',new T.PlaneGeometry(w,h),clear,false);
    g.position.set(r,y+h*.5,-s);g.rotation.y=p.angle
  }
  // Each return has a local outward normal. Keep the projecting front and
  // the recessed vitrine on the same floor, with no internal wall at the join.
  function flank(x,d0,d1,q){
    return frame(f.pt(x,(d0+d1)/2),[q,0],d1-d0)
  }
  const left=flank(lo,-4.47,-step,-1),right=flank(hi,-4.47,0,1);
  const hip=flank(corner,-step,0,-1);
  const centre=(lo+hi)*.5,span=hi-lo;
  const mint=0xb9dbcd,face=east?0xe5eddc:0xeedcc2;
  const sections=east?[[lo,hi,0]]:[[lo,corner,step],[corner,hi,0]];
  const height=east?3.27:3.031;
  for(const [l,r,back]of sections){
    const x=(l+r)/2,w=r-l,d=-(4.47+back)/2,h=4.47-back;
    f.B(x,d,.016,w,h,.052,0x77766b);
    const n=Math.ceil(h/.31);
    for(let i=0;i<n;i++)f.B(x,-back-h*(i+.5)/n,.065,w-.004,h/n-.006,.017,
       east?(i%3===2?0xd5cbb7:0xe2d7c2):(i%3===1?0xb88d6a:0xc69d78));
    f.B(x,d,height,w,h,.162,face);
    // Apertures below the fascia, rebated perimeter, coping and roof pans.
    const top=east?3.69:3.941;
    f.B(x,d,height+.134,w-.003,h-.01,top-height-.181,dark);
    f.B(x,d,top-.055,w+.001,h+.065,.059,0x85837c);
    f.B(x,-4.441,top,w-.007,.105,.046,rim);
    for(let j=l+.273;j<r-.14;j+=.616)f.B(j,d,top+.002,.023,h-.174,.024,0x9c9c93);
    for(let j=l+.54;j<r-.33;j+=1.168){
      for(const off of [.619,1.951,3.251]){
        if(off>h-.148)continue;
        f.post(j,-back-off,height-.048,.057,.073,dark);
        f.post(j,-back-off,height-.053,.011,.053,glow)
      }
    }
  }
  for(const [x,q,y]of [[lo,-1,-step],[hi,1,0]]){
    f.B(x-q*.046,(y-4.47)/2,.037,.113,4.47+y,height+.019,dark);
    f.B(x-q*.097,(y-4.47)/2,.168,.122,4.23+y,height-.273,face);
    f.B(x-q*.054,(y-4.49)/2,height+.013,.132,4.56+y,east?.419:.93,wood);
    f.post(x-q*.204,-4.533,.099,height+.072,.043,rim);
    for(const t of [.288,1.719,2.91])f.post(x-q*.204,-4.533,t,.024,.055,dark)
  }
  f.B(centre,-4.396,.032,span-.205,.15,height+.056,wood);
  f.B(centre,-4.486,.042,span-.108,.066,.193,stone);
  for(let j=lo+.327;j<hi-.225;j+=.792)f.B(j,-4.477,.209,.036,.031,height-.226,rim);
  f.B(centre,-4.472,height+.025,span+.132,.144,.579,dark);
  // The paired door leaves have open glass, narrow shoes and pull handles.
  for(const q of [-1,1]){
    const x=q*1.044,leaf=flank(x,-1.037,-.011,q);
    glass(leaf,0,0,.143,.976,2.31);
    for(const j of [-1,1])leaf.B(j*.502,0,.098,.032,.064,2.415,rim);
    for(const y of [.087,2.434])leaf.B(0,0,y,1.041,.077,.08,dark);
    leaf.post(q*.382,-.096,.816,.773,.015,brass);
    for(const y of [.905,1.506])leaf.B(q*.382,-.063,y,.037,.11,.027,brass);
    f.B(q*1.083,-.019,.052,.108,.164,height-.032,dark);
    f.B(q*1.083,.055,.128,.033,.036,height-.168,rim)
  }
  f.B(0,.006,2.493,2.184,.16,.103,dark);
  glass(f,0,.009,2.585,2.068,height-2.578);
  f.B(0,.031,.043,2.168,.225,.038,0xb2ada3);
  f.B(0,-.593,.081,1.797,.981,.009,east?0x435953:0x8a4034);
  // A small, undated roundel. The three folded forms are solid relief.
  function seal(x,d,y,r){
    const shape=[];
    for(let i=0;i<32;i++){
      const a=i*Math.PI/16;
      shape.push([x+Math.cos(a)*r,y+Math.sin(a)*r])
    }
    f.hole(shape,d,.024,0x9f2031);
    for(let i=0;i<32;i++){
      const a=i*Math.PI/16,b=a+Math.PI/16,rad=.88*r;
      f.span(x+Math.cos(a)*rad,y+Math.sin(a)*rad,x+Math.cos(b)*rad,y+Math.sin(b)*rad,
          d+.025,r*.036,.008,0xf5e5c8)
    }
    for(const q of [-1,0,1]){
      const a=x+q*r*.391,c=0xffefcb;
      f.span(a-r*.142,y+r*.193,a+r*.085,y+r*.469,d+.026,r*.098,.009,c);
      f.span(a+r*.045,y+r*.422,a-r*.126,y-r*.144,d+.026,r*.105,.009,c);
      f.span(a-r*.126,y-r*.116,a-r*.036,y-r*.451,d+.026,r*.106,.009,c);
      f.span(a-r*.034,y+r*.061,a+r*.118,y-r*.255,d+.026,r*.091,.009,c)
    }
  }
  // A finned metal lantern above the clear south entrance, a satin fascia
  // and a quiet, full-height line of pale green glazing to the north.
  if(east){
    function frozen(p,start,end,n){
      const pitch=(end-start)/n;
      for(let j=0;j<n;j++){
        const x=start+(j+.5)*pitch;
        p.B(x,-.079,.137,pitch-.012,.056,height-.037,[mint,0xb1d6c9,0xbadfcf][j%3]);
        p.B(x,-.129,.151,pitch-.023,.052,height-.186,0xb3cdbf);
        p.B(x-pitch*.5,-.021,.116,.022,.094,height-.11,0x73968d);
        p.B(x-pitch*.5,.021,.119,.009,.021,height-.127,0xdce7df)
      }
      p.B(end,-.023,.113,.038,.099,height-.103,rim);
      p.B((start+end)*.5,-.032,.042,end-start,.207,.122,stone);
      glass(p,(start+end)*.5,.009,.162,end-start-.032,height-.157)
    }
    frozen(f,corner,hi,8);
    // Reflective vertical edge strips and two narrow sidelights.
    for(const [l,r]of [[lo,-1.117],[1.118,corner]]){
      const x=(l+r)/2;
      glass(f,x,-.025,.109,r-l-.032,height-.109);
      f.B(x,.004,.039,r-l,.19,.087,rim);
      for(const a of [l,r])f.B(a,-.014,.067,.037,.106,height+.078,0x789086)
    }
    // Fine low wave band from the street view. Leave the glazing free
    // of seasonal decals, numerals and anniversary lettering.
    for(let j=0;j<6;j++){
      const point=t=>[corner+.022+(hi-corner-.04)*t,.319+j*.059+.162*Math.sin(t*8+j*.163)+t*t*.185];
      for(let i=0;i<40;i++)f.span(...point(i/40),...point((i+1)/40),.019,.017,.006,0xdce8db)
    }
    for(const p of [left,right]){
      p.B(0,.051,.15,p.length-.066,.037,3.196,0x80ab9d);
      p.B(0,.081,.244,p.length-.284,.022,2.974,mint);
      for(let j=-1;j<=1;j++)p.B(j*1.08,.096,.172,.017,.041,3.076,rim);
      glass(p,0,.105,.233,p.length-.218,2.995);
      p.B(0,.07,3.243,p.length+.259,.193,.397,0x8c9596)
    }
    const silver=0xa9afb2;
    f.B(centre,.037,3.246,span+.318,.272,.391,silver);
    f.B(centre,.121,3.232,span+.246,.164,.039,0x5f696c);
    f.B(centre,.087,3.622,span+.327,.208,.038,0xc3c5c0);
    f.B(.02,-.792,3.571,3.538,2.591,.802,0x515c60);
    f.B(.019,-.79,4.371,3.649,2.688,.069,silver);
    const main=frame(f.pt(.02,.505),[0,1]),ret=flank(-1.749,-2.083,.502,-1);
    for(const [p,n,w,q]of [[main,12,3.521,1],[ret,8,2.592,-1]]){
      p.B(0,.008,3.602,w,.083,.768,0x777f82);
      for(let j=0;j<n;j++){
        const x=q*((.54+j)*.17-w*.5);
        p.B(x,.086,3.629,.086,.166,.751,0x9da7a8);
        p.B(x,.166,3.638,.068,.01,.734,0xc2c5be)
      }
      p.label('礼·念',.217*q,.183,3.646,1.386,.646,'gold',false,1.012)
    }
    seal(2.021,.184,3.439,.145);
    f.label('中国人民大学纪念品',3.593,.198,3.28,2.719,.327,'cast');
    f.label('崇德店',8.768,.198,3.298,.86,.265,'ink',false,1.08);
    // Ochre curb at the edge of the footway. Trace the local street line,
    // leaving both the drive to the north and the walkable pavement clear.
    const lip=side([136.674,77.414],[136.527,90.38]);
    lip.B(0,.028,.024,lip.length,.112,.086,0xda8a32);
    lip.B(0,.049,.108,lip.length,.107,.013,0xe4a243)
  }else{
    // Two depths of clear display glazing with a continuous stone plinth
    // turning through the re-entrant corner. The head is a stack of slats.
    function display(p,l,r,d,divisions){
      const w=r-l,x=(r+l)/2;
      p.B(x,d-.011,.043,w,.234,.129,0x878277);
      p.B(x,d-.026,.17,w,.178,.497,0xc0b9aa);
      p.B(x,d-.172,.643,w,.544,.089,wood);
      p.B(x,d-.192,.728,w-.02,.484,.034,0xc4e0da);
      p.B(x,d-.022,2.733,w,.196,.311,wood);
      p.B(x,d+.008,1.046,w,.047,.034,0xbb442f);
      glass(p,x,d-.038,.746,w-.143,2.046);
      for(const a of [l,r])p.B(a,d-.037,.097,.156,.21,2.965,0x583426);
      for(let i=1;i<divisions;i++){
        const a=l+i*w/divisions;
        p.B(a,d-.029,.755,.022,.049,1.994,0x6c776f);
        p.B(a,d+.066,.208,.013,.018,.39,0xa49d8d)
      }
    }
    display(f,lo,corner,-step,3);
    display(hip,-step/2,step/2,0,1);
    display(f,corner,-1.119,0,2);
    display(f,1.119,hi,0,2);
    // The north end is visible from the passage. A glazed return case
    // turns the corner, with book spines and a row of small gift boxes.
    for(const p of [left,right]){
      const w=p.length-.27;
      p.B(0,.026,.118,w,.084,2.816,0x6a4936);
      p.B(0,.078,.208,w-.097,.057,2.504,0xe0d5bf);
      p.B(0,.131,.034,w+.052,.327,.156,stone);
      p.B(0,.136,.174,w-.016,.213,.427,0xb1aa99);
      for(const u of [-.498,.498])p.B(u*w,.108,.103,.091,.304,2.871,dark);
      for(let i=0;i<3;i++){
        const u=(i-1)*(w-.148)/3,t=(w-.153)/3;
        p.B(u,.115,1.672,t-.055,.028,.937,0x85533e);
        p.B(u,.134,1.718,t-.119,.023,.844,i===1?0x882e29:0xefe9d6);
        if(i!==1){
          for(let j=-3;j<=3;j++)p.B(u+j*t*.101,.159,1.846,t*.061,.019,.368-j*j*.01,0xa14b35);
          p.B(u,.162,1.817,t*.831,.021,.046,0x935037);
          p.B(u,.157,2.194,t*.836,.021,.051,0x794b39)
        }else sealOnGlass(p,u,.157,2.125,.275);
        const n=Math.floor(t/.109);
        for(let j=0;j<n;j++){
          const h=.269+.021*((j*i+j*3)%5),x=u+(j-(n-1)*.5)*.096;
          p.B(x,.182,.677,.08,.112,h,[0x7e292a,0xaa7c54,0x384f4d,0x9a4a38,0xe3d4bd][(i+j)%5]);
          p.B(x,.242,.699,.072,.013,.015,brass)
        }
        for(let j=-1;j<=1;j++){
          const x=u+j*t*.29;
          p.B(x,.188,1.21,t*.21,.117,.214,j===0?0x782628:0xdbbb81);
          p.B(x,.185,1.421,t*.221,.124,.03,0xbd8660);
          p.B(x,.254,1.222,.034,.018,.196,0xf8d195)
        }
      }
      for(const y of [.596,1.147,1.529,2.682])p.B(0,.206,y,w-.074,.235,.061,wood);
      for(const q of [-1,1])p.B(q*w/6,.268,.569,.026,.073,2.132,rim);
      glass(p,0,.29,.639,w-.093,2.062);
      p.B(0,.305,1.036,w-.095,.023,.025,0xbe4934)
    }
    // Mortised timber battens finish the back wall below a recessed vent.
    f.B(centre,-4.517,.251,span-.936,.126,.097,dark);
    for(let j=-2;j<=2;j++){
      const x=centre+1.906*j;
      f.B(x,-4.511,2.264,1.646,.132,.539,dark);
      for(let t=0;t<4;t++)f.B(x,-4.595,2.296+t*.119,1.59,.061,.062,0x715647);
      f.B(x,-4.561,2.79,1.703,.173,.067,rim)
    }
    const slats=(p,l,r,d)=>{
      const c=(l+r)/2,w=r-l;
      p.B(c,d-.092,3.017,w,.181,.861,0x39271f);
      for(let j=0;j<7;j++){
        p.B(c,d+.091,3.074+j*.124,w+.032,.214,.084,
          [0x82513d,0x8a5941,0x82543d,0x7d4f37][j%4]);
        p.B(c,d+.198,3.145+j*.124,w+.032,.015,.009,0x9f7956)
      }
      p.B(c,d-.042,3.924,w+.08,.393,.064,0x4e3931);
      for(let x=l+.212;x<r-.105;x+=.639)p.B(x,d+.029,3.033,.042,.042,.875,0x302c28)
    };
    slats(f,lo-.179,corner-.063,-step+.182);
    slats(f,corner-.206,hi+.205,.337);
    slats(hip,-step/2-.474,step/2-.068,.135);
    f.B(corner-.166,.439,3.046,.104,.125,.878,wood);
    for(const p of [left,right])slats(p,-p.length/2-.225,p.length/2+.141,.154);
    // Suspended soffit with four diffusers at the door.
    f.B(-.09,.138,2.912,6.965,.742,.142,0x412d22);
    for(const j of [-1.5,-.5,.5,1.5])f.B(j*1.538,.211,2.905,1.412,.473,.021,0xc6d3c9);
    seal(-8.087,-step+.392,3.474,.309);
    f.label('中国人民大学纪念品',-5.689,-step+.393,3.176,4.037,.586,'gold');
    f.label('礼·念',.018,.544,3.095,2.674,.826,'gold',false,1.016);
    words(f,'明德店',2.762,.555,3.114,.854,.253,'#eee8d7')
  }
  // Framed paper models of campus architecture on the short interior
  // walls. Use only shapes and colours so no outside display inherits text.
  function sealOnGlass(p,x,d,y,r){
    const poly=[[x-r,y-r*.63],[x,y+r],[x+r,y-r*.63],[x+r*.031,y-r*.267]];
    p.hole(poly,d,.021,0xd7a564);
    p.span(x,y+r,x+.015,y-r*.318,d+.024,.014,.012,0xf1d5a3);
    p.B(x,d+.026,y-r*.822,r*1.976,.017,.037,0xe8cda2)
  }
  function inside(p,n){
    for(let i=0;i<n;i++){
      const x=(i-(n-1)/2)*.846;
      p.B(x,-.173,1.237,.718,.064,1.112,0x5f4333);
      p.B(x,-.211,1.269,.659,.022,1.052,0xf2ecda);
      p.B(x,-.232,1.352,.537,.027,.859,i%2?0x205457:0x933f32);
      sealOnGlass(frame(p.pt(x,-.248),p===left?[1,0]:[-1,0]),0,.005,1.797,.221)
    }
    p.B(0,-.237,1.115,p.length-.658,.224,.058,rim)
  }
  inside(right,3);
  if(!east)inside(left,2);
  // Wood shelving, notebooks, insulated cups and canvas bags, modelled
  // as coloured volumes. The doors and circulation aisle stay empty.
  const hues=[0x973731,0xcdad76,0xebdcbd,0x245253,0x612721,0x305773];
  function volume(x,d,y,i,type){
    const c=hues[(i+18)%hues.length];
    if(type===0){
      f.post(x,d,y,.251,.058,c);f.post(x,d,y+.246,.029,.061,0xcfbea0);
      f.post(x,d,y+.268,.03,.059,c);f.post(x,d,y+.091,.031,.059,brass)
    }else if(type===1){
      f.B(x,d,y,.192,.059,.263,c);f.B(x-.079,d+.034,y,.014,.013,.258,brass);
      f.B(x+.011,d+.033,y+.121,.076,.012,.025,0xe2bc82)
    }else if(type===2){
      f.B(x,d,y,.328,.094,.336,0xd7b990);f.B(x,d+.049,y+.101,.141,.015,.108,c);
      for(let j=0;j<12;j++){
        const u=a=>f.pt(x+.089*Math.cos(a*Math.PI/12),d+.023,y+.329+.129*Math.sin(a*Math.PI/12));
        pipe(u(j),u(j+1),.008,rim)
      }
    }else{
      for(let j=0;j<3;j++)f.B(x,d,y+.058*j,.237,.213,.053,hues[(i+j+18)%6])
    }
  }
  // Back cabinets are split into the same bays as the objects. Two
  // freestanding cases leave room for the central aisle and corner return.
  const count=Math.floor((span-.24)/1.092),pitch=(span-.29)/count;
  const title=Math.floor((-lo-.145)/pitch);
  for(let i=0;i<count;i++){
    const x=lo+.145+(i+.5)*pitch;
    f.B(x,-4.232,.093,pitch-.011,.187,2.905,i===title?0x812d2d:0xdaceba);
    f.B(x,-3.998,.091,pitch-.008,.507,.462,wood);
    f.B(x+pitch/2,-3.981,.55,.031,.504,2.389,stone);
    if(i===title){
      f.label('人大文创',x,-4.089,1.531,pitch*.936,.291,'gold');
      f.B(x,-4.106,1.417,pitch*.712,.026,.024,brass);
      continue
    }
    for(let j=0;j<4;j++){
      const y=.546+j*.579,style=(i*3+j)%4,n=style===2?2:style===0?5:3;
      f.B(x,-3.959,y,pitch-.016,.521,.047,rim);
      f.B(x,-3.774,y-.013,pitch-.062,.043,.019,glow);
      for(let l=0;l<n;l++)volume(x+(l-(n-1)/2)*(pitch-.067)/n,-3.918,y+.052,i+l+j,style)
    }
  }
  for(const x of plan.cases){
    f.B(x,-2.413,.075,1.37,.771,.827,wood);
    f.B(x,-2.411,.886,1.49,.874,.085,0xe3d3b9);
    f.B(x,-2.425,.128,1.423,.798,.093,rim);
    for(let j=0;j<9;j++)f.B(x+(j-4)*.154,-2.023,.219,.078,.057,.635,0xaf835c);
    for(let i=0;i<5;i++)volume(x+(i-2)*.267,-2.299,.974,i,i%3===2?3:i%2);
    for(let i=0;i<3;i++)volume(x+(i-1)*.36,-2.558,.974,i+6,2)
  }
  if(!east){
    for(const [start,end,d,n]of [[lo,corner,-step,11],[corner,-1.11,0,5],[1.11,hi,0,5]]){
      for(let i=0;i<n;i++)volume(start+(i+.5)*(end-start)/n,d-.216,.766,i+4,i%4)
    }
  }else{
    for(let i=0;i<7;i++){
      const x=corner+.59+i*1.079;
      f.B(x,-.281,.089,1.057,.411,.97,0x7f988f);
      f.B(x,-.311,1.041,1.07,.446,.075,face);
      for(let j=0;j<3;j++)volume(x+(j-1)*.323,-.323,1.119,i*2+j,(i+j)%4)
    }
  }
}
