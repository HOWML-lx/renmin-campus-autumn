/* The museum portico is an annular structure, offset from the rectangular
   footprint above. The broad flight ends at a carved wall, not a glass door. */
function createRotunda(k){
  const {H,T,frames:{arc:B,terrace:W},frame,sector,school,skin,flat,sheet,poly,pipe,
    shadeBand,panel,granite,edge,steel,shadow,course,rand,choice,side,cap,push}=k;
  const {angle,wall,edge:R,level:h,soffit:e,parapet:top,piers}=H.drum;
  const {sin,cos}=Math;
  const stone=0xc3bfb5,cream=0xe3dccd,joint=0x89897f,mist=0xd9d7cb,slate=0x797b77;
  const pt=(a,r,y=0)=>B.pt(r*sin(a),r*cos(a),y);
  const tangent=(a,r)=>side(pt(a-.0001,r),pt(a+.0001,r));
  const slices=(alpha,n,fn)=>{for(let i=0;i<n;i++)fn(-alpha+2*alpha*i/n,-alpha+2*alpha*(i+1)/n,i)};
  const fan=(ri,ro,alpha,n,y,z,c)=>{
    let row=[];
    for(let i=0;i<=n;i++)row.push(pt(-alpha+2*i*alpha/n,ro).slice(0,2));
    if(ri)for(let i=n;i>=0;i--)row.push(pt(-alpha+2*i*alpha/n,ri).slice(0,2));
    else row.push(B.pt(0,0).slice(0,2));
    row.push(row[0]);
    poly({type:'Polygon',coordinates:[row]},z-y,c,y)
  };
  function ashlar(r,y,z,n,base,alpha=angle,short=true){
    slices(alpha,n,(a,b,j)=>{
      const f=side(pt(a,r),pt(b,r)),width=f.length;
      flat(f,0,.011,y,width+.002,z-y,base[j%base.length]);
      flat(f,-width*.5+.005,.019,y,.01,z-y,0x72716a);
      if(short)flat(f,0,.02,z-.024,width,.022,0xdcd9cf)
    })
  }
  sector('12 / Museum · circular podium');
  fan(0,wall,angle,80,0,h,0x888b83);
  fan(wall-.37,R,angle,80,h-1.16,h-.047,0x948d81);
  fan(wall-.16,R+.024,angle,80,h-.078,h,0xbeb8a9);
  fan(0,wall,angle,96,h,e+.21,0xc9c9bd);
  fan(0,R,angle,88,e,top,0xc4c0b3);
  fan(wall-.15,R+.058,angle,88,top,top+.072,0xe0daca);
  for(const [a,b]of [[.062,h-1.23],[h-1.166,h-.082]]){
    const r=a<1?wall+.019:R+.024;
    if(a<1){
      // The darker, recessed base remains in shade below the gallery.
      slices(angle,19,(a,b,j)=>{
        const f=side(pt(a,r+.056),pt(b,r+.056)),w=f.length;
        f.B(0,-.114,.092,w+.09,.42,h-1.31,0x494d48);
        if(j>4&&j<14)return;
        k.ribbon(f,0,.157,.33,w-.145,2.325,2,{lip:.104,trim:0x344844,mirror:.296});
        f.B(w*.5,.147,.047,.159,.327,h-1.25,0x888575)
      })
    }else ashlar(r+.012,a,b,44,[0xb6b4a9,0xb4b2a8,0xafaca2,0xbcb7aa])
  }
  ashlar(R+.022,e,top,44,[0xd0ccbf,0xc8c5be,0xcecabe,0xccc6ba,0xcac9c3]);
  for(const a of piers){
    const f=tangent(a,16.21);
    const b=Math.abs(a)>.6;
    f.B(0,0,.029,.574,.69,e-.019,0x98988e);
    for(let j=0;j<6;j++){
      f.B(0,.012,h+j*.745,.647,.71,.738,0xc9c5b9);
      flat(f,0,.372,h+.024+j*.745,.631,.701,j%2?0xc7c6bc:0xcfcbbf)
    }
    if(b)for(let j=0;j<4;j++)f.B(0,.011,.074+j*.713,.66,.719,.705,0x9d9a91);
    f.B(0,0,.015,.776,.819,.207,0xb2ab9c)
  }
  // Aluminium baffles and small recessed lamps under the projecting fascia.
  for(let i=-132;i<=132;i++){
    const a=i*angle/133,from=pt(a,wall+.061,e-.041),to=pt(a,R-.31,e-.041);
    k.stretch(from,to,.037,.067,i%5?0x858681:0x686964)
  }
  for(let i=-6;i<=6;i++)k.canopyLight(tangent(i*.151,14.532),0,0,e-.053,.109);
  // Hand-traced exterior contours, normalised in the local coordinate
  // system of each cast. Holes remain open. No photographs or letter
  // textures are included in the scene or in the GLB.
  sector('12 / Museum · cast bronze fascia');
  const strokes=[
    ['博',-1.594,1.154,1.114,'M22 119 Q53 117 65 98 L73 53 Q108 48 94 91 L120 80 L123 68 L149 64 Q148 28 174 44 L169 55 L205 37 L212 25 Q245 19 232 51 Q226 60 216 56 L191 53 L170 63 L195 60 Q225 60 212 95 L209 133 L229 139 L229 148 L195 156 L193 207 Q188 234 151 203 L118 194 L113 181 L153 184 L164 191 L166 163 Q111 185 100 171 L166 144 L188 139 L168 123 L166 142 L150 143 L145 125 L131 147 Q108 143 115 103 L91 113 Q79 121 80 213 Q65 237 52 209 L59 124 Q27 136 22 119 Z M129 81 L147 92 L151 83 L139 75 Z M131 100 L146 117 L150 106 Z M171 89 L191 86 L191 73 L180 79 Z M169 105 L189 102 L188 90 L177 96 Z M170 123 L188 120 L189 108 L177 111 Z',[15,19,229,211]],
    ['物',0,1.229,.99,'M357 117 L379 88 Q395 76 400 97 L414 96 Q412 53 430 61 L444 95 L466 90 L474 60 Q491 52 502 83 L495 95 Q570 86 550 124 L543 158 Q503 223 477 202 L465 184 Q479 190 498 186 L517 154 L524 109 L485 116 Q491 125 480 139 Q447 168 435 156 Q466 130 458 118 L432 137 L430 179 Q429 230 405 194 L384 164 L366 176 Q328 166 364 147 L411 127 L409 118 Q368 141 357 117 Z M387 164 L411 179 L413 147 Z M433 122 L452 110 L451 101 L438 109 Z M436 180 Q467 163 493 128 Q519 139 472 171 Q451 189 436 180 Z',[343,50,220,169]],
    ['馆',1.571,1.098,.99,'M665 151 Q698 118 718 88 Q736 66 748 96 L758 99 L772 88 L793 103 L831 113 L821 122 L782 136 L766 147 L754 119 L752 110 L733 116 L750 131 L754 145 L728 145 L729 151 L757 148 L759 161 L729 170 L759 166 L762 197 L753 213 L710 221 Q681 206 697 175 L720 173 L709 164 L693 163 L696 147 Q680 164 665 151 Z M705 143 L721 140 L717 130 Z M717 193 L740 196 L742 183 L714 185 Z M781 144 Q800 144 818 130 Q863 133 834 167 L807 179 L805 188 Q840 170 849 190 L855 221 L841 230 L801 239 Q781 239 781 144 Z M799 160 L818 155 L817 148 L801 154 Z M809 214 L831 209 L837 196 L805 203 Z M828 118 Q865 114 851 134 L822 128 Z',[659,74,203,176]]
  ];
  for(const [name,x,w,height,path,[l,t,d,g]] of strokes){
    const c=paper(462,460);
    c.scale(462/d,460/g);c.translate(-l,-t);
    c.fill(new Path2D(path),'evenodd');
    campusType.script(c,'#b87955',c,'博物馆 · '+name);
    const f=tangent(x/R,R+.075),y=8.678+(1.12-height)*.4;
    const mark=panel(f,'博物馆 · '+name,c,0,0,y,w,height);
    mark.userData.inscription=name;
    for(const x of [-.19,.18])f.B(x,-.044,y+.463,.077,.117,.049,0x6a5849)
  }
  // Small chased maker's mark. The name of the calligrapher could not
  // be read reliably in the sources, so no speculative attribution is used.
  const seal=tangent(2.688/R,R+.071);
  for(const y of [8.56,8.756]){
    seal.B(0,0,y,.161,.052,.15,0x79492e);
    for(let i=0;i<3;i++)seal.B((i-1)*.043,.03,y+.024,.018,.021,.107,0xbd8761)
  }
  // The lower fan necks down at the intermediate landing. In the upper
  // run the cheeks curve back out to the circular parapet. Keep the gap
  // below each curved cheek open instead of filling it with a wedge.
  sector('12 / Museum · carved stair and cheeks');
  const {t}=school('terrace'),{landing:l,advance:m,run,rise,count,mid,cheeks}=t;
  const width=v=>{
    const i=cheeks.findIndex(p=>p[0]>v);
    if(i===0)return cheeks[0][1];
    if(i<0)return cheeks.at(-1)[1];
    const [a,x]=cheeks[i-1],[b,y]=cheeks[i];
    return x+(y-x)*(v-a)/(b-a)
  };
  function courseSlab(a,b,bottom,y,c,margin=-.152){
    const stations=[a,...cheeks.map(q=>q[0]).filter(d=>d>a+.003&&d<b-.003),b];
    const edge=(d,q)=>W.pt(q*(width(d)+margin),d).slice(0,2);
    const line=[...stations.map(d=>edge(d,1)),...stations.reverse().map(d=>edge(d,-1))];
    line.push(line[0]);poly({type:'Polygon',coordinates:[line]},y-bottom,c,bottom)
  }
  const knee=l+mid.after*run,front=knee+mid.length;
  courseSlab(-.7,l+.074,.039,h-.077,0x918b82);
  courseSlab(-.414,l+.073,h-.081,h+.003,stone,-.117);
  courseSlab(knee-.04,front+.041,.028,h-rise*mid.after-.021,0xa09489);
  courseSlab(knee-.04,front+.028,h-rise*mid.after-.044,h-rise*mid.after+.004,0xc0bbb1);
  const sil=sheet('trim');
  for(let i=0;i<count;i++){
    const d=l+i*run+(i>=mid.after?mid.length:0),y=h-rise*i,v=d+run;
    courseSlab(d-.009,v,.03,y-.048,0x887f74);
    courseSlab(d-.01,v+.021,y-.051,y+.001,choice([0xb6b3ad,0xbfb9b2,0xb5b2a9,0xbeb8ad]));
    const w=2*(width(v)-.264);
    W.B(0,v+.016,y-.056,w,.026,.033,0xa49c90);
    W.B(0,v-.071,y+.001,w,.009,.003,0x827a70);
    const n=i<mid.after?5:8;
    for(let j=1;j<n;j++){
      const p=(j/n-.5)*2,x=p*(width(v)-.281);
      const joint=(a,q)=>W.pt(p*(width(a)-.281)+q,a,y+.003);
      sil.face([joint(d,-.005),joint(d,.005),joint(v,.005),joint(v,-.005)],0x79746e);
      flat(W,x,v+.026,y-rise+.018,.009,.112,0x716a62)
    }
  }
  const nose=l+m;
  const parapet=d=>{
    const f=d-l;
    if(f<0)return h+.647;
    return h+.647-(f-Math.min(mid.length,Math.max(0,d-knee)))/run*rise
        +.162*Math.min(1,f/(knee-l))
  };
  const turn=cheeks.map(p=>p[0]).filter(d=>d<nose-.002);
  for(let i=1;i<=7;i++)turn.push(front+(nose-front)*i/7);
  turn.sort((a,b)=>a-b);
  for(const q of [-1,1]){
    for(let i=1;i<turn.length;i++){
      const a=turn[i-1],b=turn[i];
      const pt=(v,dx,dy)=>W.pt(q*(width(v)+dx),v,parapet(v)+dy);
      const foot=(v,dx)=>W.pt(q*(width(v)+dx),v,v<=front+.002?parapet(v)-1.516:.043);
      for(const s of [-1,1]){
        const x=s*.265;
        sil.face([foot(a,x),foot(b,x),pt(b,x,-.07),pt(a,x,-.07)],s>0?0xb3b0a4:0xa49f97);
        sil.face([pt(a,s*.304,-.09),pt(b,s*.304,-.09),pt(b,s*.304,.021),pt(a,s*.304,.021)],0xd1cabd);
        sil.face([pt(a,x,-.076),pt(a,s*.304,-.078),pt(b,s*.304,-.078),pt(b,x,-.076)],0x89877d);
        if(i<turn.length-1)pipe(foot(b,x*1.005),pt(b,x*1.005,-.08),.008,joint)
      }
      sil.face([pt(a,-.304,.021),pt(a,.304,.021),pt(b,.304,.021),pt(b,-.304,.021)],cream);
      sil.face([foot(a,-.265),foot(a,.265),foot(b,.265),foot(b,-.265)],0x827f74);
      if(a>=front-.001&&a<=front+.001)
        sil.face([W.pt(q*(width(a)-.265),a,.034),W.pt(q*(width(a)+.265),a,.034),pt(a,.265,-.077),pt(a,-.265,-.077)],stone);
      if(b>front+.001&&a<=front+.001)for(const s of [-1,1]){
        const x=s*.265;
        sil.face([W.pt(q*(width(a)+x),a,.035),foot(b,x),foot(a,x)],0xaaa498)
      }
    }
    W.B(q*5.489,nose+.189,.028,.679,.521,.801,0xb4afa4);
    W.B(q*5.489,nose+.19,.824,.692,.55,.083,cream)
  }
  for(const sign of [-1,1]){
    const arcStart=.386;
    for(let i=0;i<23;i++){
      const a=sign*(arcStart+(angle-arcStart)*i/23);
      const b=sign*(arcStart+(angle-arcStart)*(i+1)/23);
      const f=side(pt(a,R-.353),pt(b,R-.353));
      f.B(0,0,h-.011,f.length+.036,.537,.587,0xbcb9ae);
      f.B(0,0,h+.573,f.length+.055,.629,.079,0xddd8c9);
      flat(f,-f.length*.48,sign*.272,h+.01,.012,.559,0x797871)
    }
  }
  // Low reading plinth in front of the frieze.
  W.B(0,.331,h,.947,.492,.283,0xd9d4c8);
  W.B(0,.332,h+.282,.981,.522,.043,cream);
  W.B(1.654,.316,h,.729,.351,.079,0x543b38);
  for(const x of [1.351,1.942])pipe(W.pt(x,.473,h+.057),W.pt(x,.161,h+.434),.024,0x694644);
  W.B(1.65,.159,h+.351,.708,.056,.115,0x753430);
  createStoneRelief(k,tangent)
}

// A continuous stone low relief. The workshop drawing is sampled for depth
// and discarded. The final surface is a curved mesh with geometric normals,
// not an image mapped to the wall. Fine iconography is an interpretation.
function createStoneRelief(k,tangent){
  const {T,H,frames:{arc:B},rand,mesh}=k;
  const {angle,wall,level,soffit}=H.drum,span=2*wall*angle,high=soffit-level;
  const N=852,M=132,w=N+1,h=M+1;
  const c=paper(w,h);
  c.fillStyle='#171717';c.fillRect(0,0,w,h);
  c.lineCap=c.lineJoin='round';
  const ink=n=>'rgb('+n+','+n+','+n+')';
  function stroke(pts,n,b=1){
    c.strokeStyle=ink(n);c.lineWidth=b;c.beginPath();
    for(const p of pts)c.lineTo(...p);
    c.stroke()
  }
  function cut(pts,n){
    c.fillStyle=ink(n);c.beginPath();
    for(const p of pts)c.lineTo(...p);
    c.closePath();c.fill()
  }
  function ball(x,y,r,n,a=1){
    c.fillStyle=ink(n);c.beginPath();c.ellipse(x,y,r,r*a,0,0,2*Math.PI);c.fill()
  }
  function traveller(x,y,s,hat=false){
    c.save();c.translate(x,y);c.scale(s,s);
    ball(0,-28,3.1,190,1.19);
    cut([[-2,-26],[-6,-22],[-5,-16],[-9,-1],[-4,1],[8,-1],[5,-13],[6,-22],[1,-26]],149);
    cut([[-2,-24],[5,-22],[10,-14],[6,-11],[-2,-17],[-7,-12],[-9,-14]],191);
    stroke([[1,-21],[-2,-16],[-1,-9],[-5,-2]],216,1.9);
    stroke([[4,-14],[0,-10],[5,-3]],103,1.1);
    if(hat)cut([[-6,-31],[1,-34],[7,-29]],225);
    c.restore()
  }
  function hall(x,y,s,roof=1){
    c.save();c.translate(x,y);c.scale(s,s);
    for(let j=0;j<4;j++)stroke([[-31+j*2,-j*2.3],[31-j*2,-j*2.3]],163-j*15,1.8);
    for(let j=-2;j<=2;j++)stroke([[j*9,-8],[j*9,-25]],138,2.41);
    for(let j=0;j<roof;j++){
      c.translate(0,-10*j);
      cut([[-32,-27],[-24,-26],[-5,-34],[5,-34],[25,-26],[33,-28],[28,-23],[-27,-23]],138);
      stroke([[-32,-27],[-25,-25],[-3,-31],[6,-31],[25,-25],[32,-27]],198,1.2);
      stroke([[-23,-21],[23,-21]],158,1.2)
    }
    c.restore()
  }
  function horse(x,y,s){
    c.save();c.translate(x,y);c.scale(s,s);
    cut([[-14,-11],[-11,-17],[-3,-15],[6,-16],[10,-24],[12,-26],[19,-24],[21,-20],[18,-19],[13,-20],[10,-12],[6,-9],[-7,-9],[-11,-7]],162);
    for(let a of [-1,1])for(const q of [-1,1])stroke([[9*a,-11],[9*a+q*2,-6],[9*a+q*5,0]],176,1.66);
    stroke([[-12,-14],[-17,-12],[-20,-6],[-23,-6]],155,1.91);
    stroke([[13,-25],[21,-21]],223,1.74);
    traveller(-1,-12,.665,true);c.restore()
  }
  for(let j=0;j<3;j++)for(let x=-20;x<N;x+=76){
    const y=18+25*j+rand()*14;
    for(let i=0;i<4;i++){
      stroke([[x-41,y+29],[x-24,y+15],[x-16,y+17],[x-4,y+i*2],[x+2,y-8+i*3],[x+14,y-13+i*3],[x+31,y-3+i*3],[x+41,y+12],[x+58,y+21]],65+j*14-i*5,2-i*.22)
    }
  }
  for(let i=0;i<126;i++){
    const x=rand()*N,y=62+rand()*58;
    stroke([[x,y],[x+7+rand()*21,y+.6]],55+Math.floor(rand()*45),1.25)
  }
  for(let j=0;j<2;j++)for(const x of [27,178,289,462,565,723]){
    const y=22+j*27+rand()*4;
    stroke([[x-16,y],[x+2,y],[x+7,y-5],[x+19,y-5],[x+27,y-2],[x+53,y]],91,1.9)
  }
  for(const [x,y,s,r]of [[97,76,.88,1],[306,86,1.05,1],[406,89,1.23,2],[608,83,.93,2],[745,102,1.57,1]])hall(x,y,s,r);
  for(const x of [52,145,231,270,503,636,712,788,844]){
    const y=74+rand()*26;
    stroke([[x-4,y],[x,y-16],[x-8,y-28],[x-7,y-34]],119,3.42);
    stroke([[x,y-16],[x+11,y-24],[x+10,y-28]],135,1.82);
    for(let i=0;i<23;i++)ball(x-16+rand()*32,y-32+rand()*10,2+rand()*4,84+Math.floor(38*rand()),.63)
  }
  for(let x of [91,155,212,344,378,419,526,707]){
    const y=94+rand()*15;
    for(let j=0;j<3;j++)stroke([[x-17-j*3,y+4*j],[x+24+j*2,y+4*j]],122,2.08)
  }
  for(const [x,y,s]of [[55,93,.94],[108,107,.84],[183,85,.78],[252,94,.89],[291,111,1.12],[318,102,.96],[758,64,.71]])horse(x,y,s);
  for(const [l,v,s,ct]of [[22,114,1.19,4],[125,119,1.39,4],[238,99,.96,3],[356,103,.93,2],[461,80,1.15,3],[519,113,1.194,7],[655,106,1.263,4],[756,114,1.532,4]])
    for(let i=0;i<ct;i++)traveller(l+i*s*16.2,v+rand()*7,s*(.87+rand()*.204),i%2===1);
  // Two light smoothing passes are enough for the radiused tool edges.
  const raw=c.getImageData(0,0,w,h).data;
  let depth=new Float32Array(w*h);
  for(let i=0;i<depth.length;i++)depth[i]=raw[i*4]/255;
  for(let j=0;j<2;j++){
    const tmp=depth.slice();
    for(let y=1;y<M;y++)for(let x=1;x<N;x++){
      const i=y*w+x;
      depth[i]=(tmp[i]*4+tmp[i-1]+tmp[i+1]+tmp[i-w]+tmp[i+w])*.125
    }
  }
  const geom=new T.BufferGeometry(),idx=[],pos=[],col=[];
  for(let y=0;y<=M;y++)for(let x=0;x<=N;x++){
    const a=angle*(2*x/N-1),i=y*w+x,d=depth[i],r=wall+.018+d*.13+rand()*.003;
    const [s,z,b]=B.pt(r*Math.sin(a),r*Math.cos(a),soffit-high*y/M);
    pos.push(z,b,-s);
    const c=.66+.208*d+rand()*.035;
    col.push(c,c*.977,c*.875);
    if(x&&y)idx.push(i-w-1,i-1,i,i-w-1,i,i-w)
  }
  geom.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geom.setAttribute('color',new T.Float32BufferAttribute(col,3));
  geom.setIndex(idx);geom.computeVertexNormals();
  const mat=new T.MeshStandardMaterial({roughness:.94,side:T.DoubleSide,vertexColors:true});
  mat.name='Museum · limestone relief';
  mesh('博物馆 · 弧墙浅浮雕',geom,mat,true)
}
