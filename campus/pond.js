/* 一勺池. A multi-view reconstruction from crossing views. Offsets
   are in metres. The water is real geometry below the bank, not a painted
   patch. All brushwork, mineral grain and water colours are original. */
// W1766–1778. Read down each column on the north face. The visible
// joins follow the wet stone. The covered right half of 怡 is inferred.
function yishaoPoem(c){
  const marks=[
    // 怡然一勺池
    [-.356,2.459,1.025,
      'M18 32Q20 50 12 63Q2 65 6 52L15 34Z M23 6Q38 9 34 21L30 83Q27 101 22 90Q19 85 22 59Q26 17 23 6Z M37 25Q50 29 46 41L37 35Z '+
      'M60 3Q75 7 70 16L52 39L80 34L76 21Q96 32 93 45L90 49L82 41Q57 44 48 50Q36 45 43 38Q56 27 60 3Z '+
      'M41 58L49 55L56 82L77 79L80 58Q69 56 51 62L50 56L83 49Q95 52 91 59L82 81L87 86Q67 85 57 90L55 96Q47 95 47 82Z'],
    [-.343,2.118,1,
      'M32 5Q47 8 39 19L23 42L12 47Q28 27 32 5Z M35 23L51 16Q58 20 55 27Q45 56 9 67L32 46L24 39L27 35L38 39L44 25L34 28Z '+
      'M57 4Q72 7 67 24L85 23L90 28L68 34Q60 61 39 65L54 44L59 31L49 32L52 27L60 25Z M67 36Q75 46 97 54Q89 62 81 59L64 41Z M78 7L88 12L87 21L79 18Z '+
      'M17 71L25 68Q23 87 10 90Q5 86 11 81Z M34 70Q43 74 41 83L34 84L30 76Z M51 67Q64 69 63 81L55 80Z M71 67Q91 66 96 84L91 87L78 78Q51 85 18 94L16 90L74 74Z'],
    [-.327,1.774,.953,
      'M5 49Q18 52 33 45Q73 33 86 36Q99 38 96 49Q68 44 37 57L17 64Q9 65 5 49Z'],
    [-.317,1.427,1.038,
      'M41 2Q55 7 47 19L31 42Q24 52 12 56Q33 31 41 2Z M31 39Q59 20 75 28L80 35Q78 58 67 88Q62 97 53 96L35 78L54 81Q60 81 62 71Q71 42 65 35Q58 33 37 46Z '+
      'M32 47Q44 46 49 60L46 68Q38 68 32 47Z'],
    [-.284,1.087,1.108,
      'M18 9L32 17L29 28L21 25Z M9 33Q18 34 23 44L18 48L7 43Z M5 65Q14 69 27 49L18 87Q12 96 9 84Z '+
      'M37 23Q50 24 46 41L44 73Q43 85 55 83L80 78L89 61Q91 75 97 81L92 88Q69 96 44 91Q31 88 35 68Z '+
      'M28 55L76 26Q85 23 87 33L80 61L71 57L76 36L34 63Z M55 5Q69 6 66 17L62 62L57 69L54 58L58 18Z'],
    // 吞吐三江水
    [.042,2.482,1.058,
      'M14 14Q46 14 67 5L78 8L76 14L53 19L49 31L80 27Q88 26 92 34L51 39Q44 57 5 69Q29 50 36 40L12 46L7 39L39 33L42 20Q24 25 14 14Z '+
      'M53 39Q70 51 98 55L90 63Q75 67 51 44Z M23 64L30 60L37 79L63 77L67 62L31 67L36 60L69 54Q79 55 78 62L71 78L75 84L37 89L33 96L28 88Z'],
    [.051,2.132,1.031,
      'M8 35Q15 29 20 42L22 58L29 54L33 35L17 39L18 32L36 25Q46 30 40 39L34 55L36 60L20 66L17 72L12 66Z '+
      'M56 7Q76 10 70 22L64 68L81 65L94 70Q97 76 91 77Q63 75 38 87L29 81L53 72L59 40L45 45L39 39L58 32Z M67 31Q83 23 85 33L82 36L65 39Z'],
    [.062,1.782,1.018,
      'M40 7Q50 2 63 13L64 19Q61 26 48 21Q38 17 40 7Z M37 36Q55 33 62 46L59 53Q43 54 37 36Z '+
      'M12 74Q26 71 49 64Q78 57 89 69L87 75Q51 70 29 86L21 91Q15 90 12 74Z'],
    [.073,1.437,1.078,
      'M25 8Q39 8 41 20L35 26L21 18Z M9 33Q22 32 19 48L12 54L8 46Z M19 63Q28 63 38 46L33 79Q27 87 22 81Z '+
      'M43 22Q62 16 79 17Q90 20 85 26L69 28L62 63Q77 59 93 67L92 73Q64 72 43 85L35 78L50 70L58 31L48 32Z'],
    [.086,1.094,1.102,
      'M9 42Q26 40 37 32L44 39Q32 69 3 76Q24 59 28 46L14 51Z M45 6Q59 7 57 20L54 75Q55 88 47 95L30 77L43 80Q48 30 45 6Z '+
      'M69 16Q84 11 83 25L59 40Q77 52 97 60L96 68L84 67Q62 57 53 39Q70 22 69 16Z']
  ];
  for(const [u,z,f,path] of marks){
    const brush=new Path2D(path);c.save();c.translate(u,-z);
    c.scale(.00241*f,.00258*f);c.translate(-50,-50);
    c.fill(brush);
    c.restore()
  }
}

function yishaoGranite(side){
  return painted('Yishao granite without script '+side,()=>{
    const w=side?960:640,h=side?1680:640,c=paper(w,h),img=c.createImageData(w,h);
    const a=img.data,n=terrainNoise(685718),r=studyRandom(1149678);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const p=(y*w+x)*4,i=x*.012,j=y*.011;
      const fold=n(i*.44,j*.367)*1.18+.44*n(i*1.28,j*.866)+.115*n(i*4,j*4)+.046*n(i*11,j*11);
      const quartz=n(i*2.71+fold,j*1.178+fold*.84),vein=Math.abs(n(i*1.18+fold*.51,j*.58+fold));
      const seam=n(i*11.4+fold*5,j*7.4+quartz*.6),mica=n(i*33.6,j*32.5);
      const fleck=n(i*6.5,j*5.43)*8.71+seam*13+mica*13.1+26*r()-13;
      const stria=side?Math.max(0,Math.min(.91,(x/w-.587+fold*.076)*4.9)):0;
      const wet=side?Math.max(0,Math.min(1,(y/h-.881+fold*.023)*14)):0;
      const s=(side?166:208)+13.2*fold+14*quartz+fleck+6.56*n(i*1.115,j*3.98)
                -Math.max(0,1-vein*16)*49+(mica<-.613?-22:0)-(stria+wet)*32;
      const k=fold*.65+5*n(i*.32,j*.29);
      a[p]=s+4+k;a[p+1]=s+1;a[p+2]=s-1-k;a[p+3]=255
    }
    c.putImageData(img,0,0);
    // Weathered vertical seams, irregular inclusions and light along the
    // raised edges. Bring the dark right-hand fracture up into the tip.
    function flaw(x,y,dx,dy,b,l,q=1){
      const poly=new Path2D();poly.moveTo(x,y);
      for(let j=0;j<l;j++){
        x+=dx+r()*5-2.5+n(x*.032,y*.029)*1.93;y+=dy+r()*4-2;
        poly.lineTo(x,y);
        if(q&&r()<.045)flaw(x,y,dx+4*r()-2,dy*.63,b*.416,Math.ceil(4+r()*12),0)
      }
      c.save();c.translate(b*.795,b*.655);c.strokeStyle='#fff5d975';c.lineWidth=b*1.4;c.stroke(poly);
      c.restore();c.lineWidth=b;c.strokeStyle='#30261f9f';c.stroke(poly)
    }
    for(let j=0;j<(side?1154:315);j++)flaw(r()*w,r()*h,2.3*r()+.72,1.74-r()*5,.46+1.693*r(),5+r()*21);
    if(side){
      flaw(617,417,.51,3.55,5.43,128);flaw(289,723,2.38,-2.93,4.29,81);flaw(812,553,-.694,-3,4.71,246);
    }
    return c
  })
}

function yishaoScript(side){
  const w=960,h=1680,c=paper(w,h);
  // Draw in the horizontal/vertical plane of the real face. A single
  // projection avoids stamping the characters onto every rock facet.
  c.translate(w/2,h*3.78/3.92);c.scale(w/2.24,h/3.92);
  if(side>0){
    c.translate(-.098,-1.612);c.scale(.00496,.00451);c.translate(-958,-534);
    const strokes=['M925 441Q943 441 968 430Q981 425 989 434L990 440Q978 433 960 439L936 445Q926 445 925 441Z',
      'M953 490Q963 495 958 502Q954 508 954 514Q962 502 972 507L976 511Q971 524 971 550L969 562Q962 557 945 548L965 552Q966 530 970 511Q962 506 954 519L951 524L947 521Q950 498 953 490Z M946 525Q958 526 957 538L946 531Z',
      'M934 605Q941 606 942 614L938 620L934 605Z M930 639Q934 642 934 653L947 636L933 665L930 663Q933 648 930 639Z M957 595Q965 597 965 604L962 619Q978 611 980 621Q977 632 965 644L960 639L966 639L976 621Q974 618 962 625L959 641L956 638L958 627L944 637L943 633L958 622Q961 605 957 595Z M948 625Q953 627 952 641Q954 651 975 652Q992 653 991 621Q997 654 989 657Q978 662 960 655Q947 651 948 625Z'];
    for(const d of strokes)c.fill(new Path2D(d))
  }else{
    c.scale(-1,1);yishaoPoem(c)
  }
  return c
}

function yishaoBoulder({T,B,frame,facets,mesh,material,rand}){
  const f=frame(B.rock,[-.99054,-.1372]),n=terrainNoise(62395);
  // Sections at four viewing angles on the north bank. Entries give
  // height, two horizontal bounds, half thickness, the back at x=0
  // and its lateral slope. The two lips project at different heights.
  const cuts=[
    [.054,-.664,.593,.277,.182,-.028],[.182,-.683,.577,.306,.154,-.023],
    [.284,-.651,.608,.316,.135,-.034],[.456,-.671,.638,.304,.108,-.034],
    [.593,-.707,.691,.297,.094,-.031],[.732,-.732,.709,.317,.085,-.048],
    [.885,-.728,.749,.312,.074,-.091],[1.032,-.751,.796,.301,.068,-.127],
    [1.205,-.768,.852,.298,.052,-.146],[1.539,-.738,.877,.319,.034,-.149],
    [1.714,-.651,.886,.301,.023,-.153],[1.832,-.589,.887,.299,.012,-.158],
    [1.916,-.646,.881,.296,-.002,-.161],[2.028,-.704,.874,.303,-.016,-.165],
    [2.159,-.658,.871,.309,-.031,-.176],[2.313,-.547,.859,.313,-.049,-.189],
    [2.485,-.437,.829,.317,-.061,-.197],[2.58,-.441,.813,.326,-.071,-.203],
    [2.736,-.306,.798,.354,-.088,-.204],[2.941,-.164,.785,.372,-.103,-.193],
    [3.119,-.019,.768,.361,-.117,-.175],[3.304,.104,.736,.293,-.128,-.157],
    [3.446,.247,.684,.216,-.13,-.14],[3.558,.338,.653,.161,-.136,-.135],
    [3.622,.417,.612,.104,-.145,-.132],[3.685,.498,.565,.039,-.126,-.121]
  ];
  for(const side of [1,-1]){
    const skin=facets();let prev;
    for(const [j,[y,l,r,d,back,slope]]of cuts.entries()){
      const row=[];
      for(let i=0;i<=23;i++){
        const theta=i*Math.PI/23,k=Math.sin(theta),p=Math.cos(theta),t=Math.min(1,d/.365);
        const u=(r+l)*.5-Math.sign(p)*Math.abs(p)**.746*(r-l)*.5;
        const seam=u-.204-.073*Math.sin(y*5.62);
        const scar=side>0?Math.exp(-((seam/.091)**2))*.091:0;
        const tooth=n(y*5.06,u*4.64)*.034+n(y*13.9,u*18.31)*.019;
        const x=u+tooth*t*.712,z=y+t*(n(u*7.31,y*2.45)*.043+tooth*.396);
        const drift=d-back+slope*u;
        const face=side*k**.533*(d+t*((tooth+.064*n(u*6.13,y*2.44))*(side>0?1:.53)-scar));
        // Keep projection linear over the writing, then unroll the two
        // narrow flanks so the grain follows the cut instead of streaking.
        const wrap=Math.min(d*.923,1.107-Math.abs(x))*Math.max(0,.864-k**.533);
        const paperX=x-Math.sign(p)*wrap;
        row.push({p:f.pt(x,drift+face,z),uv:[.5+paperX/2.24,(z+.14)/3.92]});
        if(i&&j){
          const pts=[prev[i-1],prev[i],row[i],row[i-1]];
          const split=side>0&&seam>0?.34*Math.min(1,seam*8):0;
          const col=new T.Color(0xffffff).multiplyScalar(Math.min(1,.739+.193*k+.135*rand()-split-(j<3?.191:0)));
          skin.face(pts.map(v=>v.p),col,pts.map(v=>v.uv),side<0)
        }
      }
      if(!j||j===cuts.length-1)skin.face(row.map(v=>v.p),0xcccccc,row.map(v=>v.uv));
      prev=row
    }
    const title=side===1?'Yishao - engraved red face':'Yishao - reverse poem';
    const m=material(title,yishaoGranite(side),{vertexColors:true,roughness:.857});
    const surface=skin.geometry();
    m.bumpMap=m.map;m.bumpScale=.023;mesh(title,surface,m);
    const label=side>0?'一勺池 · 石刻':'一勺池 · 背诗';
    const [g,ink]=campusType.inlay(T,surface,yishaoScript(side),side>0?'#aa1320':'#302820',
      [-.99054*side,0,-.1372*side],label);
    const raised=mesh(label,g,ink,true,true);
    raised.userData.inscription=label
  }
}

function pondBanks({T,B,mesh,material,push,group,frame,pipe,rod,soft,facets,deep,rand,pick}){
  const bed=facets(),path=facets();
  // Round river stones in five staggered courses slope into the shallows.
  const points=B.shore.map(([s,r])=>new T.Vector2(s,r));
  points.pop();
  const edge=(i,k)=>points[(i+k+points.length)%points.length];
  const stations=points.map((p,i)=>{
    const n=edge(i,1).clone().sub(edge(i,-1)).normalize();
    return (offset,h)=>[p.x+n.y*offset,p.y-n.x*offset,h]
  });
  const every=stations.length;
  function pave(buf,pts,tone){
    buf.face(pts,tone,pts.map(([s,r,y])=>[(s-r)*.447+y*.177,(s+r)*.399+y*.698]))
  }
  for(let i=0;i<every;i++){
    const a=stations[i],b=stations[(i+1)%every];
    for(const [d0,h0,d1,h1,c]of [[-.273,-.48,-.095,-.185,0x5c4739],[-.095,-.185,.016,.021,0x776456],
        [.016,.021,.741,.033,0x8c7966],[.741,.033,1.117,.028,0xb6a381]]){
      bed.face([a(d0,h0),a(d1,h1),b(d1,h1),b(d0,h0)],c)
    }
  }
  const tones=[0xaca28f,0xc1b4a2,0xaca295,0xaa9387,0x958a80,0x88827d,
                0xbbac98,0xb0a28d,0x9f9689,0xc6bba5,0xa58d81,0x827b74];
  const pos=[],rgb=[],uv=[],index=[];
  function dome(s,r,y,a,w,d,h){
    const ax=Math.cos(a),az=Math.sin(a),n=8,pts=[],base=pos.length/3;
    const q=new T.Color(pick(tones));
    if(y<-.044)q.multiplyScalar(.637);
    const ring=Array.from({length:n},(_,j)=>{
      const t=(j+.235*(rand()-.5))*6.28318/n;
      return [Math.sin(t)*w*(.89+rand()*.251),Math.cos(t)*d*(.91+rand()*.19)]
    });
    function vertex(x,z,v,light){
      const px=s+ax*x-az*z,pz=r+az*x+ax*z;
      pos.push(pz,y+v,-px);rgb.push(q.r*light,q.g*light,q.b*light);
      uv.push((px-pz)*.85,(px+pz)*.93)
    }
    for(const [k,b,t]of [[.894,-1,.317],[1,-.116,.726],[.798,.668,1.022],[.376,.951,1.092]]){
      for(const [x,z] of ring)vertex(x*k,z*k,(b+(rand()-.5)*.116)*h,t)
    }
    vertex(.081*w,.054*d,h,1.082);
    for(let i=0;i<n;i++){
      const j=(i+1)%n;
      for(let l=0;l<3;l++){
        const o=base+l*n,b=o+i,e=o+j;
        index.push(b,e,b+n,e,e+n,b+n)
      }
      index.push(base+3*n+i,base+3*n+j,base+4*n)
    }
  }
  for(let k=0;k<6;k++){
    let remain=rand()*.21;
    for(let j=0;j<every;j++){
      const offset=-.035+k*.203,h=k===0?-.074:k===1?.009:.033;
      const [x,z]=stations[j](offset,h),[u,v]=stations[(j+1)%every](offset,h);
      const a=Math.atan2(v-z,u-x),len=Math.hypot(v-z,u-x);
      while(remain<len){
        const w=.092+rand()*.091,f=remain/len;
        const s=x+(u-x)*f+.084*(rand()-.5),r=z+(v-z)*f+.083*(rand()-.5);
        let y=h+(rand()-.5)*.033;
        const passage=B.spans.some(t=>t.stones.some(p=>(s-p.o[0])**2+(r-p.o[1])**2<.273));
        if(!passage)dome(s,r,y,a+rand()*.55-.275,w*1.102,(.096+rand()*.048),.043+rand()*.037);
        remain+=w*1.862
      }
      remain-=len
    }
  }
  // In the winter view the flat slabs sit on short irregular stone piers.
  // The tops and the centres for the navigation system have one source.
  function layer(o,corners,top,h,scale,light){
    const p=(pt,k,y,f)=>[o[0]+(pt[0]-o[0])*k*f,o[1]+(pt[1]-o[1])*k*f,y];
    const c=new T.Color(light);
    const layers=[[.817,-1],[1,-.73],[1.04,-.21],[.929,0]];
    let prev;
    for(const [a,b] of layers){
      const row=corners.map((pt,i)=>p(pt,scale*a,top+h*b+(b?(rand()-.5)*h*.269:0)+
        (o===B.rock?.026*Math.sin(i*1.79+scale*1.28)+.01*Math.sin(i*4.58):0),.911+rand()*.134));
      if(prev)for(let j=0;j<row.length;j++){
        const k=(j+1)%row.length;
        pave(path,[prev[j],prev[k],row[k],row[j]],c.clone().multiplyScalar(b<-.6?.592:b<-.2?.714:.88))
      }
      prev=row
    }
    for(let i=0;i<prev.length;i++)pave(path,[prev[i],prev[(i+1)%prev.length],[...o,top]],c)
  }
  for(const span of B.spans)for(const {o,corners,h}of span.stones){
    layer(o,corners,h-.166,.577,.563,0x928576);
    layer(o,corners,h-.116,.069,.867,0x756857);
    layer(o,corners,h-.059,.083,.959,0xa09c90);
    layer(o,corners,h,.085,1.002,pick([0xcbc5bc,0xc5bfbb,0x9a9992,0xb4b5ad,0xc4bbad]))
  }
  function round(o,w,d,n){
    return Array.from({length:n},(_,j)=>{
      const a=2*Math.PI*j/n,r=.946+.128*rand();
      return [o[0]+Math.cos(a)*w*r,o[1]+Math.sin(a)*d*r]
    })
  }
  const base=B.rock,corners=round(base,.981,.729,17);
  for(const [y,h,f,c] of [[-.114,.51,1,0x80735a],[-.034,.117,.98,0x8d7f72],
        [.059,.127,.883,0xb8a88d],[.108,.087,.848,0x8e7d68],[.151,.073,.748,0xaa9780]])
    layer(base,corners,y,h,f,c);
  // The little outcrop across the bay has a high angled shoulder facing
  // the north walk. Its low south-western end meets the surface first.
  const o=B.smallRock;
  const chip=studyRandom(68776752);
  function ledge(profile,tint){
    const colour=new T.Color(tint);
    const ring=Array.from({length:11},(_,k)=>{
      const a=k*2*Math.PI/11+.048*chip(),d=.938+.13*chip();
      return [Math.cos(a)*d,Math.sin(a)*d]
    });
    let lower;
    for(const [level,along,across,width,depth,tilt] of profile){
      const section=ring.map(([x,y])=>{
        const u=along+width*x*(.911+.173*chip()),v=across+depth*y*(.894+.18*chip());
        return [o[0]+.781*u+.624*v,o[1]-.624*u+.781*v,
                level+tilt*x+.058*(chip()-.5)+.026*y]
      });
      if(lower)for(let i=0;i<section.length;i++){
        const j=(i+1)%section.length;
        const c=colour.clone().multiplyScalar((level<.14?.603:.828)+.257*chip());
        pave(path,[lower[i],lower[j],section[j],section[i]],c)
      }
      lower=section
    }
    for(let i=1;i+1<lower.length;i++)pave(path,[lower[0],lower[i],lower[i+1]],colour)
  }
  ledge([[-.44,0,0,.61,.48,0],[-.133,0,0,.692,.527,-.047],
         [.087,-.038,.024,.709,.569,-.044],[.211,-.045,.019,.62,.475,-.063],
         [.316,-.052,.067,.493,.348,-.088]],0xb2a189);
  ledge([[.027,.187,-.026,.47,.433,-.026],[.37,.229,-.017,.443,.458,-.08],
         [.492,.209,-.023,.488,.441,-.13],[.696,.131,.008,.404,.367,-.163],
         [.828,.031,.081,.291,.317,-.113]],0xb0aa9e);
  ledge([[.152,-.223,.094,.31,.409,-.028],[.496,-.198,.123,.292,.399,-.065],
         [.542,-.235,.133,.308,.381,-.057],[.786,-.244,.147,.292,.344,-.101],
         [1.004,-.303,.24,.214,.256,-.137],[1.173,-.378,.283,.138,.135,-.079],
         [1.239,-.448,.371,.039,.031,-.011]],0xbeb3a5);
  mesh('Yishao - pebble beds',bed.geometry(),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}),false);
  const pebbles=new T.BufferGeometry();
  for(const [attr,list,size] of [['position',pos,3],['uv',uv,2],['color',rgb,3]])
    pebbles.setAttribute(attr,new T.Float32BufferAttribute(list,size));
  pebbles.setIndex(index);flatNormals16(T,pebbles);
  const rim=material('Yishao - pebbles',yishaoGranite(0),{vertexColors:true,roughness:.73});
  rim.bumpMap=rim.map;rim.bumpScale=.011;
  mesh('Yishao - cobbled rim',pebbles,rim,false);
  const m=material('Yishao - ripple cut limestone',yishaoGranite(0),{vertexColors:true,roughness:.721});
  m.bumpMap=m.map;m.bumpScale=.019;
  mesh('Yishao - stepping stones',path.geometry(),m);
  group('Yishao - stone lantern');
  const [s,r]=B.lantern,f=frame(B.lantern,[.96,.28]);
  for(const [h,w,d,col]of [[-.637,.586,.545,0x6b675f],[-.13,.596,.087,0x888277],[-.049,.668,.066,0xcbc2b3],
      [.021,.533,.061,0xa69c91],[.087,.412,.287,0x525345],[.383,.516,.081,0xb2aa95],[.454,.624,.071,0xbcb09e]])
    f.B(0,0,h,w,w,d,col);
  for(const k of [-1,1]){
    for(const j of [-1,1])f.B(k*.211,j*.211,.065,.071,.071,.36,0xb5b2a2);
    for(const x of [-.069,0,.069]){
      f.B(k*.227,x,.07,.025,.031,.354,0xc2b7a0);f.B(x,k*.227,.07,.031,.025,.354,0xc2b7a0)
    }
  }
  for(let j=0;j<4;j++){
    const p=(k,h)=>f.pt(k%4===1||k%4===2?.381:-.381,k%4>=2?.381:-.381,h);
    const shape=facets();
    shape.face([p(j,.538),p(j+1,.538),f.pt(0,0,.716)],0xbcb5a8);
    shape.face([p(j,.506),p(j+1,.506),p(j+1,.539),p(j,.539)],0x92897b);
    push(shape.geometry(),j%2?0xa89c89:0xada799);pipe(p(j,.538),f.pt(0,0,.716),.024,0x8d877b)
  }
  rod(s,r,.642,.112,.073,0xaa9f8d);push(soft,0xb8ab98,[r,.781,-s],[.078,.093,.078])
}

function yishaoFans({T,B,scene,mesh,facets,group,rod,rand,deep}){
  const mist=facets(),positions=[],pattern=[];
  group('Yishao - nozzles');
  for(const [s,r,size]of B.sprays){
    for(const [y,h,w,c]of [[-.661,.752,.031,0x654c39],[-.061,.096,.059,0x756253],[.043,.076,.045,0x856848]])
      rod(s,r,y,h,w,c);
    function drop(a,x,k){
      const length=size*(1.036+.242*k),height=size*(.261+.051*k);
      return [s+Math.cos(a)*x*length,r+Math.sin(a)*x*length,.088+(deep-.088)*x+height*4*x*(1-x)]
    }
    // A very thin fan stays in the export. The moving crown of droplets
    // and its landing spray are separate from the static material.
    for(let i=0;i<270;i++){
      const a=i*2.39996+(rand()-.5)*.051,t=rand()*2-1,w=.015+rand()*.011;
      const n=i%3===0?14:i%5===0?12:10;
      for(let j=1;j<=n;j++){
        const x=j/14,y=(j-1)/14;
        const u=w*(1.66-1.34*y),v=w*(1.66-1.34*x);
        const face=[drop(a-u,y,t),drop(a-v,x,t),drop(a+v,x,t)];
        if(j>1)face.push(drop(a+u,y,t));
        mist.face(face,i%2?0xfffef9:0xceede8,
           j>1?[[0,y],[0,x],[1,x],[1,y]]:[[.5,y],[0,x],[1,x]])
      }
    }
    for(let j=0;j<2450;j++){
      positions.push(r,.088,-s);pattern.push(rand()*6.283,size*(.759+.502*rand()),rand(),.741+rand()*.57)
    }
  }
  // W1766–1778. The slim pipe just behind the crossing and the little
  // surface boil near the inscribed stone are distinct from the three fans.
  group('Yishao - riser');
  const [s0,r0,top]=B.riser,[s1,r1]=B.upwelling;
  rod(s0,r0,deep-.45,top-deep+.421,.0185,0x493b30);
  rod(s0,r0,top-.063,.063,.025,0x776a58);
  rod(s0,r0,top-.037,.012,.029,0xa39070);
  rod(s1,r1,deep-.423,.429,.049,0x65544a);
  for(const [x,z,h,d,n] of [[s0,r0,top,.305,194],[s1,r1,deep+.009,.312,649]]){
    for(let i=0;i<n;i++){
      positions.push(z,h,-x);
      pattern.push(rand()*6.283,-d*(.286+.817*rand()),rand(),.15+.84*rand())
    }
  }
  const sheet=mesh('Yishao - fans',mist.geometry(),new T.MeshBasicMaterial({
    transparent:true,opacity:.091,depthWrite:false,side:T.DoubleSide,vertexColors:true}),false,true);
  sheet.renderOrder=16;
  // Feather each parabolic fan at the edges. As a filament separates,
  // small beads take over. Avoid the hard diagonal end of a cut ribbon.
  sheet.material.onBeforeCompile=shader=>{
    shader.uniforms.flow17=time;
    shader.vertexShader='varying vec2 track17;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\ntrack17=uv;');
    shader.fragmentShader='varying vec2 track17; uniform float flow17;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec2 p=track17;
      float a=sin(p.y*73.16-flow17*11.4);
      float r=abs(p.x-.5);
      float width17=.354-.088*p.y+.053*a;
      float jet17=1.-smoothstep(width17*.06,width17,r);
      float flow=(1.-smoothstep(.31,.99,p.y))*(.91+.226*a);
      diffuseColor.a*=jet17*flow*2.412;
      #include <opaque_fragment>`)
  };
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  g.setAttribute('motion',new T.Float32BufferAttribute(pattern,4));
  g.computeBoundingSphere();g.boundingSphere.radius+=3;
  const time={value:0},scale={value:1},m=new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{time,scale},
    vertexShader:`attribute vec4 motion;
    uniform float time, scale;
    varying float alpha;
    void main(){
      float a=motion.x+time*.088;
      bool low=motion.y<0.;
      float t=fract(time*((low?2.54:1.34)+motion.w*.43)+motion.z);
      float len=t*abs(motion.y),fall=position.y+.169;
      float dy=low?4.*t*(1.-t)*motion.w*(fall>.2?.031:.16)-fall*t*t:
                   1.014*motion.y*t*(1.-t)*motion.w-fall*t;
      vec3 p=position+vec3(sin(a)*len,dy,-cos(a)*len);
      float gust17=${weather17.shader('position','time')};
      p.xz+=vec2(.035,.014)*len*t*gust17;
      vec4 mv=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*mv;
      gl_PointSize=clamp(scale*(low?.011:.008+.008*t+.009*motion.z)/-mv.z,.9,9.);
      alpha=low?(fall>.2?.22:.36)*(.32+.68*t):
          (.235+.31*motion.w)*(.93+.07*t)*(.53+.47*smoothstep(0.,.27,t));
    }`,
    fragmentShader:`varying float alpha;
    void main(){
      float l=length(gl_PointCoord-.5);
      float glint17=1.-smoothstep(.026,.227,length(gl_PointCoord-vec2(.334,.352)));
      vec3 c17=mix(vec3(.543,.743,.775),vec3(.896,1.,1.),smoothstep(.178,.421,l));
      gl_FragColor=vec4(c17+glint17*vec3(1.22,1.12,.956),alpha*(1.-smoothstep(.243,.5,l)));
      #include <colorspace_fragment>
    }`
  });
  const tips=new T.Points(g,m);tips.userData.transient=true;tips.renderOrder=17;tips.name='Yishao - airborne spray';scene.add(tips);
  return (active,t,h)=>{tips.visible=active;time.value=t;scale.value=h}
}

function yishaoPond(api){
  const {T,B,scene,mesh,material,poly,sunward,deep}=api;
  pondBanks(api);yishaoBoulder(api);
  const update=yishaoFans(api);
  const box=new T.Box3(new T.Vector3(150,-.32,-684),new T.Vector3(176,1.16,-656));
  const mirror=new T.PerspectiveCamera(),matrix=new T.Matrix4(),look=new T.Vector3();
  mirror.layers.enable(1);
  const map=painted('Yishao - green water',()=>{
    const w=768,c=paper(w),n=terrainNoise(6735),p=c.createImageData(w,w);
    for(let j=0;j<w;j++)for(let i=0;i<w;i++){
      const k=(j*w+i)*4,a=i*.12,b=j*.47;
      const l=9*n(a,b+n(a*.628,b)*.56)+8*n(a*.115,b*.32)+19*n(a*.031,b*.008)
        +17*Math.pow(Math.abs(Math.cos(b*3+n(a*.64,b*.65)*3.6)),25);
      p.data[k]=72+l*1.2;p.data[k+1]=106+l;p.data[k+2]=82+l*.7;p.data[k+3]=255
    }
    c.putImageData(p,0,0);return c
  });
  const surface=poly(B.water,0,null,deep),pos=surface.attributes.position,uv=[];
  for(let i=0;i<pos.count;i++)uv.push((-pos.getZ(i)-651)/34,(pos.getX(i)-148)/34);
  surface.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  const m=material('Yishao - reflected sky',map,{roughness:.498,metalness:.103,side:T.FrontSide});
  const plane=mesh('Yishao - surface',surface,m,false);
  const reflection={value:null},time={value:0},mixing={value:0};
  const shallows=shallows17(T,scene,B,deep,time);
  const still17=new URLSearchParams(location.search).has('album17');
  m.onBeforeCompile=shader=>{
    const relative=([s,r])=>new T.Vector2(s-665,r-160);
    Object.assign(shader.uniforms,{clock06:time,bank17:{value:shallows.map},waterMirror:reflection,reflMatrix:{value:matrix},sunPond:{value:sunward},
      fan06:{value:B.sprays.map(([s,r,size])=>new T.Vector3(s-665,r-160,size))},
      pipe06:{value:relative(B.riser)},swirl06:{value:relative(B.upwelling)},
      fresnelMix:mixing});
    const shared='varying vec4 waterUV; varying vec3 waterWorld;\n';
    shader.vertexShader=shared+'uniform mat4 reflMatrix;\n'+shader.vertexShader.replace(
      '#include <project_vertex>','#include <project_vertex>\nwaterWorld=position; waterUV=reflMatrix*vec4(position,1.);');
    shader.fragmentShader=shared+`uniform float clock06,fresnelMix;
      uniform sampler2D waterMirror,bank17;
      uniform vec3 sunPond,fan06[3];
      uniform vec2 pipe06,swirl06;
      float ring06(vec2 v,vec2 a,float t){
        float r=length(v-a);
        return sin(22.0*r-7.0*t)*smoothstep(.04,1.3,r)*exp(-abs(r-1.4)*1.12);
      }
    `+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec2 q=vec2(-waterWorld.z,waterWorld.x)-vec2(665.,160.);
      vec3 view06=normalize(cameraPosition-waterWorld);
      float t=clock06;
      float shore17=texture2D(bank17,(q+vec2(14.,12.))/34.).r;
      float shallow17=smoothstep(.08,.934,shore17);
      float gust17=${weather17.shader('waterWorld','t')};
      float breeze17=.844+gust17*.128-.34*shallow17;
      float return17=sin(shore17*24.6+t*2.841+1.23*sin(5.*q.y+q.x*6.))*shore17;
      float ring=ring06(q,fan06[0].xy,t)+ring06(q,fan06[1].xy,t)+ring06(q,fan06[2].xy,t);
      float boil=length(q-swirl06),post=length(q-pipe06);
      float pin=sin(39.*boil-14.2*t)*exp(-3.2*boil)+.72*sin(34.*post-9.83*t)*exp(-2.44*post);
      ring+=pin;
      float foam=0.;
      for(int j=0;j<3;j++){
        float d=length(q-fan06[j].xy);
        foam+=exp(-6.3*abs(d-fan06[j].z))*(.63+.36*sin(43.7*d-8.6*t));
      }
      float crest=sin(3.54*q.x+14.87*q.y-t*2.16+sin(q.y*3.42+q.x*.82+t*.419)*1.65);
      float ripple=sin(q.x*6.44-q.y*26.5+t*1.85+sin(q.x*2.96-q.y*5.92+t*.788)*1.94);
      float wake=sin(q.x*11.3+q.y*27.8+t*2.47+cos(q.x*12.45+q.y*9.73-t));
      float r=breeze17*(crest*.47+ripple*.35+wake*.18)+ring*.59+return17*.26;
      vec2 suv=waterUV.xy/waterUV.w*.5+.5;
      vec2 distortion=vec2((wake+crest)*.0023*breeze17,r*.0079+ring*.0051);
      distortion*=1.-.51*shallow17;
      vec3 sky06=texture2D(waterMirror,clamp(suv+distortion,vec2(.002),vec2(.998))).rgb;
      sky06*=vec3(.857,.946,.929);
      float fresnel=.219+.665*pow(1.-clamp(view06.y,0.,1.),1.66);
      vec3 V=normalize(vec3((ripple+wake)*.025,1.,r*.055));
      float glint=pow(max(0.,dot(sunPond,reflect(-view06,V))),278.);
      float glimmer17=sin(dot(q,vec2(16.63,2.71))+.92*r+t)*cos(dot(q,vec2(1.31,15.33))+crest-.8*t);
      vec3 sand17=vec3(.155,.126,.068)*(.83+.23*glimmer17);
      vec3 bottom=outgoingLight*vec3(.704,.876,.924)+vec3(.006,.024,.036);
      bottom=mix(bottom,sand17+bottom*.33,shallow17*.58);
      vec3 light06=mix(bottom,sky06,fresnel*fresnelMix)+glint*vec3(1.62,1.39,.89);
      light06*=1.-.45*smoothstep(.467,.99,shore17);
      float speckle=smoothstep(.16,.91,ripple*crest+.54*wake+.48*r);
      float rim17=smoothstep(.837,.976,shore17+.041*return17);
      light06+=vec3(.14,.134,.105)*rim17*speckle*speckle;
      float tips06=foam*(.045+.48*speckle)+exp(-5.1*boil)*(.26+.573*abs(pin))+
                   exp(-5.7*post)*(.131+.337*abs(pin));
      outgoingLight=light06+vec3(.78,.886,.847)*tips06+
         vec3(.108,.134,.118)*smoothstep(.944,1.32,abs(r)+abs(ring)*.47);
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey=()=>'Yishao planar reflection 6';
  let rt,lastTime=-10,previous=new T.Matrix4();
  const state=new T.Matrix4();
  return (renderer,camera,sky,sight,t,paint,rich,moving)=>{
    const see=paint&&sight.intersectsBox(box),distance=box.distanceToPoint(camera.position);
    update(see&&distance<111,t,camera.userData.photo17?.height||renderer.domElement.height);
    time.value=t;
    const close=see&&distance<102;
    shallows.show(paint&&see&&distance<59);
    mixing.value=close?Math.min(1,(102-distance)/36):0;
    if(!close)return false;
    state.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    if(!renderer.shadowMap.needsUpdate&&previous.equals(state)&&Math.abs(t-lastTime)<.157)return moving;
    if(!rt){
      rt=new T.WebGLRenderTarget(856,480,{depthBuffer:true});
      rt.texture.name='Yishao pond reflection';reflection.value=rt.texture
    }
    previous.copy(state);lastTime=t;
    const side=still17?2688:rich?Math.min(1760,Math.max(896,Math.round(renderer.domElement.width*.574))):512,ratio=Math.min(2.84,Math.max(.36,camera.aspect));
    rt.setSize(Math.ceil(side*Math.min(1,ratio)),Math.ceil(side*Math.min(1,1/ratio)));
    mirror.position.copy(camera.position);mirror.position.y=2*deep-camera.position.y;
    camera.getWorldDirection(look);look.y*=-1;mirror.lookAt(look.add(mirror.position));
    mirror.near=camera.near;mirror.far=camera.far;
    mirror.projectionMatrix.copy(camera.projectionMatrix);
    // All off-axis tiles of a still must see the same complete reflection.
    // The rendered virtual eye looks up through the plane, so flip lens rise.
    const film17=camera.userData.photo17;
    if(film17){
      const a=mirror.projectionMatrix.elements;
      a[0]=film17.focal;a[5]=a[0]*film17.aspect;
      a[8]=film17.shiftX;a[9]=-film17.shiftY
    }
    mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert();
    mirror.updateMatrixWorld(true);
    // The virtual eye is below grade. Move the near clip plane to the
    // waterline, or the underside of the lawn fills the reflected image.
    const cutoff=new T.Plane(new T.Vector3(0,1,0),-deep).applyMatrix4(mirror.matrixWorldInverse);
    const clip=new T.Vector4(...cutoff.normal.toArray(),cutoff.constant);
    const e=mirror.projectionMatrix.elements;
    const far=new T.Vector4((Math.sign(clip.x)+e[8])/e[0],(Math.sign(clip.y)+e[9])/e[5],-1,(1+e[10])/e[14]);
    const scale=2/clip.dot(far);
    if(Number.isFinite(scale)&&scale>0){
      clip.multiplyScalar(scale);e[2]=clip.x;e[6]=clip.y;e[10]=clip.z+1;e[14]=clip.w;
      mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert()
    }
    matrix.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse);
    const restore=renderer.getRenderTarget(),old=sky.position.clone();
    const hidden=[];
    // A jump to the pond can invalidate both shadow maps. Let this first
    // pass update them for the new world position. The main eye reuses them
    // in the same frame, so the reflected canopy never sees a stale map.
    // Only hide decorations that also do not participate in the shadow.
    for(const item of scene.children)if(item.visible&&item!==sky&&(item===plane||item.userData.transient||(!item.castShadow&&
      /^(Courts - |Bicycles|Grass edging|Leaves on|Fallen ginkgo|Lawn blades|Tree grates|Yishao - fans)/.test(item.name)))){
      hidden.push(item);item.visible=false
    }
    try{
      sky.position.copy(mirror.position);renderer.setRenderTarget(rt);renderer.render(scene,mirror)
    }finally{
      renderer.setRenderTarget(restore);
      sky.position.copy(old);for(const item of hidden)item.visible=true
    }
    return moving
  }
}
