/* 百家廊. Ink landscapes, coloured brackets and carved lettering are small
   original canvas paintings. No source photo or video frame is baked in. */
function baijiaPaint(code){
  return painted('Baijia / '+code,()=>{
    const rand=studyRandom(66009+code.length),pick=a=>a[Math.floor(rand()*a.length)];
    const w=1024,h=246,c=paper(w,h);
    const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
    const bez=(d,col,l=0)=>{const p=new Path2D(d);if(l){c.lineWidth=l;c.strokeStyle=col;c.stroke(p)}
      else{c.fillStyle=col;c.fill(p)}};
    const stroke=(pts,col,l)=>{c.beginPath();c.moveTo(...pts[0]);for(const p of pts.slice(1))c.lineTo(...p);
      c.lineWidth=l;c.strokeStyle=col;c.stroke()};
    const dot=(x,y,a,b,col,angle=0)=>{c.beginPath();c.ellipse(x,y,a,b,angle,0,Math.PI*2);c.fillStyle=col;c.fill()};
    function wash(x,y,k,tone,light){
      c.save();c.translate(x,y);c.scale(k,k);
      bez('M1 23 Q30 -37 85 -22 Q108 -64 148 -17 Q177 -18 181 4 Q178 17 158 11 Q126 -3 110 20 Q69 44 47 19 Q31 12 1 23Z',tone);
      bez('M1 23 C35 12 46 -34 76 -8 C92 13 50 16 60 -1 Q66 -6 70 -1 M85 -12 C99 -35 124 -29 132 -16 C148 11 101 22 103 2 Q108 -11 121 -6 M144 -14 Q160 -18 169 0 M47 18 Q63 39 100 22 M11 17L4 6L29 -1',light,3.27);
      c.restore()
    }
    const blue='#183e99',cyan='#007e6c',red='#c03532',gold='#ecbe55',ink='#152e3e',cream='#f2e5bb',aqua='#5eb8ca';
    const alt=code==='tall'||code==='cranes',side=code==='side',small=code==='bracket';
    if(small){
      for(let j=0;j<12;j++){
        const bg=j%2?cyan:blue,x=j*w/12;
        box(x,0,86,h,bg);
        c.save();c.translate(x+43,124);
        stroke([[-41,0],[0,-115],[41,0],[0,115],[-41,0]],cream,2.72);
        for(let k=0;k<8;k++){
          c.rotate(Math.PI/4);dot(0,21,3.5,12,cream);
          dot(0,32,2,4,'#cb521c')
        }
        dot(0,0,6,6,gold);c.restore()
      }
      return c
    }
    for(const [y,f,col] of [[0,h,ink],[3,h-6,cream],[7,h-14,alt?blue:cyan],[91,64,ink],[94,58,gold],
      [96,53,red],[149,92,alt?cyan:blue],[150,3,cream],[153,3,ink]])box(0,y,w,f,col);
    for(const mirror of [1,-1]){
      c.save();c.translate(mirror>0?0:w,0);c.scale(mirror,1);
      for(const [x,f,col] of [[0,11,cream],[5,68,ink],[13,51,blue],[16,45,cyan],[22,33,ink],[25,27,alt?blue:cyan],[77,6,cream]])box(x,0,f,h,col);
      for(let k=0;k<7;k++){
        const x=19,y=k*35;
        stroke([[x,y],[x+33,y],[x+33,y+29],[x+6,y+29],[x+6,y+8],[x+26,y+8],[x+26,y+20],[x+15,y+20]],cream,2.75);
        dot(69,y+18,4.31,4.27,gold);dot(68,y+17,1.76,1.67,cream)
      }
      wash(113,52,.888,'#243c68',gold);wash(107,199,.92,ink,gold);
      wash(258,123,.632,'#922c2a',gold);
      bez('M131 49Q152 24 202 26 L328 22 M80 120 H228 Q279 144 308 107 M164 222 Q194 196 304 217',gold,3.04);
      if(alt)for(let j=0;j<11;j++){
        const x=315+rand()*89,y=191+rand()*35;
        bez('M293 220 Q329 194 '+x+' '+y,'#243028',2);
        dot(x+4,y+5,9,4,ink,rand());
        for(let z=0;z<5;z++)dot(x+6*Math.cos(z*1.26),y+6*Math.sin(z*1.26),3,4,cream);
        dot(x,y,2,2,red)
      }
      c.restore()
    }
    const lip='M318 -40 L318 71 Q321 110 350 120 Q350 154 384 161 Q391 197 446 192 Q470 220 512 205 Q555 220 575 192 Q633 197 640 161 Q674 154 674 120 Q704 110 706 71 L706 -40Z';
    c.save();c.translate(512,-9);c.scale(alt?.673:side?.824:.876,alt?1:.957);c.translate(-512,0);
    for(const [l,hue] of [[75,ink],[68,cream],[59,red],[42,'#efcab9'],[36,ink],[27,blue],[17,cyan],[10,gold],[5,ink]])bez(lip,hue,l);
    c.clip(new Path2D(lip));box(0,0,w,h,cream);
    for(let k=0;k<4;k++){
      const g=['#91a698','#668e88','#45696c','#233f48'][k];
      for(let j=0;j<3;j++){
        const x=350+rand()*330,y=28+rand()*65+19*k,d=45+rand()*94;
        for(let i=0;i<19;i++){
          const t=i*.043;
          const pts=Array.from({length:33},(_,l)=>{
            const p=l/16-1,x1=x+p*d+t*22;
            return [x1,y+76*p*p+48*t+5*Math.sin(9*p+k)+rand()*4]});
          stroke(pts,g+(i?'26':'de'),1.69+rand()*3)
        }
      }
    }
    for(let j=0;j<12;j++){
      const x=360+rand()*303,y=122+rand()*69;
      stroke([[x,y],[x-4,y-18],[x+1,y-31],[x+2,y-49]],ink,2.03);
      for(let k=0;k<8;k++)dot(x+rand()*23-11,y-27-rand()*21,rand()*14,rand()*5,pick([ink,cyan,'#366459','#a54930','#558885']))
    }
    bez('M435 147 Q484 148 534 135 M467 158 Q541 147 577 155 M494 169 L545 163 M544 29q9 11 20 4 M526 39q12 10 19 3',ink,2.16);
    bez('M470 89Q492 104 509 76Q525 100 548 88Q542 102 525 105H486Q470 100 470 89Z',ink);
    box(486,105,39,25,'#b98753');box(498,105,10,27,red);box(479,129,52,5,ink);
    c.restore();
    for(let i=0;i<15491;i++)box(w*rand(),h*rand(),.82+rand()*2.12,rand()*2.47,rand()<.5?'#fff8da23':'#31242221');
    return c
  })
}
function arcadeWriting(text,kind='lore'){
  return (()=>{
    const rand=studyRandom(6179),n=terrainNoise(1744),col=kind==='column',ink=kind==='name';
    const w=col?156:ink?864:784,h=col?1536:285,c=paper(w,h);
    const p=c.createImageData(w,h),color=col?[93,88,81]:ink?[100,44,35]:[154,94,38];
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){
      const t=4*(j*w+i),z=4*n(i*.023,j*.037)+rand()*17-8+
        (col?9*n(i*.51,j*.64):5*n(i*.004,j*.176)+3*Math.sin(j*.22+n(i*.013,j*.044)*6));
      for(let k=0;k<3;k++)p.data[t+k]=color[k]+z;p.data[t+3]=255
    }
    c.putImageData(p,0,0);c.lineWidth=3;c.strokeStyle=col?'#c3b398':ink?'#94543c':'#8b451c';
    c.strokeRect(6,6,w-12,h-12);
    c.textAlign='center';c.textBaseline='middle';
    const pen=(s,x,y,tone,size)=>{
      c.font=size+'px STXingkai,华文行楷,KaiTi,STKaiti,serif';
      campusType.film(c,s,x,y,null,tone)
    };
    if(ink){
      // Hand-drawn central inscription. Tall, narrow blue-green strokes.
      const glyphs=[
        'M27 29Q72 24 116 9L137 12L124 17L88 22Q84 41 66 56L104 44L115 50Q123 93 100 150L96 144L96 127L61 140L51 130L50 60L56 58L59 75L62 129L98 119L104 54L63 68L61 59L77 26L44 36Z M58 91Q80 85 95 83L87 90L60 98Z',
        'M77 5Q95 15 81 26L72 17Z M36 37Q36 57 23 64Q18 57 28 35Z M36 42L115 24L135 35L112 53L115 37L43 49Z M42 63L103 47L91 58L74 59Q51 86 19 98L60 64Z M59 75Q92 86 85 137Q83 167 55 143L72 143Q81 113 65 80Z M77 100Q41 133 12 133L73 91Z M79 81L115 57L119 66L92 79Q121 117 145 120L132 129Q108 122 79 81Z M67 77Q42 100 29 104L57 81Z',
        'M72 1L86 15L82 19L70 12Z M32 32L124 18L114 27L47 36Q36 113 11 131L23 101Z M62 43L70 52L91 43L95 49L87 95L78 90L82 56L58 66L50 128L71 112L61 119L57 117L83 90L75 81L94 78L87 94L75 94L81 107L96 118L90 128L73 112L50 140L40 132L51 52L56 55Z M51 82L86 68L83 75L53 89Z M97 45L135 29L142 37Q117 61 123 73Q156 101 128 120L114 107Q153 120 115 72L128 41L111 51Q110 142 98 156Z'];
      const name=paper(w,h);
      glyphs.forEach((d,j)=>{
        name.save();name.translate(46+j*260,29);name.scale(1.47,1.432);
        name.fill(new Path2D(d));name.restore()
      });
      campusType.script(c,'#87c3ce',name,'百家廊 · 匾额');
      c.strokeStyle='#ad3521';c.lineWidth=6;c.strokeRect(771,195,33,39);
      c.strokeRect(778,202,16,22)
    }else if(col){
      for(const [i,v] of Array.from(text).entries())pen(v,w*.5,136+i*157,'#e6d4b2',124)
    }else{
      const [author,quote]=text.split('|');
      // Small engraved medallion at the left of the maxims.
      c.save();c.translate(166,138);c.strokeStyle='#eed39d';c.lineWidth=4;
      for(let k=0;k<2;k++){
        c.translate(-2,-1);
        c.stroke(new Path2D('M-106 97L-90 62L-35 27Q-56 -6 -43 -49Q-62 -86 -27 -89Q13 -112 35 -71L38 -52L55 -26L41 -21Q66 15 29 22L63 55L104 92 M-35 25L-3 76L39 34 M-3 76L-12 97 M-35 -58Q-7 -49 23 -71 M12 -37L32 -38 M-36 -23Q-30 -37 -18 -13 M4 -4L44 -8 M14 -4L22 36L42 30'));
        c.strokeStyle='#663313'
      }
      c.restore();
      pen(quote,518,132,'#ffdf9f',Math.min(63,485/quote.length));pen(author,671,231,'#f3cf83',29)
    }
    return c
  })()
}

function paintedArcade({T,B,data,mesh,facets,frame,material,group,box,rod,push,soft,pipe,pick,rand,course,floor}){
  const deepBrown=0x40312c,stone=0xabaaa4,lip=0xc9bca5,wood=0x4b3932,deep=0x342723,dark=0x243637;
  const glaze=[0x627c72,0x5b796d,0x46695a,0x537467,0x5e7867,0x658172],ruby=0x903829,brass=0xe3a52f;
  const plates=new Map(),paintings=new Map(),paving=facets(),roof=facets(),fins=facets();
  function landscape(id){
    if(!paintings.has(id))paintings.set(id,baijiaPaint(id));
    return paintings.get(id)
  }
  function plane(cv,label,corners,repeat=1){
    if(!plates.has(cv))plates.set(cv,{label,buf:facets()});
    plates.get(cv).buf.face(corners,0xffffff,[[0,0],[repeat,0],[repeat,1],[0,1]])
  }
  function art(f,x,d,y,w,h,k,cv,label,times=1){
    const a=x-k*w*.5,b=x+k*w*.5;
    const pts=[f.pt(a,d,y),f.pt(b,d,y),f.pt(b,d,y+h),f.pt(a,d,y+h)];
    plane(cv,label,pts,times);
    if(campusType.has(cv))campusType.mounted(T,mesh,cv,pts,'Baijia relief - '+label,true)
  }
  function cap(f,l,r,a,b,y,tone=0xffffff){
    const pts=[[l,a],[l,b],[r,b],[r,a]].map(([x,d])=>f.pt(x,d,y));
    paving.face(pts,tone,pts.map(([s,r])=>[(s-r)*.13773,(s+r)*.13773]))
  }
  function podium(f,w,d){
    f.B(0,0,-.032,w,d,.397,0xaf9d88);
    f.B(0,0,.334,w+.038,d+.038,.077,0xc6b7a4);
    f.B(0,0,.123,w+.005,d+.005,.011,0x968875);
    cap(f,-w*.5,w*.5,-d*.5,d*.5,floor)
  }
  function post(f,x,d,h,t){
    f.B(x,d,.409,t,t,h-.394,stone);
    for(const [y,k,a,c] of [[.409,.249,1.025,ruby],[.653,.016,1.038,0xc07153],
      [h-.212,.211,1.03,ruby],[h-.008,.041,1.16,0xc69755],[h+.021,.133,1.281,0x325b60]])
      f.B(x,d,y,t*a,t*a,k,c);
    for(const k of [-1,1])for(const j of [-1,1])
      f.B(x+k*(t*.5-.021),d+j*t*.496,.675,.014,.018,h-.882,0xc1bdb9)
  }
  function stair(f,w,edge,dir){
    for(let j=0;j<2;j++){
      const h=.142*(j+1),d=dir*(edge+.926-.462*(j+.5));
      f.B(0,d,-.019,w,.476,h+.019,0xaa9985);
      f.B(0,d+dir*.231,h-.063,w,.033,.061,lip);
      for(let i=0;i<5;i++)f.B((i-2)*w/5,d,h-.006,w/5-.01,.462,.014,i%2?0xbeae9d:0xc3b5a7)
    }
    f.B(0,dir*(edge+.021),floor-.065,w,.065,.065,lip);
    for(const j of [-1,1]){
      const a=j*(w*.5+.139);
      f.B(a,dir*(edge+.472),.016,.268,.938,.102,0xa69b8c);
      const g=frame(f.pt(a,dir*edge),[-f.v[1]*dir,f.v[0]*dir]);
      g.hole([[0,.097],[.956,.097],[.956,.142],[0,.446]],-.134,.268,0xc4b5a1)
    }
  }
  // Geometric openwork casts through-shadows in the loggia.
  function grille(f,u,d,base,w,h,rich=false){
    const stroke=rich?.044:.034;
    for(const k of [0,1])f.B(u,d,base+k*(h-stroke),w,.073,stroke,wood);
    const count=Math.ceil(w/(rich?1.12:.898)),length=w/count;
    for(let j=0;j<count;j++){
      const x=u-w*.5+(j+.5)*length;
      for(const side of [-1,1])f.B(x+side*(length/2-.022),d,base,stroke,.076,h,wood);
      for(const k of [-1,1]){
        f.B(x+k*.033,d,base+h*(.5+k*.166)-stroke*.4,length-.192,.056,stroke*.8,wood);
        f.B(x+k*(length*.5-.09),d,base+h*(.27+(k>0?.22:0)),stroke,.061,h*.246,wood)
      }
    }
  }
  function frieze(f,l,r,d,k,y,h,type,rich=false){
    const w=r-l,x=(l+r)*.5;
    f.B(x,d,y,w,.289,h,wood);
    for(const [q,b,c] of [[0,.052,wood],[.044,.013,brass],[h-.053,.052,0x21514d]])
      f.B(x,d,y+q,w,.322,b,c);
    art(f,x,d+k*.165,y+.05,w,h-.086,k,landscape(type),type);
    // Two wood rails and pale plaster inset on the inside, with inset text.
    for(const j of [0,1])f.B(x,d-k*.15,y+h*(.214+j*.46),w,.022,h*.149,0xd5c6af);
    grille(f,x,d+k*.068,y-(rich?.41:.235),w,rich?.427:.247,rich)
  }
  function corbel(f,x,d,k,h,t,col){
    const w=t+.071;
    f.B(x,d,h+.06,w,.521,.31,0x217669);
    f.B(x,d,h+.134,w+.012,.533,.087,ruby);
    f.B(x,d+k*.33,h+.25,w*.68,.67,.132,col);
    f.B(x,d+k*.61,h+.356,w*.74,.651,.154,col);
    for(let j=0;j<2;j++){
      f.B(x,d+k*(.672+.268*j),h+.261+.105*j,w*.671,.018,.124,0xddd9b4);
      f.B(x,d+k*(.686+.268*j),h+.28+.105*j,w*.536,.02,.084,col)
    }
  }
  // At a junction the lower gallery lintels terminate against a tie
  // spanning the two square pavilion posts. Keep the aisle unobstructed.
  function tieBeam(g,d,main){
    const base=2.927,h=main?.601:.424,w=2*d;
    g.B(0,0,base,w,.556,h,deep);
    for(const k of [-1,1]){
      for(const [y,t,c] of [[.027,.037,wood],[.079,.014,brass],[.205,.078,0xcfbca5],
               [h-.084,.066,wood]])g.B(0,.281*k,base+y,w,.036,t,c);
      const x=k*.97;
      g.B(x,0,base-.045,.315,.661,.268,0x244c51);
      g.B(x,0,base+.015,.339,.675,.054,ruby);
      g.B(x,0,base+.071,.339,.68,.017,brass);
      g.B(k*(d-.28),0,base-.051,.39,.414,.174,wood);
      g.span(k*(d-.105),base-.31,k*(d-.53),base-.037,0,.12,.121,wood)
    }
    grille(g,0,-.073,base-.243,w-.31,.266);
    if(main)g.B(0,-.121,base+h,2.66,.138,.149,wood)
  }
  function seat(f,d,w){
    for(const x of [-w*.333,0,w*.333]){
      f.B(x,d,.418,.138,.39,.393,0xaaa092);
      f.B(x,d,.747,.195,.43,.074,0xa39985)
    }
    f.B(0,d,.796,w,.468,.078,0xb1a693);
    f.B(0,d,.867,w,.504,.066,0xd3c8b6);
    f.B(0,d,.925,w-.015,.481,.022,0xe0d3bd)
  }
  function quote(f,x,d,k,y,w,h,author){
    f.B(x,d,y,w,.074,h,0x704221);
    art(f,x,d+k*.041,y,w,h,k,arcadeWriting(author),'Lore')
  }
  const blend=(p,q,t)=>[p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1]),p[2]+t*(q[2]-p[2])];
  const sub=(p,k)=>[p[0],p[1],p[2]-k];
  const barrel=new T.CylinderGeometry(1,1,1,8),narrow=new T.CylinderGeometry(1,1,1,5);
  // Every cover tile follows the pitched surface and every drip tile has
  // a tangible rolled end. Longitudinal fillets use just four vertices per ring.
  function ridgeLine(pts,w,col,round=4){
    let ring;
    for(let i=0;i<pts.length;i++){
      const a=pts[Math.max(i-1,0)],b=pts[Math.min(i+1,pts.length-1)],s=b[0]-a[0],r=b[1]-a[1],len=Math.hypot(s,r)||1;
      const row=[];
      for(let j=0;j<=round;j++){
        const t=j*Math.PI/round,l=w*Math.cos(t);
        row.push([pts[i][0]+l*r/len,pts[i][1]-l*s/len,pts[i][2]+w*Math.sin(t)]);
        if(i&&j)roof.face([row[j-1],row[j],ring[j],ring[j-1]],col)
      }
      if(!i)roof.face(row,col);
      ring=row
    }
  }
  function courses(point,n,reach,main=false){
    let old;
    const steps=main?8:5;
    for(let i=0;i<=n;i++){
      const a=i/n,now=Array.from({length:steps+1},(_,j)=>point(a,j/steps));
      if(i){
        for(let j=1;j<=steps;j++){
          const corners=[old[j-1],old[j],now[j],now[j-1]];
          const trimmed=corners[1].every((u,k)=>Math.abs(u-corners[2][k])<.00001);
          roof.face(trimmed?[corners[0],corners[1],corners[3]]:corners,pick(glaze));

        }
        roof.face([old[0],now[0],sub(now[0],.161),sub(old[0],.161)],0x46483f)
      }
      ridgeLine(now,main?.069:.059,pick(glaze));
      const tip=now[0],inset=point(a,.037),drip=blend(inset,tip,1.537);
      pipe(tip,drip,main?.073:.064,0x426354,barrel);
      pipe(blend(tip,drip,1.023),blend(tip,drip,1.147),main?.055:.052,0x688675,barrel);
      if(i%2===0){
        const a=sub(blend(inset,tip,1.33),.193),b=sub(point(i/n,reach),.193);
        pipe(a,b,.064,wood,narrow);
        pipe(a,blend(a,b,.027),.066,main?brass:0xcc9544,narrow)
      }
      old=now
    }
    // Complete the underside independently of the number of tiles.
    const cells=Math.ceil(n/5);
    for(let i=0;i<cells;i++)for(let j=1;j<=steps;j++){
      const a=i/cells,b=(i+1)/cells,t=(j-1)/steps,v=j/steps;
      const q=[point(a,t),point(a,v),point(b,v),point(b,t)].map(p=>sub(p,.161));
      if(q[1].every((u,k)=>Math.abs(u-q[2][k])<.00001))q.splice(2,1);
      fins.face(q,0xbca98e)
    }
  }
  function canopy(f,main,w,d,top){
    // Hipped roof. The rise increases towards the ridge while the four
    // outer corners sweep up. All four patches use the same hip curve.
    const half=main?2.413:w*.468,wide=w+(main?1.667:1.099),deep=d+(main?1.03:.877);
    const rise=main?1.47:.938;
    function y(t,factor){
      return top-rise+rise*(.339*t+.661*t*t)+(main?.614:.364)*factor**3*(1-t)**2
    }
    for(const k of [-1,1]){
      const front=(u,t)=>f.pt((u*2-1)*(wide+(half-wide)*t),k*deep*(1-t),y(t,Math.abs(2*u-1)));
      const flank=(u,t)=>f.pt(k*(wide+(half-wide)*t),(u*2-1)*deep*(1-t),y(t,1));
      courses(front,2*Math.ceil(wide/.221),.406,main);courses(flank,2*Math.ceil(deep/.219),.528,main);
      for(const j of [-1,1]){
        const p=Array.from({length:14},(_,i)=>sub(front(j>0?1:0,i/13),-.055));
        ridgeLine(p,main?.137:.119,0x456254,6);
        pipe(p[0],sub(blend(p[0],p[1],-.43),-.102),.103,0x345244);
        f.B(j*(w-.47),0,top-rise-.451,.223,2*d,.357,deepBrown);
        for(let m=0;m<4;m++)f.B(j*(w-.47),0,top-rise-.073+m*.145,.16,2*(d-.19*m),.127,wood)
      }
      const ur=k*half;
      f.B(ur,0,top-.07,.263,.328,.301,0x3f594c);
      f.span(ur,top+.177,ur+k*.157,top+.411,0,.161,.22,0x374d44);
      f.span(ur,top+.137,ur-k*.16,top+.329,0,.121,.18,0x486954);
      const [a,b]=f.pt(ur+k*.134,0);
      push(soft,0x496b5f,[b,top+.385,-a],[.129,.101,.136])
    }
    for(const [y,d,h,t]of [[-.08,.35,.206,0x426455],[.115,.272,.09,0x628074],[.195,.172,.033,0x304e46]])
      f.B(0,0,top+y,half*2,d,h,t);
    // Painted ceiling perimeter, central purlin and revealed joists.
    const bottom=top-rise-.289;
    f.B(0,0,bottom+.114,w*2.04,d*2.22,.078,0xc6b398);
    for(const u of [-w+.53,0,w-.53])f.B(u,0,bottom-.187,.217,d*2.16,.292,wood);
    for(let j=-1;j<=1;j+=2)f.B(0,j*d*.468,bottom-.117,2*w,.164,.188,0x5d463a);
    const n=Math.ceil(w/.129);
    for(let i=0;i<=n;i++)f.B(w*(2*i/n-1),0,bottom,.109,d*2.33,.149,wood);
  }
  const make=(o,u)=>({...frame(o,u),v:u});
  for(const [index,port] of B.ports.entries()){
    const {o,u,w,h,span,posts,d}=port,f=make(o,u),main=index===0;
    group(main?'Baijia - central portal':'Baijia - terminal pavilion '+index);
    const base=main?4.136:3.383,t=main?.434:.348,bh=main?.892:.656;
    podium(f,w,h);
    for(const k of [-1,1]){
      stair(f,span,h/2,k);
      for(const x of posts){
        post(f,x,d*k,base,t);
        corbel(f,x,d*k,k,base+.117,t,x>0?0x214793:0x116e5a);
        f.B(x,d*k,base+bh*.5,t+.012,.407,bh*.84,0x246b8c)
      }
      for(let j=1;j<posts.length;j++){
        const a=posts[j-1],b=posts[j],large=b-a>2;
        const inner=d*k;
        frieze(f,a,b,inner,k,base,bh,large&&main?(k===1?'tall':'rear'):large?'hills':'side',main);
        if(large){
          f.B(0,inner+k*.055,base+bh+.058,b-a,.344,.149,0x144d85);
          art(f,0,inner+k*.237,base+bh+.008,b-a,.114,k,landscape('bracket'),'Blue florets',1.46)
        }
      }
      for(const side of [-1,1]){
        const gap=(w-span)*.5;
        f.B(side*(span*.5+gap*.5),k*(h/2-.106),.392,gap,.217,.064,0xb3a391)
      }
      const g=make(f.pt(k*(w*.5-.42),0),[k*u[1],-k*u[0]]);
      frieze(g,-d,d,0,1,base,bh,'side');
      if(main||k===(index===1?1:-1))tieBeam(g,d,main);
      if(!main&&k===(index===1?-1:1))seat(g,0,h-.548);
      if(main){
        const x=k*2.208;
        const phrase=k===1?'会中外学术有容乃大':'凝古今正气无欲则刚';
        f.B(x,d+.247,.815,.37,.071,2.967,0x4e463b);
        art(f,x,d+.288,.82,.365,2.956,1,arcadeWriting(phrase,'column'),'Couplet '+k);
        f.B(x,-d+.243,.901,.354,.042,2.847,0x6a5b49);
        if(k===1){
          f.B(0,d+.237,base+.229,1.897,.163,.736,0x502715);
          art(f,0,d+.324,base+.233,1.876,.727,1,arcadeWriting('百家廊','name'),'Baijia tablet')
        }
        quote(f,0,-d*k+k*.239,k,base+.087,1.769,.668,
          k===1?'孔子|仁者，爱人。':'苏格拉底|认识你自己。')
      }
    }
    canopy(f,main,w/2,h/2,main?6.819:5.329)
  }
  group('Baijia - swept wings and stone benches');
  for(const [number,rows] of B.wings.entries()){
    const side=number?1:-1;
    for(const [i,row]of rows.entries()){
      const {o,u,w}=row,f=make(o,u);
      const ends=[-1,1].map(k=>{
        // Intersect the two adjacent offset axes at the true mitre.
        const next=rows[i+k*side]?.u||u;
        const [s,r]=f.pt(k*w*.5,0),a=u[0]+next[0],b=u[1]+next[1],l=u[0]*a+u[1]*b;
        return (d,h)=>[s-d*b/l,r+d*a/l,h]
      });
      const sweep=(t,d,h)=>blend(ends[0](d,h),ends[1](d,h),t);
      const width=2.59;
      f.B(0,0,-.034,w+.174,width,.427,0xaa9b87);
      f.B(0,0,.331,w+.12,width+.045,.074,0xc7baa3);
      const slab=[ends[0](-1.31,floor),ends[0](1.31,floor),ends[1](1.31,floor),ends[1](-1.31,floor)];
      paving.face(slab,0xffffff,slab.map(([s,r])=>[(s-r)*.13773,(s+r)*.13773]));
      const count=Math.ceil(w/.214);
      f.B(0,0,3.523,w+.085,2.53,.071,0xcebaa1);
      for(const k of [-1,1]){
        const d=.978*k,t=.296;
        seat(f,d,w+.05);
        frieze(f,-w*.5,w*.5,d,k,2.913,.597,(number+i)%2?'side':'hills');
        if(i>0){
          const center=ends[side===1?0:1](d,0),g=make(center,u);
          post(g,0,0,2.921,t);corbel(g,0,0,k,2.988,t,0x275977)
        }
        for(const dir of [-1,1]){
          const x=w*.5*dir;
          f.B(x,d,2.996,.128,.321,.427,0x205c78);
          f.B(x,d,3.207,.132,.333,.063,0xa7483a)
        }
        const patch=(a,t)=>sweep(a,k*1.997*(1-t),3.789+.711*(.31*t+.69*t*t));
        courses(patch,count,.548);
        for(let j=0;j<count;j++){
          const a=(j+.5)/count;
          pipe(sweep(a,0,3.487),sweep(a,k*1.329,3.487),.055,wood,narrow)
        }
        if(i===2&&k===1){
          const maxims=number===0?'孟子|仁者爱人。':'老子|知人者智，自知者明。';
          quote(f,0,d-k*.197,-k,2.973,1.48,.473,maxims)
        }
      }
      for(const [w,h,t] of [[.154,4.487,0x526d62],[.117,4.603,0x628074],[.071,4.685,0x31483f]])
        pipe(sweep(-.022,0,h),sweep(1.022,0,h),w,t)
    }
  }
  for(const [canvas,{label,buf}] of plates){
    const m=material('Baijia - '+label,canvas,{roughness:.68});
    m.emissiveMap=m.map;m.emissive.setRGB(.238,.216,.194);
    mesh('Baijia - '+label,buf.geometry(),m,false,true)
  }
  const p=material('Baijia - granite',course('Grey stone',['#a29c95','#a29e9a','#9a9790','#928d86'],7,8,1.56,0,.682),{vertexColors:true});
  mesh('Baijia - raised floor',paving.geometry(),p,false);
  const tiles=roof.geometry(),underside=fins.geometry();
  mesh('Baijia - glazed tiles',tiles,new T.MeshStandardMaterial({
    vertexColors:true,roughness:.49,metalness:.075,side:T.DoubleSide}));
  mesh('Baijia - soffit',underside,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}),false)
}
